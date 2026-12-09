// Train tab: play vs coach, endgame drills, coordinate trainer, vision drill, 3D board toggle.
// Owned by the train agent. Interface: makeTrain(ctx) -> { view(h), button(), bindButton() }.
import { Chess } from "chess.js";
import { Board, playSound, liteReach, parseSpec, set3DDefault, get3DDefault, toggle3D, boardToggleHTML, bindBoardToggles } from "./board.js";
import { engine } from "./engine.js";
import { whyNot, fmtEval } from "./why.js";
import { explainMove, FACT_ICON } from "./analyze.js";

const winPct = (cp) => 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * Math.max(-1500, Math.min(1500, cp)))) - 1);
const moveAcc = (drop) => Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * Math.max(0, drop)) - 3.1669));
const NAME = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };
const FILES = "abcdefgh";
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uciOf = (m) => m.from + m.to + (m.promotion || "");
const sanFromUci = (fen, u) => { try { const c = new Chess(fen); const m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || "q" }); return m ? m.san : u; } catch (e) { return u; } };

// Opponent strength: depth/time plus a chance to pick a "human" second-best move within maxLoss centipawns.
export const LEVELS = [
  { name: "Sprout", blurb: "Just learned the moves", depth: 2, ms: 60, noise: 0.7, maxLoss: 450 },
  { name: "Rookie", blurb: "Hangs pieces sometimes", depth: 3, ms: 80, noise: 0.55, maxLoss: 300 },
  { name: "Club starter", blurb: "Knows the basics", depth: 5, ms: 120, noise: 0.45, maxLoss: 180 },
  { name: "Club player", blurb: "Solid, makes some slips", depth: 7, ms: 160, noise: 0.32, maxLoss: 110 },
  { name: "Strong club", blurb: "Punishes mistakes", depth: 9, ms: 220, noise: 0.2, maxLoss: 60 },
  { name: "Expert", blurb: "Rarely errs", depth: 11, ms: 350, noise: 0.1, maxLoss: 30 },
  { name: "Master", blurb: "Very tough", depth: 13, ms: 600, noise: 0.03, maxLoss: 15 },
  { name: "Full engine", blurb: "Stockfish at full speed", depth: 16, ms: 1200, noise: 0, maxLoss: 0 },
];

// Must-know endgames. goal: mate | promote | draw. target: user moves for 3 stars (mate/promote) or moves to survive (draw).
export const ENDGAMES = [
  { id: "kqk", name: "Queen checkmate", lvl: "Beginner", fen: "8/8/3k4/8/8/8/8/4K2Q w - - 0 1", goal: "mate", target: 10,
    sum: "King and queen vs lone king. Learn the box technique and how to avoid stalemate.",
    tips: ["Use the queen to shrink the king's box: stay a knight's move away from the enemy king.", "Once the king is on the edge, STOP chasing. Bring your own king closer.", "Stalemate alarm: before every queen move, check the enemy king still has a legal move.", "Mate comes when your king guards the queen next to the enemy king, or the queen checks on the edge while your king blocks the escape."] },
  { id: "krk", name: "Rook checkmate", lvl: "Beginner", fen: "8/8/4k3/8/8/8/8/R3K3 w - - 0 1", goal: "mate", target: 18,
    sum: "King and rook vs king. The rook builds a wall; the king pushes.",
    tips: ["The rook cuts the enemy king off along a rank or file: it can't cross the rook's line.", "Walk your king toward the enemy king. Aim for opposition (kings facing each other, one square between).", "When the kings face each other, check with the rook to push the king back one row.", "If the enemy king attacks your rook, move the rook far away along the same line."] },
  { id: "krrk", name: "Two-rook ladder", lvl: "Beginner", fen: "8/8/4k3/8/8/8/8/R3K2R w - - 0 1", goal: "mate", target: 8,
    sum: "Two rooks take turns checking, like climbing a ladder, until the king hits the edge.",
    tips: ["One rook guards a row, the other checks on the next row.", "Keep leapfrogging the rooks up the board.", "If the king comes close to a rook, slide that rook to the far side of the board.", "You don't need your king at all!"] },
  { id: "kpk-win", name: "Pawn race: use the spare tempo", lvl: "Intermediate", fen: "8/8/4k3/8/4K3/8/4P3/8 w - - 0 1", goal: "promote", target: 14,
    sum: "King and pawn vs king. A spare pawn move wins the opposition and the game.",
    tips: ["Opposition: kings on the same file with one square between. Whoever does NOT have to move holds it.", "Here 1.e3! is a waiting move: now Black must step aside.", "Keep your king IN FRONT of the pawn, not behind it.", "Push the pawn only when your king already controls the squares in front of it."] },
  { id: "kpk-hold", name: "Hold the draw vs king and pawn", lvl: "Intermediate", fen: "8/4k3/8/4P3/4K3/8/8/8 b - - 0 1", goal: "draw", target: 25, user: "b",
    sum: "You defend with the lone king. Correct play makes it a draw.",
    tips: ["Stand in front of the pawn.", "Take the opposition: here 1...Ke6! faces the white king.", "When the pawn reaches the 7th rank with check, step to the square in front of it so it's stalemate.", "Never let the white king get in front of its pawn."] },
  { id: "lucena", name: "Lucena: build a bridge", lvl: "Advanced", fen: "1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1", goal: "promote", target: 12,
    sum: "The most important winning rook endgame. Shield your king from checks with your rook.",
    tips: ["First push the black king further away with a check: Rd1+.", "Then put your rook on the 4th rank (Rd4!) to build the bridge.", "Walk your king out; when the checks come, block with the rook.", "Once the king is out of the checks, the pawn queens."] },
  { id: "philidor", name: "Philidor: the 3rd-rank defence", lvl: "Advanced", fen: "4k3/R7/1r6/4PK2/8/8/8/8 b - - 0 1", goal: "draw", target: 25, user: "b",
    sum: "The key drawing rook endgame. Keep the white king out, then check from behind.",
    tips: ["Keep your rook on the 6th rank (your 3rd) so the white king can't advance.", "Shuffle the rook along that rank while the pawn stays on the 5th.", "When the pawn steps to the 6th, the white king has no shelter: go to the back rank and check from behind.", "Keep your king on the pawn's promotion square or next to it."] },
];

