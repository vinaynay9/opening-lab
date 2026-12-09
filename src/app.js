import { Chess } from "chess.js";
import D1 from "./d1.js";
import D2 from "./d2.js";
import D3 from "./d3.js";
import D4 from "./d4.js";
import D5 from "./d5.js";
import D6 from "./d6.js";
import CLUB2 from "./club2.js";
import CLUB3 from "./club3.js";
import { buildTree, buildPuzzles, playLine, pathTo, labelOf, sideOfPly, START } from "./tree.js";
import { Board, miniBoard, playSound, sound, liteReach, parseSpec } from "./board.js";
import { makeCourse } from "./course.js";
import CLUB from "./club.js";
import { explainMove, FACT_ICON } from "./analyze.js";
import { whyNot, candidateMoves, engineVerdict, fmtEval } from "./why.js";
import { mistakesFor } from "./mistakes.js";
import { engine } from "./engine.js";
import { installNav, normalize, curParts, curHash } from "./nav.js";
import { makeGames } from "./games.js";
import { makeKids } from "./kids.js";
import { makeMastery } from "./mastery.js";
import { makeTrain } from "./train.js";
import { makeAuth } from "./auth.js";
import { makeMotivation } from "./motivation.js";
import { makeLanding } from "./landing.js";
import { makeLegal } from "./legal.js";
import { sanitizeProgress, installImgFallback } from "./security.js";
const HOSTED = !/claude|claudeusercontent|localhost|127\.0\.0\.1|^$/.test(location.hostname) || /[?&]hosted=1/.test(location.search);

// ---------- data ----------
const OPS = [...D1, ...D2, ...D3, ...D4, ...D5, ...D6];
Object.assign(CLUB, CLUB2, CLUB3);
const BY = {};
for (const op of OPS) {
  op.lines = op.lines.concat((CLUB[op.id] || []).map(([n, p]) => [n, p, { club: true }]));
  op.tree = buildTree(op);
  op.puzzles = buildPuzzles(op, op.tree);
  op.leaves = op.tree.nodes.filter((n) => n.san && !n.ch.length);
  let t = op.tree.root; while (t.ch.length === 1 && t.ply < 12) t = t.ch[0];
  op.trunk = t;
  op.byId = {}; op.tree.nodes.forEach((n) => (op.byId[n.id] = n));
  BY[op.id] = op;
}
const ALL_PUZZLES = OPS.flatMap((o) => o.puzzles);

// ---------- persistence ----------
const KEY = "openingLab.v1";
let P = { seen: {}, drills: {}, solved: {}, course: {}, trapsSeen: {}, sound: true };
// sanitizeProgress: drops __proto__-style keys and HTML-breaking characters from tampered/legacy saved data.
try { const s = sanitizeProgress(JSON.parse(localStorage.getItem(KEY) || "null")); if (s) P = Object.assign(P, s); } catch (e) {}
installImgFallback(); // CSP blocks inline onerror="" handlers; see security.js
P.course = P.course || {}; P.trapsSeen = P.trapsSeen || {};
sound.on = P.sound !== false;
function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }
function markSeen(op, node) { const a = (P.seen[op.id] = P.seen[op.id] || []); if (!a.includes(node.id)) { a.push(node.id); save(); } }
function progress(op) {
  const seen = new Set(P.seen[op.id] || []);
  const lv = op.leaves.filter((l) => seen.has(l.id)).length;
  const pz = op.puzzles.filter((p) => P.solved[p.id]).length;
  return { lines: lv, linesTotal: op.leaves.length, pz, pzTotal: op.puzzles.length, pct: Math.round(((lv / op.leaves.length) * 0.6 + (pz / Math.max(1, op.puzzles.length)) * 0.4) * 100) };
}

// ---------- helpers ----------
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const sideName = (c) => (c === "w" ? "White" : "Black");
function mvLabel(ply, san) { const n = Math.ceil(ply / 2); return ply % 2 ? `${n}.${san}` : `${n}…${san}`; }
function nodeLabel(n) { return mvLabel(n.ply, n.san); }
function pgnOf(nodes) { return nodes.map((n, i) => (n.ply % 2 ? `${Math.ceil(n.ply / 2)}.${n.san}` : (i === 0 ? `${n.ply / 2}…${n.san}` : n.san))).join(" "); }
function sansPgn(sans, startPly = 0) { return sans.map((s, i) => { const ply = startPly + i + 1; return ply % 2 ? `${Math.ceil(ply / 2)}.${s}` : (i === 0 ? `${ply / 2}…${s}` : s); }).join(" "); }
function toast(msg, kind = "") {
  let t = $("#toast"); t.className = "show " + kind; t.innerHTML = msg;
  clearTimeout(toast._t); toast._t = setTimeout(() => (t.className = ""), 2600);
}
function moveSound(fenBefore, from, to) { try { const c = new Chess(fenBefore); const m = c.move({ from, to, promotion: "q" }); playSound(m && m.captured ? "capture" : "move"); } catch (e) { playSound("move"); } }
function childByMove(node, from, to) { return node.ch.find((c) => c.from === from && c.to === to); }
function weightedPick(node, op, seenSet) {
  const w = node.ch.map((c, i) => (i === 0 ? 3 : c.club ? 2.5 : 1.5) * (seenSet && !subtreeSeen(c, seenSet) ? 2 : 1));
  let r = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < w.length; i++) { r -= w[i]; if (r <= 0) return node.ch[i]; }
  return node.ch[0];
}
function subtreeSeen(n, seen) { if (!n.ch.length) return seen.has(n.id); return n.ch.every((c) => subtreeSeen(c, seen)); }
function badgeSide(c) { return `<span class="badge ${c === "w" ? "bw" : "bb"}">${c === "w" ? "♔ Play as White" : "♚ Play as Black"}</span>`; }
function isCapture(n) { return n.san.includes("x"); }
const FCACHE = new Map();
function factsFor(op, n) {
  if (!n || !n.san) return [];
  const k = op.id + ":" + n.id; if (FCACHE.has(k)) return FCACHE.get(k);
  const par = n.parent; const prev = par && par.san ? { to: par.to, captured: par.san.includes("x") } : null;
  const f = explainMove(par.fen, n.san, prev, op.side); FCACHE.set(k, f); return f;
}
function factText(f, mine) {
  let t = f.t;
  if (!mine && f.k === "threat") t = t.replace(/^Threat:/, "Their threat:").replace(/^Threatens checkmate/, "They threaten checkmate");
  return t;
}
function factsHTML(op, n, mine, max = 4, title = "") {
  const fs = factsFor(op, n).slice(0, max);
  if (!fs.length) return "";
  return `<div class="facts">${title ? `<div class="fh">${title}</div>` : ""}${fs.map((f) => `<div class="fact k-${f.k}"><i>${FACT_ICON[f.k] || "·"}</i><span>${esc(factText(f, mine))}</span></div>`).join("")}</div>`;
}
// ---------- "why not" helpers ----------
const SEVCLS = ["ok", "meh", "bad", "awful"];
function uciOf(fen, san) { try { const m = new Chess(fen).move(san); return m.from + m.to + (m.promotion || ""); } catch (e) { return null; } }
function whyRowHTML(w, id) {
  return `<div class="why sev-${w.severity < 0 ? "best" : SEVCLS[w.severity]}" data-why="${id}" data-san="${esc(w.san)}">
    <div class="wh"><b>${esc(w.san)}</b><span class="verdict">${esc(w.label)}</span><span class="eng" data-eng="${esc(w.san)}"></span></div>
    <div class="wr">${w.reasons.map((r) => `<div>${esc(r)}</div>`).join("")}</div>
    <div class="we" data-engtxt="${esc(w.san)}"></div></div>`;
}
// Ask the engine to compare book moves with the given alternatives; patches rows inside `root` when done.
function engineCompare(fen, bookSans, items, root, viewer, onDone) {
  const eng = engine();
  const stamp = Symbol(); root._stamp = stamp;
  const status = root.querySelector(".engstat");
  const setStat = (t) => { if (status) status.innerHTML = t; };
  if (eng.failed) { setStat(""); return; }
  setStat(`<span class="spin"></span> Engine is checking these moves…`);
  const run = () => {
    if (eng.failed) { setStat(""); return; }
    const book = bookSans.map((b) => uciOf(fen, b)).filter(Boolean);
    const alts = items.map((w) => uciOf(fen, w.san)).filter(Boolean);
    eng.evalMoves(fen, book.concat(alts)).then((res) => {
      if (!res || root._stamp !== stamp || !document.body.contains(root)) return;
      const bookBest = Math.max(...book.map((u) => (res[u] ? res[u].cp : -99999)));
      setStat(`Engine check: Stockfish ${bookBest > -99999 ? `· book move ${fmtEval(bookBest)}` : ""}`);
      items.forEach((w) => {
        const u = uciOf(fen, w.san); const r = res[u]; if (!r || bookBest <= -99999) return;
        const loss = Math.max(0, bookBest - r.cp);
        const v = bookBest - r.cp < -30 ? { label: "Engine likes it", sev: 0, text: "The engine rates this at least as well as the book move. It's a perfectly good alternative; the course just teaches the main theory move, which is the one you'll meet in books and games." } : engineVerdict(loss);
        const row = root.querySelector(`[data-why][data-san="${CSS.escape(w.san)}"]`); if (!row) return;
        row.className = `why sev-${SEVCLS[v.sev]}`;
        row.querySelector(".verdict").textContent = v.label;
        row.querySelector(".eng").textContent = `${fmtEval(r.cp)} vs ${fmtEval(bookBest)}`;
        let txt = v.text;
        if (v.sev === 0 && w.severity >= 2) txt = "It looks like it drops material, but the engine shows you get it back or get enough play for it. A known idea, and still reasonable.";
        const reply = r.pv && r.pv[1];
        if (reply && v.sev >= 2) {
          try {
            const c1 = new Chess(fen); c1.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || "q" });
            const f2 = c1.fen(); const rm = c1.move({ from: reply.slice(0, 2), to: reply.slice(2, 4), promotion: reply[4] || "q" });
            const fx = explainMove(f2, rm.san, null, viewer).find((f) => f.k !== "improve");
            txt += ` The refutation: ${rm.color === "b" ? "..." : ""}${rm.san}${fx ? ` (${fx.t.replace(/\.$/, "").replace(/^Threat: (\S+) wins/, "threatening $1, which wins").replace(/^./, (x) => x.toLowerCase())})` : ""}.`;
            row.dataset.refute = rm.from + rm.to;
          } catch (e) {}
        }
        row.querySelector(".we").textContent = txt;
      });
      if (onDone) onDone(res, bookBest);
    });
  };
  if (eng.ok) run(); else eng.onReady((ok) => (ok ? run() : setStat("")));
}
function whyPanelHTML(fen, bookSans, items, title) {
  if (!items.length) return "";
  return `<details class="whynot" open><summary>${title}</summary><div class="engstat"></div>${items.map((w, k) => whyRowHTML(w, k)).join("")}</details>`;
}

