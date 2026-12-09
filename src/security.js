// Opening Lab: small security helpers shared by modules (owned by the security agent).
//
// - sanitizeState(): validate/clean progress data that came from somewhere we don't fully control (the Supabase row,
//   a pasted "progress code", or localStorage written by an older build) BEFORE it is merged into the live P object.
//   It removes prototype-pollution keys, non-finite numbers and functions, caps depth/size/string length, and strips
//   HTML-significant characters from strings so a tampered value can't break out of a template even where a module
//   forgot esc(). Progress data is ids, dates, SANs, FENs and counters, none of which contain these characters.
// - safeAvatar() / safeUrl(): allow-list URLs before they go into src/href attributes.
// - installImgFallback(): replaces inline onerror="" handlers (blocked by the Content-Security-Policy) with
//   data-fb / data-fb-hide attributes handled by one capture-phase listener.

const BAD_KEYS = new Set(["__proto__", "constructor", "prototype"]);
const BAD_CHARS = /[<>"`\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g;

/**
 * Deep-clean a JSON-like value. Returns a fresh plain structure (never shares references with the input).
 * Limits: depth 24, 300k nodes, strings 4k chars, keys 200 chars. Over-limit subtrees are dropped (undefined).
 */
export function sanitizeState(v, opts = {}) {
  const maxDepth = opts.maxDepth || 24, maxStr = opts.maxStr || 4000;
  let budget = opts.maxNodes || 300000;
  function walk(x, d) {
    if (--budget < 0 || d > maxDepth) return undefined;
    if (x === null) return null;
    switch (typeof x) {
      case "string": return (x.length > maxStr ? x.slice(0, maxStr) : x).replace(BAD_CHARS, "");
      case "number": return Number.isFinite(x) ? x : 0;
      case "boolean": return x;
      case "object": {
        if (Array.isArray(x)) {
          const out = [];
          for (const e of x) { const c = walk(e, d + 1); if (c !== undefined) out.push(c); }
          return out;
        }
        const out = {};
        for (const k of Object.keys(x)) {
          if (BAD_KEYS.has(k) || k.length > 200) continue;
          const c = walk(x[k], d + 1);
          if (c !== undefined) out[k] = c;
        }
        return out;
      }
      default: return undefined; // functions, symbols, bigint, undefined
    }
  }
  return walk(v, 0);
}

/** Top-level progress object check: plain object, sane key names. Returns a cleaned object or null. */
export function sanitizeProgress(v, opts) {
  if (!v || typeof v !== "object" || Array.isArray(v)) return null;
  const c = sanitizeState(v, opts);
  if (!c || typeof c !== "object" || Array.isArray(c)) return null;
  for (const k of Object.keys(c)) if (!/^[A-Za-z_][A-Za-z0-9_]{0,40}$/.test(k)) delete c[k];
  return c;
}

/** Google profile photos only (https, *.googleusercontent.com). Anything else -> "" (fall back to the initial). */
export function safeAvatar(u) {
  try {
    const x = new URL(String(u || ""));
    return x.protocol === "https:" && /(^|\.)googleusercontent\.com$/.test(x.hostname) ? x.href : "";
  } catch (e) { return ""; }
}

/** https URL whose host is one of `hosts` (exact or subdomain). Anything else -> "". */
export function safeUrl(u, hosts) {
  try {
    const x = new URL(String(u || ""));
    if (x.protocol !== "https:") return "";
    return hosts.some((h) => x.hostname === h || x.hostname.endsWith("." + h)) ? x.href : "";
  } catch (e) { return ""; }
}

export const isUuid = (s) => typeof s === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s);

/** Same-page route fragment like "#op-italian-learn-n12". Anything else -> fallback. */
export function safeRoute(h, fallback = "#home") { return typeof h === "string" && /^#[A-Za-z0-9_-]{0,100}$/.test(h) ? h : fallback; }

/** <img data-fb="chars/x.webp"> swaps to the fallback once on error; <img data-fb-hide="button"> hides closest(sel). */
export function installImgFallback() {
  if (typeof document === "undefined" || installImgFallback.done) return;
  installImgFallback.done = true;
  document.addEventListener("error", (e) => {
    const t = e.target;
    if (!t || t.tagName !== "IMG") return;
    const fb = t.getAttribute("data-fb");
    if (fb) { t.removeAttribute("data-fb"); if (/^[\w./-]+$/.test(fb)) t.src = fb; return; }
    const hide = t.getAttribute("data-fb-hide");
    if (hide) { const el = t.closest(hide); if (el) el.style.display = "none"; }
  }, true);
}