export function makeTrain(ctx) {
  const { app, header, bindHeader, P, save, setKey, toast, esc } = ctx;
  P.train = P.train || {};
  const T = P.train;
  T.coords = T.coords || { best: {} };
  T.play = T.play || { level: 2, color: "w", coach: true, games: 0, wins: 0 };
  T.end = T.end || {};
  T.review = T.review || [];
  T.srs = T.srs || {};
  T.vision = T.vision || { best: 0 };
  // P.board3d mirrors the board-level setting so it travels with synced progress
  if (typeof P.board3d === "boolean" && P.board3d !== get3DDefault()) set3DDefault(P.board3d);
  // One completed unit of training = one quiet onProgress('train', {key, ...}) (motivation adds the XP and plan credit).
  const progressEv = (meta) => { try { ctx.motivation && ctx.motivation.onProgress && ctx.motivation.onProgress("train", meta); } catch (e) {} };
  const mkBoard = (el) => new Board(el, { toggle: false }); // Train pages carry their own 2D/3D chip in the header row
  let live = { timers: [] };
  function clearLive() { live.timers.forEach((t) => { clearTimeout(t); clearInterval(t); }); live = { timers: [] }; }
  const later = (fn, ms) => { const t = setTimeout(fn, ms); live.timers.push(t); return t; };

  function toggle3dChip() { return boardToggleHTML("chip"); }
  function bindToggles() {
    bindBoardToggles(app);
    app.querySelectorAll(".b3d-tg").forEach((b) => b.addEventListener("click", () => { P.board3d = get3DDefault(); save(); }));
  }
  function page(active, inner) {
    clearLive(); setKey(null);
    app.innerHTML = header("train") + `<main class="train">${inner}</main>`;
    bindHeader(); bindToggles();
  }
  const crumb = (t) => `<div class="tcrumb"><a href="#train">← Back to Train</a><span>${esc(t)}</span><span class="sp"></span>${toggle3dChip()}</div>`;

  // ───────────────────────── HUB
  function hub() {
    const done = ENDGAMES.filter((e) => T.end[e.id]).length;
    const due = reviewDue().length;
    page("train", `<section class="thero">
        <div><div class="kicker">Practice like the pros</div><h1>Train</h1>
          <p>Play full games against a coach who explains every move, master the endgames every player must know, and sharpen your board vision. Try the <b>3D board</b> to see the position the way you would sitting at a real table.</p>
          <div class="row">${toggle3dChip()}<span class="muted small">Applies to every board on the site.</span></div></div>
        <div class="tdemo"><div id="bd" class="tdemo-b"></div><div class="muted small">Free board: move pieces for both sides.</div></div>
      </section>
      <div class="tgrid">
        <a class="trcard t-play" href="#train-play"><div class="ti">♟</div><div><b>Play vs Coach</b><span>Full games vs Stockfish, 8 levels. Live comments on each move, hints, takebacks and a review of your mistakes.</span><em>${T.play.games} played · ${T.play.wins} won</em></div></a>
        <a class="trcard t-end" href="#train-end"><div class="ti">♔</div><div><b>Endgame Drills</b><span>Queen and rook mates, opposition, Lucena and Philidor vs the engine, with goals and coach tips.</span><em>${done}/${ENDGAMES.length} completed</em></div></a>
        <a class="trcard t-coord" href="#train-coords"><div class="ti">a1</div><div><b>Coordinate Trainer</b><span>Find and name squares against the clock, from White's or Black's side.</span><em>Best: ${Math.max(0, ...Object.values(T.coords.best))}</em></div></a>
        <a class="trcard t-vis" href="#train-vision"><div class="ti">👁</div><div><b>Vision Drill</b><span>The pieces vanish after a few seconds. Can you still see every square they reach?</span><em>Best streak: ${T.vision.best}</em></div></a>
        <a class="trcard t-rev" href="#train-review"><div class="ti">↻</div><div><b>Review my mistakes</b><span>Positions from your coach games, brought back with spaced repetition until you get them right.</span><em>${due} due now · ${T.review.length} saved</em></div></a>
      </div>`);
    const b = mkBoard(document.getElementById("bd"));
    const ch = new Chess();
    const sync = (anim) => b.set({ fen: ch.fen(), movable: "both", orient: "w", last: live.last || null, anim, onMove: (f, t) => {
      let m = null; try { m = ch.move({ from: f, to: t, promotion: "q" }); } catch (e) {}
      if (!m) return false; live.last = [f, t]; playSound(m.captured ? "capture" : "move"); sync([{ from: f, to: t }]); if (ch.isGameOver()) later(() => { ch.reset(); live.last = null; sync(); }, 1500); return true; } });
    sync();
  }

  // ───────────────────────── PLAY VS COACH
  // Shim for engine.js: in single-PV analysis it keeps one entry per first move across ALL depths and then
  // returns the highest score, so a stale shallow line can beat the real best move (defenders walk into mate).
  // Keep only the latest (deepest) line. Safe to delete once engine.js resets job.res per info line in single mode.
  const eng = () => {
    const e = engine();
    if (!e._latestPv) {
      e._latestPv = true;
      const orig = e.onLine;
      e.onLine = function (line) { const j = this.cur; if (j && j.single && line.startsWith("info") && line.includes(" score ") && line.includes(" pv ")) j.res = {}; return orig.call(this, line); };
    }
    return e;
  };
  const acache = new Map();
  function analyzeFen(fen, depth = 11, ms = 260) {
    const k = fen + "|" + depth;
    if (acache.has(k)) return Promise.resolve(acache.get(k));
    return eng().analyze(fen, depth, ms).then((r) => { if (r) acache.set(k, r); return r; });
  }
  async function pickEngineMove(fen, L) {
    const r = await eng().analyze(fen, L.depth, L.ms);
    if (!r || !r.best) return null;
    let u = r.best;
    if (L.noise > 0 && Math.random() < L.noise) {
      const c = new Chess(fen);
      const legal = c.moves({ verbose: true }).map(uciOf);
      const cands = shuffle(legal).slice(0, 7);
      if (!cands.includes(u)) cands.push(u);
      const ev = await eng().evalMoves(fen, cands, Math.max(4, L.depth - 2), 350);
      if (ev) {
        const vals = Object.entries(ev);
        const best = Math.max(...vals.map(([, v]) => v.cp));
        const ok = vals.filter(([, v]) => best - v.cp <= L.maxLoss).map(([m]) => m);
        if (ok.length) u = ok[Math.floor(Math.random() * ok.length)];
      }
    }
    return u;
  }

  function playSetup() {
    const p = T.play;
    page("train", crumb("Play vs Coach") + `<section class="psetup">
      <h1>Play vs Coach</h1><p class="muted">Pick your side and your opponent. The coach explains each of your moves. If one is a mistake, it shows why and how your opponent can punish it.</p>
      <h3>Your side</h3><div class="seg" id="pcol">${[["w", "White"], ["b", "Black"], ["r", "Random"]].map(([v, l]) => `<button data-v="${v}" class="${p.color === v ? "on" : ""}">${l}</button>`).join("")}</div>
      <h3>Opponent</h3><div class="lvls" id="plvl">${LEVELS.map((L, i) => `<button data-i="${i}" class="lv ${p.level === i ? "on" : ""}"><b>${i + 1}. ${L.name}</b><span>${L.blurb}</span></button>`).join("")}</div>
      <label class="ck"><input type="checkbox" id="pcoach" ${p.coach ? "checked" : ""}> Coach comments after every move</label>
      <div class="row"><button class="btn pri big" id="pgo">Start game</button></div>
      ${eng().failed ? `<p class="r">The engine couldn't load in this browser, so Play vs Coach isn't available here.</p>` : ""}
    </section>`);
    app.querySelectorAll("#pcol button").forEach((b) => (b.onclick = () => { p.color = b.dataset.v; save(); app.querySelectorAll("#pcol button").forEach((x) => x.classList.toggle("on", x === b)); }));
    app.querySelectorAll("#plvl button").forEach((b) => (b.onclick = () => { p.level = +b.dataset.i; save(); app.querySelectorAll("#plvl button").forEach((x) => x.classList.toggle("on", x === b)); }));
    document.getElementById("pcoach").onchange = (e) => { p.coach = e.target.checked; save(); };
    document.getElementById("pgo").onclick = () => playGame();
  }

  function playGame() {
    const p = T.play;
    const userColor = p.color === "r" ? (Math.random() < 0.5 ? "w" : "b") : p.color;
    const L = LEVELS[p.level] || LEVELS[2];
    page("train", crumb("Play vs Coach") + `<div class="opgrid tplay">
      <div class="bcol"><div class="trpbar"><span class="trpn">${userColor === "w" ? "⚫" : "⚪"} ${esc(L.name)} (level ${p.level + 1})</span><span id="pthink" class="think"></span></div>
        <div class="evwrap"><div class="evbar" id="evbar"><i></i></div><div id="bd"></div></div>
        <div class="trpbar"><span class="trpn">${userColor === "w" ? "⚪" : "⚫"} You</span></div>
        <div class="bctl"><button class="cb" id="phint">💡 Hint</button><button class="cb" id="pundo">↶ Take back</button><span class="sp"></span><button class="cb" id="pflip">⇅ Flip board</button><button class="cb" id="presign">🏳️ Resign</button></div></div>
      <div class="pcol"><div id="coach" class="coachbox"></div><div class="ml" id="pml"></div></div></div>`);
    const board = mkBoard(document.getElementById("bd"));
    const ch = new Chess();
    const G = { recs: [], busy: false, over: false, hintLvl: 0, orient: userColor, takebacks: 0, hints: 0, last: null };
    live.game = G;
    const coachEl = document.getElementById("coach");
    function setThink(on) { const t = document.getElementById("pthink"); if (t) t.textContent = on ? "thinking…" : ""; }
    function draw(anim, extra = {}) {
      board.set(Object.assign({ fen: ch.fen(), orient: G.orient, movable: G.over || G.busy || ch.turn() !== userColor ? null : userColor, last: G.last, arrows: [], marks: {}, anim, onMove }, extra));
      renderMoves();
    }
    function renderMoves() {
      const el = document.getElementById("pml"); if (!el) return;
      el.innerHTML = G.recs.map((r, i) => `<span class="${r.cls ? "x-" + r.cls : ""} ${r.by === userColor ? "mine" : ""}">${i % 2 === 0 ? Math.floor(i / 2) + 1 + "." : ""}${esc(r.san)}${r.cls === "blunder" ? "??" : r.cls === "mistake" ? "?" : r.cls === "inaccuracy" ? "?!" : ""}</span>`).join("");
      el.scrollTop = el.scrollHeight;
    }
    function setEval(cpUser) {
      const bar = document.getElementById("evbar"); if (!bar || cpUser == null) return;
      bar.firstChild.style.height = Math.max(4, Math.min(96, winPct(cpUser))) + "%";
      bar.title = "Eval (your side): " + fmtEval(cpUser);
    }
    function coach(html, cls = "") { if (coachEl) coachEl.innerHTML = `<div class="bubble ${cls}">${html}</div>`; }
    const intro = () => coach(`<div class="who">Coach</div><p>${userColor === "w" ? "You have White, so you move first. Fight for the center, develop your knights and bishops, and castle early." : "You have Black. Watch what White does in the center, then develop and castle."}</p><p class="muted small">Stuck? Tap 💡 Hint up to three times: piece, then square, then the full move.</p>`, "intro");

    function onMove(from, to) {
      if (G.busy || G.over || ch.turn() !== userColor) return false;
      const fenB = ch.fen();
      let m = null; try { m = ch.move({ from, to, promotion: "q" }); } catch (e) {}
      if (!m) return false;
      playSound(m.captured ? "capture" : "move");
      const rec = { san: m.san, uci: uciOf(m), by: userColor, fenB, fenA: ch.fen() };
      G.recs.push(rec); G.last = [from, to]; G.hintLvl = 0; G.busy = true;
      draw([{ from, to }]);
      afterUser(rec);
      return true;
    }
    async function afterUser(rec) {
      const t0 = Date.now();
      if (p.coach || true) await judge(rec);
      if (G.over) return;
      if (checkEnd()) return;
      setThink(true);
      const u = await pickEngineMove(ch.fen(), L);
      await new Promise((r) => later(r, Math.max(0, 450 - (Date.now() - t0))));
      setThink(false);
      if (!live.game || live.game !== G || G.over) return;
      if (!u) { G.busy = false; draw(); return; }
      const fenB = ch.fen();
      const m = ch.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || "q" });
      G.recs.push({ san: m.san, uci: u, by: ch.turn() === "w" ? "b" : "w", fenB, fenA: ch.fen() });
      G.last = [m.from, m.to]; G.busy = false;
      playSound(m.captured ? "capture" : "move");
      draw([{ from: m.from, to: m.to }]);
      if (checkEnd()) return;
      prethink();
    }
    function prethink() { analyzeFen(ch.fen()).then((r) => { if (r && live.game === G) setEval(r.cp * (ch.turn() === userColor ? 1 : -1)); }); }
    async function judge(rec) {
      const before = await analyzeFen(rec.fenB);
      const cAfter = new Chess(rec.fenA);
      let after = null, cpA;
      if (cAfter.isCheckmate()) cpA = 10000;
      else if (cAfter.isDraw() || cAfter.isStalemate()) cpA = 0;
      else { after = await analyzeFen(rec.fenA); cpA = after ? -after.cp : null; }
      if (!before || cpA == null) { rec.cls = null; return; }
      const cpB = before.cp;
      const drop = winPct(cpB) - winPct(cpA);
      rec.cpB = cpB; rec.cpA = cpA; rec.drop = drop; rec.acc = moveAcc(drop);
      rec.bestU = before.best; rec.bestSan = sanFromUci(rec.fenB, before.best);
      rec.pv = after ? after.pv : [];
      rec.cls = drop >= 30 ? "blunder" : drop >= 20 ? "mistake" : drop >= 10 ? "inaccuracy" : null;
      rec.tag = rec.cls ? null : rec.uci === before.best ? "best" : drop < 1.5 ? "great" : drop < 5 ? "good" : "ok";
      setEval(cpA);
      renderMoves();
      if (p.coach) showComment(rec);
    }
    function showComment(rec) {
      const ply = G.recs.indexOf(rec);
      const no = `${Math.floor(ply / 2) + 1}${rec.by === "w" ? "." : "…"}`;
      if (!rec.cls) {
        const fs = explainMove(rec.fenB, rec.san, null, userColor).slice(0, 2);
        const head = { best: "Best move!", great: "Excellent move.", good: "Good move.", ok: "Playable" }[rec.tag];
        const note = rec.tag === "best" || !rec.bestSan || rec.bestSan === rec.san ? "" : rec.tag === "ok" ? `Not a mistake, but ${esc(rec.bestSan)} was more accurate. Ask: does my move develop a piece, fight for the center, or create a threat?` : `The engine's top choice was ${esc(rec.bestSan)}; your move is nearly as good.`;
        coach(`<div class="who">${no}${esc(rec.san)} <span class="verdict v-${rec.tag === "ok" ? "ok" : "good"}">${head}</span></div>${fs.length ? `<div class="facts">${fs.map((f) => `<div class="fact k-${f.k}"><i>${FACT_ICON[f.k]}</i><span>${esc(f.t)}</span></div>`).join("")}</div>` : ""}${note ? `<p class="muted small">${note}</p>` : ""}`, "mine");
        return;
      }
      const w = whyNot(rec.fenB, rec.san, rec.bestSan ? [rec.bestSan] : [], userColor);
      const reasons = (w ? w.reasons : []).map((r) => r.replace(/the book move/g, "the better move").replace(/Theory prefers the book move here/g, "The engine prefers another move here"));
      const bf = rec.bestSan ? explainMove(rec.fenB, rec.bestSan, null, userColor).slice(0, 2) : [];
      const pvSans = []; { const c = new Chess(rec.fenA); for (const u of (rec.pv || []).slice(0, 4)) { try { const m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || "q" }); if (!m) break; pvSans.push(m.san); } catch (e) { break; } } }
      coach(`<div class="who">${no}${esc(rec.san)} <span class="verdict v-${rec.cls}">${rec.cls}</span> <span class="eng">${fmtEval(rec.cpB)} → ${fmtEval(rec.cpA)}</span></div>
        ${reasons.length ? `<div class="wr">${reasons.map((r) => `<div>• ${esc(r)}</div>`).join("")}</div>` : ""}
        ${pvSans.length ? `<p><b>What the opponent can do now:</b> ${esc(pvSans.join(" "))}</p>` : ""}
        ${rec.bestSan ? `<div class="facts"><div class="fh">Better was ${esc(rec.bestSan)}</div>${bf.map((f) => `<div class="fact k-${f.k}"><i>${FACT_ICON[f.k]}</i><span>${esc(f.t)}</span></div>`).join("")}</div>` : ""}
        <div class="row"><button class="btn small pri" id="cundo">↶ Take back and try again</button>${pvSans.length ? `<button class="btn small" id="cshow">Show the punishment</button>` : ""}<button class="btn small ghost" id="cbest">Show the better move</button></div>`, "theirs");
      const u = document.getElementById("cundo"); if (u) u.onclick = takeback;
      const s = document.getElementById("cshow"); if (s) s.onclick = () => playLineOnBoard(rec.fenA, rec.pv.slice(0, 4));
      const b = document.getElementById("cbest"); if (b) b.onclick = () => { if (!rec.bestU) return; board.set({ fen: rec.fenB, last: null, movable: null, arrows: [{ from: rec.bestU.slice(0, 2), to: rec.bestU.slice(2, 4), color: "g" }, { from: rec.uci.slice(0, 2), to: rec.uci.slice(2, 4), color: "r", op: 0.55, w: 10 }], marks: {} }); later(() => { if (live.game === G) draw(); }, 2600); };
    }
    function playLineOnBoard(fen, pv) {
      const c = new Chess(fen); let i = 0;
      const step = () => {
        if (live.game !== G) return;
        if (i >= pv.length) { later(() => { if (live.game === G) draw(); }, 1400); return; }
        const u = pv[i++]; const m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || "q" });
        if (!m) return draw();
        board.set({ fen: c.fen(), movable: null, last: [m.from, m.to], arrows: [], marks: {}, anim: [{ from: m.from, to: m.to }] });
        playSound(m.captured ? "capture" : "move");
        later(step, 900);
      };
      board.set({ fen, movable: null, arrows: [], marks: {} }); later(step, 500);
    }
    function takeback() {
      if (G.over || !G.recs.length) return;
      if (G.busy && ch.turn() !== userColor) { toast("Wait for the opponent's move, then take back."); return; }
      // undo engine reply (if any) and the user's move
      let n = 0;
      while (G.recs.length && n < 2) { const r = G.recs[G.recs.length - 1]; if (n === 1 && r.by !== userColor) break; ch.undo(); G.recs.pop(); n++; if (r.by === userColor) break; }
      G.takebacks++; G.busy = false; G.hintLvl = 0;
      const lr = G.recs[G.recs.length - 1]; G.last = lr ? [lr.uci.slice(0, 2), lr.uci.slice(2, 4)] : null;
      draw(); coach(`<div class="who">Coach</div><p>Position restored. Take a fresh look: what does your opponent threaten, and which of your pieces are undefended?</p>`, "intro"); prethink();
    }
    async function hint() {
      if (G.over || G.busy || ch.turn() !== userColor) return;
      const r = await analyzeFen(ch.fen(), 12, 400);
      if (!r || !r.best) return;
      G.hintLvl = Math.min(3, G.hintLvl + 1); G.hints++;
      const from = r.best.slice(0, 2), to = r.best.slice(2, 4), piece = ch.get(from);
      const marks = { [from]: "hint" }; const arrows = [];
      if (G.hintLvl >= 2) marks[to] = "good";
      if (G.hintLvl >= 3) arrows.push({ from, to, color: "g" });
      board.set({ marks, arrows });
      const txt = G.hintLvl === 1 ? `Look at your ${NAME[piece.type]} on ${from}. What can it do?` : G.hintLvl === 2 ? `Move your ${NAME[piece.type]} to ${to}. Why does that square matter?` : `The move is ${sanFromUci(ch.fen(), r.best)}.`;
      const fs = G.hintLvl >= 3 ? explainMove(ch.fen(), sanFromUci(ch.fen(), r.best), null, userColor).slice(0, 2) : [];
      coach(`<div class="who">Hint ${G.hintLvl}/3</div><p>${esc(txt)}</p>${fs.map((f) => `<div class="fact k-${f.k}"><i>${FACT_ICON[f.k]}</i><span>${esc(f.t)}</span></div>`).join("")}`, "intro");
    }
    function checkEnd() {
      if (!ch.isGameOver()) return false;
      let res, why;
      if (ch.isCheckmate()) { res = ch.turn() === userColor ? "loss" : "win"; why = "checkmate"; }
      else { res = "draw"; why = ch.isStalemate() ? "stalemate" : ch.isInsufficientMaterial() ? "insufficient material" : ch.isThreefoldRepetition() ? "threefold repetition" : "the 50-move rule"; }
      finish(res, why); return true;
    }
    function finish(res, why) {
      G.over = true; G.busy = false; setThink(false);
      T.play.games++; if (res === "win") T.play.wins++;
      const mine = G.recs.filter((r) => r.by === userColor && r.acc != null);
      const acc = mine.length ? Math.round(mine.reduce((s, r) => s + r.acc, 0) / mine.length) : null;
      const cnt = { inaccuracy: 0, mistake: 0, blunder: 0 }; mine.forEach((r) => r.cls && cnt[r.cls]++);
      // save mistakes for spaced review
      const added = [];
      G.recs.forEach((r, i) => { if (r.by === userColor && (r.cls === "mistake" || r.cls === "blunder") && r.bestU) { const id = "tp" + Date.now().toString(36) + i; T.review.push({ id, fen: r.fenB, best: r.bestU, bestSan: r.bestSan, played: r.san, cls: r.cls, color: userColor, ts: Date.now(), lvl: p.level }); added.push(id); } });
      if (T.review.length > 200) T.review.splice(0, T.review.length - 200);
      save();
      if (G.recs.some((r) => r.by === userColor)) progressEv({ key: "game", res, level: p.level, acc });
      draw();
      const title = res === "win" ? "You won! 🎉" : res === "loss" ? "Good fight!" : "Draw";
      playSound(res === "win" ? "good" : "move");
      coachEl.innerHTML = `<div class="bubble tsum ${res}"><div class="who">${title} <span class="muted">by ${esc(why)}</span></div>
        <div class="sumst"><div><b>${acc ?? "–"}%</b><span>accuracy</span></div><div><b class="y">${cnt.inaccuracy}</b><span>inaccuracies</span></div><div><b class="o">${cnt.mistake}</b><span>mistakes</span></div><div><b class="r">${cnt.blunder}</b><span>blunders</span></div></div>
        ${mine.filter((r) => r.cls).length ? `<p><b>Your key moments</b> (tap to see):</p><div class="kms">${G.recs.map((r, i) => (r.by === userColor && r.cls ? `<button class="km x-${r.cls}" data-i="${i}">${Math.floor(i / 2) + 1}${r.by === "w" ? "." : "…"}${esc(r.san)} → ${esc(r.bestSan || "?")}</button>` : "")).join("")}</div>` : `<p>No mistakes flagged. Clean game!</p>`}
        ${added.length ? `<p class="muted small">${added.length} position${added.length > 1 ? "s" : ""} saved to <a href="#train-review">Review my mistakes</a>.</p>` : ""}
        <div class="row"><button class="btn pri" id="again">Play again</button>${added.length ? `<a class="btn" href="#train-review">Practice my mistakes</a>` : ""}<a class="btn ghost" href="#train-play">Change settings</a></div></div>`;
      document.getElementById("again").onclick = () => playGame();
      coachEl.querySelectorAll(".km").forEach((b) => (b.onclick = () => { const r = G.recs[+b.dataset.i]; board.set({ fen: r.fenB, last: null, movable: null, arrows: [{ from: r.bestU.slice(0, 2), to: r.bestU.slice(2, 4), color: "g" }, { from: r.uci.slice(0, 2), to: r.uci.slice(2, 4), color: "r", op: 0.55, w: 10 }], marks: {} }); }));
    }
    document.getElementById("phint").onclick = hint;
    document.getElementById("pundo").onclick = takeback;
    document.getElementById("pflip").onclick = () => { G.orient = G.orient === "w" ? "b" : "w"; draw(); };
    document.getElementById("presign").onclick = () => { if (!G.over) finish("loss", "resignation"); };
    setKey((e) => { if (e.key === "h") hint(); if (e.key === "Backspace" || (e.key === "z" && (e.metaKey || e.ctrlKey))) takeback(); });
    intro(); draw();
    if (eng().failed) { coach(`<p class="r">The engine couldn't load, so the opponent can't play here. Try another browser.</p>`); return; }
    if (userColor === "b") { G.busy = true; draw(); later(async () => { setThink(true); const u = await pickEngineMove(ch.fen(), L); setThink(false); if (live.game !== G || !u) return; const fenB = ch.fen(); const m = ch.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || "q" }); G.recs.push({ san: m.san, uci: u, by: "w", fenB, fenA: ch.fen() }); G.last = [m.from, m.to]; G.busy = false; playSound("move"); draw([{ from: m.from, to: m.to }]); prethink(); }, 500); }
    else prethink();
  }

  // ───────────────────────── REVIEW (spaced repetition of coach-game mistakes)
  const BOX = [0, 1, 3, 7, 21].map((d) => d * 86400000);
  function reviewDue() { const now = Date.now(); return T.review.filter((it) => !T.srs[it.id] || T.srs[it.id].due <= now); }
  function srsMark(id, ok) { const r = T.srs[id] || { box: 0, due: 0 }; r.box = ok ? Math.min(4, r.box + 1) : 0; r.due = Date.now() + (ok ? BOX[r.box] || 86400000 : 10 * 60000); r.seen = (r.seen || 0) + 1; T.srs[id] = r; save(); }
  function reviewView() {
    const items = reviewDue();
    page("train", crumb("Review my mistakes") + `<div class="opgrid"><div class="bcol"><div id="bd"></div><div class="bctl"><button class="cb" id="rhint">💡 Hint</button><button class="cb" id="rshow">Show answer</button><span class="sp"></span><button class="cb" id="rnext">Skip ▶</button></div></div><div class="pcol"><div id="rp"></div></div></div>`);
    const rp = document.getElementById("rp");
    if (!items.length) { rp.innerHTML = `<div class="bubble intro"><div class="who">All caught up</div><p>${T.review.length ? "No positions are due right now. Come back later: spacing out review is what makes it stick." : "Play a game against the coach. Your mistakes and blunders will show up here as practice positions."}</p><div class="row"><a class="btn pri" href="#train-play">Play vs Coach</a></div></div>`; mkBoard(document.getElementById("bd")); return; }
    let i = 0, tries = 0;
    const board = mkBoard(document.getElementById("bd"));
    function show() {
      const it = items[i]; tries = 0;
      if (!it) { rp.innerHTML = `<div class="bubble mine"><div class="who">Session done ✔</div><p>You reviewed ${items.length} position${items.length > 1 ? "s" : ""}. Positions you got right come back in a few days; misses come back soon.</p><div class="row"><a class="btn pri" href="#train-play">Play another game</a><a class="btn" href="#train">Back to Train</a></div></div>`; return; }
      rp.innerHTML = `<div class="bubble intro"><div class="who">Position ${i + 1}/${items.length} · from a coach game</div><p>You're ${it.color === "w" ? "White" : "Black"}. In the game you played <b>${esc(it.played)}</b> (${esc(it.cls)}). Find the better move.</p></div>`;
      board.set({ fen: it.fen, orient: it.color, movable: it.color, arrows: [], marks: {}, last: null, onMove: async (f, t) => {
        const c = new Chess(it.fen); let m = null; try { m = c.move({ from: f, to: t, promotion: "q" }); } catch (e) {}
        if (!m) return false;
        const u = uciOf(m); board.set({ fen: c.fen(), movable: null, last: [f, t], anim: [{ from: f, to: t }] }); playSound(m.captured ? "capture" : "move");
        let ok = u === it.best || u.slice(0, 4) === it.best.slice(0, 4);
        if (!ok) { const ev = await eng().evalMoves(it.fen, [u, it.best], 11, 600); if (ev && ev[u] && ev[it.best]) ok = ev[it.best].cp - ev[u].cp <= 35; }
        tries++;
        if (ok) { playSound("good"); srsMark(it.id, tries === 1); progressEv({ key: "review", firstTry: tries === 1 }); rp.innerHTML += `<div class="bubble mine"><div class="who">Correct ✔ ${esc(m.san)}</div>${explainMove(it.fen, m.san, null, it.color).slice(0, 2).map((f2) => `<div class="fact k-${f2.k}"><i>${FACT_ICON[f2.k]}</i><span>${esc(f2.t)}</span></div>`).join("")}<div class="row"><button class="btn pri" id="rgo">Next ▶</button></div></div>`; document.getElementById("rgo").onclick = () => { i++; show(); }; }
        else { playSound("bad"); board.shake(); if (tries === 1) srsMark(it.id, false); const w = whyNot(it.fen, m.san, [it.bestSan], it.color); rp.innerHTML += `<div class="bubble theirs"><div class="who">Not quite: ${esc(m.san)}</div>${w ? w.reasons.slice(0, 2).map((r) => `<div>• ${esc(r.replace(/the book move/g, "the better move"))}</div>`).join("") : ""}</div>`; later(() => board.set({ fen: it.fen, movable: it.color, last: null }), 900); }
        return true; } });
    }
    document.getElementById("rhint").onclick = () => { const it = items[i]; if (it) board.set({ marks: { [it.best.slice(0, 2)]: "hint" } }); };
    document.getElementById("rshow").onclick = () => { const it = items[i]; if (!it) return; srsMark(it.id, false); board.set({ arrows: [{ from: it.best.slice(0, 2), to: it.best.slice(2, 4), color: "g" }] }); rp.innerHTML += `<div class="bubble"><div class="who">Answer: ${esc(it.bestSan)}</div><div class="row"><button class="btn" id="rgo2">Next ▶</button></div></div>`; document.getElementById("rgo2").onclick = () => { i++; show(); }; };
    document.getElementById("rnext").onclick = () => { i++; show(); };
    show();
  }

  // ───────────────────────── ENDGAME DRILLS
  function endList() {
    page("train", crumb("Endgame Drills") + `<h1>Endgame Drills</h1><p class="muted">Every strong player knows these by heart. You play against the engine, which defends (or attacks) perfectly. Hit the target for three stars.</p>
      <div class="elist">${ENDGAMES.map((e) => { const s = T.end[e.id] || 0; return `<a class="ecard" href="#train-end-${e.id}"><div class="emini">${miniFen(e.fen, e.user || "w")}</div><div><span class="lvl l-${e.lvl}">${e.lvl}</span><b>${esc(e.name)}</b><span>${esc(e.sum)}</span><em>${e.goal === "mate" ? `Checkmate in ≤ ${e.target} moves` : e.goal === "promote" ? `Promote in ≤ ${e.target} moves` : `Hold the draw for ${e.target} moves`} · <span class="stars">${"★".repeat(s)}${"☆".repeat(3 - s)}</span></em></div></a>`; }).join("")}</div>`);
  }
  function miniFen(fen, o) {
    const c = new Chess(fen), bd = c.board(); let s = `<div class="mini">`;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const r = o === "w" ? y : 7 - y, f = o === "w" ? x : 7 - x; const p = bd[r][f]; s += `<i class="${(x + y) % 2 ? "dk" : "lt"}${p ? " pc " + p.color + p.type.toUpperCase() : ""}"></i>`; }
    return s + "</div>";
  }
  function endDrill(id) {
    const E = ENDGAMES.find((e) => e.id === id); if (!E) return endList();
    const userColor = E.user || new Chess(E.fen).turn();
    page("train", crumb(E.name) + `<div class="opgrid">
      <div class="bcol"><div id="bd"></div><div class="bctl"><button class="cb" id="ehint">💡 Hint</button><button class="cb" id="eundo">↶ Take back</button><span class="sp"></span><button class="cb" id="ereset">↺ Restart</button></div></div>
      <div class="pcol"><div class="egoal"><span class="lvl l-${E.lvl}">${E.lvl}</span><b>${esc(E.name)}</b><div class="eprog" id="eprog"></div></div><div id="ecoach"></div>
        <div class="trtips"><div class="fh">Coach tips</div>${E.tips.map((t, i) => `<div class="trtip" data-i="${i}"><b>${i + 1}</b><span>${esc(t)}</span></div>`).join("")}</div></div></div>`);
    const board = mkBoard(document.getElementById("bd"));
    let ch, G;
    const ec = document.getElementById("ecoach");
    function say(h, cls = "intro") { ec.innerHTML = `<div class="bubble ${cls}">${h}</div>`; }
    function userMoves() { return G.hist.filter((h) => h.by === userColor).length; }
    function prog() { const n = userMoves(); document.getElementById("eprog").innerHTML = E.goal === "draw" ? `Survived <b>${n}</b> / ${E.target} moves` : `Your moves: <b>${n}</b> · target ≤ ${E.target}`; }
    function draw(anim) { board.set({ fen: ch.fen(), orient: userColor, movable: G.over || G.busy || ch.turn() !== userColor ? null : userColor, last: G.last, arrows: [], marks: {}, anim, onMove }); prog(); }
    function reset() { ch = new Chess(E.fen); G = { hist: [], over: false, busy: false, last: null }; live.game = G; say(`<div class="who">Goal</div><p>${esc(E.sum)}</p><p>${E.goal === "mate" ? `Checkmate the king in ${E.target} moves or fewer for 3 stars.` : E.goal === "promote" ? `Make a queen (or mate) in ${E.target} moves or fewer for 3 stars.` : `The engine will try to win. Hold the draw for ${E.target} moves.`}</p>`); draw(); if (ch.turn() !== userColor) engineTurn(); }
    function onMove(from, to) {
      if (G.over || G.busy || ch.turn() !== userColor) return false;
      const fenB = ch.fen(); let m = null; try { m = ch.move({ from, to, promotion: "q" }); } catch (e) {}
      if (!m) return false;
      G.hist.push({ by: userColor, fenB, san: m.san }); G.last = [from, to]; G.busy = true; playSound(m.captured ? "capture" : "move"); draw([{ from, to }]);
      afterUser(fenB, m); return true;
    }
    async function afterUser(fenB, m) {
      if (judgeEnd()) return;
      // light coaching: warn when the win (or the draw) slips away
      const r = await analyzeFen(ch.fen(), 12, 300);
      if (live.game !== G) return;
      if (r) {
        const cpUser = -r.cp;
        if (E.goal !== "draw" && cpUser < 250) { say(`<div class="who">Careful!</div><p>That move lets the win slip (or allows stalemate tricks). Take it back and look again.</p><div class="row"><button class="btn small pri" id="eund2">↶ Take back</button></div>`, "theirs"); document.getElementById("eund2").onclick = undo; }
        else if (E.goal === "draw" && cpUser < -300) { say(`<div class="who">Danger</div><p>The engine now has a winning plan. Take back and find a better defensive square.</p><div class="row"><button class="btn small pri" id="eund2">↶ Take back</button></div>`, "theirs"); document.getElementById("eund2").onclick = undo; }
        else if (G.hist.length <= 2 || Math.random() < 0.35) say(`<div class="who">Coach</div><p>${esc(E.tips[Math.min(E.tips.length - 1, Math.floor(userMoves() / Math.max(1, E.target / E.tips.length)))])}</p>`);
      }
      engineTurn();
    }
    async function engineTurn() {
      G.busy = true; draw();
      const r = await eng().analyze(ch.fen(), 14, 450);
      await new Promise((res) => later(res, 250));
      if (live.game !== G || G.over) return;
      if (!r || !r.best) { G.busy = false; draw(); return; }
      const fenB = ch.fen(); const m = ch.move({ from: r.best.slice(0, 2), to: r.best.slice(2, 4), promotion: r.best[4] || "q" });
      G.hist.push({ by: ch.turn() === "w" ? "b" : "w", fenB, san: m.san }); G.last = [m.from, m.to]; G.busy = false;
      playSound(m.captured ? "capture" : "move"); draw([{ from: m.from, to: m.to }]);
      judgeEnd();
    }
    function judgeEnd() {
      const n = userMoves();
      const promoted = G.hist.some((h) => h.by === userColor && /=/.test(h.san));
      let done = null;
      if (ch.isCheckmate()) done = ch.turn() !== userColor ? "win" : "lost";
      else if (ch.isDraw() || ch.isStalemate()) done = "draw";
      else if (E.goal === "promote" && promoted) done = "win";
      else if (E.goal === "draw") { if (G.hist.some((h) => h.by !== userColor && /=/.test(h.san))) done = "lost"; else if (n >= E.target) done = "win"; }
      if (!done) return false;
      G.over = true; G.busy = false; draw();
      let stars = 0, msg;
      if (E.goal === "draw") { if (done === "draw" || done === "win") { stars = 3; msg = done === "draw" ? `Draw secured by ${ch.isStalemate() ? "stalemate" : ch.isInsufficientMaterial() ? "winning the pawn" : "repetition"}. Textbook defence!` : `You held for ${E.target} moves. That's the draw!`; } else msg = "The engine broke through. Restart and try the defensive ideas in the tips."; }
      else if (done === "win") { stars = n <= E.target ? 3 : n <= Math.ceil(E.target * 1.5) ? 2 : 1; msg = `${E.goal === "mate" ? "Checkmate" : "Promoted"} in ${n} moves${stars === 3 ? ". Perfect technique!" : ` (target ${E.target}). Try again for three stars.`}`; }
      else if (done === "draw") msg = ch.isStalemate() ? "Stalemate! The king had no legal moves but wasn't in check, so it's a draw. Always leave the king a square." : "Draw: the win got away. Restart and follow the tips.";
      else msg = "You got mated. Restart and try again.";
      if (stars > (T.end[E.id] || 0)) { T.end[E.id] = stars; save(); }
      if (stars) { playSound("good"); progressEv({ key: "endgame", id: E.id, stars }); } else playSound("bad");
      say(`<div class="who">${stars ? "Drill complete" : "Not this time"} <span class="stars">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</span></div><p>${esc(msg)}</p><div class="row"><button class="btn pri" id="eagain">↺ Try again</button><a class="btn" href="#train-end">← All endgames</a></div>`, stars ? "mine" : "theirs");
      document.getElementById("eagain").onclick = reset;
      return true;
    }
    function undo() {
      if (G.busy || !G.hist.length) return;
      if (G.over) G.over = false;
      let guard = 0;
      do { ch.undo(); G.hist.pop(); guard++; } while (G.hist.length && ch.turn() !== userColor && guard < 3);
      if (ch.turn() !== userColor && G.hist.length === 0 && new Chess(E.fen).turn() !== userColor) { /* engine moved first */ }
      G.last = null; draw(); say(`<div class="who">Taken back</div><p>Your move again.</p>`);
    }
    document.getElementById("ehint").onclick = async () => { if (G.over || G.busy || ch.turn() !== userColor) return; const r = await analyzeFen(ch.fen(), 18, 900); if (r && r.best) { board.set({ arrows: [{ from: r.best.slice(0, 2), to: r.best.slice(2, 4), color: "g" }] }); say(`<div class="who">Hint</div><p>Try ${esc(sanFromUci(ch.fen(), r.best))}.</p>`); } };
    document.getElementById("eundo").onclick = undo;
    document.getElementById("ereset").onclick = reset;
    reset();
  }

  // ───────────────────────── COORDINATE TRAINER
  function coordsView() {
    const C = T.coords;
    const st = { mode: C.mode || "find", orient: C.orient || "w", showCo: !!C.showCo, running: false, score: 0, miss: 0, target: null, opts: [] };
    page("train", crumb("Coordinate Trainer") + `<div class="opgrid">
      <div class="bcol"><div class="cobar"><div class="cotime" id="cotime"><i></i></div></div><div id="bd" class="${st.showCo ? "" : "nocoord"}"></div><div class="cotgt" id="cotgt"></div><div class="coopts" id="coopts"></div></div>
      <div class="pcol"><h1>Coordinate Trainer</h1><p class="muted">Knowing squares instantly makes notation, lessons and puzzles far easier. 30 seconds per round.</p>
        <h3>Mode</h3><div class="seg" id="cmode"><button data-v="find" class="${st.mode === "find" ? "on" : ""}">Find the square</button><button data-v="name" class="${st.mode === "name" ? "on" : ""}">Name the square</button></div>
        <h3>View from</h3><div class="seg" id="corient"><button data-v="w" class="${st.orient === "w" ? "on" : ""}">White</button><button data-v="b" class="${st.orient === "b" ? "on" : ""}">Black</button><button data-v="r" class="${st.orient === "r" ? "on" : ""}">Random</button></div>
        <label class="ck"><input type="checkbox" id="coshow" ${st.showCo ? "checked" : ""}> Show coordinates on the board (easier)</label>
        <div class="row"><button class="btn pri big" id="cogo">Start ▶</button></div>
        <div class="costat" id="costat"></div></div></div>`);
    const bd = document.getElementById("bd");
    const board = mkBoard(bd);
    let orient = st.orient === "r" ? "w" : st.orient;
    const empty = () => board.set({ lite: {}, liteDests: () => [], orient, movable: null, marks: {}, arrows: [], last: null, onSquare: onSq });
    const bestKey = () => `${st.mode}-${st.orient}${st.showCo ? "-co" : ""}`;
    function stat() { document.getElementById("costat").innerHTML = `<div class="sumst"><div><b>${st.score}</b><span>score</span></div><div><b class="r">${st.miss}</b><span>misses</span></div><div><b class="g">${C.best[bestKey()] || 0}</b><span>best (this setup)</span></div></div>`; }
    function randSq() { let s; do { s = FILES[Math.floor(Math.random() * 8)] + (1 + Math.floor(Math.random() * 8)); } while (s === st.target); return s; }
    function next() {
      st.target = randSq();
      if (st.orient === "r") { orient = Math.random() < 0.5 ? "w" : "b"; }
      const tg = document.getElementById("cotgt"), op = document.getElementById("coopts");
      if (st.mode === "find") { board.set({ lite: {}, orient, marks: {} }); tg.innerHTML = `<span>Tap</span><b>${st.target}</b>`; op.innerHTML = ""; }
      else {
        board.set({ lite: {}, orient, marks: { [st.target]: "cotarget" } });
        tg.innerHTML = `<span>Which square is highlighted?</span>`;
        const opts = new Set([st.target]); while (opts.size < 4) opts.add(nearSq(st.target));
        op.innerHTML = shuffle([...opts]).map((s) => `<button class="coopt" data-s="${s}">${s}</button>`).join("");
        op.querySelectorAll(".coopt").forEach((b) => (b.onclick = () => answer(b.dataset.s, b)));
      }
    }
    function nearSq(s) { const f = s.charCodeAt(0) - 97, r = +s[1] - 1; const nf = Math.max(0, Math.min(7, f + Math.floor(Math.random() * 5) - 2)), nr = Math.max(0, Math.min(7, r + Math.floor(Math.random() * 5) - 2)); return FILES[nf] + (nr + 1); }
    function answer(sq, btn) {
      if (!st.running) return;
      const ok = sq === st.target;
      if (ok) { st.score++; playSound("good"); flash(st.target, "good"); }
      else { st.miss++; playSound("bad"); flash(st.target, "bad"); if (btn) btn.classList.add("wrong"); board.shake(); }
      stat(); later(next, ok ? 120 : 450);
    }
    function flash(sq, cls) { board.set({ marks: { [sq]: cls } }); }
    function onSq(sq) { if (st.running && st.mode === "find") answer(sq); }
    function start() {
      st.running = true; st.score = 0; st.miss = 0; stat();
      const go = document.getElementById("cogo"); go.disabled = true; go.textContent = "Go!";
      const t0 = Date.now(), bar = document.querySelector("#cotime i");
      const iv = setInterval(() => { const left = Math.max(0, 30000 - (Date.now() - t0)); bar.style.width = (left / 300) + "%"; if (!left) { clearInterval(iv); stop(); } }, 100); live.timers.push(iv);
      next();
    }
    function stop() {
      st.running = false;
      const k = bestKey(), prev = C.best[k] || 0, rec = st.score > prev;
      if (rec) C.best[k] = st.score; save();
      if (st.score >= 5) progressEv({ key: "coords", mode: st.mode, score: st.score });
      document.getElementById("cotgt").innerHTML = `<span>Time!</span><b>${st.score}</b>${rec ? `<em>New best!</em>` : ""}`;
      document.getElementById("coopts").innerHTML = "";
      const go = document.getElementById("cogo"); go.disabled = false; go.textContent = "Again ▶";
      empty(); stat();
    }
    const seg = (id, key) => app.querySelectorAll(`#${id} button`).forEach((b) => (b.onclick = () => { if (st.running) return; st[key] = b.dataset.v; C[key] = b.dataset.v; save(); app.querySelectorAll(`#${id} button`).forEach((x) => x.classList.toggle("on", x === b)); orient = st.orient === "r" ? "w" : st.orient; empty(); stat(); }));
    seg("cmode", "mode"); seg("corient", "orient");
    document.getElementById("coshow").onchange = (e) => { st.showCo = C.showCo = e.target.checked; save(); bd.classList.toggle("nocoord", !st.showCo); stat(); };
    document.getElementById("cogo").onclick = start;
    empty(); stat();
  }

  // ───────────────────────── VISION DRILL
  function visionView() {
    const V = T.vision;
    const st = { round: 0, perfect: 0, streak: 0, lvl: 1, phase: "idle", map: null, sq: null, picks: new Set() };
    page("train", crumb("Vision Drill") + `<div class="opgrid">
      <div class="bcol"><div id="bd"></div><div class="bctl"><button class="cb" id="vcheck" disabled>Check ✓</button><span class="sp"></span><button class="cb" id="vpeek">👀 Peek</button></div></div>
      <div class="pcol"><h1>Vision Drill</h1><p class="muted">Study the position. After a few seconds the pieces disappear. Tap every square the highlighted white piece can move to, including captures. Blockers stop sliding pieces.</p>
        <div id="vmsg"></div><div class="row"><button class="btn pri big" id="vgo">Start ▶</button></div><div class="costat" id="vstat"></div></div></div>`);
    const board = mkBoard(document.getElementById("bd"));
    board.set({ lite: {}, liteDests: () => [], movable: null, onSquare: tap });
    function vstat() { document.getElementById("vstat").innerHTML = `<div class="sumst"><div><b>${st.streak}</b><span>streak</span></div><div><b>${st.lvl}</b><span>level</span></div><div><b class="g">${V.best}</b><span>best streak</span></div></div>`; }
    function msg(h) { document.getElementById("vmsg").innerHTML = h ? `<div class="bubble intro">${h}</div>` : ""; }
    function randomPos() {
      const types = ["q", "r", "b", "n", "k"];
      for (let tries = 0; tries < 50; tries++) {
        const map = {}; const used = new Set();
        const rs = () => { let s; do { s = FILES[Math.floor(Math.random() * 8)] + (1 + Math.floor(Math.random() * 8)); } while (used.has(s)); used.add(s); return s; };
        const sq = rs(); const t = types[Math.floor(Math.random() * (st.lvl >= 3 ? 5 : 4))]; map[sq] = { color: "w", type: t };
        const nb = Math.min(6, 1 + st.lvl);
        for (let i = 0; i < nb; i++) { const s = rs(); const c = Math.random() < 0.55 ? "b" : "w"; const tt = ["p", "n", "b", "r"][Math.floor(Math.random() * 4)]; if (tt === "p" && (s[1] === "1" || s[1] === "8")) continue; map[s] = { color: c, type: tt }; }
        const reach = liteReach(sq, map);
        if (reach.length >= 3 && reach.length <= 16) return { map, sq, reach };
      }
      return null;
    }
    function round() {
      const p = randomPos(); if (!p) return round();
      st.map = p.map; st.sq = p.sq; st.reach = new Set(p.reach); st.picks = new Set(); st.phase = "show";
      board.set({ lite: st.map, marks: { [st.sq]: "hint" }, arrows: [] });
      const secs = Math.max(2, 5 - Math.floor(st.lvl / 2));
      msg(`Memorize! The <b>${NAME[st.map[st.sq].type]}</b> on <b>${st.sq}</b>… pieces vanish in ${secs}s.`);
      document.getElementById("vcheck").disabled = true;
      later(() => { st.phase = "answer"; board.set({ lite: {}, marks: { [st.sq]: "hint" } }); msg(`Tap every square the <b>${NAME[st.map[st.sq].type]}</b> on <b>${st.sq}</b> can reach, then Check.`); document.getElementById("vcheck").disabled = false; }, secs * 1000);
    }
    function marks() { const m = { [st.sq]: "hint" }; st.picks.forEach((s) => (m[s] = "vpick")); return m; }
    function tap(sq) { if (st.phase !== "answer" || sq === st.sq) return; st.picks.has(sq) ? st.picks.delete(sq) : st.picks.add(sq); board.set({ marks: marks() }); playSound("move"); }
    function check() {
      if (st.phase !== "answer") return;
      st.phase = "result";
      const m = { [st.sq]: "hint" }; let ok = true;
      st.reach.forEach((s) => { if (st.picks.has(s)) m[s] = "good"; else { m[s] = "vmiss"; ok = false; } });
      st.picks.forEach((s) => { if (!st.reach.has(s)) { m[s] = "bad"; ok = false; } });
      board.set({ lite: st.map, marks: m });
      if (ok) { st.streak++; if (st.streak % 3 === 0) st.lvl = Math.min(6, st.lvl + 1); playSound("good"); msg(`<b>Perfect!</b> All ${st.reach.size} squares.`); }
      else { playSound("bad"); msg(`Not quite. <span class="g">Green</span> = found, <span class="b">blue</span> = missed, <span class="r">red</span> = not reachable. Streak reset.`); if (st.streak > V.best) V.best = st.streak; st.streak = 0; st.lvl = Math.max(1, st.lvl - 1); }
      if (st.streak > V.best) V.best = st.streak; save(); vstat();
      if (ok && ++st.perfect % 3 === 0) progressEv({ key: "vision", lvl: st.lvl }); // one unit = three perfect rounds
      document.getElementById("vcheck").disabled = true;
      document.getElementById("vgo").textContent = "Next ▶";
    }
    document.getElementById("vgo").onclick = () => { document.getElementById("vgo").textContent = "Restart"; round(); };
    document.getElementById("vcheck").onclick = check;
    document.getElementById("vpeek").onclick = () => { if (st.phase === "answer") { st.streak = 0; board.set({ lite: st.map }); later(() => { if (st.phase === "answer") board.set({ lite: {} }); }, 900); vstat(); } };
    vstat();
  }

  function view(h) {
    const sub = (h && h[1]) || "";
    if (sub === "play") return playSetup();
    if (sub === "game") return playGame();
    if (sub === "end") return h[2] ? endDrill(h.slice(2).join("-")) : endList();
    if (sub === "coords") return coordsView();
    if (sub === "vision") return visionView();
    if (sub === "review") return reviewView();
    return hub();
  }
  // Daily-plan items for the motivation layer (need.k "train:<key>" counts onProgress('train', {key})).
  function planItems({ goal } = {}) {
    const out = [];
    const due = reviewDue().length;
    if (due) out.push({ id: "train-review", kind: "review", icon: "↻", title: `Review ${Math.min(due, 3)} of your game mistakes`, sub: "Positions where you slipped against the coach. Find the better move this time.", href: "#train-review", mins: 3, need: { k: "train:review", n: Math.min(due, 3) }, why: "Spaced review" });
    const nextEnd = ENDGAMES.find((e) => !T.end[e.id]) || ENDGAMES.find((e) => T.end[e.id] < 3);
    if (nextEnd) out.push({ id: "train-end-" + nextEnd.id, kind: T.end[nextEnd.id] ? "review" : "new", icon: "♔", title: `Endgame: ${nextEnd.name}`, sub: nextEnd.sum, href: "#train-end-" + nextEnd.id, mins: 4, need: { k: "train:endgame", n: 1 }, why: T.end[nextEnd.id] ? "Practice for three stars" : "Must-know technique" });
    if ((goal || 10) >= 10) out.push({ id: "train-bot", kind: "game", icon: "♟", title: "Play a game vs the coach", sub: `Level ${T.play.level + 1}: ${LEVELS[T.play.level] ? LEVELS[T.play.level].name : ""}. Hints and takebacks allowed.`, href: "#train-play", mins: 8, need: { k: "train:game", n: 1 }, why: "Use it in a real game" });
    out.push({ id: "train-coords", kind: "game", icon: "a1", title: "Coordinate sprint (30s)", sub: "Find squares fast. It makes notation and puzzles easier.", href: "#train-coords", mins: 1, need: { k: "train:coords", n: 1 }, why: "Board vision" });
    return out;
  }
  const api = {
    view,
    planItems,
    // Helpers for the integrator: drop `${train.button()}` anywhere (e.g. header) and call train.bindButton() after render.
    button: () => boardToggleHTML("navchip"),
    bindButton: (root) => { bindBoardToggles(root || document); },
    toggle3d: () => { const on = toggle3D(); P.board3d = on; save(); return on; },
    stats: () => ({ games: T.play.games, wins: T.play.wins, endgames: Object.keys(T.end).length, review: T.review.length }),
  };
  if (!ctx.train) ctx.train = api; // the motivation layer reads plan items from ctx.train
  return api;
}