function orderedKids(n) {
  return n.ch.map((c, i) => ({ c, i, r: i === 0 ? 0 : c.club ? 1 : 2 })).sort((a, b) => a.r - b.r || a.i - b.i);
}
function kidTag(c, i) {
  if (i === 0) return '<span class="tag main">Main line</span>';
  if (c.club) return '<span class="tag club">Club favorite</span>';
  return '<span class="tag alt">Alternative</span>';
}

// ---------- app shell ----------
const app = document.getElementById("app");
let board = null; // current board instance
let view = {};    // view state
let ROUTE_NODE = null;

installNav(() => route());
document.addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT") return;
  if (view.key) view.key(e);
});

function route() {
  normalize();
  const h = curParts();
  view = {};
  board = null;
  const t = document.getElementById("toast"); if (t) t.className = "";
  window.scrollTo(0, 0);
  ROUTE_NODE = h[3] && /^n\d+$/.test(h[3]) ? h[3].slice(1) : null;
  if (h[0] === "op" && Object.prototype.hasOwnProperty.call(BY, h[1])) return openingView(BY[h[1]], h[2] || "learn");
  if (h[0] === "rush") return rushView();
  if (h[0] === "learn") return course.courseHome();
  if (h[0] === "lesson") return course.lessonView(h[1]);
  if (h[0] === "progress") return course.progressView();
  if (h[0] === "games") return games.view();
  if (h[0] === "kids") return kids.view(h);
  if (h[0] === "skills") return mastery.view(h);
  if (h[0] === "train") return train.view(h);
  if (h[0] === "account") return auth.view(h);
  if (h[0] === "plan" || h[0] === "how") return motivation.view(h);
  if (h[0] === "landing") return landing.view();
  if (h[0] === "privacy" || h[0] === "terms" || h[0] === "parents") return legal.view(h);
  if (h[0] === "home") return homeView();
  if (h[0] === "practice") return practiceView();
  if (h[0] === "help") return helpView();
  return homeView();
}

