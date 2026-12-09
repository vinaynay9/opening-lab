// Skills: concept mastery with tiered Lichess puzzles (CC0), adaptive levels,
// spaced review, interleaved practice and engine-shown refutations.
import { Chess } from "chess.js";
import { Board, playSound } from "./board.js";
import { whyNot } from "./why.js";
import { explainMove, FACT_ICON } from "./analyze.js";
import { engine } from "./engine.js";
import { CONCEPTS, GROUPS, LEVELS, BY_KEY, SUB_NAMES } from "./mastery-data.js";

const BOX = [1, 3, 7, 16, 35].map((d) => d * 86400000); // review intervals for mastered concepts
const WIN = 5;            // level-up window
const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
const PNAME = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };
const SIDE = { w: "White", b: "Black" };

// Map My Games skill tags → concepts (for deep links from the games review)
const SKILL_MAP = {
  hang: ["hangingPiece", "trappedPiece"], threat: ["defensiveMove", "hangingPiece"], tactic: ["fork", "pin", "skewer", "discoveredAttack", "deflection"],
  mate: ["mateIn1", "backRankMate", "mateIn2"], kingsafety: ["exposedKing", "defensiveMove", "attackingF2F7"], opening: ["attackingF2F7", "hangingPiece"],
  endgame: ["pawnEndgame", "rookEndgame", "promotion"], conversion: ["promotion", "quietMove", "zugzwang"], plan: ["quietMove", "zugzwang"],
};

