// Optional Google sign-in (Supabase) + cross-device progress sync.
// Owned by the auth agent. Configure in src/config.js. Everything works offline when SUPABASE_URL /
// SUPABASE_ANON_KEY are empty: the header chip hides and #account explains that sign-in isn't set up.
// Flow: OAuth 2.0 authorization code + PKCE. signIn() makes a random code_verifier (kept in sessionStorage, this tab
// only) and sends its SHA-256 challenge to Supabase /auth/v1/authorize?provider=google. Supabase redirects back with
// ?code=..., which we strip from the URL immediately, then trade (code + verifier) at /auth/v1/token?grant_type=pkce.
// No tokens ever appear in the URL, and a code injected by someone else is useless without this tab's verifier.
// Tokens arriving in the URL hash (the old implicit flow, or a crafted link) are ignored and stripped.
// Security notes: see supabase/SECURITY.md.
//
// Why no @supabase/supabase-js: the client bundles to ~228KB minified (+60KB gzip), which would grow the whole
// app by ~66%. We only need four auth calls and two tables, so this talks to Supabase's documented REST
// endpoints directly (GoTrue /auth/v1 + PostgREST /rest/v1), ~6KB.
//
// Privacy / COPPA care: we store an AGE BRACKET only (never a birthdate), chess experience, goals and minutes/day.
// No names, photos or emails are copied into our tables (Supabase's auth.users holds the Google identity).
// Google accounts for children under 13 are Family Link-managed, so a parent controls whether the child can use
// "Sign in with Google" at all. For under-13 brackets we show a "ask a grown-up" note, keep language simple and
// default to the Kids tab. Users can delete everything from #account (rows + auth user via delete_my_account()).

import { curHash, hashToPath } from "./nav.js";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js"; // <- the ONLY place the URL/key go
import { sanitizeProgress, safeAvatar, isUuid, safeRoute } from "./security.js";

const STATE_KEY = "openingLab.v1";        // app progress (see app.js)
const SESSION_KEY = "openingLab.auth";    // access/refresh token + user id only (no name/email/photo, no Google tokens)
const RETURN_KEY = "openingLab.authReturn";
const VERIFIER_KEY = "openingLab.pkce";   // sessionStorage: PKCE code_verifier for the sign-in in progress
const TS_KEY = "openingLab.ts";           // time of the last local progress save (conflict tiebreak)
const BASE_KEY = "openingLab.syncBase";   // per-key fingerprints of what was last synced (three-way merge base)
// Never synced: the bulky game-analysis cache (re-fetchable), the chess.com username (mygamesLast, an identifier) and
// the certificate name (P.name, may be a child's real name). These stay on the device only.
const SKIP = ["mygames", "mygamesLast", "name", "_ts"];
const MAX_BYTES = 900 * 1024;

export const AGE = [["u8", "Under 8"], ["8-12", "8–12"], ["13-17", "13–17"], ["18+", "18+"]];
export const EXP = [["new", "Never played"], ["rules", "I know the rules"], ["casual", "I play casually"], ["club", "I play in clubs or online"]];
export const GOALS = [["rules", "Learn the rules"], ["friends", "Beat my friends"], ["openings", "Learn openings"], ["tactics", "Get better at tactics"], ["rating", "Improve my rating"], ["teach", "Teach my kids"]];
export const MINS = [[5, "5 min"], [10, "10 min"], [20, "20 min"], [30, "30+ min"]];

// ---------- pure helpers (exported for tests) ----------
const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
/** JSON with sorted keys, so fingerprints match Postgres jsonb (which reorders keys). */
export function stableStr(v) {
  if (Array.isArray(v)) return "[" + v.map(stableStr).join(",") + "]";
  if (isObj(v)) return "{" + Object.keys(v).sort().filter((k) => v[k] !== undefined).map((k) => JSON.stringify(k) + ":" + stableStr(v[k])).join(",") + "}";
  return v === undefined ? "null" : JSON.stringify(v);
}
export function fp(v) { // FNV-1a fingerprint
  const s = stableStr(v); let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return (h >>> 0).toString(36) + "." + s.length.toString(36);
}
const DATE_RE = /^\d{4}-\d{2}-\d{2}/;
/** Deep union of two values: sets/arrays union, counters max, dates latest, objects recurse, other scalars -> preferred side. */
function deep(a, b, preferB) {
  if (a === undefined || a === null) return b === undefined ? a : b;
  if (b === undefined || b === null) return a;
  if (Array.isArray(a) && Array.isArray(b)) {
    const seen = new Set(a.map(stableStr));
    return a.concat(b.filter((x) => !seen.has(stableStr(x))));
  }
  if (isObj(a) && isObj(b)) {
    const o = {};
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = deep(a[k], b[k], preferB);
    return o;
  }
  if (typeof a === "number" && typeof b === "number") return Math.max(a, b);
  if (typeof a === "string" && typeof b === "string" && DATE_RE.test(a) && DATE_RE.test(b)) return a > b ? a : b;
  return preferB ? b : a;
}
/**
 * Three-way merge of progress snapshots, per top-level key (P.seen, P.kids, P.motivation, ...).
 *  - key changed on one side only (vs. `base`, the fingerprints of the last sync) -> that side wins outright
 *    (so resets and decreases propagate too);
 *  - changed on both sides, or no base yet (first sync on this device) -> deep union; scalar ties go to the newer
 *    side, and on a device's first sync the account (remote) wins, so a fresh device's defaults don't clobber settings.
 */