const NAV_OF = { skills: "practice", train: "practice", rush: "practice", practice: "practice", op: "home", lesson: "learn", progress: "menu", help: "menu", account: "menu" };
function header(active) {
  const a = NAV_OF[active] || active;
  const L = (href, key, label, cls = "") => `<a href="${href}" class="${cls} ${a === key ? "on" : ""}">${label}</a>`;
  return `<header class="top">
    <a class="logo" href="#plan" aria-label="Opening Lab: today"><span class="lg">♞</span> <span class="lgt">Opening Lab</span></a>
    <nav aria-label="Main">
      ${L("#kids", "kids", "Kids", "kidsnav")}
      ${L("#learn", "learn", "Basics")}
      ${L("#home", "home", "Openings")}
      ${L("#practice", "practice", "Practice")}
      ${L("#games", "games", "My Games")}
    </nav>
    <div class="tchips">${motivation.chip()}${auth.chip()}
      <div class="menu">
        <button id="menuBtn" class="menubtn ${a === "menu" ? "on" : ""}" aria-haspopup="true" aria-expanded="false" title="More: progress, sound, help">☰ <span class="ml">More</span></button>
        <div class="menupop" id="menuPop" hidden>
          <a href="#plan">📅 Today's plan</a>
          <a href="#progress">📈 My progress <b>${course.overallPct()}%</b></a>
          <a href="#account">👤 Account</a>
          <button id="snd" type="button">${sound.on ? "🔊 Sound: on" : "🔇 Sound: off"}</button>
          <a href="#help">❓ Help</a>
          <a href="#parents">🔒 Privacy &amp; parents</a>
        </div>
      </div>
    </div></header>`;
}
function bindHeader() {
  const b = $("#snd"); if (b) b.onclick = (e) => { e.stopPropagation(); sound.on = !sound.on; P.sound = sound.on; save(); b.textContent = sound.on ? "🔊 Sound: on" : "🔇 Sound: off"; };
  const mb = $("#menuBtn"), mp = $("#menuPop");
  if (mb && mp) {
    const close = () => { mp.hidden = true; mb.setAttribute("aria-expanded", "false"); };
    mb.onclick = (e) => { e.stopPropagation(); mp.hidden = !mp.hidden; mb.setAttribute("aria-expanded", String(!mp.hidden)); };
    mp.onclick = (e) => { if (e.target.closest("a")) close(); };
    document.addEventListener("click", (e) => { if (!e.target.closest(".menu")) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }
}

// ---------- PRACTICE hub ----------
function practiceView() {
  const card = (href, icon, title, sub) => `<a class="prc" href="${href}"><span class="pri">${icon}</span><span><b>${title}</b><em>${sub}</em></span><span class="go">›</span></a>`;
  app.innerHTML = header("practice") + `<main class="practice">
    <h1>Practice</h1>
    <div class="prgrid">
      ${card("#skills", "🎯", "Tactics by skill", "Pins, forks and more. Gets harder as you improve.")}
      ${card("#rush", "⚡", "Opening puzzles", "Find the best move in positions from your openings.")}
      ${card("#train-play", "🤖", "Play the coach", "A full game with hints and take-backs.")}
      ${card("#train-end", "♔", "Endgames", "Learn to checkmate and win with few pieces.")}
      ${card("#train-coords", "🔤", "Learn the squares", "Find a1, e4 and the rest. Fast.")}
      ${card("#train-review", "🔁", "Fix my mistakes", "Positions you got wrong, back for another try.")}
    </div></main>`;
  bindHeader();
}

const course = makeCourse({ app, header: (a) => header(a), bindHeader: () => bindHeader(), P, save, setKey: (f) => { view.key = f || null; }, OPS, ALL_PUZZLES, progress });

const games = makeGames({ app, header: (a) => header(a), bindHeader: () => bindHeader(), P, save, setKey: (f) => { view.key = f || null; }, OPS, hosted: HOSTED });

// Shared context for feature modules (each module owns its own file; see src/*.js stubs)
const CTX = { app, header: (a) => header(a), bindHeader: () => bindHeader(), P, save, setKey: (f) => { view.key = f || null; }, OPS, BY, hosted: HOSTED, toast, esc, route: () => route() };
const motivation = makeMotivation(CTX); CTX.motivation = motivation;
const auth = makeAuth(CTX); CTX.auth = auth;
const kids = makeKids(CTX); CTX.kids = kids;
const landing = makeLanding(CTX);
const legal = makeLegal(CTX); CTX.legal = legal;
const mastery = makeMastery(CTX); CTX.mastery = mastery;
const train = makeTrain(CTX);

// ---------- HOME ----------
let homeFilter = { side: "all", fam: "all", lvl: "all", q: "" };
// Routes this learner has thoroughly explored (played a line to its end in Learn/Drill), from saved progress.
function myRoutes() {
  let routes = 0, started = 0; const list = [];
  for (const o of OPS) { const n = progress(o).lines; if (n) { routes += n; started++; list.push([o, n]); } }
  list.sort((x, y) => y[1] - x[1]);
  const mk = Object.keys(P.mistakesSeen || {}).length;
  return { routes, started, list, mk };
}
function homeView() {
  const me = myRoutes();
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
  app.innerHTML = header("home") + `
  <main class="home">
    <section class="hero hero2">
      <div>
        <h1>Learn chess openings by playing them.</h1>
        <p>Pick an opening. Play every move yourself. A coach tells you why each move works.</p>
        <div class="stats mystats">${me.routes
          ? `<span><b>${me.routes}</b> ${me.routes === 1 ? "route" : "routes"} explored</span><span>in <b>${me.started}</b> ${me.started === 1 ? "opening" : "openings"}</span>${me.mk ? `<span><b>${me.mk}</b> ${me.mk === 1 ? "mistake" : "mistakes"} studied</span>` : ""}`
          : `<span>Finish a line in <b>Learn</b> or <b>Practice</b> and it counts as a route explored.</span>`}</div>
        <div class="cta">${me.list.length ? `<a class="btn pri" href="#op-${me.list[0][0].id}-learn">▶ Continue: ${esc(me.list[0][0].name)}</a>` : `<a class="btn pri" href="#op-italian-learn">▶ Start with the Italian Game</a>`}<a class="btn" href="#learn">🎓 New to chess? Start here</a><a class="btn" href="#games">📈 Check my chess.com games</a></div>
      </div>
      <div class="steps">
        <div><b>📖 Learn</b> Play each move with the coach.</div>
        <div><b>🎯 Practice</b> Play from memory and solve puzzles.</div>
        <div><b>⚠️ Mistakes</b> See why tempting moves lose.</div>
        <div><b>♟ Free play</b> Try your own ideas.</div>
      </div>
    </section>
    ${me.list.length ? `<section class="myroutes"><h2>Your routes</h2><div class="mrlist">${me.list.slice(0, 8).map(([o, n]) => `<a class="mrchip" href="#op-${o.id}-learn"><b>${esc(o.name)}</b><span>${plural(n, "route")} explored</span></a>`).join("")}</div></section>` : ""}
    <section class="filters filters2">
      <input id="fq" type="search" placeholder="🔍 Search openings" aria-label="Search openings" value="${esc(homeFilter.q)}">
      <div class="seg" id="fside" role="group" aria-label="Your side">${[["all", "Both sides"], ["w", "♔ I play White"], ["b", "♚ I play Black"]].map(([v, l]) => `<button data-v="${v}" class="${homeFilter.side === v ? "on" : ""}">${l}</button>`).join("")}</div>
      <label class="fsel">First move <select id="ffam">${[["all", "Any"], ["e4", "1.e4"], ["d4", "1.d4"], ["flank", "Other"]].map(([v, l]) => `<option value="${v}" ${homeFilter.fam === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
      <label class="fsel">Level <select id="flvl">${[["all", "Any"], ["Beginner", "Beginner"], ["Intermediate", "Intermediate"], ["Advanced", "Advanced"]].map(([v, l]) => `<option value="${v}" ${homeFilter.lvl === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
    </section>
    <section class="grid" id="grid"></section>
    <footer class="foot">Opening theory from chess.com, GothamChess, Lichess studies and classic books. Pieces: cburnett (CC BY-SA 3.0). Engine: Stockfish 19 lite via <a href="https://github.com/nmrugg/stockfish.js">stockfish.js</a> (GPLv3). Your progress is saved in this browser.</footer>
    ${legal.legalFooterHTML()}
  </main>`;
  bindHeader();
  const drawGrid = () => {
    const q = homeFilter.q.toLowerCase();
    const list = OPS.filter((o) => (homeFilter.side === "all" || o.side === homeFilter.side) && (homeFilter.fam === "all" || o.fam === homeFilter.fam) && (homeFilter.lvl === "all" || o.lvl === homeFilter.lvl) && (!q || (o.name + " " + o.eco + " " + o.tag).toLowerCase().includes(q)));
    $("#grid").innerHTML = list.map((o) => {
      const pr = progress(o);
      return `<a class="card" href="#op-${o.id}-learn">
        ${miniBoard(o.trunk.fen, o.side)}
        <div class="cbody">
          <div class="ctop"><span class="eco">${esc(o.eco)}</span><span class="lvl l-${esc(o.lvl)}">${esc(o.lvl)}</span></div>
          <h3>${esc(o.name)}</h3>
          <div class="cside ${o.side}">${o.side === "w" ? "♔ You play White" : "♚ You play Black"}</div>
          <p>${esc(o.tag)}</p>
          <div class="cmoves">${esc(pgnOf(pathTo(o.trunk)) || "Several first moves")}</div>
          <div class="cmeta ${pr.lines ? "mine" : ""}">${pr.lines ? `✓ ${plural(pr.lines, "route")} explored` : "Not explored yet"}</div>
          <div class="pbar"><i style="width:${pr.pct}%"></i></div>
        </div></a>`;
    }).join("") || `<p class="empty">No openings match. Try clearing the search or filters.</p>`;
  };
  $("#fside").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; homeFilter.side = b.dataset.v; $("#fside").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); drawGrid(); };
  $("#ffam").onchange = (e) => { homeFilter.fam = e.target.value; drawGrid(); };
  $("#flvl").onchange = (e) => { homeFilter.lvl = e.target.value; drawGrid(); };
  $("#fq").oninput = (e) => { homeFilter.q = e.target.value; drawGrid(); };
  drawGrid();
}

// ---------- HELP ----------
function helpView() {
  const c = (icon, t, body) => `<div class="hc"><h3>${icon} ${t}</h3><p>${body}</p></div>`;
  app.innerHTML = header("help") + `<main class="help">
  <h1>Help</h1>
  <div class="hgrid">
    ${c("👶", "Kids", "Pick a buddy and play short levels. Made for ages 5 to 12.")}
    ${c("🎓", "New to chess?", 'Start with <a href="#learn">Basics</a>: 16 short lessons on the pieces and rules.')}
    ${c("♟", "Moving pieces", "Drag a piece, or tap it and then tap a square. Dots show where it can go.")}
    ${c("📖", "Openings", "Pick an opening. Learn plays it step by step. Practice tests you. Mistakes shows what to avoid.")}
    ${c("🎯", "Practice", 'Tactics by skill, opening puzzles, games against the coach and endgames. All on the <a href="#practice">Practice</a> page.')}
    ${c("📅", "Today's plan", 'A short plan each day: one review, one new thing, one game. Tap <b>Today</b> at the top.')}
    ${c("☁️", "Save your progress", 'Progress saves on this device. <a href="#account">Sign in with Google</a> to keep it on every device.')}
    ${c("⌨️", "Keyboard", "← and → step through moves. F turns the board. H gives a hint.")}
  </div>
  ${legal.legalFooterHTML()}</main>`;
  bindHeader();
}

// ---------- OPENING VIEW ----------
// Four top tabs. Each sub-view keeps its old hash (#op-x-drill, -puzzles, -traps, -notes) so old links still work.
const TABS = [
  ["learn", "📖 Learn", [["learn", "Step by step", "Play each move. The coach explains why."], ["notes", "Key ideas", "The plans and tips to remember."]]],
  ["practice", "🎯 Practice", [["drill", "Play from memory", "Play your side. The computer answers with real replies."], ["puzzles", "Puzzles", "Find the best move in positions from this opening."]]],
  ["mistakes", "⚠️ Mistakes", [["mistakes", "Common mistakes", "Moves that look fine but lose. Spot why, then watch the punishment."], ["traps", "Traps & checkmates", "Traps to set, traps to dodge, and how checkmates happen."]]],
  ["free", "♟ Free play", [["free", "Free play", "Try any move for either side. See if you're still in the book."]]],
];
function openingView(op, tab) {
  if (tab === "practice") tab = "drill";
  let top = TABS.find((t) => t[2].some((x) => x[0] === tab));
  if (!top) { tab = "learn"; top = TABS[0]; }
  const sub = top[2].find((x) => x[0] === tab);
  const pr = progress(op);
  const prog = (pr.lines ? `✓ ${pr.lines} ${pr.lines === 1 ? "route" : "routes"} explored` : "No routes explored yet") + (pr.pz ? ` · ${pr.pz} ${pr.pz === 1 ? "puzzle" : "puzzles"} solved` : "");
  app.innerHTML = header("op") + `
  <main class="op">
    <div class="ophead">
      <a href="#home" class="back">← All openings</a>
      <div class="ophd"><h1>${esc(op.name)}</h1><div class="opmeta">${badgeSide(op.side)}<span class="eco">${esc(op.eco)}</span><span class="lvl l-${esc(op.lvl)}">${esc(op.lvl)}</span><span class="prog">${prog}</span></div></div>
    </div>
    <nav class="tabs">${TABS.map(([k, l, subs]) => `<a href="#op-${op.id}-${subs[0][0]}" class="${k === top[0] ? "on" : ""}">${l}</a>`).join("")}</nav>
    <div class="subbar">${top[2].length > 1 ? `<div class="seg subtabs">${top[2].map(([k, l]) => `<a href="#op-${op.id}-${k}" class="${k === tab ? "on" : ""}">${l}</a>`).join("")}</div>` : ""}<span class="tabhint">${sub[2]}</span></div>
    <div class="opgrid">
      <div class="bcol"><div id="bd"></div><div class="bctl" id="bctl"></div></div>
      <div class="pcol" id="panel"></div>
    </div>
  </main>`;
  bindHeader();
  board = new Board($("#bd"));
  board.set({ orient: op.side, fen: START });
  ({ learn: learnTab, drill: drillTab, mistakes: mistakesTab, traps: trapsTab, puzzles: puzzlesTab, notes: notesTab, free: freeTab })[tab](op);
}

// ======== MISTAKES (openingView helper) ========
// Spot why a tempting move is wrong, then watch the punishment (2–9 plies) with arrows and a one-sentence reason.
function mkAnim(mv) {
  const a = [{ from: mv.from, to: mv.to }];
  if (/^O-O/.test(mv.san)) { const r = mv.to[1]; a.push(mv.to[0] === "g" ? { from: "h" + r, to: "f" + r } : { from: "a" + r, to: "d" + r }); }
  return a;
}
function mkFlip() { return { id: "mkflip", l: "⇅ Flip board", t: "Turn the board around (F)", f: () => { board.state.orient = board.state.orient === "w" ? "b" : "w"; board.render(); } }; }
function mkSnd(mv) { playSound(mv.mate ? "good" : mv.san.includes("x") ? "capture" : "move"); }
function mkKingSq(fen) { const ch = new Chess(fen); for (const row of ch.board()) for (const p of row) if (p && p.type === "k" && p.color === ch.turn()) return p.square; return null; }
function mistakesTab(op) {
  const list = mistakesFor(op.id);
  P.mistakesSeen = P.mistakesSeen || {};
  const st = { m: null, k: 0, phase: "list", i: 0, tries: 0, hint: 0, msg: "", timer: null, t0: null };
  view.mk = st;
  const alive = (m) => view.mk === st && st.m === m && document.body.contains($("#panel"));
  const stop = () => { clearInterval(st.timer); clearTimeout(st.t0); st.timer = null; };
  const badLbl = (m) => mvLabel(m.pre.length + 1, m.badMove.san) + "?";
  const biteLbl = (m, j) => mvLabel(m.pre.length + 2 + j, m.bite[j].san);
  const mine = (m) => m.mover === op.side;
  const lastOf = (m) => (m.pre.length ? [m.pre[m.pre.length - 1].from, m.pre[m.pre.length - 1].to] : null);
  function listView() {
    stop(); st.m = null; st.phase = "list";
    board.set({ fen: (op.trunk || op.tree.root).fen, last: null, arrows: [], marks: {}, movable: null, orient: op.side });
    let h = `<div class="mk"><h3>Why some moves are wrong</h3><p class="muted">Each card is a move that looks reasonable but isn't. You get the position and try to find the punishment yourself, then watch how the mistake comes back to bite.</p>`;
    if (!list.length) h += `<p class="muted">No common mistakes are written for this opening yet. See <a href="#op-${op.id}-traps">Traps & checkmates</a> for the dangers to watch.</p>`;
    else h += `<div class="mklist">${list.map((m, k) => `<button class="mkcard ${mine(m) ? "mine" : "theirs"} ${P.mistakesSeen[m.id] ? "done" : ""}" data-k="${k}"><span class="mkwho">${mine(m) ? "⚠️ Don't play this" : "🎯 Punish this"}${P.mistakesSeen[m.id] ? '<i class="mkok">✓ studied</i>' : ""}</span><b>${esc(m.n)}</b><span class="mkmv">${esc(badLbl(m))}</span></button>`).join("")}</div>`;
    if ((op.traps || []).length) h += `<p class="muted mkmore">Named traps and checkmate patterns are in <a href="#op-${op.id}-traps">Traps & checkmates</a>.</p>`;
    h += `</div>`;
    $("#panel").innerHTML = h;
    $("#panel").querySelectorAll(".mkcard").forEach((b) => (b.onclick = () => open(+b.dataset.k)));
    ctlBar([mkFlip()]);
  }
  function open(k) {
    stop();
    const m = list[k]; st.m = m; st.k = k; st.phase = "spot"; st.tries = 0; st.hint = 0; st.i = 0; st.msg = "";
    ctlBar([
      { id: "mkl", l: "← All mistakes", t: "Back to the list of mistakes", f: listView },
      { id: "mkh", l: "💡 Hint", t: "Get a hint (H)", f: hint },
      { id: "mks", l: "👀 Show answer", t: "Skip ahead and watch the punishment", f: () => reveal(false) },
      null, mkFlip(),
    ]);
    // First show the position before the mistake with the tempting move as a red arrow, then play it.
    board.set({ fen: m.fenBefore, last: lastOf(m), arrows: [{ from: m.badMove.from, to: m.badMove.to, color: "r", op: 0.7 }], marks: {}, movable: null });
    panel();
    st.t0 = setTimeout(() => {
      if (!alive(m) || st.phase !== "spot") return;
      board.set({ fen: m.fenAfter, last: [m.badMove.from, m.badMove.to], anim: mkAnim(m.badMove), arrows: [], marks: { [m.badMove.to]: "bad" }, movable: m.punisher, onMove });
      mkSnd(m.badMove);
    }, 900);
  }
  function onMove(from, to) {
    const m = st.m; if (!m || st.phase !== "spot") return false;
    const want = m.bite[0];
    if (from === want.from && to === want.to) { reveal(true); return true; }
    st.tries++;
    playSound("bad"); board.shake();
    let san = "?"; try { san = new Chess(m.fenAfter).move({ from, to, promotion: "q" }).san; } catch (e) {}
    st.msg = `<div class="msg bad">✗ <b>${esc(san)}</b> doesn't punish it. ${st.tries >= 2 ? "Here's how it's done." : "Look for checks, captures, and moves that attack two things at once."}</div>`;
    panel();
    if (st.tries >= 2) st.t0 = setTimeout(() => alive(m) && st.phase === "spot" && reveal(false), 1100);
    else hint();
    return false;
  }
  function hint() {
    const m = st.m; if (!m || st.phase !== "spot") return;
    st.hint = Math.min(2, st.hint + 1);
    const w = m.bite[0];
    board.set({ fen: m.fenAfter, last: [m.badMove.from, m.badMove.to], marks: { [m.badMove.to]: "bad", [w.from]: "hint" }, arrows: st.hint >= 2 ? [{ from: w.from, to: w.to, color: "b", op: 0.75 }] : [], movable: m.punisher, onMove });
    panel();
  }
  function reveal(found) {
    const m = st.m; if (!m) return;
    stop();
    const first = found && st.tries === 0 && st.hint === 0;
    st.phase = "bite"; st.found = found; st.first = first;
    if (!P.mistakesSeen[m.id]) {
      P.mistakesSeen[m.id] = first ? 2 : 1; save();
      try { motivation.onProgress("quiz", { key: "mistake", firstTry: first }); } catch (e) {}
    }
    ctlBar([
      { id: "mkl", l: "← All mistakes", t: "Back to the list of mistakes", f: listView },
      { id: "mkb", l: "◀ Back", t: "One move back (←)", f: () => { stop(); show(Math.max(0, st.i - 1)); } },
      { id: "mkf", l: "Next ▶", t: "One move forward (→)", f: () => { stop(); show(Math.min(m.bite.length, st.i + 1), true); } },
      { id: "mkp", l: "↻ Replay", t: "Watch the punishment again", f: () => { show(0); auto(); } },
      null, mkFlip(),
    ]);
    if (found) { mkSnd(m.bite[0]); show(1, true); } else show(0);
    auto();
  }
  function auto() {
    const m = st.m; clearInterval(st.timer);
    st.timer = setInterval(() => {
      if (!alive(m) || st.phase !== "bite" || st.i >= m.bite.length) return clearInterval(st.timer);
      show(st.i + 1, true);
    }, 1250);
  }
  function show(i, anim) {
    const m = st.m; st.i = i; st.phase = "bite";
    const mv = i ? m.bite[i - 1] : m.badMove;
    const fen = i ? mv.fen : m.fenAfter;
    const next = m.bite[i];
    const marks = {};
    if (i === 0) marks[m.badMove.to] = "bad";
    else if (mv.san.includes("x")) marks[mv.to] = "capt";
    if (i && mv.mate) { const k = mkKingSq(fen); if (k) marks[k] = "mated"; }
    const arrows = next ? [{ from: next.from, to: next.to, color: i % 2 === 0 ? "r" : "y", op: 0.7 }] : [];
    board.set({ fen, last: [mv.from, mv.to], marks, arrows, movable: null, anim: anim ? mkAnim(mv) : null });
    if (anim && i) mkSnd(mv);
    panel();
  }
  function better() {
    const m = st.m; stop(); st.phase = "better";
    board.set({ fen: m.fenBefore, last: lastOf(m), marks: {}, movable: null, arrows: [{ from: m.badMove.from, to: m.badMove.to, color: "r", op: 0.45 }].concat(m.good.map((g) => ({ from: g.from, to: g.to, color: "g", op: 0.8 }))) });
    panel();
    const items = []; try { const w = whyNot(m.fenBefore, m.badMove.san, m.good.map((g) => g.san), m.mover); if (w) items.push(w); } catch (e) {}
    const box = $("#mkwhy");
    if (box && items.length) { box.innerHTML = whyPanelHTML(m.fenBefore, m.good.map((g) => g.san), items, `Engine check: ${esc(m.badMove.san)} vs the better moves`); engineCompare(m.fenBefore, m.good.map((g) => g.san), items, box, m.mover); }
  }
  function panel() {
    const m = st.m; if (!m) return;
    const tag = mine(m) ? `<div class="mkwho mine">⚠️ A mistake to avoid as ${sideName(m.mover)}</div>` : `<div class="mkwho theirs">🎯 ${sideName(m.mover)}'s mistake: learn to punish it</div>`;
    let h = `<div class="mk mkv">${tag}<h3>${esc(m.n)}</h3>`;
    const ctx = `<div class="mkctx muted">${esc(sansPgn(m.pre.map((x) => x.san)))} <b class="r">${esc(badLbl(m))}</b></div>`;
    if (st.phase === "spot") {
      h += ctx;
      h += `<div class="bubble mkq"><div class="who"><b>${sideName(m.mover)} plays ${esc(badLbl(m))}</b></div><p>It looks natural, but it's a mistake. <b>Why?</b> ${mine(m) ? `Switch sides: you're ${sideName(m.punisher)} now.` : `You're ${sideName(m.punisher)}.`} Play the move that punishes it on the board.</p></div>`;
      if (st.hint === 1) h += `<div class="msg">💡 The punishing move starts from the <span class="b">blue square</span>.</div>`;
      if (st.hint >= 2) h += `<div class="msg">💡 Follow the <span class="b">blue arrow</span>.</div>`;
      h += st.msg;
    } else if (st.phase === "bite") {
      const done = st.i >= m.bite.length;
      const cur = st.i ? m.bite[st.i - 1] : null;
      h += `<div class="mkreason"><span>Why it's bad</span>${esc(m.reason)}</div>`;
      if (st.found && st.i <= 1) h += `<div class="msg good">✓ ${st.first ? "Spot on, first try!" : "That's it!"} <b>${esc(biteLbl(m, 0))}</b> is the punishment.</div>`;
      h += `<div class="bubble ${cur && cur.mate ? "matebox" : st.i % 2 ? "theirs" : "mine"}">${cur ? `<div class="who"><b>${esc(biteLbl(m, st.i - 1))}</b>${cur.mate ? ' <span class="mate">CHECKMATE</span>' : cur.check ? ' <span class="chk">check</span>' : ""} <span class="muted">${st.i % 2 ? sideName(m.punisher) + " punishes" : sideName(m.mover) + " replies"}</span></div>${cur.cm ? `<p>${esc(cur.cm)}</p>` : ""}` : `<div class="who"><b>${esc(badLbl(m))}</b> <span class="muted">the mistake</span></div><p>Watch what happens next. <span class="r">Red arrows</span> are the punishing moves, <span class="y">yellow</span> the replies.</p>`}</div>`;
      h += `<div class="ml mkml"><span class="bad ${st.i === 0 ? "cur" : ""}" data-k="0">${esc(badLbl(m))}</span>${m.bite.map((x, j) => `<span class="${j === st.i - 1 ? "cur" : ""}" data-k="${j + 1}">${esc(biteLbl(m, j))}</span>`).join("")}</div>`;
      h += `<div class="row"><span class="muted">Step ${st.i}/${m.bite.length}</span></div>`;
      if (done) {
        h += `<div class="mkfull"><p>${esc(m.why)}</p>${m.endNote && m.endNote !== (m.bite[m.bite.length - 1].cm || "") ? `<p>${esc(m.endNote)}</p>` : ""}</div>`;
        h += `<div class="mkkid"><span>🧒 Simple version</span>${esc(m.kid)}</div>`;
        h += `<div class="row">${m.good.length ? `<button class="btn" id="mkbetter">✅ Show better moves</button>` : ""}${st.k + 1 < list.length ? `<button class="btn pri" id="mknext">Next mistake →</button>` : `<button class="btn pri" id="mkback">← Back to all mistakes</button>`}</div>`;
      }
    } else if (st.phase === "better") {
      h += `<div class="mkreason"><span>Why it's bad</span>${esc(m.reason)}</div>`;
      h += `<div class="bubble mine"><div class="who"><b>Better here: ${m.good.map((g) => esc(mvLabel(m.pre.length + 1, g.san))).join(", ")}</b></div><p><span class="g">Green arrows</span> are good moves in this position. The faint <span class="r">red arrow</span> is the mistake.</p></div>`;
      h += `<div id="mkwhy"></div>`;
      h += `<div class="row"><button class="btn" id="mkagain">↻ Watch it again</button>${st.k + 1 < list.length ? `<button class="btn pri" id="mknext">Next mistake →</button>` : `<button class="btn pri" id="mkback">← Back to all mistakes</button>`}</div>`;
    }
    h += `</div>`;
    $("#panel").innerHTML = h;
    $("#panel").querySelectorAll(".mkml span").forEach((s) => (s.onclick = () => { stop(); show(+s.dataset.k); }));
    const on = (id, f) => { const e = $("#" + id); if (e) e.onclick = f; };
    on("mkbetter", better); on("mknext", () => open(st.k + 1)); on("mkback", listView);
    on("mkagain", () => { reveal(false); });
  }
  view.key = (e) => {
    if (!st.m) return commonKeys(e, {});
    commonKeys(e, {
      ArrowLeft: () => st.phase === "bite" && (stop(), show(Math.max(0, st.i - 1))),
      ArrowRight: () => st.phase === "bite" && (stop(), show(Math.min(st.m.bite.length, st.i + 1), true)),
      Escape: listView,
      h: hint, H: hint,
    });
  };
  const deep = curHash().split("-")[3];
  if (deep && /^\d+$/.test(deep) && list[+deep]) open(+deep); else listView();
}

function ctlBar(btns) {
  $("#bctl").innerHTML = btns.map((b) => b ? `<button class="cb ${b.cls || ""}" id="${b.id}" title="${esc(b.t || "")}">${b.l}</button>` : `<span class="sp"></span>`).join("");
  btns.forEach((b) => b && b.f && ($("#" + b.id).onclick = b.f));
}
function flipBtn() { return { id: "flip", l: "⇅ Flip board", t: "Turn the board around (F)", f: () => { board.state.orient = board.state.orient === "w" ? "b" : "w"; board.render(); } }; }
function commonKeys(e, h) {
  if (e.key === "f" || e.key === "F") { board.state.orient = board.state.orient === "w" ? "b" : "w"; board.render(); }
  if (h[e.key]) { e.preventDefault(); h[e.key](); }
}

// ======== LEARN ========
function learnTab(op) {
  const st = { node: op.tree.root };
  const qs = new URLSearchParams("");
  if (ROUTE_NODE && op.byId[ROUTE_NODE]) st.node = op.byId[ROUTE_NODE];
  view.learn = st;

  function go(n, anim) {
    st.tried = null;
    const prev = st.node;
    st.node = n;
    markSeen(op, n);
    if (anim && n.parent === prev && n.san) moveSound(prev.fen, n.from, n.to);
    draw(anim && n.parent === prev ? n : null);
  }
  function draw(animNode) {
    const n = st.node, user = op.side;
    const toMove = sideOfPly(n.ply);
    const arrows = [];
    n.ch.forEach((c, i) => {
      if (toMove === user) arrows.push({ from: c.from, to: c.to, color: "g", op: i ? 0.55 : 0.85 });
      else arrows.push({ from: c.from, to: c.to, color: "o", op: i === 0 ? 0.85 : 0.5, w: i === 0 ? 16 : 12 });
    });
    const anim = animNode ? animList(animNode) : null;
    board.set({ fen: n.fen, last: n.san ? [n.from, n.to] : null, arrows, movable: n.ch.length ? toMove : null, marks: {}, anim, onMove: onBoardMove });
    renderPanel();
  }
  function onBoardMove(from, to) {
    const n = st.node;
    const c = childByMove(n, from, to);
    if (c) { go(c, false); return true; }
    const toMove = sideOfPly(n.ply);
    playSound("bad"); board.shake();
    if (toMove === op.side) {
      let san = null; try { san = new Chess(n.fen).move({ from, to, promotion: "q" }).san; } catch (e) {}
      if (san) {
        st.tried = { nodeId: n.id, w: whyNot(n.fen, san, n.ch.map((c) => c.san), op.side) };
        renderPanel();
        const ar = [{ from: n.ch[0].from, to: n.ch[0].to, color: "g" }, { from, to, color: "y", op: 0.7, w: 12 }];
        if (st.tried.w && st.tried.w.refute) ar.push({ from: st.tried.w.refute.from, to: st.tried.w.refute.to, color: "r", op: 0.8 });
        setTimeout(() => board.set({ arrows: ar }), 0);
        const tb = document.querySelector(".tried"); if (tb) tb.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    } else {
      toast(`That reply isn't one of the common lines covered here. Want to test it? Open <b>Free play</b>.`, "warn");
    }
    return false;
  }
  function renderPanel() {
    const n = st.node, user = op.side, toMove = sideOfPly(n.ply);
    const path = pathTo(n);
    const line = labelOf(n) || (n.ch[0] ? labelOf(n.ch[0]) : "");
    let html = `<div class="coach">`;
    html += `<div class="cline">${n.san ? esc(line) : "Start position"}</div>`;
    if (!n.san) {
      html += `<div class="bubble intro"><div class="who">Coach</div><p>${esc(op.summary)}</p><p>You play <b>${sideName(user)}</b>. ${user === "w" ? "You move first." : "White moves first, and the orange arrows show the replies White plays most often."} Make every move on the board by dragging or tapping.</p></div>`;
    } else {
      const mine = sideOfPly(n.ply - 1) === user;
      html += `<div class="bubble ${mine ? "mine" : "theirs"}"><div class="who">${mine ? "Your move" : "Opponent played"} <b>${nodeLabel(n)}${n.nag || ""}</b>${n.mate ? ' <span class="mate">CHECKMATE</span>' : n.check ? ' <span class="chk">check</span>' : ""}</div>${n.club ? `<div class="clubnote"><b>Club favorite.</b> You'll meet this move a lot in club and online games. It's not the strongest choice, and the coach shows you exactly how to make it pay.</div>` : ""}${n.cm ? `<p>${esc(n.cm)}</p>` : ""}${factsHTML(op, n, mine, 4, n.cm ? "What this move does" : mine ? "Why this move" : "What it's trying to do")}</div>`;
    }
    if (!n.ch.length) {
      html += `<div class="next done"><h4>✓ End of this line</h4><p>You've reached the end of <b>${esc(line)}</b>. Try another branch, or practice it from memory.</p>
        <div class="row"><button class="btn pri" id="nextBranch">Next new branch →</button><a class="btn" href="#op-${op.id}-drill">🎯 Practice from memory</a><a class="btn" href="#op-${op.id}-free-n${n.id}">♟ Free play from here</a></div></div>`;
    } else if (toMove === user) {
      const c0 = n.ch[0];
      html += `<div class="next you"><h4>Your move</h4><p>Play <b class="mv">${nodeLabel(c0)}</b>${n.ch.length > 1 ? ` <span class="muted">(also good: ${n.ch.slice(1).map((c) => nodeLabel(c)).join(", ")})</span>` : ""}. Follow the <span class="g">green arrow</span>: drag the piece or tap it, then tap the square.</p>${factsHTML(op, c0, true, 2, "The idea")}
        <div class="row"><button class="btn pri" id="playIt">▶ Play it for me</button></div></div>`;
      const tried = st.tried && st.tried.nodeId === n.id ? st.tried.w : null;
      if (tried) html += `<div class="tried"><div class="trh">You tried <b>${esc(tried.san)}</b>. Here's why the coach prefers <b>${esc(c0.san)}</b>:</div>${whyRowHTML(tried, "t")}<div class="muted small">The <span class="r">red arrow</span> shows how your opponent would punish it (when there's a direct punishment). Try the book move, or test your idea in Free play.</div></div>`;
      const exclude = n.ch.map((c) => c.san).concat(tried ? [tried.san] : []);
      st.whyItems = candidateMoves(n.fen, exclude, 4).map((m) => whyNot(n.fen, m.san, n.ch.map((c) => c.san), op.side)).filter(Boolean);
      st.whyAll = (tried ? [tried] : []).concat(st.whyItems);
      html += whyPanelHTML(n.fen, n.ch.map((c) => c.san), st.whyItems, `Why not something else? <span class="muted">Tempting alternatives and what's wrong with them</span>`);
    } else {
      html += `<div class="next opp"><h4>What can your opponent play? <span class="muted">(${n.ch.length} option${n.ch.length > 1 ? "s" : ""})</span></h4>
      <p class="muted">Tap an option, or play it on the board yourself, to see what it means and how to answer it.</p><div class="opts">`;
      orderedKids(n).forEach(({ c, i }) => {
        const seen = subtreeSeen(c, new Set(P.seen[op.id] || []));
        const reply = c.ch[0];
        const top = factsFor(op, c).find((f) => ["mate", "check", "threat", "attack", "pin", "pressure", "capture"].includes(f.k));
        html += `<button class="opt ${i === 0 ? "main" : ""} ${c.club ? "club" : ""}" data-id="${c.id}">
          <div class="oh"><b>${nodeLabel(c)}</b>${kidTag(c, i)}${c.label && c.label !== line ? `<span class="olab">${esc(c.label.replace(/^Club favorite: /, ""))}</span>` : ""}${seen ? '<span class="tick">✓</span>' : ""}</div>
          ${c.cm ? `<div class="oc">${esc(c.cm)}</div>` : ""}
          ${top ? `<div class="ofact"><i>${FACT_ICON[top.k]}</i>${esc(factText(top, false))}</div>` : ""}
          ${reply ? `<div class="ans">Your answer: <b>${nodeLabel(reply)}</b></div>` : ""}
        </button>`;
      });
      html += `</div></div>`;
    }
    html += `</div>`;
    // move list
    html += `<div class="mlist"><div class="mlh">Moves</div><div class="ml"><span class="mv0 ${!n.san ? "cur" : ""}" data-id="${op.tree.root.id}">Start</span>${path.map((p) => `<span class="${p === n ? "cur" : ""} ${sideOfPly(p.ply - 1) === user ? "u" : "t"}" data-id="${p.id}">${p.ply % 2 ? Math.ceil(p.ply / 2) + "." : ""}${p.san}</span>`).join("")}</div></div>`;
    html += `<details class="tips"><summary>Key ideas & things to remember</summary><ul>${op.ideas.concat(op.remember).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>`;
    $("#panel").innerHTML = html;
    const pi = $("#playIt"); if (pi) pi.onclick = () => go(n.ch[0], true);
    if (n.ch.length && toMove === user && st.whyAll && st.whyAll.length) {
      engineCompare(n.fen, n.ch.map((c) => c.san), st.whyAll, $("#panel"), op.side);
      $("#panel").querySelectorAll(".why").forEach((row) => (row.onclick = () => {
        try {
          const m = new Chess(n.fen).move(row.dataset.san);
          const ar = [{ from: n.ch[0].from, to: n.ch[0].to, color: "g" }, { from: m.from, to: m.to, color: "y", op: 0.75, w: 12 }];
          const w = st.whyAll.find((x) => x.san === row.dataset.san);
          const rf = row.dataset.refute ? { from: row.dataset.refute.slice(0, 2), to: row.dataset.refute.slice(2, 4) } : w && w.refute;
          if (rf) ar.push({ from: rf.from, to: rf.to, color: "r", op: 0.8 });
          board.set({ arrows: ar });
          $("#panel").querySelectorAll(".why").forEach((r) => r.classList.toggle("on", r === row));
        } catch (e) {}
      }));
    }
    $("#panel").querySelectorAll(".opt").forEach((b) => (b.onclick = () => go(op.byId[b.dataset.id], true)));
    $("#panel").querySelectorAll(".ml span").forEach((s) => (s.onclick = () => go(op.byId[s.dataset.id])));
    const nb = $("#nextBranch"); if (nb) nb.onclick = nextBranch;
    const ml = $(".ml"); if (ml) ml.scrollLeft = ml.scrollWidth;
  }
  function nextBranch() {
    const seen = new Set(P.seen[op.id] || []);
    let a = st.node;
    while (a) { const c = a.ch.find((x) => !subtreeSeen(x, seen)); if (c) { go(a); toast(`Branch point: try <b>${nodeLabel(c)}</b>${c.label ? " (" + esc(c.label) + ")" : ""}`); return; } a = a.parent; }
    toast("🎉 You've explored every line in this opening! Now try Practice or Puzzles.", "good");
    go(op.tree.root);
  }
  ctlBar([
    { id: "rst", l: "⏮ Start", t: "Go back to move 1", f: () => go(op.tree.root) },
    { id: "bk", l: "◀ Back", t: "One move back (←)", f: () => st.node.parent && go(st.node.parent) },
    { id: "fw", l: "Next ▶", t: "One move forward on the main line (→)", f: () => st.node.ch[0] && go(st.node.ch[0], true) },
    { id: "end", l: "End ⏭", t: "Jump to the end of the main line", f: () => { let x = st.node; while (x.ch[0]) x = x.ch[0]; go(x); } },
    null, flipBtn(),
    { id: "fp", l: "🧪 Free play", t: "Test your own ideas from this position", f: () => (location.hash = `#op-${op.id}-free-n${st.node.id}`) },
  ]);
  view.key = (e) => commonKeys(e, { ArrowLeft: () => st.node.parent && go(st.node.parent), ArrowRight: () => st.node.ch[0] && go(st.node.ch[0], true) });
  markSeen(op, st.node);
  draw();
}

function animList(n) {
  const a = [{ from: n.from, to: n.to }];
  if (/^O-O/.test(n.san)) {
    const r = n.ply % 2 ? "1" : "8";
    a.push(n.san.startsWith("O-O-O") ? { from: "a" + r, to: "d" + r } : { from: "h" + r, to: "f" + r });
  }
  return a;
}

// ======== DRILL ========
function drillTab(op) {
  const st = { node: op.tree.root, mode: "random", running: false, mistakes: 0, tries: 0, hint: 0, total: P.drills[op.id] || 0 };
  view.drill = st;
  function start() {
    st.node = op.tree.root; st.running = true; st.mistakes = 0; st.tries = 0; st.hint = 0; st.done = false; st.lastMsg = "";
    board.set({ fen: START, last: null, arrows: [], marks: {}, movable: null, onMove });
    step();
  }
  function step() {
    const n = st.node;
    if (!n.ch.length) return finish();
    const toMove = sideOfPly(n.ply);
    if (toMove === op.side) {
      st.tries = 0; st.hint = 0;
      board.set({ fen: n.fen, last: n.san ? [n.from, n.to] : null, arrows: [], marks: {}, movable: op.side, onMove });
      panel();
    } else {
      board.set({ movable: null, arrows: [] });
      if (st.mode === "choose") { panel(); return; }
      panel("thinking");
      setTimeout(() => {
        if (view.drill !== st) return;
        const c = st.mode === "main" ? n.ch[0] : weightedPick(n, op, new Set(P.seen[op.id] || []));
        oppPlay(c);
      }, 550);
    }
  }
  function oppPlay(c) {
    const n = st.node;
    st.node = c; markSeen(op, c);
    moveSound(n.fen, c.from, c.to);
    st.lastMsg = `<b>${nodeLabel(c)}</b>${c.club ? ' <span class="tag club">Club favorite</span>' : ""}${c.label && c.label !== labelOf(n) ? ` <span class="olab">${esc(c.label.replace(/^Club favorite: /, ""))}</span>` : ""} ${c.cm ? esc(c.cm) : ""}${factsHTML(op, c, false, 2)}`;
    st.lastKind = "opp";
    board.set({ fen: c.fen, last: [c.from, c.to], anim: animList(c), movable: null });
    setTimeout(() => view.drill === st && step(), 250);
  }
  function onMove(from, to) {
    const n = st.node;
    const c = childByMove(n, from, to);
    if (c) {
      st.node = c; markSeen(op, c);
      moveSound(n.fen, from, to);
      st.lastMsg = `✓ <b>${nodeLabel(c)}</b> ${c.cm ? esc(c.cm) : ""}${factsHTML(op, c, true, 2)}`;
      st.lastKind = "good";
      board.set({ fen: c.fen, last: [from, to], marks: { [to]: "good" }, movable: null, arrows: [] });
      setTimeout(() => view.drill === st && step(), 350);
      return true;
    }
    st.mistakes++; st.tries++;
    playSound("bad"); board.shake();
    let san = "?"; try { const ch = new Chess(n.fen); san = ch.move({ from, to, promotion: "q" }).san; } catch (e) {}
    const w = san !== "?" ? whyNot(n.fen, san, n.ch.map((c) => c.san), op.side) : null;
    st.lastMsg = `✗ <b>${san}</b> isn't the repertoire move here.${st.tries >= 2 ? ` The answer is <b>${nodeLabel(n.ch[0])}</b>. Follow the arrow.` : " Try again, or use the hint."}${w ? `<div class="engstat"></div>${whyRowHTML(w, "d")}` : ""}`;
    st.lastKind = "bad";
    st.lastWhy = w ? { fen: n.fen, book: n.ch.map((c) => c.san), w } : null;
    if (st.tries >= 2) board.set({ arrows: [{ from: n.ch[0].from, to: n.ch[0].to, color: "g" }] });
    else if (w && w.refute) board.set({ arrows: [{ from: w.refute.from, to: w.refute.to, color: "r", op: 0.75 }] });
    panel();
    if (st.lastWhy) engineCompare(st.lastWhy.fen, st.lastWhy.book, [st.lastWhy.w], $("#panel"), op.side);
    return false;
  }
  function hint() {
    const n = st.node; if (!n.ch.length || sideOfPly(n.ply) !== op.side) return;
    st.hint++;
    if (st.hint === 1) board.set({ marks: { [n.ch[0].from]: "hint" } });
    else board.set({ arrows: [{ from: n.ch[0].from, to: n.ch[0].to, color: "g" }], marks: { [n.ch[0].from]: "hint" } });
  }
  function finish() {
    st.running = false; st.done = true;
    P.drills[op.id] = (P.drills[op.id] || 0) + 1; save();
    playSound(st.mistakes ? "move" : "good");
    board.set({ movable: null });
    panel();
  }
  function panel(state) {
    const n = st.node;
    let h = `<div class="drill"><h3>Play the ${esc(op.name)} from memory</h3>`;
    if (!st.running && !st.done) {
      h += `<p>You play <b>${sideName(op.side)}</b>. The computer chooses your opponent's replies from the book. Unexplored branches come up more often, so you'll see every line over time.</p>
      <div class="seg" id="dmode">${[["random", "Random replies"], ["main", "Main line only"], ["choose", "I choose replies"]].map(([v, l]) => `<button data-v="${v}" class="${st.mode === v ? "on" : ""}">${l}</button>`).join("")}</div>
      <p class="muted">Lines finished: ${st.total}</p>
      <button class="btn pri big" id="dstart">▶ Start</button>`;
    } else if (st.done) {
      h += `<div class="result ${st.mistakes ? "" : "perfect"}"><h4>${st.mistakes ? "Line complete" : "Perfect! ✓"}</h4><p><b>${esc(labelOf(n))}</b></p><p>Mistakes: ${st.mistakes}</p><p class="muted">${esc(pgnOf(pathTo(n)))}</p></div>
      ${st.lastMsg ? `<div class="msg ${st.lastKind}">${st.lastMsg}</div>` : ""}
      <div class="row"><button class="btn pri" id="dagain">Play another line →</button><a class="btn" href="#op-${op.id}-learn-n${n.id}">Review this line</a></div>`;
    } else {
      const toMove = sideOfPly(n.ply);
      h += `<div class="dstat"><span>Line: <b>${esc(labelOf(n) || "Main line")}</b></span><span>Mistakes: <b>${st.mistakes}</b></span></div>`;
      if (st.lastMsg) h += `<div class="msg ${st.lastKind}">${st.lastMsg}</div>`;
      if (state === "thinking") h += `<div class="turn opp">Opponent is choosing a reply…</div>`;
      else if (toMove === op.side) h += `<div class="turn you">${n.ply ? "Your move." : "Make your first move."}</div><div class="row"><button class="btn" id="dhint">💡 Hint (H)</button><button class="btn" id="dshow">Show move</button></div>`;
      else if (st.mode === "choose") {
        h += `<div class="turn opp">Pick your opponent's reply:</div><div class="opts">${n.ch.map((c, i) => `<button class="opt ${i ? "" : "main"}" data-id="${c.id}"><div class="oh"><b>${nodeLabel(c)}</b>${i ? '<span class="tag alt">Alternative</span>' : '<span class="tag main">Main line</span>'}${c.club ? '<span class="tag club">Club favorite</span>' : ""}${c.label ? `<span class="olab">${esc(c.label.replace(/^Club favorite: /, ""))}</span>` : ""}</div></button>`).join("")}</div>`;
      }
      h += `<div class="ml small">${esc(pgnOf(pathTo(n)))}</div>`;
      h += `<button class="btn ghost" id="dquit">↺ Start over</button>`;
    }
    h += `</div>`;
    $("#panel").innerHTML = h;
    const dm = $("#dmode"); if (dm) dm.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; st.mode = b.dataset.v; panel(); };
    const s = $("#dstart"); if (s) s.onclick = start;
    const a = $("#dagain"); if (a) a.onclick = start;
    const q = $("#dquit"); if (q) q.onclick = start;
    const hb = $("#dhint"); if (hb) hb.onclick = hint;
    const sb = $("#dshow"); if (sb) sb.onclick = () => { st.hint = 1; hint(); };
    $("#panel").querySelectorAll(".opt").forEach((b) => (b.onclick = () => oppPlay(op.byId[b.dataset.id])));
  }
  ctlBar([flipBtn(), null, { id: "rs", l: "↺ Start over", t: "Start again from move 1", f: start }]);
  view.key = (e) => commonKeys(e, { h: hint, H: hint });
  board.set({ fen: START, movable: null, onMove });
  panel();
}

// ======== TRAPS ========
function trapsTab(op) {
  const st = { trap: null, i: 0, moves: [] };
  function list() {
    st.trap = null;
    board.set({ fen: (op.trunk || op.tree.root).fen, last: null, arrows: [], marks: {}, movable: null });
    let h = `<div class="traps"><h3>Where checkmates & danger come from</h3><ul class="mates">${op.mates.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>`;
    h += `<h3>Risks to keep in mind</h3><ul class="risks">${op.risks.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>`;
    if (!(op.traps || []).length) h += `<p class="muted">This opening has no named traps. Its dangers are covered in the lines and key ideas. Use Learn to see every opponent reply.</p>`;
    else h += `<h3>Traps (${op.traps.length})</h3><div class="tlist">${op.traps.map((t, i) => `<button class="tcard ${t.t}" data-i="${i}"><span class="tt">${t.t === "win" ? "✅ Trap you can set" : "⚠️ Trap to avoid"}</span><b>${esc(t.n)}</b><span>${esc(t.d)}</span></button>`).join("")}</div>`;
    h += `</div>`;
    $("#panel").innerHTML = h;
    $("#panel").querySelectorAll(".tcard").forEach((b) => (b.onclick = () => open(+b.dataset.i)));
    ctlBar([flipBtn()]);
  }
  function open(i) {
    const t = op.traps[i];
    st.trap = t; st.ti = i; st.i = 0; st.moves = playLine(t.p, t.n).moves;
    ctlBar([
      { id: "tl", l: "← All traps", f: list },
      { id: "t0", l: "⏮ Start", f: () => show(0) },
      { id: "tb", l: "◀ Back", f: () => show(Math.max(0, st.i - 1)) },
      { id: "tf", l: "Next ▶", f: () => show(Math.min(st.moves.length, st.i + 1), true) },
      { id: "tp", l: "▶▶ Play all", f: auto },
      null, flipBtn(),
    ]);
    show(0);
  }
  function auto() { clearInterval(st.timer); st.timer = setInterval(() => { if (!st.trap || st.i >= st.moves.length || !$(".trapv")) return clearInterval(st.timer); show(st.i + 1, true); }, 1100); }
  function show(i, anim) {
    st.i = i;
    const t = st.trap, m = st.moves[i - 1];
    if (i === st.moves.length && !P.trapsSeen[op.id + "-" + st.ti]) { P.trapsSeen[op.id + "-" + st.ti] = 1; save(); }
    const fen = i ? m.fen : START;
    const marks = {};
    let mateSq = null;
    if (m && m.mate) { const ch = new Chess(fen); for (const row of ch.board()) for (const p of row) if (p && p.type === "k" && p.color === ch.turn()) mateSq = p.square; if (mateSq) marks[mateSq] = "mated"; }
    const next = st.moves[i];
    board.set({ fen, last: m ? [m.from, m.to] : null, marks, movable: null, arrows: next ? [{ from: next.from, to: next.to, color: next.key ? "r" : "b", op: 0.55 }] : [], anim: anim && m ? [{ from: m.from, to: m.to }] : null });
    if (anim && m) playSound(m.mate ? "good" : m.san.includes("x") ? "capture" : "move");
    const sans = st.moves.map((x) => x.san);
    let h = `<div class="trapv ${t.t}"><div class="tt">${t.t === "win" ? "✅ Trap you can set" : "⚠️ Trap to avoid"}</div><h3>${esc(t.n)}</h3><p>${esc(t.d)}</p>`;
    h += `<div class="bubble ${m && m.mate ? "matebox" : ""}">${m ? `<div class="who"><b>${mvLabel(i, m.san)}${m.nag || ""}</b>${m.mate ? ' <span class="mate">CHECKMATE</span>' : m.check ? ' <span class="chk">check</span>' : ""}</div><p>${esc(m.cm || "")}</p>${(() => { const fb = i > 1 ? st.moves[i - 2].fen : START; const pm = st.moves[i - 2]; const fs = explainMove(fb, m.san, pm ? { to: pm.to, captured: pm.san.includes("x") } : null, op.side); const mine = (i % 2 === 1) === (op.side === "w"); return `<div class="facts">${fs.map((f) => `<div class="fact k-${f.k}"><i>${FACT_ICON[f.k]}</i><span>${esc(factText(f, mine))}</span></div>`).join("")}</div>`; })()}` : `<p>Press ▶ to step through the trap, or ▶▶ to play it automatically. The <span class="b">blue arrow</span> shows the next move, and the <span class="r">red arrow</span> marks the key move.</p>`}</div>`;
    h += `<div class="ml">${sans.map((s, k) => `<span class="${k === i - 1 ? "cur" : ""}" data-k="${k + 1}">${(k + 1) % 2 ? Math.ceil((k + 1) / 2) + "." : ""}${s}</span>`).join("")}</div>`;
    h += `<div class="row"><span class="muted">Step ${i}/${st.moves.length}</span></div>`;
    if (i === st.moves.length && t.t === "win") h += `<div class="row"><a class="btn pri" href="#op-${op.id}-puzzles">Practice it in Puzzles →</a></div>`;
    h += `</div>`;
    $("#panel").innerHTML = h;
    $("#panel").querySelectorAll(".ml span").forEach((s) => (s.onclick = () => show(+s.dataset.k)));
  }
  view.key = (e) => commonKeys(e, { ArrowLeft: () => st.trap && show(Math.max(0, st.i - 1)), ArrowRight: () => st.trap && show(Math.min(st.moves.length, st.i + 1), true) });
  list();
}

// ======== PUZZLES (shared component) ========
function puzzleRunner(list, opts = {}) {
  const st = { i: 0, solved: false, tries: 0, hint: 0 };
  view.pz = st;
  function load(i) {
    st.i = (i + list.length) % list.length; st.solved = false; st.tries = 0; st.hint = 0; st.msg = "";
    const pz = list[st.i];
    const op = BY[pz.op];
    const ch = new Chess();
    let prevFen = START, last = null;
    pz.prelude.forEach((s) => { prevFen = ch.fen(); const m = ch.move(s); last = m; });
    st.pz = pz; st.op = op;
    board.set({ fen: prevFen, orient: op.side, last: null, arrows: [], marks: {}, movable: null, onMove });
    if (last) setTimeout(() => { if (view.pz !== st) return; board.set({ fen: pz.fen, last: [last.from, last.to], anim: [{ from: last.from, to: last.to }], movable: op.side }); playSound(last.captured ? "capture" : "move"); }, 350);
    else board.set({ fen: pz.fen, movable: op.side });
    panel();
  }
  function onMove(from, to) {
    const pz = st.pz; if (st.solved) return false;
    const ch = new Chess(pz.fen);
    const ans = pz.answers.map((s) => { const c = new Chess(pz.fen); return c.move(s); });
    const hit = ans.find((a) => a.from === from && a.to === to);
    if (hit) {
      ch.move(hit.san);
      st.solved = true;
      P.solved[pz.id] = true; save();
      playSound("good");
      st.msg = "good";
      board.set({ fen: ch.fen(), last: [from, to], marks: { [to]: "good" }, movable: null, arrows: [] });
      // play follow-up
      if (pz.follow && pz.follow.length) setTimeout(() => {
        if (view.pz !== st || st.pz !== pz) return;
        try { const m = ch.move(pz.follow[0]); board.set({ fen: ch.fen(), last: [m.from, m.to], anim: [{ from: m.from, to: m.to }], marks: {} }); playSound(m.captured ? "capture" : "move"); } catch (e) {}
      }, 900);
      panel(hit.san);
      return true;
    }
    st.tries++;
    playSound("bad"); board.shake();
    let san = "?"; try { san = new Chess(pz.fen).move({ from, to, promotion: "q" }).san; } catch (e) {}
    st.msg = "bad"; st.bad = san;
    st.badWhy = san !== "?" ? whyNot(pz.fen, san, pz.answers, st.op.side) : null;
    panel();
    if (st.badWhy) { engineCompare(pz.fen, pz.answers, [st.badWhy], $("#panel"), st.op.side); if (st.badWhy.refute) board.set({ arrows: [{ from: st.badWhy.refute.from, to: st.badWhy.refute.to, color: "r", op: 0.75 }] }); }
    return false;
  }
  function hint() {
    if (st.solved) return;
    const pz = st.pz; const a = new Chess(pz.fen).move(pz.answers[0]);
    st.hint++;
    if (st.hint === 1) board.set({ marks: { [a.from]: "hint" } });
    else reveal();
  }
  function reveal() {
    const pz = st.pz; const a = new Chess(pz.fen).move(pz.answers[0]);
    board.set({ arrows: [{ from: a.from, to: a.to, color: "g" }], marks: { [a.from]: "hint" } });
    st.revealed = true; panel();
  }
  function panel(playedSan) {
    const pz = st.pz, op = st.op;
    const solvedCount = list.filter((p) => P.solved[p.id]).length;
    const kind = { branch: "Opponent goes off the main line", trap: "Trap: find the knockout", key: "Key moment", recall: "Remember the plan" }[pz.kind] || "Puzzle";
    let h = `<div class="pz"><div class="pzh"><span>${opts.global ? `<a href="#op-${op.id}-learn">${esc(op.name)}</a> · ` : ""}Puzzle ${st.i + 1}/${list.length}</span><span class="muted">${solvedCount} solved ${P.solved[pz.id] ? "· ✓" : ""}</span></div>`;
    h += `<div class="pzk">${kind}</div><h3>${pz.kind === "trap" && !st.solved && !st.revealed ? "Find the move that springs the trap" : esc(pz.title)}</h3>`;
    h += `<p class="prompt">You're playing <b>${sideName(op.side)}</b>. After <span class="pg">${esc(sansPgn(pz.prelude)) || "the start"}</span>, find your best move.</p>`;
    if (st.msg === "good") {
      h += `<div class="msg good"><b>✓ Correct: ${esc(playedSan || pz.answers[0])}</b>${pz.answers.length > 1 ? ` <span class="muted">(accepted: ${pz.answers.join(", ")})</span>` : ""}<p>${esc(pz.explain || "")}</p>${pz.follow && pz.follow.length ? `<p class="muted">Typical continuation: ${esc(pz.follow.join(" "))}</p>` : ""}</div>`;
      h += `<div class="row"><button class="btn pri" id="pnext">Next puzzle →</button>${!opts.global ? "" : `<a class="btn" href="#op-${op.id}-learn${pz.nodeId != null ? "-n" + pz.nodeId : ""}">See it in Learn</a>`}</div>`;
    } else {
      if (st.msg === "bad") h += `<div class="msg bad">✗ <b>${esc(st.bad)}</b> isn't it. ${st.tries >= 2 ? "Try the hint." : "Try again!"}${st.badWhy ? `<div class="engstat"></div>${whyRowHTML(st.badWhy, "p")}` : ""}</div>`;
      if (st.revealed) h += `<div class="msg info">Answer: <b>${esc(pz.answers[0])}</b>. ${esc(pz.explain || "")} <br><span class="muted">Play it on the board to continue.</span></div>`;
      h += `<div class="row"><button class="btn" id="phint">💡 Hint (H)</button><button class="btn" id="psol">Show solution</button><button class="btn ghost" id="pskip">Skip puzzle →</button></div>`;
    }
    h += `<div class="pdots">${list.slice(0, 60).map((p, k) => `<i class="${P.solved[p.id] ? "ok" : ""} ${k === st.i ? "cur" : ""}" data-k="${k}"></i>`).join("")}</div></div>`;
    $("#panel").innerHTML = h;
    const n = $("#pnext"); if (n) n.onclick = () => load(st.i + 1);
    const hb = $("#phint"); if (hb) hb.onclick = hint;
    const sb = $("#psol"); if (sb) sb.onclick = reveal;
    const sk = $("#pskip"); if (sk) sk.onclick = () => load(st.i + 1);
    $("#panel").querySelectorAll(".pdots i").forEach((d) => (d.onclick = () => load(+d.dataset.k)));
  }
  ctlBar([{ id: "pp", l: "◀ Previous", t: "Previous puzzle", f: () => load(st.i - 1) }, { id: "pr", l: "↺ Try again", t: "Restart this puzzle", f: () => load(st.i) }, { id: "pn", l: "Next ▶", t: "Next puzzle", f: () => load(st.i + 1) }, null, flipBtn()]);
  view.key = (e) => commonKeys(e, { h: hint, H: hint, ArrowRight: () => load(st.i + 1), ArrowLeft: () => load(st.i - 1) });
  const firstUnsolved = list.findIndex((p) => !P.solved[p.id]);
  load(firstUnsolved < 0 ? 0 : firstUnsolved);
}
function puzzlesTab(op) {
  if (!op.puzzles.length) { $("#panel").innerHTML = `<p>No puzzles yet.</p>`; return; }
  puzzleRunner(op.puzzles);
}

// ======== RUSH (global puzzles) ========
let rushSide = "all";
function rushView() {
  app.innerHTML = header("rush") + `<main class="op"><div class="ophead"><div class="ophd"><h1>Opening puzzles</h1><div class="opmeta"><span class="muted">${ALL_PUZZLES.length} puzzles from all ${OPS.length} openings, shuffled</span></div></div></div>
  <div class="seg" id="rside" style="margin:8px 0 12px">${[["all", "Both sides"], ["w", "Playing White"], ["b", "Playing Black"]].map(([v, l]) => `<button data-v="${v}" class="${rushSide === v ? "on" : ""}">${l}</button>`).join("")}</div>
  <div class="opgrid"><div class="bcol"><div id="bd"></div><div class="bctl" id="bctl"></div></div><div class="pcol" id="panel"></div></div></main>`;
  bindHeader();
  board = new Board($("#bd"));
  $("#rside").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; rushSide = b.dataset.v; rushView(); };
  let list = ALL_PUZZLES.filter((p) => rushSide === "all" || BY[p.op].side === rushSide);
  // shuffle deterministic per session
  list = list.map((p) => [Math.random(), p]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  puzzleRunner(list, { global: true });
}

// ======== NOTES ========
function notesTab(op) {
  board.set({ fen: op.trunk.fen, last: op.trunk.san ? [op.trunk.from, op.trunk.to] : null, movable: null, arrows: [] });
  const sec = (t, arr, cls) => `<h3>${t}</h3><ul class="${cls || ""}">${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  let h = `<div class="notes"><p class="lead">${esc(op.summary)}</p>`;
  h += sec("Key ideas", op.ideas) + sec("Things to remember", op.remember) + sec("Risks", op.risks, "risks") + sec("Where checkmates come from", op.mates, "mates");
  h += `<h3>Branch map: every line in this repertoire</h3><div class="bmap">`;
  op.lines.forEach(([name, pgn], li) => {
    const mv = playLine(pgn, name).moves;
    // find divergence node
    let n = op.tree.root; let div = null;
    for (const m of mv) { n = n.ch.find((c) => c.san === m.san); if (n && n.label === name && !div) div = n; }
    h += `<a class="bl" href="#op-${op.id}-learn-n${(div || n).id}"><b>${esc(name)}</b><span>${esc(sansPgn(mv.map((m) => m.san)))}</span></a>`;
  });
  h += `</div></div>`;
  $("#panel").innerHTML = h;
  ctlBar([flipBtn()]);
  view.key = (e) => commonKeys(e, {});
}

// ======== FREE PLAY ========
function freeTab(op) {
  const qs = new URLSearchParams("");
  const startNode = ROUTE_NODE && op.byId[ROUTE_NODE] ? op.byId[ROUTE_NODE] : op.tree.root;
  const st = { ch: new Chess(), hist: [] };
  // replay path to start node
  for (const n of pathTo(startNode)) { const m = st.ch.move(n.san); st.hist.push(m); }
  function bookNode() {
    let n = op.tree.root;
    for (const m of st.hist) { n = n.ch.find((c) => c.san === m.san); if (!n) return null; }
    return n;
  }
  function draw(anim) {
    const bn = bookNode();
    const last = st.hist[st.hist.length - 1];
    const arrows = bn ? bn.ch.map((c, i) => ({ from: c.from, to: c.to, color: sideOfPly(bn.ply) === op.side ? "g" : "o", op: i ? 0.45 : 0.75 })) : [];
    board.set({ fen: st.ch.fen(), last: last ? [last.from, last.to] : null, movable: st.ch.isGameOver() ? null : "both", arrows, marks: {}, anim, onMove });
    panel(bn);
  }
  function onMove(from, to) {
    let m; try { m = st.ch.move({ from, to, promotion: "q" }); } catch (e) { m = null; }
    if (!m) return false;
    st.hist.push(m);
    playSound(st.ch.isCheckmate() ? "good" : m.captured ? "capture" : "move");
    draw();
    return true;
  }
  function panel(bn) {
    const ch = st.ch;
    let status = ch.isCheckmate() ? `<span class="mate">CHECKMATE!</span> ${sideName(ch.turn() === "w" ? "b" : "w")} wins` : ch.isStalemate() ? "Stalemate" : ch.isDraw() ? "Draw" : `${sideName(ch.turn())} to move${ch.inCheck() ? ". <b>Check!</b>" : ""}`;
    let h = `<div class="free"><h3>Free play</h3><p class="muted">Move both sides freely to test ideas. Every legal move works. Arrows show book moves while you're still in the repertoire.</p>`;
    h += `<div class="fstat">${status}</div>`;
    if (st.hist.length) { const lm = st.hist[st.hist.length - 1]; const pm = st.hist[st.hist.length - 2]; const fs = explainMove(lm.before, lm.san, pm ? { to: pm.to, captured: pm.captured } : null, op.side); h += `<div class="facts"><div class="fh">Last move ${esc(lm.san)}: what it does</div>${fs.map((f) => `<div class="fact k-${f.k}"><i>${FACT_ICON[f.k]}</i><span>${esc(factText(f, lm.color === op.side))}</span></div>`).join("")}</div>`; }
    if (bn) {
      h += `<div class="msg good"><b>📖 In book:</b> ${esc(labelOf(bn) || op.name)}${bn.cm && bn.san ? `<p>${esc(bn.cm)}</p>` : ""}</div>`;
      if (bn.ch.length) h += `<div class="muted">Book moves here: ${bn.ch.map((c) => `<b>${nodeLabel(c)}</b>`).join(", ")}</div>`;
      else h += `<div class="muted">End of the book line. You're on your own now!</div>`;
    } else {
      h += `<div class="msg warn"><b>Out of book.</b> This position isn't in the repertoire. Test ideas here, or press Undo to go back.</div>`;
      // If the LAST move is what left the book, explain why the book move was preferred.
      let pn = op.tree.root, ok = true;
      for (const m of st.hist.slice(0, -1)) { pn = pn.ch.find((c) => c.san === m.san); if (!pn) { ok = false; break; } }
      const lm = st.hist[st.hist.length - 1];
      if (ok && lm && pn.ch.length) {
        const w = whyNot(lm.before, lm.san, pn.ch.map((c) => c.san), op.side);
        if (w) { st.freeWhy = { fen: lm.before, book: pn.ch.map((c) => c.san), w }; h += `<div class="tried"><div class="trh">The book move here was <b>${pn.ch.map((c) => nodeLabel(c)).join(" or ")}</b>. About <b>${esc(lm.san)}</b>:</div><div class="engstat"></div>${whyRowHTML(w, "f")}</div>`; }
      } else st.freeWhy = null;
    }
    h += `<div class="ml">${st.hist.map((m, k) => `<span>${(k + 1) % 2 ? Math.ceil((k + 1) / 2) + "." : ""}${m.san}</span>`).join("")}</div>`;
    h += `<div class="row"><button class="btn" id="fu">↶ Undo move</button><button class="btn" id="fr">↺ Reset board</button><a class="btn" href="#op-${op.id}-learn">← Back to Learn</a></div></div>`;
    $("#panel").innerHTML = h;
    $("#fu").onclick = undo;
    if (!bn && st.freeWhy) engineCompare(st.freeWhy.fen, st.freeWhy.book, [st.freeWhy.w], $("#panel"), op.side);
    $("#fr").onclick = () => { st.ch = new Chess(); st.hist = []; draw(); };
  }
  function undo() { if (!st.hist.length) return; st.ch.undo(); st.hist.pop(); draw(); }
  ctlBar([{ id: "u", l: "↶ Undo move", t: "Take back the last move", f: undo }, null, flipBtn()]);
  view.key = (e) => commonKeys(e, { ArrowLeft: undo });
  draw();
}

window.__OL_move = course.answerFor;
window.__OL = { OPS, BY, ALL_PUZZLES, LESSONS: course.LESSONS, liteReach, parseSpec };
route();