export function makeMastery(ctx) {
  const { P, save, esc } = ctx;
  const M = (P.mastery = P.mastery || {});
  M.c = M.c || {}; M.intro = M.intro || {}; M.daily = M.daily || {};
  // Puzzle data is split per concept (data/pz/<concept>.json, ~32KB each) and fetched lazily,
  // kept in memory, and stored in the Cache API (when available) so revisits work offline.
  const DATA = {}, inflight = {};
  const CACHE = "ol-pz-v2";
  let cacheSwept = false;
  let sess = 0;            // bumps on every view; async callbacks compare against it
  const sessionSeen = new Set();

  function cs(k) {
    const c = (M.c[k] = M.c[k] || {});
    c.lvl = c.lvl || 0; c.hist = c.hist || []; c.cleared = c.cleared || [false, false, false, false, false];
    c.att = c.att || 0; c.ok = c.ok || 0; c.first = c.first || 0; c.seen = c.seen || {}; c.sub = c.sub || {}; c.recent = c.recent || [];
    return c;
  }
  const peek = (k) => M.c[k];
  function fetchConcept(k) {
    if (DATA[k]) return Promise.resolve(DATA[k]);
    if (inflight[k]) return inflight[k];
    const url = `data/pz/${k}.json`;
    const net = () => fetch(url).then((r) => { if (!r.ok) throw new Error("HTTP " + r.status); return r; });
    let p;
    if (typeof caches !== "undefined" && caches.open) {
      p = caches.open(CACHE).then((c) => {
        if (!cacheSwept) { cacheSwept = true; caches.keys().then((ks) => ks.filter((x) => x.startsWith("ol-pz-") && x !== CACHE).forEach((x) => caches.delete(x))).catch(() => {}); }
        return c.match(url).then((hit) => hit || net().then((r) => { c.put(url, r.clone()).catch(() => {}); return r; }));
      }).catch(net);
    } else p = net();
    inflight[k] = p.then((r) => r.json()).then((d) => { DATA[k] = d; delete inflight[k]; return d; })
      .catch((e) => { delete inflight[k]; throw e; });
    return inflight[k];
  }
  function load(keys) { return Promise.all([...new Set(keys)].filter((k) => BY_KEY[k]).map(fetchConcept)); }
  // warm the cache for the next likely concepts when the browser is idle
  function prefetch(keys) { const go = () => keys.forEach((k) => fetchConcept(k).catch(() => {})); (window.requestIdleCallback || ((f) => setTimeout(f, 1500)))(go); }

  // ───────────── skill model
  function mastered(k) { const c = peek(k); return !!(c && c.cleared[4]); }
  function started(k) { const c = peek(k); return !!(c && c.att > 0); }
  function pct(k) {
    const c = peek(k); if (!c) return 0;
    const done = c.cleared.filter(Boolean).length;
    if (done >= 5) return 100;
    const win = c.hist.slice(-WIN), good = win.filter((x) => x >= 1).length;
    return Math.round(((done + Math.min(1, good / 4) * 0.85) / 5) * 100);
  }
  function acc(k) { const c = peek(k); if (!c || !c.recent.length) return null; return Math.round((c.recent.filter((x) => x >= 1).length / c.recent.length) * 100); }
  function due(k) { const c = peek(k); return !!(c && c.cleared[4] && c.due && c.due <= Date.now()); }
  function dueList() { return CONCEPTS.filter((c) => due(c.k)).map((c) => c.k); }
  function status(k) {
    if (due(k)) return { t: "Review due", cls: "due" };
    if (mastered(k)) return { t: "Mastered", cls: "mast" };
    if (started(k)) return { t: `Level ${peek(k).lvl + 1}`, cls: "lrn" };
    return { t: "New", cls: "new" };
  }
  function nextRecommended() {
    const inProg = CONCEPTS.filter((c) => started(c.k) && !mastered(c.k)).sort((a, b) => pct(b.k) - pct(a.k));
    if (inProg.length) return inProg[0].k;
    for (const g of GROUPS) for (const c of CONCEPTS.filter((x) => x.g === g.id)) if (!mastered(c.k)) return c.k;
    return CONCEPTS[0].k;
  }
  function need(k) {
    const c = peek(k); if (!c || !c.att) return 0;
    let s = 0;
    if (due(k)) s += 1000;
    const a = acc(k); if (a != null) s += (100 - a) * 2;
    if (!mastered(k)) s += (5 - c.lvl) * 10;
    s += c.hist.slice(-3).filter((x) => x === 0).length * 25;
    return s;
  }
  function weakConcepts() {
    return CONCEPTS.filter((c) => started(c.k)).map((c) => {
      const a = acc(c.k), cc = peek(c.k);
      const reason = due(c.k) ? "Review due" : a != null && a < 60 ? `${a}% recent accuracy` : mastered(c.k) ? "Mastered" : `Level ${cc.lvl + 1} of 5`;
      return { k: c.k, name: c.name, lvl: cc.lvl, acc: a, need: need(c.k), reason };
    }).sort((a, b) => b.need - a.need);
  }
  function overall() { return Math.round(CONCEPTS.reduce((s, c) => s + pct(c.k), 0) / CONCEPTS.length); }

  // record result: 2 = first try, no hint · 1 = solved after a miss or with hint · 0 = failed (answer shown)
  function record(k, lvl, score, id, subs) {
    const c = cs(k);
    c.att++; if (score >= 1) c.ok++; if (score === 2) c.first++;
    c.recent.push(score); if (c.recent.length > 20) c.recent.shift();
    c.seen[id] = Date.now();
    for (const s of subs || []) { const v = (c.sub[s] = c.sub[s] || [0, 0]); v[1]++; if (score >= 1) v[0]++; }
    const ev = { levelUp: false, levelDown: false, mastered: false, review: false };
    if (lvl === c.lvl && !c.reviewing) {
      c.hist.push(score); c.hid = (c.hid || []).concat(id).slice(-WIN);
      const win = c.hist.slice(-WIN);
      // advance: >= 80% solved over the window AND >= 3 first-try solves on distinct positions
      const firstIds = new Set(c.hid.filter((_, i) => win[win.length - c.hid.length + i] === 2));
      if (win.length >= WIN && win.filter((x) => x >= 1).length >= 4 && win.filter((x) => x === 2).length >= 3 && firstIds.size >= 2) {
        c.cleared[c.lvl] = true; ev.levelUp = true;
        if (c.lvl === 4) { ev.mastered = true; c.box = 0; c.due = Date.now() + BOX[0]; }
        else c.lvl++;
        c.hist = []; c.hid = [];
      } else if (c.lvl > 0 && win.length >= 3 && c.hist.slice(-3).every((x) => x === 0)) {
        c.lvl--; c.hist = []; c.hid = []; ev.levelDown = true;
      }
    }
    if (c.reviewing) {
      ev.review = true;
      if (score >= 1) { c.box = Math.min(4, (c.box || 0) + (score === 2 ? 1 : 0)); c.due = Date.now() + BOX[c.box]; }
      else { c.box = 0; c.due = Date.now() + 600000; }
      c.reviewing = false;
    }
    const today = new Date().toISOString().slice(0, 10);
    M.daily[today] = (M.daily[today] || 0) + 1;
    save();
    try {
      const mo = ctx.motivation;
      if (mo && mo.onProgress) {
        mo.onProgress("mastery", { key: k, concept: k, firstTry: score === 2, solved: score >= 1, level: lvl + 1, review: ev.review });
        if (ev.levelUp) mo.onProgress("masteryLevel", { key: k, concept: k, level: lvl + 1, mastered: ev.mastered, name: ev.mastered ? `${BY_KEY[k].name} mastered` : `${BY_KEY[k].name}: level ${lvl + 2}` });
      }
    } catch (e) {}
    return ev;
  }

  // ───────────── puzzle selection
  function pool(k, lvl) { return ((DATA && DATA[k]) || []).filter((p) => p[5] === lvl); }
  function pick(k, lvl) {
    let ps = pool(k, lvl);
    if (!ps.length) { for (let d = 1; d < 5 && !ps.length; d++) ps = pool(k, lvl - d).length ? pool(k, lvl - d) : pool(k, lvl + d); }
    if (!ps.length) return null;
    const c = cs(k);
    let fresh = ps.filter((p) => !sessionSeen.has(p[0]) && !c.seen[p[0]]);
    if (!fresh.length) fresh = ps.filter((p) => !sessionSeen.has(p[0])).sort((a, b) => (c.seen[a[0]] || 0) - (c.seen[b[0]] || 0)).slice(0, 12);
    if (!fresh.length) fresh = ps;
    // level 1: favour the emptiest boards (simplest first)
    if (lvl === 0) fresh = fresh.slice().sort((a, b) => a[4] - b[4]).slice(0, Math.max(6, Math.ceil(fresh.length / 3)));
    // same idea, different form: prefer a variant (e.g. "queen pinned to the king") the student
    // has been missing, so it keeps coming back in new positions until it's solid
    const weakSubs = Object.entries(c.sub).filter(([s, v]) => v[1] >= 1 && v[0] / v[1] < 0.75).map(([s]) => s);
    let p = null;
    if (weakSubs.length && Math.random() < 0.6) {
      const sample = fresh.slice().sort(() => Math.random() - 0.5).slice(0, 10);
      p = sample.find((x) => { const t = toPuzzle(k, x); return subTags(t, fenAfterU(t.fen, [t.mv[0]]), t.mv.slice(1)).some((s) => weakSubs.includes(s)); }) || null;
    }
    if (!p) p = fresh[Math.floor(Math.random() * fresh.length)];
    sessionSeen.add(p[0]);
    return toPuzzle(k, p);
  }
  function fenAfterU(fen, us) { const c = new Chess(fen); us.forEach((u) => c.move(uciObj(u))); return c.fen(); }
  // a concept joins mixed practice only after its blocked introduction (design rule 3)
  function mixable(k) { const c = peek(k); return !!(c && (c.att >= 5 || c.cleared[0])); }
  function toPuzzle(k, p) {
    const [id, fen, moves, rating, pieces, band] = p;
    const mv = moves.split(" ");
    const c0 = new Chess(fen);
    return { k, id, fen, mv, rating, pieces, band, solver: c0.turn() === "w" ? "b" : "w", url: `https://lichess.org/training/${id}` };
  }
  function mixQueue(n = 10) {
    const q = [];
    for (const k of dueList()) q.push({ k, review: true });
    const learned = CONCEPTS.filter((c) => mixable(c.k)).map((c) => c.k);
    if (learned.length < 2) return q;
    const w = learned.map((k) => ({ k, w: 1 + need(k) / 50 + (mastered(k) ? 0.3 : 1) }));
    let last = q.length ? q[q.length - 1].k : null, guard = 0;
    while (q.length < n && guard++ < 200) {
      const tot = w.reduce((s, x) => s + x.w, 0); let r = Math.random() * tot, ch = w[0].k;
      for (const x of w) { r -= x.w; if (r <= 0) { ch = x.k; break; } }
      if (ch === last && learned.length > 1) continue;
      q.push({ k: ch }); last = ch;
    }
    return q;
  }

  // ───────────── sub-concept detection (after the student's first move)
  function board8(ch) { const g = {}; for (const row of ch.board()) for (const p of row) if (p) g[p.square] = p; return g; }
  const FILES = "abcdefgh";
  function ray(g, sq, dx, dy) {
    const out = []; let f = FILES.indexOf(sq[0]) + dx, r = +sq[1] + dy;
    while (f >= 0 && f < 8 && r >= 1 && r <= 8) { const s = FILES[f] + r; if (g[s]) { out.push(g[s]); if (out.length === 2) break; } f += dx; r += dy; }
    return out;
  }
  const DIRS = { b: [[1, 1], [1, -1], [-1, 1], [-1, -1]], r: [[1, 0], [-1, 0], [0, 1], [0, -1]] };
  DIRS.q = DIRS.b.concat(DIRS.r);
  function pinsBy(ch, me) {
    const g = board8(ch), out = [];
    for (const s in g) {
      const p = g[s]; if (p.color !== me || !DIRS[p.type]) continue;
      for (const [dx, dy] of DIRS[p.type]) {
        const [x, y] = ray(g, s, dx, dy);
        if (x && y && x.color !== me && y.color !== me && x.type !== "k" && (y.type === "k" || VAL[y.type] > VAL[x.type])) out.push({ by: s, x, y });
      }
    }
    return out;
  }
  function subTags(pz, fenStart, uciMoves) {
    const tags = [];
    try {
      const me = pz.solver, op = me === "w" ? "b" : "w";
      const ch = new Chess(fenStart);
      const u = uciMoves[0];
      const m = ch.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
      if (pz.k === "pin") {
        const before = pinsBy(new Chess(fenStart), me).map((x) => x.x.square + x.y.square);
        const after = pinsBy(ch, me);
        const fresh = after.filter((x) => !before.includes(x.x.square + x.y.square));
        if (fresh.length) {
          const p = fresh[0];
          if (p.y.type === "k") tags.push(p.x.type === "q" ? "pin-queen-king" : "pin-king");
          else if (p.y.type === "q") tags.push("pin-queen");
        } else if (before.length) tags.push("pin-exploit");
      }
      if (pz.k === "fork") {
        const g = board8(ch);
        const targets = Object.values(g).filter((p) => p.color === op && (ch.attackers(p.square, me) || []).includes(m.to) && (p.type === "k" || VAL[p.type] >= VAL[m.piece] || !(ch.attackers(p.square, op) || []).length));
        if (targets.length >= 2) {
          tags.push("fork-" + m.piece);
          if (targets.some((t) => t.type === "k") && targets.some((t) => t.type === "q")) tags.push("fork-royal");
        }
      }
      if (pz.k === "skewer" && DIRS[m.piece]) {
        const g = board8(ch);
        for (const [dx, dy] of DIRS[m.piece]) {
          const [x, y] = ray(g, m.to, dx, dy);
          if (x && y && x.color === op && y.color === op && (x.type === "k" || VAL[x.type] > VAL[y.type])) { tags.push(x.type === "k" ? "skewer-check" : x.type === "q" ? "skewer-q" : "skewer"); break; }
        }
      }
      if (ch.inCheck()) {
        const k = Object.values(board8(ch)).find((p) => p.type === "k" && p.color === op);
        const checkers = k ? ch.attackers(k.square, me) || [] : [];
        if (checkers.length && !checkers.includes(m.to)) tags.push("disc-check");
      }
      // mating piece (last solver move)
      const all = new Chess(fenStart); let lastP = null;
      uciMoves.forEach((x, i) => { const mm = all.move({ from: x.slice(0, 2), to: x.slice(2, 4), promotion: x[4] }); if (i % 2 === 0) lastP = mm.piece; });
      if (all.isCheckmate() && lastP) tags.push("mate-" + lastP);
    } catch (e) {}
    return tags.filter((t) => SUB_NAMES[t]);
  }

  // ───────────── shared helpers
  const evalWords = (cp) => {
    if (cp >= 9000) return "you'd have a forced mate";
    if (cp <= -9000) return "you'd get checkmated";
    if (cp > 300) return "you'd still be clearly winning, but less than with the best move";
    if (cp > 120) return "you'd keep only a small edge";
    if (cp > -120) return "the position would be about equal: the win is gone";
    if (cp > -300) return "you'd be worse";
    return "you'd be losing";
  };
  const uciObj = (u) => ({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
  function sanOf(fen, u) { try { return new Chess(fen).move(uciObj(u)).san; } catch (e) { return ""; } }
  function factsHTML(fen, san, viewer, n = 2) {
    const fs = explainMove(fen, san, null, viewer).slice(0, n);
    return fs.length ? `<div class="facts">${fs.map((f) => `<div class="fact k-${f.k}"><i>${FACT_ICON[f.k] || "·"}</i><span>${esc(f.t)}</span></div>`).join("")}</div>` : "";
  }
  function pips(c) { return `<span class="mx-pips">${[0, 1, 2, 3, 4].map((i) => `<i class="${c && c.cleared[i] ? "on" : c && c.lvl === i && !c.cleared[4] ? "cur" : ""}"></i>`).join("")}</span>`; }
  function bar(p) { return `<span class="mx-bar"><i style="width:${p}%"></i></span>`; }
  function shell(inner) { ctx.app.innerHTML = ctx.header("skills") + `<main class="mx">${inner}</main>`; ctx.bindHeader(); window.scrollTo(0, 0); }
  function loadingView(then, keys) {
    const my = sess;
    if (keys.every((k) => DATA[k])) return then();
    shell(`<div class="mx-load"><div class="spin"></div><p>Loading puzzles…</p></div>`);
    load(keys).then(() => { if (my === sess) then(); }).catch(() => {
      if (my !== sess) return;
      shell(`<div class="mx-load"><h2>Couldn't load the puzzles</h2><p class="muted">Check your connection and try again. Puzzles are downloaded per skill the first time you open it, then kept on this device.</p><button class="btn pri" id="mxretry">Try again</button> <a class="btn" href="#skills">Back to skills</a></div>`);
      document.getElementById("mxretry").onclick = () => loadingView(then, keys);
    });
  }

  // ───────────── views
  function view(h) {
    sess++;
    ctx.setKey(null);
    for (const x of Object.values(M.c)) if (x) x.reviewing = false;
    try { engine().clearQueue(); } catch (e) {}
    const a = h[1], b = h[2];
    if (a === "mix") { const q = mixQueue(10); return loadingView(() => play({ mode: "mix", queue: q }), q.map((x) => x.k)); }
    if (a === "review") { const q = dueList().map((k) => ({ k, review: true })); return loadingView(() => play({ mode: "review", queue: q }), q.map((x) => x.k)); }
    if (a && Object.prototype.hasOwnProperty.call(BY_KEY, a)) {
      if (b === "play") return loadingView(() => play({ mode: "concept", k: a, lvl: h[3] != null && h[3] !== "" ? +h[3] : null }), [a]);
      if (b === "example") return loadingView(() => example(a), [a]);
      prefetch([a]);
      return conceptView(a);
    }
    prefetch([nextRecommended()]);
    return home();
  }

  function home() {
    const nm = CONCEPTS.filter((c) => mastered(c.k)).length, dl = dueList(), rec = nextRecommended();
    const weak = weakConcepts().filter((w) => w.need > 0 && !mastered(w.k) || due(w.k)).slice(0, 4);
    const learned = CONCEPTS.filter((c) => started(c.k)).length, mixN = CONCEPTS.filter((c) => mixable(c.k)).length;
    let html = `<section class="mx-hero">
      <div><div class="kicker">Skills</div><h1>Master every tactic, one level at a time</h1>
      <p>Each idea has 5 levels, from a handful of pieces up to crowded middlegames. You move up only after solving <b>4 of your last 5</b> (3 on the first try, in different positions). Miss three in a row and you drop back a level to rebuild. Earlier levels and mastered ideas keep coming back for spaced review so they stick.</p>
      <div class="stats"><span><b>${overall()}%</b> overall</span><span><b>${nm}</b>/${CONCEPTS.length} mastered</span><span><b>${learned}</b> started</span>${dl.length ? `<span class="mx-due"><b>${dl.length}</b> reviews due</span>` : ""}</div>
      <div class="cta">
        <a class="btn pri big" href="#skills-${rec}${started(rec) ? "-play" : ""}">${started(rec) ? "Continue" : "Start"}: ${esc(BY_KEY[rec].name)} →</a>
        ${mixN >= 2 ? `<a class="btn big" href="#skills-mix">🔀 Mixed training</a>` : ""}
        ${dl.length ? `<a class="btn big" href="#skills-review">🔁 Review (${dl.length})</a>` : ""}
      </div></div>
      <div class="mx-ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="bg"/><circle cx="60" cy="60" r="52" class="fg" style="stroke-dasharray:${(overall() / 100) * 326.7} 326.7"/></svg><div><b>${overall()}%</b><span>skill map</span></div></div>
    </section>`;
    if (weak.length) html += `<section class="mx-weak"><h3>Work on these next</h3><div class="mx-wl">${weak.map((w) => `<a href="#skills-${w.k}-play" class="mx-wi"><b>${esc(w.name)}</b><span>${esc(w.reason)}</span></a>`).join("")}</div></section>`;
    for (const g of GROUPS) {
      const cs_ = CONCEPTS.filter((c) => c.g === g.id);
      const gp = Math.round(cs_.reduce((s, c) => s + pct(c.k), 0) / cs_.length);
      html += `<section class="mx-group"><div class="mx-gh"><span class="mx-gi">${g.icon}</span><div><h2>${esc(g.name)}</h2><p class="muted">${esc(g.blurb)}</p></div><span class="mx-gp">${bar(gp)}<b>${gp}%</b></span></div>
        <div class="mx-grid">${cs_.map((c) => { const st = status(c.k), p = pct(c.k); return `<a class="mx-card ${st.cls}" href="#skills-${c.k}"><div class="mx-ct"><b>${esc(c.name)}</b><span class="mx-st ${st.cls}">${st.t}</span></div><p>${esc(c.short)}</p><div class="mx-cf">${pips(peek(c.k))}${bar(p)}</div></a>`; }).join("")}</div></section>`;
    }
    html += `<p class="muted mx-credit">Puzzles from the Lichess open puzzle database (public domain, CC0).</p>`;
    shell(html);
  }

  function conceptView(k) {
    const c = BY_KEY[k], st = peek(k), lvl = st ? st.lvl : 0;
    const a = acc(k);
    const subs = st ? Object.entries(st.sub).filter(([s]) => SUB_NAMES[s]).sort((x, y) => y[1][1] - x[1][1]) : [];
    const first = !M.intro[k];
    let html = `<div class="row"><a class="btn ghost" href="#skills">← All skills</a></div>
    <section class="mx-chero"><div><div class="kicker">${esc(GROUPS.find((g) => g.id === c.g).name)}</div><h1>${esc(c.name)}</h1><p class="mx-short">${esc(c.short)}</p>
      <div class="mx-spot"><b>How to spot it</b><ul>${c.spot.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>
      <div class="cta">
        ${first ? `<a class="btn pri big" href="#skills-${k}-example">▶ Watch a worked example</a><a class="btn big" href="#skills-${k}-play">Skip to level 1</a>`
          : mastered(k) ? `<a class="btn pri big" href="#skills-${k}-play">${due(k) ? "Review now" : "Keep practicing"}</a><a class="btn big" href="#skills-${k}-example">▶ Watch an example</a>`
          : `<a class="btn pri big" href="#skills-${k}-play">Continue level ${lvl + 1} →</a><a class="btn big" href="#skills-${k}-example">▶ Watch an example</a>`}
      </div></div>
      <div class="mx-cstat"><div><b>${pct(k)}%</b><span>mastery</span></div><div><b>${a == null ? "–" : a + "%"}</b><span>recent accuracy</span></div><div><b>${st ? st.att : 0}</b><span>puzzles</span></div></div>
    </section>
    <section class="mx-ladder">${LEVELS.map((L, i) => {
      const done = st && st.cleared[i], cur = (st ? st.lvl : 0) === i && !mastered(k), open = done || i <= lvl;
      const win = cur && st ? st.hist.slice(-WIN) : [];
      return `<div class="mx-step ${done ? "done" : ""} ${cur ? "cur" : ""} ${open ? "" : "lock"}"><div class="mx-sn">${done ? "✓" : L.n}</div><div class="mx-sb"><b>Level ${L.n}: ${L.name}</b><p>${L.desc}</p>${cur ? `<div class="mx-win">${[0, 1, 2, 3, 4].map((j) => `<i class="${win[j] === 2 ? "a" : win[j] === 1 ? "b" : win[j] === 0 ? "c" : ""}"></i>`).join("")}<span>Last ${WIN}: need 4 solved, 3 first-try</span></div>` : ""}</div>${open ? `<a class="btn" href="#skills-${k}-play-${i}">${done ? "Practice" : "Play"}</a>` : `<span class="muted">🔒</span>`}</div>`;
    }).join("")}</section>`;
    if (subs.length) html += `<section class="mx-subs"><h3>Your results by type</h3>${subs.map(([s, v]) => `<div class="mx-sub"><span>${esc(SUB_NAMES[s])}</span>${bar(Math.round((v[0] / v[1]) * 100))}<b>${v[0]}/${v[1]}</b></div>`).join("")}</section>`;
    shell(html);
  }

  // ───────────── worked example (concept intro), then faded guidance in the first puzzles
  function example(k) {
    const c = BY_KEY[k];
    const ps = pool(k, 0).slice().sort((a, b) => a[4] - b[4] || a[3] - b[3]);
    if (!ps.length) return conceptView(k);
    const pz = toPuzzle(k, ps[Math.floor(Math.random() * Math.min(4, ps.length))]);
    sessionSeen.add(pz.id);
    shell(`<div class="row"><a class="btn ghost" href="#skills-${k}">← ${esc(c.name)}</a><span class="muted">Worked example</span></div>
      <div class="opgrid mx-play"><div class="bcol"><div id="bd"></div></div><div class="pcol"><div class="pz mx-ex" id="mxp"></div></div></div>`);
    const bd = new Board(document.getElementById("bd"));
    const ch = new Chess(pz.fen); const steps = [];
    let fen = pz.fen;
    pz.mv.forEach((u, i) => { const before = fen; const m = ch.move(uciObj(u)); fen = ch.fen(); steps.push({ before, after: fen, m, mine: i % 2 === 1 }); });
    let i = -1; const my = sess;
    bd.set({ fen: pz.fen, orient: pz.solver, movable: null, arrows: [], marks: {}, last: null });
    const tip = c.spot[0];
    function render() {
      const s = steps[i];
      let body;
      if (i < 0) body = `<h3>${esc(c.name)}: watch how it works</h3><p class="prompt">${esc(c.short)}</p><p class="muted">You'll play <b>${SIDE[pz.solver]}</b>. First, your opponent makes a move.</p>`;
      else if (!s.mine) body = `<div class="pzk">Opponent</div><h3>${SIDE[s.m.color]} plays ${esc(s.m.san)}</h3>${i === 0 ? `<p class="prompt">Now it's your move. ${esc(tip)}</p>` : ""}${factsHTML(s.before, s.m.san, pz.solver, 1)}`;
      else body = `<div class="pzk">${i === 1 ? "The key move" : "Follow-up"}</div><h3>${esc(s.m.san)}${s.m.san.includes("#") ? " (checkmate)" : ""}</h3>${factsHTML(s.before, s.m.san, pz.solver, 3)}${i === 1 ? `<p class="mx-why">This is the ${esc(c.name.toLowerCase())} idea: ${esc(c.short)}</p>` : ""}`;
      const end = i >= steps.length - 1;
      document.getElementById("mxp").innerHTML = `${body}<div class="row">${end ? `<a class="btn pri" href="#skills-${k}-play" id="mxgo">Your turn: level 1 →</a>` : `<button class="btn pri" id="mxn">${i < 0 ? "Show the opponent's move" : "Next →"}</button>`}</div><div class="mx-exs">${steps.map((_, j) => `<i class="${j <= i ? "on" : ""}"></i>`).join("")}</div>`;
      const n = document.getElementById("mxn"); if (n) n.onclick = step;
      const g = document.getElementById("mxgo"); if (g) g.onclick = () => { M.intro[k] = 1; save(); };
      if (end) { M.intro[k] = 1; save(); }
    }
    function step() {
      if (my !== sess || i >= steps.length - 1) return;
      i++; const s = steps[i];
      bd.set({ fen: s.after, last: [s.m.from, s.m.to], anim: [{ from: s.m.from, to: s.m.to }], arrows: s.mine ? [{ from: s.m.from, to: s.m.to, color: "g", op: 0.55 }] : [], marks: s.mine ? { [s.m.to]: "good" } : {} });
      playSound(s.m.captured ? "capture" : "move");
      render();
    }
    ctx.setKey((e) => { if (e.key === "ArrowRight" || e.key === " ") step(); });
    render();
  }

  // ───────────── play loop
  function play(opt) {
    const my = sess;
    let queue = opt.queue || null;
    if ((opt.mode === "mix" || opt.mode === "review") && !queue.length) {
      shell(`<div class="mx-load"><h2>${opt.mode === "review" ? "No reviews due" : "Mixed training unlocks soon"}</h2><p class="muted">${opt.mode === "review" ? "Nice! Come back later; mastered skills return here on a schedule (1, 3, 7, 16, 35 days)." : "Practice at least two skills on their own first (5 puzzles each, or clear level 1). Mixing ideas is harder, and that's exactly why it makes them stick."}</p><a class="btn pri" href="#skills">Back to skills</a></div>`);
      return;
    }
    let qi = 0, count = 0, sessOk = 0;
    let k, lvl, pz, step, tries, hintUsed, solved, failed, busy, guided, subs, lowRev = false, forced = null, isRev = false;
    shell(`<div class="row"><a class="btn ghost" href="#skills${opt.k ? "-" + opt.k : ""}">← ${opt.k ? esc(BY_KEY[opt.k].name) : "All skills"}</a><span class="muted" id="mxsess"></span></div>
      <div class="opgrid mx-play"><div class="bcol"><div id="bd"></div><div class="mx-cap" id="mxcap"></div></div><div class="pcol"><div class="pz" id="mxp"></div></div></div><div id="mxov"></div>`);
    const bd = new Board(document.getElementById("bd"));

    function nextPuzzle() {
      if (my !== sess) return;
      if (queue) {
        if (qi >= queue.length) return sessionDone();
        const it = queue[qi++]; k = it.k;
        const c = cs(k);
        if (it.review) { c.reviewing = true; lvl = 4; } else lvl = mastered(k) ? 3 + Math.round(Math.random()) : c.lvl;
      } else {
        k = opt.k; const c = cs(k);
        lvl = opt.lvl != null ? Math.min(opt.lvl, c.lvl) : mastered(k) ? 4 : c.lvl;
        lowRev = false;
        if (due(k) && opt.lvl == null) c.reviewing = true;
        // spaced review of cleared levels: every 5th puzzle revisits an earlier level (doesn't touch the window)
        else if (opt.lvl == null && !mastered(k) && c.lvl > 0 && count % 5 === 4) { lvl = Math.floor(Math.random() * c.lvl); lowRev = true; }
      }
      pz = forced && DATA[k] ? (DATA[k].filter((r) => r[0] === forced).map((r) => toPuzzle(k, r))[0] || pick(k, lvl)) : pick(k, lvl); forced = null;
      if (!pz) { document.getElementById("mxp").innerHTML = `<p>No puzzles available for this level.</p>`; return; }
      const c = cs(k);
      // faded worked examples: the first puzzle at level 1 shows the piece to move, the second offers a pulsing hint
      guided = !queue && lvl === 0 && c.att === 0 ? 2 : !queue && lvl === 0 && c.att === 1 ? 1 : 0;
      step = 1; tries = 0; hintUsed = false; solved = false; failed = false; busy = true; isRev = !!c.reviewing;
      subs = subTags(pz, fenAfter(pz.fen, [pz.mv[0]]), pz.mv.slice(1));
      setCap("");
      bd.set({ fen: pz.fen, orient: pz.solver, movable: null, arrows: [], marks: {}, last: null, onMove });
      panel();
      setTimeout(() => {
        if (my !== sess) return;
        const m = applyU(pz.fen, pz.mv[0]);
        bd.set({ fen: m.fen, last: [m.m.from, m.m.to], anim: [{ from: m.m.from, to: m.m.to }], movable: pz.solver, marks: guided === 2 ? { [pz.mv[1].slice(0, 2)]: "hint" } : {} });
        playSound(m.m.captured ? "capture" : "move");
        busy = false; panel();
      }, 650);
    }
    function fenAfter(fen, us) { const c = new Chess(fen); us.forEach((u) => c.move(uciObj(u))); return c.fen(); }
    function applyU(fen, u) { const c = new Chess(fen); const m = c.move(uciObj(u)); return { fen: c.fen(), m }; }
    function curFen() { return fenAfter(pz.fen, pz.mv.slice(0, step)); }
    function setCap(t) { const el = document.getElementById("mxcap"); if (el) el.innerHTML = t; }

    function onMove(from, to, animate) {
      if (busy || solved || failed) return false;
      const fen = curFen(); const c = new Chess(fen);
      const piece = c.get(from);
      const promo = piece && piece.type === "p" && (to[1] === "8" || to[1] === "1") && c.moves({ square: from, verbose: true }).some((x) => x.to === to);
      if (promo) { askPromo(fen, from, to, animate); return true; }
      return doMove(fen, from, to, undefined, animate);
    }
    function askPromo(fen, from, to, animate) {
      busy = true;
      const ov = document.getElementById("mxov");
      ov.innerHTML = `<div class="mx-promo"><div><p>Promote to:</p>${["q", "r", "b", "n"].map((p) => `<button data-p="${p}" class="pc ${pz.solver}${p.toUpperCase()}" title="${{ q: "Queen", r: "Rook", b: "Bishop", n: "Knight" }[p]}" aria-label="${{ q: "Queen", r: "Rook", b: "Bishop", n: "Knight" }[p]}"></button>`).join("")}</div></div>`;
      ov.querySelectorAll("button").forEach((b) => (b.onclick = () => { ov.innerHTML = ""; busy = false; doMove(fen, from, to, b.dataset.p, animate); }));
    }
    function doMove(fen, from, to, promotion, animate) {
      const c = new Chess(fen); let m;
      try { m = c.move({ from, to, promotion: promotion || "q" }); } catch (e) { return false; }
      const want = pz.mv[step];
      const exact = m.from + m.to + (m.promotion || "") === want || (m.from + m.to === want.slice(0, 4) && !want[4] && !m.promotion);
      bd.set({ fen: c.fen(), last: [from, to], movable: null, anim: animate ? [{ from, to }] : null, marks: {} });
      playSound(m.captured ? "capture" : "move");
      // Any move that checkmates is correct (mate-in-1 puzzles often have several mating moves).
      if (exact || c.isCheckmate()) { good(m, fen, c, !exact); return true; }
      // On the final move, also accept a different move that forces mate at least as fast per the engine.
      // Nothing else counts: Lichess puzzles are built so the solution is the only winning move.
      const last = step >= pz.mv.length - 1;
      const wantMates = (() => { try { const x = new Chess(fen); x.move(uciObj(want)); return x.isCheckmate(); } catch (e) { return false; } })();
      if (last && !wantMates && engine().ok) {
        busy = true;
        const mu = m.from + m.to + (m.promotion || "");
        engine().evalMoves(fen, [want, mu], 12, 900).then((r) => {
          if (my !== sess) return; busy = false;
          const b = r && r[want], u = r && r[mu];
          if (b && u && b.mate > 0 && u.mate > 0 && u.mate <= b.mate) good(m, fen, c, true); else wrong(m, fen, c);
        });
        return true;
      }
      wrong(m, fen, c);
      return true;
    }
    function good(m, fen, c, alt) {
      const wantSan = sanOf(fen, pz.mv[step]);
      step++;
      if (c.isCheckmate() || alt) step = pz.mv.length;
      if (alt) bd.set({ arrows: [] });
      const more = step < pz.mv.length;
      bd.set({ marks: { [m.to]: "good" } });
      if (more) {
        const ff = new Chess(curFen()); // after solver move
        busy = true;
        panel(`<div class="msg good"><b>✓ ${esc(m.san)}</b> Good, keep going.${factsHTML(fen, m.san, pz.solver, 1)}</div>`);
        setTimeout(() => {
          if (my !== sess) return;
          const r = applyU(ff.fen(), pz.mv[step]); step++;
          bd.set({ fen: r.fen, last: [r.m.from, r.m.to], anim: [{ from: r.m.from, to: r.m.to }], movable: pz.solver, marks: {} });
          playSound(r.m.captured ? "capture" : "move");
          busy = false;
          panel(`<div class="msg good"><b>✓ ${esc(m.san)}</b> ${SIDE[r.m.color]} answers <b>${esc(r.m.san)}</b>. What now?</div>`);
        }, 700);
        return;
      }
      solved = true; playSound("good");
      const score = failed ? 0 : tries === 0 && !hintUsed && guided !== 2 ? 2 : 1;
      if (score >= 1) sessOk++;
      const ev = record(k, lvl, score, pz.id, subs);
      count++;
      const why = `<div class="mx-why">${subs.length ? `<span class="tag">${esc(SUB_NAMES[subs[0]])}</span> ` : ""}${esc(BY_KEY[k].short)}</div>`;
      panel(`<div class="msg good"><b>✓ ${esc(m.san)}${alt ? ` (also correct${wantSan ? `; the puzzle's move was ${esc(wantSan)}` : ""})` : ""}${c.isCheckmate() ? ", checkmate!" : ""}</b>${score === 2 ? " Solved on the first try." : ""}${factsHTML(fen, m.san, pz.solver, 2)}</div>${why}`, true);
      if (ev.levelUp || ev.levelDown) celebrate(ev);
    }
    async function wrong(m, fen, c) {
      tries++;
      busy = true;
      bd.shake(); playSound("bad");
      const w = whyNot(fen, m.san, [], pz.solver);
      // castling remarks only make sense while castling rights still exist
      const canCastle = /[KQ]/.test(fen.split(" ")[2] || "") && pz.solver === "w" || /[kq]/.test(fen.split(" ")[2] || "") && pz.solver === "b";
      // why.js is written for openings; keep only its concrete tactical verdicts (no "book move" talk)
      const reasons = w && w.reasons.length ? w.reasons.filter((r) => /^(Allows checkmate|Ignores|The capture backfires|Hangs material)/.test(r) && (canCastle || !/castl/i.test(r))).slice(0, 2) : [];
      panel(`<div class="msg bad">✗ <b>${esc(m.san)}</b> isn't the best move.${reasons.length ? `<div class="wr">${reasons.map((r) => `<div>• ${esc(r)}</div>`).join("")}</div>` : ""}<div class="mx-line" id="mxline"><div class="muted">${engine().ok ? "Checking what your opponent would do…" : ""}</div></div></div>`);
      // engine refutation: opponent's best reply line, 2-3 plies, animated
      let pv = null, cp = null;
      if (engine().ok) {
        const r = await engine().analyze(c.fen(), 11, 450);
        if (my !== sess) return;
        if (r && r.pv && r.pv.length) { pv = r.pv.slice(0, 3); cp = -r.cp; }
      }
      if (!pv && w && w.refute) pv = [w.refute.from + w.refute.to + (w.refute.promotion || "")];
      const lineEl = () => document.getElementById("mxline");
      const items = [];
      if (pv && pv.length && !c.isGameOver()) {
        let f = c.fen();
        for (let i = 0; i < pv.length; i++) {
          await sleep(i === 0 ? 700 : 1150); if (my !== sess) return;
          let r; try { r = applyU(f, pv[i]); } catch (e) { break; }
          const opMove = i % 2 === 0;
          // concrete facts only: forcing moves and real threats (skip opening-style filler like "improves the king")
          const OK = opMove ? ["mate", "check", "capture", "promo", "threat", "attack", "disc", "pin", "escape"] : ["mate", "check", "capture", "promo", "threat", "escape", "defend"];
          const fx = explainMove(f, r.m.san, null, pz.solver).find((x) => OK.includes(x.k));
          const fallback = opMove ? (i === 0 ? "the reply your move allows" : "and the trouble continues") : "your best try, but it doesn't save the position";
          const cap = `${opMove ? SIDE[r.m.color] : "You"} ${opMove ? "plays" : "would play"} <b>${esc(r.m.san)}</b>: ${esc(fx ? fx.t.replace(/^You /, "you ").replace(/\.$/, "") : fallback)}.`;
          items.push(`<div class="mx-ply ${opMove ? "op" : "me"}"><i>${i + 1}</i><span>${cap}</span></div>`);
          bd.set({ fen: r.fen, last: [r.m.from, r.m.to], anim: [{ from: r.m.from, to: r.m.to }], arrows: [{ from: r.m.from, to: r.m.to, color: opMove ? "r" : "y", op: 0.7 }], marks: {} });
          playSound(r.m.captured ? "capture" : "move");
          setCap(cap);
          if (lineEl()) lineEl().innerHTML = `<b>Why it's not strong:</b>${items.join("")}`;
          f = r.fen;
          if (new Chess(f).isGameOver()) break;
        }
      }
      if (my !== sess) return;
      const verdict = cp != null ? `<div class="mx-verdict">After ${esc(m.san)}, ${evalWords(cp)}.</div>` : "";
      const best = await bestMoveNote(fen, m, cp);
      if (my !== sess) return;
      if (lineEl()) lineEl().innerHTML = (items.length ? `<b>Why it's not strong:</b>${items.join("")}` : "") + verdict + best;
      busy = false;
      const showAns = tries >= 3;
      panelButtons(`<button class="btn pri" id="mxretry">↺ Try again</button>${showAns ? "" : `<button class="btn" id="mxhint">💡 Hint</button>`}<button class="btn" id="mxans">Show answer</button>`);
      document.getElementById("mxretry").onclick = () => retry();
      const hb = document.getElementById("mxhint"); if (hb) hb.onclick = () => { retry(); hint(); };
      document.getElementById("mxans").onclick = () => { retry(); answer(); };
      if (tries >= 2 && !hintUsed) setCap(`Hint: ${esc(BY_KEY[k].hint)}`);
    }
    // What the right move achieves, described without giving the move away (retrieval first).
    async function bestMoveNote(fen, m, cpWrong) {
      const want = pz.mv[step], wantSan = sanOf(fen, want);
      if (!wantSan) return "";
      const fx = explainMove(fen, wantSan, null, pz.solver).map((f) => f.k);
      const does = [];
      if (fx.includes("mate")) does.push("ends the game on the spot");
      else if (fx.includes("check")) does.push("comes with check, so your opponent has no time to fix things");
      if (fx.includes("capture") && !fx.includes("mate")) does.push("wins material right away");
      if (fx.includes("promo")) does.push("makes a new queen");
      let ev = "";
      if (engine().ok) {
        const r = await engine().evalMoves(fen, [want], 11, 500);
        const b = r && r[want];
        if (b) ev = b.mate > 0 ? `It forces checkmate in ${b.mate}.` : cpWrong != null && b.cp - cpWrong >= 100 ? `It's worth about ${((b.cp - cpWrong) / 100).toFixed(1)} pawns more than ${esc(m.san)}.` : "";
      }
      if (!does.length && !ev) does.push("creates a threat your opponent can't meet");
      const idea = !queue || tries >= 2 ? ` It uses the <b>${esc(BY_KEY[k].name.toLowerCase())}</b> idea: ${esc(BY_KEY[k].hint)}` : "";
      return `<div class="mx-best"><b>What the best move does:</b> ${does.length ? `it ${does.join(" and ")}.` : ""} ${ev}${idea}</div>`;
    }
    function retry() {
      bd.set({ fen: curFen(), last: null, movable: pz.solver, arrows: [], marks: {} });
      setCap(""); panel();
    }
    function hint() {
      if (!hintUsed) { hintUsed = true; panel(`<div class="msg">💡 ${esc(BY_KEY[k].hint)}</div>`); return; }
      bd.set({ marks: { [pz.mv[step].slice(0, 2)]: "hint" } });
      panel(`<div class="msg">💡 ${esc(BY_KEY[k].hint)}<br>The highlighted piece makes the key move.</div>`);
    }
    async function answer() {
      failed = true; busy = true;
      while (step < pz.mv.length) {
        const fen = curFen(); const r = applyU(fen, pz.mv[step]); const mine = step % 2 === 1;
        bd.set({ fen: r.fen, last: [r.m.from, r.m.to], anim: [{ from: r.m.from, to: r.m.to }], arrows: mine ? [{ from: r.m.from, to: r.m.to, color: "g" }] : [], marks: {} });
        playSound(r.m.captured ? "capture" : "move");
        if (mine) { const fx = explainMove(fen, r.m.san, null, pz.solver)[0]; setCap(`<b>${esc(r.m.san)}</b>${fx ? `: ${esc(fx.t)}` : ""}`); }
        step++;
        await sleep(1300); if (my !== sess) return;
      }
      solved = true; busy = false;
      const ev = record(k, lvl, 0, pz.id, subs); count++;
      // explain every move of the solution
      const ch = new Chess(pz.fen), lines = [];
      pz.mv.forEach((u, i) => { const before = ch.fen(); const mm = ch.move(uciObj(u)); if (i % 2 === 1) { const fx = explainMove(before, mm.san, null, pz.solver).slice(0, 2).map((f) => f.t).join(" "); lines.push(`<div class="mx-ply me"><i>${(i + 1) / 2}</i><span><b>${esc(mm.san)}</b>${fx ? ": " + esc(fx) : ""}</span></div>`); } else if (i > 0) lines.push(`<div class="mx-ply op"><i>·</i><span>${SIDE[mm.color]} replies <b>${esc(mm.san)}</b></span></div>`); });
      panel(`<div class="msg bad">The answer was shown. This one counts as a miss, but you'll get more practice on the same idea in new positions.</div><div class="mx-line"><b>The solution:</b>${lines.join("")}</div><div class="mx-why">${subs.length ? `<span class="tag">${esc(SUB_NAMES[subs[0]])}</span> ` : ""}${esc(BY_KEY[k].short)}</div>`, true);
      if (ev.levelDown) celebrate(ev);
    }

    function panel(msg = "", done = false) {
      const c = cs(k), Lv = LEVELS[lvl];
      const win = c.hist.slice(-WIN);
      const head = queue ? `<span class="muted">${qi}/${queue.length}</span>` : `<span class="muted">${count} solved this session</span>`;
      const sessEl = document.getElementById("mxsess"); if (sessEl) sessEl.textContent = queue ? `${opt.mode === "review" ? "Review" : "Mixed training"} · ${sessOk}/${count} correct` : `${BY_KEY[k].name} · ${sessOk}/${count} correct`;
      const rev = isRev;
      document.getElementById("mxp").innerHTML = `<div class="pzh"><span><b>${esc(BY_KEY[k].name)}</b> · ${rev ? "Spaced review" : lowRev ? `Quick review: level ${lvl + 1}` : `Level ${lvl + 1}: ${Lv.name}`}</span>${head}</div>
        ${rev || lvl !== c.lvl || mastered(k) ? "" : `<div class="mx-win sm">${[0, 1, 2, 3, 4].map((j) => `<i class="${win[j] === 2 ? "a" : win[j] === 1 ? "b" : win[j] === 0 ? "c" : ""}"></i>`).join("")}<span>level-up window</span></div>`}
        <h3>${busy && !msg ? "Watch your opponent's move…" : done ? (failed ? "Let's look at it" : "Solved!") : `${SIDE[pz.solver]} to move: find the best move`}</h3>
        ${!done && !msg && !busy ? `<p class="prompt">${queue ? "Mixed practice: which idea fits this position?" : esc(guided === 2 ? "The highlighted piece makes the key move. Where should it go?" : BY_KEY[k].spot[0])}</p>` : ""}
        ${msg}
        <div class="row" id="mxbtns">${done ? `<button class="btn pri" id="mxnext">Next puzzle →</button><a class="btn ghost" target="_blank" rel="noopener" href="${pz.url}">See on Lichess ↗</a>` : busy ? "" : `<button class="btn ${guided === 1 ? "pulse" : ""}" id="mxhint">💡 Hint</button><button class="btn" id="mxans">Show answer</button>`}</div>
        <div class="mx-meta muted">${pz.pieces} pieces · rating ${pz.rating} · puzzle from the <a href="${pz.url}" target="_blank" rel="noopener">Lichess database</a> (CC0)</div>`;
      const nx = document.getElementById("mxnext"); if (nx) nx.onclick = nextPuzzle;
      const hb = document.getElementById("mxhint"); if (hb) hb.onclick = hint;
      const ab = document.getElementById("mxans"); if (ab) ab.onclick = answer;
      ctx.setKey(done ? (e) => { if (e.key === "Enter" || e.key === "ArrowRight") nextPuzzle(); } : null);
    }
    function panelButtons(html) { const el = document.getElementById("mxbtns"); if (el) el.innerHTML = html; }
    function celebrate(ev) {
      const ov = document.getElementById("mxov"); if (!ov) return;
      const name = BY_KEY[k].name, c = cs(k);
      ov.innerHTML = ev.levelDown
        ? `<div class="mx-pop down"><div><div class="mx-big">↘</div><h2>Back to level ${c.lvl + 1}</h2><p>A few misses in a row: let's rebuild ${esc(name.toLowerCase())} with simpler positions first. This is how mastery works.</p><button class="btn pri" id="mxok">OK</button></div></div>`
        : `<div class="mx-pop"><div><div class="mx-big">${ev.mastered ? "🏆" : "⭐"}</div><h2>${ev.mastered ? `${esc(name)} mastered!` : `Level up! Level ${c.lvl + 1}`}</h2><p>${ev.mastered ? "You cleared all five levels. It'll come back for a quick review in a day so it sticks." : `${esc(LEVELS[c.lvl].name)}: ${esc(LEVELS[c.lvl].desc)}`}</p><button class="btn pri" id="mxok">Keep going</button></div></div>`;
      if (!ev.levelDown) playSound("good");
      document.getElementById("mxok").onclick = () => { ov.innerHTML = ""; };
    }
    function sessionDone() {
      document.getElementById("mxp").innerHTML = `<h3>Session complete</h3><p class="prompt">${sessOk} of ${count} solved.</p><div class="row"><a class="btn pri" href="#skills">Back to skills</a><a class="btn" href="#skills-mix">Another round</a></div>`;
    }
    window.__MX = { get pz() { return pz; }, get step() { return step; }, get busy() { return busy; }, move: (f, t) => onMove(f, t, false), next: () => nextPuzzle(), loadId: (id) => { forced = id; nextPuzzle(); } };
    nextPuzzle();
  }
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  function practiceConcept(k) { location.hash = "#skills-" + (BY_KEY[k] ? k + "-play" : ""); }
  function conceptsForSkill(s) { return SKILL_MAP[s] || []; }
  function stats() { return { overall: overall(), mastered: CONCEPTS.filter((c) => mastered(c.k)).length, total: CONCEPTS.length, due: dueList().length, started: CONCEPTS.filter((c) => started(c.k)).length }; }
  // Daily-plan provider (motivation contract): one review, one "new/continue" skill, mixed practice.
  function planItems(o = {}) {
    const out = [], dl = dueList();
    if (dl.length) out.push({ id: "mastery-review", kind: "review", icon: "🔁", title: `Skill review: ${dl.slice(0, 2).map((k) => BY_KEY[k].name).join(", ")}${dl.length > 2 ? ` +${dl.length - 2}` : ""}`, sub: "Mastered tactics come back on a schedule so they stay sharp.", href: "#skills-review", mins: 3, need: { k: "mastery", n: Math.min(dl.length, 4) }, why: "Spaced review" });
    let k = nextRecommended();
    const fromGames = (o.weak || []).flatMap((s) => SKILL_MAP[s] || []).find((x) => BY_KEY[x] && !mastered(x));
    if (o.focus === "tactics" && fromGames) k = fromGames;
    const c = peek(k), lv = c ? c.lvl + 1 : 1;
    if (!mastered(k)) out.push(started(k)
      ? { id: "skills-" + k, kind: "review", icon: "🎯", title: `${BY_KEY[k].name}: level ${lv} of 5`, sub: `${LEVELS[lv - 1].name}. Solve 4 of 5 (3 first try) to move up.`, href: `#skills-${k}-play`, mins: 4, need: { k: "mastery", n: 5 }, why: "Mastery practice" }
      : { id: "skills-" + k, kind: "new", icon: "♞", title: `New skill: ${BY_KEY[k].name}`, sub: BY_KEY[k].short, href: `#skills-${k}`, mins: 5, need: { k: "mastery", n: 3 }, why: "One new idea, worked example first" });
    if (CONCEPTS.filter((x) => mixable(x.k)).length >= 2) out.push({ id: "skills-mix", kind: "game", icon: "🔀", title: "Mixed tactics: 6 puzzles", sub: "Different ideas shuffled together, so you learn to spot which one fits.", href: "#skills-mix", mins: 5, need: { k: "mastery", n: 6 }, why: "Interleaved practice" });
    return out;
  }
  const api = { view, planItems, weakConcepts, practiceConcept, conceptsForSkill, stats, dueCount: () => dueList().length, concepts: CONCEPTS };
  if (typeof window !== "undefined") window.__MXAPI = api; // test/debug hook
  return api;
}