export function mergeState(local, remote, base, remoteNewer) {
  local = local || {}; remote = remote || {};
  const out = {};
  for (const k of new Set([...Object.keys(local), ...Object.keys(remote)])) {
    if (SKIP.includes(k)) continue;
    const L = local[k], R = remote[k];
    if (R === undefined) { out[k] = L; continue; }
    if (L === undefined) { out[k] = R; continue; }
    const lh = fp(L), rh = fp(R), bh = base && base[k];
    if (lh === rh) out[k] = L;
    else if (base && bh !== undefined && lh === bh) out[k] = R;      // only remote changed
    else if (base && bh !== undefined && rh === bh) out[k] = L;      // only local changed
    else out[k] = deep(L, R, base ? !!remoteNewer : true);
  }
  return out;
}
export function stripForSync(P) {
  const o = {};
  for (const k of Object.keys(P)) if (!SKIP.includes(k) && P[k] !== undefined && typeof P[k] !== "function") o[k] = P[k];
  return o;
}
/**
 * Overwrite `t` with `s` but keep object/array identity, because modules hold live references (e.g. M = P.motivation).
 * Fields missing from `s` are removed, except containers directly under a top-level key (e.g. P.kids.bosses): modules
 * dereference those without checks, and a snapshot from an older app version on another device may lack them.
 */
function assignInPlace(t, s, depth = 0) {
  if (t === s) return t;
  if (isObj(t) && isObj(s)) {
    for (const k of Object.keys(t)) if (!(k in s) && (depth > 0 || !(t[k] && typeof t[k] === "object"))) delete t[k];
    for (const k of Object.keys(s)) t[k] = assignInPlace(t[k], s[k], depth + 1);
    return t;
  }
  if (Array.isArray(t) && Array.isArray(s)) { const c = s.slice(); t.length = 0; t.push(...c); return t; }
  return s;
}
function b64url(bytes) { let s = ""; for (const b of bytes) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
async function pkcePair() {
  const verifier = b64url(crypto.getRandomValues(new Uint8Array(48))); // 64 chars, RFC 7636 allows 43-128
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
  return { verifier, challenge: b64url(new Uint8Array(digest)) };
}
const ssGet = (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } };
const ssDel = (k) => { try { sessionStorage.removeItem(k); } catch (e) {} };
/** Validate a token response from GoTrue; returns our stored session shape or null. */
function toSession(j, prevUser) {
  if (!j || typeof j.access_token !== "string" || typeof j.refresh_token !== "string" || j.access_token.length > 8192 || j.refresh_token.length > 1024) return null;
  const exp = Math.min(Math.max(+j.expires_in || 3600, 60), 86400);
  const u = j.user && isUuid(j.user.id) ? { id: j.user.id } : (prevUser || null);
  return { access_token: j.access_token, refresh_token: j.refresh_token, expires_at: Date.now() + exp * 1000, user: u };
}

export function makeAuth(ctx) {
  const { P, esc } = ctx;
  // window.OPENING_LAB_SUPABASE is only a test hook (Playwright injects a mock project); production uses config.js.
  const CFG = (SUPABASE_URL && SUPABASE_ANON_KEY) ? { url: SUPABASE_URL, anonKey: SUPABASE_ANON_KEY } : ((typeof window !== "undefined" && window.OPENING_LAB_SUPABASE) || {});
  const URL0 = (CFG.url || "").replace(/\/$/, ""), KEY = CFG.anonKey || "";
  const enabled = !!(URL0 && KEY);
  const st = { session: null, status: "idle", lastSync: 0, err: "", profile: null, pushT: 0, suppress: false, confirmDel: false, editing: false };
  P.profile = P.profile || null; // personalization answers, also usable signed-out
  delete P._ts;                  // legacy field from an earlier build

  const readStored = () => { try { const s = JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); return s && typeof s.refresh_token === "string" && typeof s.access_token === "string" ? s : null; } catch (e) { return null; } };
  st.session = readStored();
  if (st.session && !(st.session.user && isUuid(st.session.user.id))) st.session.user = null;

  // ---- 1. OAuth return. consumeReturn() runs during module init, i.e. BEFORE app.js calls route(): it strips
  // ?code= / ?error= / any #access_token=... from the address bar (history.replaceState) and restores the saved route,
  // so tokens/codes never reach the router, the history list, bookmarks or Referer headers.
  const OAUTH_Q = ["code", "error", "error_code", "error_description", "state"];
  function consumeReturn() {
    if (!enabled || typeof location === "undefined") return false;
    const h = location.hash || "", qs = new URLSearchParams(location.search);
    const hashAuth = /(^#|&)(access_token|refresh_token|provider_token|error|error_description)=/.test(h);
    const queryAuth = OAUTH_Q.some((k) => qs.has(k));
    if (!hashAuth && !queryAuth) return false;
    const hp = hashAuth ? new URLSearchParams(h.replace(/^#/, "")) : new URLSearchParams("");
    const code = qs.get("code"), verifier = ssGet(VERIFIER_KEY);
    const errMsg = qs.get("error_description") || qs.get("error") || hp.get("error_description") || hp.get("error");
    const back = safeRoute(ssGet(RETURN_KEY), "#account");
    ssDel(RETURN_KEY); ssDel(VERIFIER_KEY); // single use
    for (const k of OAUTH_Q) qs.delete(k);
    const rest = qs.toString();
    history.replaceState(null, "", hashToPath(back) + (rest ? "?" + rest : ""));
    if (code && verifier && /^[\w-]{8,512}$/.test(code)) {
      st.status = "signing-in"; st.err = "";
      st.pendingExchange = exchangeCode(code, verifier);
    } else if (errMsg) {
      st.err = String(errMsg).slice(0, 200);
    } else if (hashAuth || code) {
      // Tokens in the hash (implicit flow) or a code we never asked for (no verifier in this tab): ignore. This blocks
      // "log in as someone else" links (login CSRF / session fixation).
      st.err = code ? "That sign-in link didn't start here. Please tap Sign in again." : "";
    }
    return true;
  }
  async function exchangeCode(code, verifier) {
    try {
      const r = await fetch(URL0 + "/auth/v1/token?grant_type=pkce", { method: "POST", headers: { apikey: KEY, "Content-Type": "application/json" }, body: JSON.stringify({ auth_code: code, code_verifier: verifier }), credentials: "omit", referrerPolicy: "no-referrer" });
      const j = r.ok ? await r.json() : null;
      const s = toSession(j); // provider_token / provider_refresh_token (Google's own tokens) are never kept
      if (!s) throw new Error("Sign-in failed. Please try again.");
      st.session = s; persistSession(); clearBase();
      st.justSignedIn = true; st.err = ""; st.status = "idle";
      return true;
    } catch (e) {
      st.status = "idle"; st.err = (e && e.message && e.message.startsWith("Sign-in")) ? e.message : "Sign-in failed. Please try again.";
      paintChip(); if (/^#account/.test(curHash())) ctx.route();
      return false;
    } finally { st.pendingExchange = null; }
  }
  consumeReturn();

  // Only the tokens and the user id are written to localStorage; name/email/photo stay in memory (re-fetched on boot).
  function persistSession() {
    try {
      if (!st.session) return localStorage.removeItem(SESSION_KEY);
      const s = st.session;
      localStorage.setItem(SESSION_KEY, JSON.stringify({ access_token: s.access_token, refresh_token: s.refresh_token, expires_at: s.expires_at, user: s.user && s.user.id ? { id: s.user.id } : null }));
    } catch (e) {}
  }

  // ---- 2. low-level REST
  async function api(path, opts = {}, auth = true) {
    const headers = Object.assign({ apikey: KEY, "Content-Type": "application/json" }, opts.headers || {});
    if (auth) { const t = await token(); if (!t) throw new Error("signed-out"); headers.Authorization = "Bearer " + t; }
    const r = await fetch(URL0 + path, Object.assign({ credentials: "omit", referrerPolicy: "no-referrer" }, opts, { headers }));
    if (r.status === 401 && auth && !opts._retry) { await refresh(true); return api(path, Object.assign({}, opts, { _retry: true }), auth); }
    if (!r.ok) { let m = r.status + ""; try { const j = await r.json(); m = j.message || j.msg || j.error_description || m; } catch (e) {} throw new Error(m); }
    if (r.status === 204) return null;
    const txt = await r.text(); return txt ? JSON.parse(txt) : null;
  }
  // Refresh tokens are single-use (Supabase rotates them), so: one refresh at a time per tab, and before using ours
  // check whether another tab already rotated it (then adopt that tab's newer tokens instead of failing).
  function adoptNewer(s) {
    const o = readStored();
    if (o && o.refresh_token !== s.refresh_token) { st.session = Object.assign({}, o, { user: (st.session && st.session.user) || o.user }); return o; }
    return null;
  }
  function refresh(force) {
    const s = st.session; if (!s || !s.refresh_token) return Promise.resolve(null);
    if (!force && s.expires_at - Date.now() > 60000) return Promise.resolve(s.access_token);
    if (st.refreshing) return st.refreshing;
    st.refreshing = doRefresh(s, force).finally(() => { st.refreshing = null; });
    return st.refreshing;
  }
  async function doRefresh(s, force) {
    const o = adoptNewer(s); if (o && (force || o.expires_at - Date.now() > 60000)) return o.access_token;
    try {
      const r = await fetch(URL0 + "/auth/v1/token?grant_type=refresh_token", { method: "POST", credentials: "omit", referrerPolicy: "no-referrer", headers: { apikey: KEY, "Content-Type": "application/json" }, body: JSON.stringify({ refresh_token: s.refresh_token }) });
      if (!r.ok) {
        if (r.status === 400 || r.status === 401) {
          const o2 = adoptNewer(s); if (o2) return o2.access_token; // lost a race with another tab
          localSignOut("Your session expired. Sign in again to keep syncing.");
        }
        return null;
      }
      const ns = toSession(await r.json(), s.user);
      if (!ns) return null;
      ns.user = s.user || ns.user;
      st.session = ns; persistSession(); return ns.access_token;
    } catch (e) { return s.access_token; } // offline: keep trying later
  }
  const token = () => refresh(false);
  const uid = () => { const id = st.session && st.session.user && st.session.user.id; return isUuid(id) ? id : null; };

  // ---- 3. sync
  // Progress lives in one jsonb row per user. Pushes send only the top-level keys that changed, through the
  // merge_progress() RPC, which does `data = data || patch` atomically on the server, so two devices editing
  // different areas never overwrite each other. Same-key conflicts are resolved client-side by mergeState().
  function localTs() { try { return +localStorage.getItem(TS_KEY) || 0; } catch (e) { return 0; } }
  function loadBase() { try { const b = JSON.parse(localStorage.getItem(BASE_KEY) || "null"); return b && b.uid === uid() ? b.h : null; } catch (e) { return null; } }
  function saveBase(obj) { const h = {}; for (const k of Object.keys(obj)) h[k] = fp(obj[k]); try { localStorage.setItem(BASE_KEY, JSON.stringify({ uid: uid(), h })); } catch (e) {} }
  function clearBase() { try { localStorage.removeItem(BASE_KEY); } catch (e) {} }
  function dirtyKeys() {
    const base = loadBase(), loc = stripForSync(P);
    return Object.keys(loc).filter((k) => !base || base[k] !== fp(loc[k]));
  }
  function applyToP(merged) {
    for (const k of Object.keys(merged)) if (!SKIP.includes(k)) P[k] = assignInPlace(P[k], merged[k]);
    st.suppress = true; try { ctx.save(); } finally { st.suppress = false; }
  }
  /** Pull, merge, push the difference. Serialized: overlapping calls coalesce into one follow-up run. */
  function sync() {
    if (!enabled || !uid()) return Promise.resolve({ hadRemote: false, changed: false });
    // Under-13 learners: nothing leaves the device until a parent has given permission (COPPA).
    try { if (needsConsent()) { st.status = "local"; return Promise.resolve({ hadRemote: false, changed: false }); } } catch (e) { return Promise.resolve({ hadRemote: false, changed: false }); }
    if (st.inflight) { st.again = true; return st.inflight; }
    st.inflight = doSync().finally(() => {
      st.inflight = null;
      if (st.again) { st.again = false; sync().catch(fail); }
    });
    return st.inflight;
  }
  async function doSync() {
    clearTimeout(st.pushT); st.pushT = 0;
    if (typeof navigator !== "undefined" && navigator.onLine === false) { st.status = "offline"; paintChip(); return { hadRemote: false, changed: false }; }
    st.status = "syncing"; paintChip();
    const rows = await api(`/rest/v1/progress?user_id=eq.${uid()}&select=data,updated_at`);
    const row = rows && rows[0];
    // The remote row is validated like any untrusted input before it touches P: plain object, no __proto__ keys,
    // no HTML-breaking characters, bounded size/depth. Device-only keys (SKIP) are ignored even if an old build sent them.
    const remote = (row && sanitizeProgress(row.data)) || {};
    for (const k of SKIP) delete remote[k];
    const local = stripForSync(P);
    const rts = row && row.updated_at ? Date.parse(row.updated_at) : 0;
    const merged = mergeState(local, remote, loadBase(), rts > localTs());
    const changed = stableStr(merged) !== stableStr(local);
    if (changed) applyToP(merged);
    const patch = {};
    for (const k of Object.keys(merged)) if (fp(merged[k]) !== fp(remote[k])) patch[k] = merged[k];
    if (Object.keys(patch).length) {
      const body = JSON.stringify({ patch });
      if (body.length > MAX_BYTES) throw new Error("Progress is too large to sync.");
      await api("/rest/v1/rpc/merge_progress", { method: "POST", body });
    }
    saveBase(merged);
    st.status = "synced"; st.lastSync = Date.now(); st.err = ""; paintChip();
    return { hadRemote: !!row, changed };
  }
  function pushSoon() {
    clearTimeout(st.pushT);
    st.pushT = setTimeout(() => { st.pushT = 0; if (dirtyKeys().length) sync().catch(fail); }, 2500);
  }
  function fail(e) { if (String(e && e.message) === "signed-out") return; st.status = navigator.onLine ? "error" : "offline"; st.err = String((e && e.message) || e); paintChip(); }

  // Hook every progress save without touching app.js: app.js persists P via localStorage.setItem(STATE_KEY, ...).
  // We stamp the change time and schedule a debounced sync. Installed once, idempotent.
  function install() {
    if (install.done || typeof Storage === "undefined") return; install.done = true;
    const orig = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      const r = orig.call(this, k, v);
      if (this === window.localStorage && k === STATE_KEY && !st.suppress) {
        try { orig.call(this, TS_KEY, String(Date.now())); } catch (e) {}
        if (enabled && uid()) pushSoon();
      }
      return r;
    };
    window.addEventListener("online", () => { if (uid()) sync().then(rerenderIfChanged).catch(fail); });
    window.addEventListener("hashchange", () => { if (consumeReturn()) ctx.route(); });
    // Another tab signed out (or signed in): follow it, so a stale tab doesn't keep using revoked tokens.
    window.addEventListener("storage", (e) => {
      if (e.key !== SESSION_KEY) return;
      const o = readStored();
      if (!o && st.session) { localSignOut(); if (/^#account/.test(curHash())) ctx.route(); }
      else if (o && st.session) st.session = Object.assign({}, o, { user: st.session.user || o.user });
    });
    window.addEventListener("offline", () => { if (uid()) { st.status = "offline"; paintChip(); } });
    document.addEventListener("visibilitychange", () => {
      if (!uid()) return;
      if (document.visibilityState === "hidden") flushKeepalive();
      else if (Date.now() - st.lastSync > 60000) sync().then(rerenderIfChanged).catch(fail);
    });
    window.addEventListener("pagehide", flushKeepalive);
  }
  // Tab closing with a pending debounced push: send just the changed keys with keepalive (64KB cap). Best effort;
  // if it doesn't land, the keys are still "dirty" next visit and sync() sends them.
  function flushKeepalive() {
    if (!st.pushT || !st.session || !navigator.onLine) return;
    try { if (needsConsent()) return; } catch (e) { return; }
    clearTimeout(st.pushT); st.pushT = 0;
    const loc = stripForSync(P), patch = {};
    for (const k of dirtyKeys()) patch[k] = loc[k];
    const body = JSON.stringify({ patch });
    if (!Object.keys(patch).length || body.length > 60000) return;
    try { fetch(URL0 + "/rest/v1/rpc/merge_progress", { method: "POST", keepalive: true, credentials: "omit", referrerPolicy: "no-referrer", headers: { apikey: KEY, Authorization: "Bearer " + st.session.access_token, "Content-Type": "application/json" }, body }); } catch (e) {}
  }
  function rerenderIfChanged(r) { if (r && r.changed) rerenderIfStatic(); }

  // ---- 4. session lifecycle
  async function boot() {
    if (!enabled) return;
    if (st.pendingExchange) await st.pendingExchange;
    if (!st.session) return;
    try {
      const u = await api("/auth/v1/user");
      if (!u || !isUuid(u.id)) throw new Error("Unexpected sign-in response.");
      const md = (u.user_metadata && typeof u.user_metadata === "object") ? u.user_metadata : {};
      const str = (v, n) => (typeof v === "string" ? v.slice(0, n) : "");
      // Display-only, kept in memory (not persisted). Always rendered through esc(); photo URL allow-listed.
      st.session.user = { id: u.id, email: str(u.email, 254), name: str(md.full_name || md.name, 80), avatar: safeAvatar(md.avatar_url || md.picture) };
      persistSession();
      const { hadRemote } = await sync();
      await loadProfile();
      if (st.justSignedIn) {
        st.justSignedIn = false;
        if (!st.profile) { location.hash = "#account-welcome"; return; }
        if (needsConsent()) { location.hash = "#account-welcome"; return; }
        ctx.toast(hadRemote ? "Signed in. Your progress from other devices is merged in." : "Signed in. Your progress now syncs across devices.", "good");
      }
      if (needsConsent() && !/^#account/.test(curHash())) { location.hash = "#account-welcome"; return; }
      rerenderIfStatic();
    } catch (e) { fail(e); }
  }
  function rerenderIfStatic() {
    const h = curHash().replace(/^#/, "").split("-")[0];
    if (["", "home", "progress", "account", "learn"].includes(h)) ctx.route(); else paintChip();
  }
  async function signIn() {
    if (!enabled) return;
    let pk;
    try { pk = await pkcePair(); sessionStorage.setItem(VERIFIER_KEY, pk.verifier); }
    catch (e) { st.err = "This browser can't sign in securely (needs HTTPS and storage enabled)."; paintChip(); ctx.route(); return; }
    try { const h = curHash(); sessionStorage.setItem(RETURN_KEY, safeRoute(h && !/^#account/.test(h) ? h : "#account", "#account")); } catch (e) {}
    // Always return to the site root, so the Supabase "Redirect URLs" allow-list can be exact (see SECURITY.md); the
    // route to go back to is kept in sessionStorage (RETURN_KEY) and restored by consumeReturn().
    const redirect = location.origin + "/";
    const q = new URLSearchParams({ provider: "google", redirect_to: redirect, code_challenge: pk.challenge, code_challenge_method: "s256" });
    location.href = `${URL0}/auth/v1/authorize?${q}`;
  }
  function localSignOut(msg) {
    clearTimeout(st.pushT); st.pushT = 0;
    st.session = null; st.profile = null; st.status = "idle"; persistSession(); clearBase(); ssDel(VERIFIER_KEY);
    if (msg) { st.err = msg; ctx.toast(msg, "warn"); }
    paintChip();
  }
  async function loadProfile() {
    // consent columns come from supabase/consent.sql; fall back if that migration hasn't run yet
    const base = `/rest/v1/profiles?user_id=eq.${uid()}&select=age_bracket,experience,goals,minutes_per_day`;
    const prof = await api(base + ",consent_at,parent_email").catch(() => api(base));
    st.profile = prof && prof[0] ? prof[0] : null;
    if (st.profile) {
      const pr = fromRow(st.profile);
      if (stableStr(pr) !== stableStr(P.profile)) { P.profile = pr; st.suppress = true; try { ctx.save(); } finally { st.suppress = false; } }
    }
  }
  async function signOut() {
    try { await sync(); } catch (e) {}
    // Revoke this device's refresh token server-side (scope=local keeps the user's other devices signed in).
    try { await api("/auth/v1/logout?scope=local", { method: "POST" }); } catch (e) {}
    localSignOut(); ctx.toast("Signed out. Your progress stays on this device.", "good"); ctx.route();
  }
  async function deleteData(alsoLocal, msg) {
    try { await api("/rest/v1/rpc/delete_my_account", { method: "POST", body: "{}" }); }
    catch (e) { ctx.toast("Couldn't delete: " + esc(e.message), "bad"); return; }
    localSignOut();
    if (alsoLocal) { try { localStorage.removeItem(STATE_KEY); } catch (e) {} location.hash = "#home"; location.reload(); return; }
    ctx.toast(msg || "Your account and synced data were deleted.", "good"); ctx.route();
  }

  // ---- 5. profile / personalization
  const inList = (arr, v) => arr.some((x) => x[0] === v);
  const fromRow = (r) => ({ age: inList(AGE, r.age_bracket) ? r.age_bracket : null, exp: inList(EXP, r.experience) ? r.experience : null,
    goals: Array.isArray(r.goals) ? r.goals.filter((g) => inList(GOALS, g)) : [], mins: Number.isInteger(r.minutes_per_day) ? r.minutes_per_day : null });
  const isKid = (pr = P.profile) => !!pr && (pr.age === "u8" || pr.age === "8-12");
  const isExperienced = (pr = P.profile) => !!pr && (pr.exp === "casual" || pr.exp === "club");
  /** Nudge other modules' defaults from the onboarding answers (only fields those modules already read). */
  function applyDefaults(pr) {
    const M = P.motivation;
    if (M && typeof M === "object") {
      if (pr.mins) M.goal = pr.mins <= 5 ? 5 : pr.mins <= 10 ? 10 : 15;   // motivation's daily goal: 5/10/15 min
      const g = pr.goals || [];
      M.focus = (isKid(pr) || pr.exp === "new" || pr.exp === "rules" || g.includes("rules")) ? "basics"
        : (g.includes("tactics") || g.includes("rating")) && !g.includes("openings") ? "tactics"
        : g.includes("openings") && !g.includes("tactics") && !g.includes("rating") ? "openings" : "mixed";
    }
    if (pr.age === "u8" && P.kids && typeof P.kids === "object") P.kids.read = true; // pre-readers: read lessons aloud
  }
  /** Signed-in under-13 learner with no parent/guardian consent on file (see src/legal.js, supabase/consent.sql). */
  const needsConsent = (pr = P.profile) => enabled && !!uid() && isKid(pr) && !(st.profile && st.profile.consent_at);
  async function saveProfile(pr, consent) {
    pr = { age: inList(AGE, pr.age) ? pr.age : null, exp: inList(EXP, pr.exp) ? pr.exp : null, goals: (pr.goals || []).filter((g) => inList(GOALS, g)).slice(0, GOALS.length), mins: inList(MINS, pr.mins) ? pr.mins : null };
    P.profile = pr; applyDefaults(pr); ctx.save();
    if (enabled && uid()) {
      const row = { user_id: uid(), age_bracket: pr.age, experience: pr.exp, goals: pr.goals, minutes_per_day: pr.mins, updated_at: new Date().toISOString() };
      if (consent && consent.at) { row.consent_at = consent.at; row.parent_email = consent.emailOptIn && consent.email ? consent.email : null; }
      await api("/rest/v1/profiles?on_conflict=user_id", { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=representation" }, body: JSON.stringify(row) }).then((r) => { st.profile = r && r[0]; }).catch(fail);
    }
  }
  /** Where a new learner should start, based on their answers. */
  function startRoute(pr = P.profile) {
    if (!pr) return "#home";
    if (isKid(pr)) return "#kids";
    if (pr.exp === "new" || pr.exp === "rules" || (pr.goals || []).includes("rules")) return "#learn";
    if ((pr.goals || []).includes("tactics") || (pr.goals || []).includes("rating")) return "#skills";
    return "#home";
  }

  // ---- 6. UI
  function chip() {
    if (!enabled) return "";
    const s = st.session;
    if (!s) return `<a href="#account" class="authchip out" title="Sign in to sync progress across devices">${st.status === "signing-in" ? "Signing in…" : "Sign in"}</a>`;
    const u = s.user || {};
    const ini = esc(((u.name || u.email || "?").trim()[0] || "?").toUpperCase());
    const dot = { synced: "ok", syncing: "busy", error: "bad", offline: "off" }[st.status] || "";
    const tip = { synced: "Progress synced", syncing: "Syncing…", error: "Sync problem — open Account", offline: "Offline — will sync when you're back" }[st.status] || "Signed in";
    return `<a href="#account" class="authchip in" title="${tip}">${safeAvatar(u.avatar) ? `<img src="${esc(safeAvatar(u.avatar))}" alt="" referrerpolicy="no-referrer">` : `<span class="ini">${ini}</span>`}<i class="sdot ${dot}"></i></a>`;
  }
  function paintChip() { const el = document.querySelector(".authchip"); if (el) el.outerHTML = chip(); }

  function chooser(name, opts, val, multi) {
    return `<div class="aopts" data-name="${name}" ${multi ? 'data-multi="1"' : ""}>${opts.map(([v, l]) => `<button type="button" class="aopt ${(multi ? (val || []).includes(v) : val == v) ? "on" : ""}" data-v="${v}">${esc(l)}</button>`).join("")}</div>`;
  }
  function questionsHTML(pr, signedIn) {
    pr = pr || {};
    return `<div class="aq"><h3>How old are you?</h3><p class="muted">Just an age range, so lessons use the right words. We never ask for a birthday.</p>${chooser("age", AGE, pr.age)}</div>
      <div class="aq"><h3>How much chess have you played?</h3>${chooser("exp", EXP, pr.exp)}</div>
      <div class="aq"><h3>What do you want to get better at?</h3><p class="muted">Pick as many as you like.</p>${chooser("goals", GOALS, pr.goals, true)}</div>
      <div class="aq"><h3>How much time a day?</h3>${chooser("mins", MINS, pr.mins)}</div>
      <div class="akidnote" ${isKid(pr) ? "" : "hidden"}>👋 ${signedIn ? "Under 13? Next, we'll ask a grown-up to say it's OK. We only keep your age range and your chess progress." : "Under 13? Please ask a grown-up before signing in. You can always play without an account."} We'll start you in the <b>Kids</b> tab.</div>`;
  }
  function bindQuestions(root, pr, onDone, doneLabel) {
    const ans = Object.assign({ goals: [] }, pr || {});
    root.querySelectorAll(".aopts").forEach((g) => g.addEventListener("click", (e) => {
      const b = e.target.closest(".aopt"); if (!b) return;
      const name = g.dataset.name; let v = b.dataset.v; if (name === "mins") v = +v;
      if (g.dataset.multi) { const a = new Set(ans[name] || []); a.has(v) ? a.delete(v) : a.add(v); ans[name] = [...a]; b.classList.toggle("on"); }
      else { ans[name] = v; g.querySelectorAll(".aopt").forEach((x) => x.classList.toggle("on", x === b)); }
      const note = root.querySelector(".akidnote"); if (note) note.hidden = !isKid(ans);
      const go = root.querySelector("#asave"); if (go) go.disabled = !(ans.age && ans.exp);
    }));
    const go = root.querySelector("#asave");
    if (go) { go.disabled = !(ans.age && ans.exp); go.textContent = doneLabel; go.onclick = () => onDone(ans); }
  }

  function view(h) {
    const sub = h && h[1];
    const s = st.session, u = (s && s.user) || {};
    let body;
    if (sub === "welcome" || st.editing) {
      const first = sub === "welcome";
      body = `<section class="acard awel">
        ${first ? `<h1>Welcome${u.name ? ", " + esc(u.name.split(" ")[0]) : ""}! 🎉</h1><p class="lead">Four quick taps and we'll set up your path. You can change these anytime.</p>` : `<h1>Your learning profile</h1>`}
        ${questionsHTML(P.profile, !!s)}
        <div class="row"><button class="btn pri big" id="asave">Save</button>${first ? `<button class="btn ghost" id="askip">Skip for now</button>` : `<button class="btn ghost" id="acancel">Cancel</button>`}</div></section>`;
    } else if (!enabled) {
      body = `<section class="acard"><h1>Your account</h1><p class="lead">Sign-in isn't switched on for this copy of Opening Lab yet. Everything still works: your progress is saved on this device.</p>
        ${personalizeCard()}</section>`;
    } else if (!s && st.status === "signing-in") {
      body = `<section class="acard"><h1>Signing you in…</h1><p class="lead">One moment while we finish signing in with Google.</p></section>`;
    } else if (!s) {
      body = `<section class="acard"><h1>Keep your progress everywhere</h1>
        <p class="lead">Accounts are optional. Sign in with Google and your lessons, openings, puzzles and streaks follow you between your phone, iPad and computer.</p>
        <ul class="aben"><li>☁️ <b>Sync across devices.</b> Start on the laptop, keep going on the phone.</li><li>🛟 <b>Never lose progress.</b> Clearing the browser won't wipe it.</li><li>🎯 <b>A path that fits you.</b> Tell us your age range and goals and we'll suggest where to start.</li></ul>
        ${st.err ? `<p class="aerr">${esc(st.err)}</p>` : ""}
        <button class="btn gbtn big" id="agoogle"><svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>Sign in with Google</button>
        <p class="muted small">Under 13? Ask a grown-up first. No account is needed to use anything on the site.</p>
        ${personalizeCard()}</section>`;
    } else {
      const pr = P.profile;
      const lab = (arr, v) => (arr.find((x) => x[0] == v) || [, "—"])[1];
      const syncTxt = { synced: `Synced ${st.lastSync ? ago(st.lastSync) : ""}`, syncing: "Syncing…", error: "Sync problem: " + esc(st.err), offline: "Offline. Changes will sync when you're back online." }[st.status] || "Signed in";
      body = `<section class="acard">
        <div class="ahead">${safeAvatar(u.avatar) ? `<img class="aav" src="${esc(safeAvatar(u.avatar))}" alt="" referrerpolicy="no-referrer">` : `<span class="aav ini">${esc(((u.name || u.email || "?")[0] || "?").toUpperCase())}</span>`}
          <div><h1>${esc(u.name || "Signed in")}</h1><div class="muted">${esc(u.email || "")}</div></div></div>
        <div class="async ${st.status}"><i class="sdot ${({ synced: "ok", syncing: "busy", error: "bad", offline: "off" })[st.status] || ""}"></i>${syncTxt}<button class="btn" id="anow">Sync now</button></div>
        <h2>Learning profile</h2>
        ${pr ? `<div class="aprof"><div><span>Age</span><b>${lab(AGE, pr.age)}</b></div><div><span>Experience</span><b>${lab(EXP, pr.exp)}</b></div><div><span>Goals</span><b>${(pr.goals || []).map((g) => lab(GOALS, g)).join(", ") || "—"}</b></div><div><span>Time a day</span><b>${lab(MINS, pr.mins)}</b></div></div>
          <div class="row"><button class="btn" id="aedit">Edit answers</button><a class="btn pri" href="${startRoute(pr)}">Go to my suggested start →</a></div>` : `<div class="row"><button class="btn pri" id="aedit">Set up my learning profile</button></div>`}
        ${st.profile && st.profile.consent_at ? `<p class="muted small">Parent permission given ${esc(new Date(st.profile.consent_at).toLocaleDateString())}${st.profile.parent_email ? ". Progress emails (when we add them) go to " + esc(st.profile.parent_email) : ""}. <a href="#parents">For parents</a></p>` : ""}
        <h2>Account</h2>
        <div class="row"><button class="btn" id="aout">Sign out</button>
          ${st.confirmDel ? `<span class="adel">Delete your account and all synced progress? This can't be undone.</span><button class="btn danger" id="adelyes">Yes, delete</button><button class="btn danger ghost" id="adelall">Delete and clear this device too</button><button class="btn ghost" id="adelno">Cancel</button>` : `<button class="btn ghost danger" id="adel">Delete my data</button>`}</div>
        <p class="muted small">We store your progress plus the four profile answers above (an age range, never a birthday). Nothing is shared or sold. <a href="#privacy">Privacy</a> · <a href="#terms">Terms</a></p></section>`;
    }
    ctx.app.innerHTML = ctx.header("account") + `<main class="authv">${body}</main>`;
    ctx.bindHeader();
    const $ = (id) => document.getElementById(id);
    if ($("agoogle")) $("agoogle").onclick = signIn;
    if ($("aout")) $("aout").onclick = signOut;
    if ($("anow")) $("anow").onclick = () => sync().then(loadProfile).then(() => { ctx.toast("Synced.", "good"); view(h); }).catch((e) => { fail(e); view(h); });
    if ($("aedit")) $("aedit").onclick = () => { st.editing = true; view(h); };
    if ($("acancel")) $("acancel").onclick = () => { st.editing = false; view(h); };
    if ($("askip")) $("askip").onclick = () => { location.hash = "#home"; };
    if ($("adel")) $("adel").onclick = () => { st.confirmDel = true; view(h); };
    if ($("adelno")) $("adelno").onclick = () => { st.confirmDel = false; view(h); };
    if ($("adelyes")) $("adelyes").onclick = () => { st.confirmDel = false; deleteData(false); };
    if ($("adelall")) $("adelall").onclick = () => { st.confirmDel = false; deleteData(true); };
    if ($("apers")) $("apers").onclick = () => { st.editing = true; view(h); };
    const form = document.querySelector(".awel");
    if (form) bindQuestions(form, P.profile, async (ans) => {
      const first = sub === "welcome";
      if (needsConsent(ans) && ctx.legal) {
        form.innerHTML = ctx.legal.parentConsentHTML(); window.scrollTo(0, 0);
        ctx.legal.bindParentConsent(form, async (c) => {
          st.editing = false;
          if (!c) { // no consent: keep the answers on this device only and remove the account
            P.profile = ans; applyDefaults(ans); ctx.save();
            await deleteData(false, "No account for now. Progress stays on this device.");
            location.hash = startRoute(ans); return;
          }
          await saveProfile(ans, c);
          ctx.toast("Thanks! All set.", "good"); location.hash = startRoute(ans);
        });
        return;
      }
      st.editing = false;
      await saveProfile(ans);
      if (first) { ctx.toast("All set! Here's a good place to start.", "good"); location.hash = startRoute(ans); }
      else view(["account"]);
    }, sub === "welcome" ? "Start learning →" : "Save");
  }
  function personalizeCard() {
    return `<div class="apers"><b>Personalize without an account</b><p class="muted">${P.profile ? "Your answers are saved on this device." : "Answer four quick questions and we'll suggest where to start."}</p><button class="btn" id="apers">${P.profile ? "Edit my answers" : "Personalize"}</button>${P.profile ? ` <a class="btn pri" href="${startRoute()}">My suggested start →</a>` : ""}</div>`;
  }
  function ago(t) { const s = Math.round((Date.now() - t) / 1000); return s < 60 ? "just now" : s < 3600 ? Math.round(s / 60) + " min ago" : Math.round(s / 3600) + " h ago"; }

  install();
  if (enabled && (st.session || st.pendingExchange)) setTimeout(boot, 0);

  return {
    view, chip, install, signIn, signOut,
    enabled: () => enabled,
    user: () => (st.session && st.session.user) || null,
    profile: () => P.profile,
    isKid: () => isKid(), isExperienced: () => isExperienced(), startRoute: () => startRoute(),
    syncNow: () => sync(),
    status: () => st.status,
    stats() { return { signedIn: !!uid(), status: st.status, lastSync: st.lastSync }; },
    award() {}, onProgress() {},
  };
}
