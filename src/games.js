import { Chess } from "chess.js";
import { Board, playSound } from "./board.js";
import { engine } from "./engine.js";
import { explainMove, FACT_ICON } from "./analyze.js";
import { whyNot } from "./why.js";
import { safeUrl } from "./security.js";

// ───────────────────────────────────────────────────────────── helpers
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const NAME = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };
const winPct = (cp) => 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * Math.max(-1500, Math.min(1500, cp)))) - 1);
const moveAcc = (drop) => Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * Math.max(0, drop)) - 3.1669));
function flip(fen, turn) { const f = fen.split(" "); f[1] = turn; f[3] = "-"; return f.join(" "); }
function uciMove(ch, uci) { try { return ch.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || "q" }); } catch (e) { return null; } }
function material(ch) { let w = 0, b = 0, q = 0; for (const row of ch.board()) for (const p of row) { if (!p) continue; if (p.type === "q") q++; if (p.type === "p" || p.type === "k") continue; if (p.color === "w") w += VAL[p.type]; else b += VAL[p.type]; } return { w, b, q }; }
function bestShot(ch) {
  const me = ch.turn(), op = me === "w" ? "b" : "w";
  let best = null;
  for (const m of ch.moves({ verbose: true })) {
    if (!m.captured) continue;
    const x = new Chess(ch.fen()); x.move(m.san);
    const defended = x.attackers(m.to, op).length > 0;
    const gain = defended ? VAL[m.captured] - VAL[m.piece] : VAL[m.captured];
    if (gain >= 2 && (!best || gain > best.gain)) best = { m, gain };
  }
  return best;
}
function parseClock(pgn) {
  const out = []; const re = /\[%clk (\d+):(\d+):(\d+(?:\.\d+)?)\]/g; let m;
  while ((m = re.exec(pgn))) out.push(+m[1] * 3600 + +m[2] * 60 + +m[3]);
  return out;
}
function tcBase(tc) { const n = parseInt(String(tc || "").split("+")[0], 10); return isFinite(n) ? n : 0; }
const num = (v) => (typeof v === "number" && Number.isFinite(v) ? v : Number.isFinite(+v) && v !== "" && v != null ? +v : 0);
const fmtCp = (cp) => (Math.abs(cp) >= 9000 ? (cp > 0 ? "M" : "-M") : (cp > 0 ? "+" : "") + (cp / 100).toFixed(1));

export const SKILLS = {
  hang: { name: "Hanging pieces", short: "Left a piece or pawn unprotected, or moved into a capture.", tip: "Before every move, ask: “After this, what can my opponent capture?” Check every piece that's attacked and how many times it's defended.", lesson: "values" },
  threat: { name: "Missed opponent threats", short: "Didn't notice what the opponent's last move was attacking.", tip: "After every opponent move, ask “Why did they play that? What does it attack now?” before thinking about your own plan.", lesson: "check" },
  tactic: { name: "Missed tactics", short: "Had a winning shot (fork, pin, capture) and didn't play it.", tip: "Look at all checks, captures and attacks (CCA) for yourself first; forcing moves hide most tactics.", lesson: null },
  mate: { name: "Missed checkmates", short: "Had a checkmate or mating attack available and missed it.", tip: "When the enemy king is exposed, check every check, even ones that look like sacrifices.", lesson: "check" },
  kingsafety: { name: "King safety", short: "Allowed a checkmate or a crushing attack on your king.", tip: "Castle early, keep pawns in front of your king, and be careful about moving the f, g and h pawns.", lesson: "opening" },
  opening: { name: "Opening play", short: "Mistakes in the first 10 moves: development, center, early queen moves.", tip: "Follow the golden rules (center, develop, castle) and learn one opening for White and one for Black properly.", lesson: "opening" },
  endgame: { name: "Endgames", short: "Mistakes once most pieces were traded.", tip: "Activate your king, push passed pawns, and keep rooks active (behind passed pawns).", lesson: "endings" },
  conversion: { name: "Converting advantages", short: "Threw away a winning position.", tip: "When ahead: trade pieces (not pawns), remove counterplay, and don't rush; safety first.", lesson: "values" },
  time: { name: "Time pressure", short: "Mistakes made with very little time on the clock.", tip: "Spend time in the opening wisely so you have time later, and don't play fast just because your opponent does.", lesson: null },
  plan: { name: "Positional decisions", short: "Moves that weren't tactical errors but made the position worse.", tip: "Improve your worst-placed piece, and make moves with a purpose (attack a weakness, control a key square).", lesson: null },
};

// ───────────────────────────────────────────────────────────── module
export function makeGames(ctx) {
  const { app, header, bindHeader, P, save, setKey, OPS, hosted } = ctx;
  P.mygames = P.mygames || { users: {}, last: "" };
  P.srs = P.srs || {};
  const st = { running: false };

  // Match a game's moves to the repertoire trees
  function matchOpening(sans, userColor) {
    let best = null;
    for (const op of OPS) {
      let n = op.tree.root, depth = 0;
      for (const s of sans) { const c = n.ch.find((x) => x.san === s); if (!c) break; n = c; depth++; }
      if (depth < 3) continue;
      const score = depth + (op.side === userColor ? 3 : 0);
      if (!best || score > best.score) best = { op, depth, node: n, score, yours: op.side === userColor };
    }
    if (!best) return null;
    const dev = sans[best.depth];
    const devBy = best.depth % 2 === 0 ? "w" : "b";
    return { id: best.op.id, name: best.op.name, depth: best.depth, nodeId: best.node.id, yours: best.yours, deviation: dev || null, devBy, book: best.node.ch.map((c) => c.san) };
  }

  // ─────────────── chess.com fetch
  async function fetchJSON(url) { const r = await fetch(url); if (!r.ok) throw new Error(r.status === 404 ? "notfound" : "http" + r.status); return r.json(); }
  async function loadUser(username, count, tclass) {
    const u = username.trim().toLowerCase();
    const prof = await fetchJSON(`https://api.chess.com/pub/player/${encodeURIComponent(u)}`);
    let stats = null; try { stats = await fetchJSON(`https://api.chess.com/pub/player/${encodeURIComponent(u)}/stats`); } catch (e) {}
    const arch = await fetchJSON(`https://api.chess.com/pub/player/${encodeURIComponent(u)}/games/archives`);
    // Only follow archive links that point back at chess.com's public API (the response is untrusted input).
    const months = (Array.isArray(arch.archives) ? arch.archives : []).filter((m) => typeof m === "string" && m.startsWith("https://api.chess.com/pub/player/")).reverse();
    const games = [];
    for (const m of months.slice(0, 6)) {
      const j = await fetchJSON(m);
      const gs = (j.games || []).filter((g) => g.rules === "chess" && g.pgn && (!g.initial_setup || g.initial_setup.startsWith("rnbqkbnr/pppppppp")) && (tclass === "all" || g.time_class === tclass)).reverse();
      for (const g of gs) { games.push(g); if (games.length >= count) break; }
      if (games.length >= count) break;
    }
    return { u, prof, stats, games };
  }

  // ─────────────── analysis of one game
  async function analyzeGame(g, user, onProgress) {
    const ch = new Chess();
    try { ch.loadPgn(g.pgn); } catch (e) { return null; }
    const hist = ch.history({ verbose: true });
    const userColor = (g.white && g.white.username || "").toLowerCase() === user ? "w" : "b";
    const clocks = parseClock(g.pgn);
    const base = tcBase(g.time_control);
    const sans = hist.map((m) => m.san);
    const eng = engine();
    const plies = [];
    const evals = [];
    // evaluate every position from the start (cp from White's view)
    const pos = new Chess();
    const fens = [pos.fen()];
    for (const m of hist) { pos.move(m.san); fens.push(pos.fen()); }
    for (let i = 0; i < fens.length; i++) {
      const c = new Chess(fens[i]);
      if (c.isGameOver()) { evals.push({ cpW: c.isCheckmate() ? (c.turn() === "w" ? -10000 : 10000) : 0, best: null, pv: [] }); continue; }
      const r = await eng.analyze(fens[i], 10, 160);
      if (!r) return null;
      const cpW = c.turn() === "w" ? r.cp : -r.cp;
      evals.push({ cpW, best: r.best, pv: r.pv });
      if (onProgress) onProgress(i, fens.length);
    }
    let accSum = 0, accN = 0;
    const counts = { inaccuracy: 0, mistake: 0, blunder: 0 };
    for (let i = 0; i < hist.length; i++) {
      const mover = i % 2 === 0 ? "w" : "b";
      const sgn = mover === "w" ? 1 : -1;
      const before = evals[i].cpW * sgn, after = evals[i + 1].cpW * sgn;
      const wb = winPct(before), wa = winPct(after);
      const drop = Math.max(0, wb - wa);
      const p = { san: hist[i].san, cpW: evals[i + 1].cpW };
      if (mover === userColor) {
        accSum += moveAcc(drop); accN++;
        let cls = drop >= 30 ? "blunder" : drop >= 20 ? "mistake" : drop >= 10 ? "inaccuracy" : null;
        if (cls && evals[i].best) {
          const fenB = fens[i];
          const cB = new Chess(fenB);
          const bestM = uciMove(new Chess(fenB), evals[i].best);
          if (bestM && bestM.san === hist[i].san) cls = null;
          if (cls) {
            counts[cls]++;
            const tags = tagMistake({ fenB, played: hist[i], best: bestM, evB: evals[i], evA: evals[i + 1], ply: i, wb, wa, userColor, clocks, base });
            Object.assign(p, { cls, fenB, best: bestM ? bestM.san : null, bestU: evals[i].best, reply: evals[i + 1].best, tags, drop: Math.round(drop), cpB: evals[i].cpW });
          }
        }
      }
      plies.push(p);
    }
    const mat = material(new Chess(fens[fens.length - 1]));
    const res = g.white.username.toLowerCase() === user ? g.white.result : g.black.result;
    const outcome = res === "win" ? "win" : ["agreed", "repetition", "stalemate", "insufficient", "50move", "timevsinsufficient"].includes(res) ? "draw" : "loss";
    return {
      // url: only https chess.com links (a pasted PGN's [Link] tag could be "javascript:..."); ratings/dates numeric only.
      id: String(g.uuid || g.url || ""), url: safeUrl(g.url, ["chess.com"]), date: num(g.end_time), tc: String(g.time_class || ""), userColor,
      opp: String((userColor === "w" ? g.black.username : g.white.username) || ""), oppRating: num(userColor === "w" ? g.black.rating : g.white.rating) || null,
      rating: num(userColor === "w" ? g.white.rating : g.black.rating) || null, outcome, how: String(res || ""),
      acc: accN ? Math.round(accSum / accN) : null, counts, plies, opening: matchOpening(sans, userColor), eco: (g.eco || "").split("/").pop().replace(/-/g, " ").slice(0, 60),
    };
  }

  function tagMistake({ fenB, played, best, evB, evA, ply, wb, wa, userColor, clocks, base }) {
    const tags = [];
    const after = new Chess(fenB); after.move(played.san);
    const before = new Chess(fenB);
    const sgn = userColor === "w" ? 1 : -1;
    const cpBestUser = evB.cpW * sgn, cpAfterUser = evA.cpW * sgn;
    // mates
    if (cpBestUser >= 9000) tags.push("mate");
    if (cpAfterUser <= -9000) tags.push("kingsafety");
    // hanging / ignored threat (concrete material loss to the reply)
    const shotAfter = bestShot(after);
    if (shotAfter) {
      const nb = new Chess(flip(fenB, userColor === "w" ? "b" : "w"));
      const shotBefore = bestShot(nb);
      const sameThreat = shotBefore && shotBefore.m.to === shotAfter.m.to && shotBefore.m.from === shotAfter.m.from;
      if (sameThreat && !played.captured) tags.push("threat"); else tags.push("hang");
    }
    // missed tactic: the best move was forcing and wins material
    if (best && !tags.includes("mate")) {
      const facts = explainMove(fenB, best.san, null, userColor);
      const forcing = best.captured || best.san.includes("+") || facts.some((f) => ["threat", "pin", "disc"].includes(f.k));
      if (forcing && cpBestUser - cpAfterUser >= 150) tags.push("tactic");
    }
    const mat = material(before);
    if (mat.q === 0 && mat.w + mat.b <= 26) tags.push("endgame");
    else if (ply < 20 && !tags.length) tags.push("opening");
    if (wb >= 75 && wa <= 60) tags.push("conversion");
    const clk = clocks[ply]; if (base && clk != null && clk < Math.max(10, base * 0.12)) tags.push("time");
    if (!tags.length) tags.push("plan");
    return [...new Set(tags)];
  }

  // ─────────────── aggregate
  function summarize(data) {
    const games = data.games || [];
    const skills = {}; const examples = {};
    let acc = 0, accN = 0; const res = { win: 0, draw: 0, loss: 0 };
    const openings = {};
    for (const g of games) {
      res[g.outcome]++;
      if (g.acc != null) { acc += g.acc; accN++; }
      for (const p of g.plies) if (p.cls) {
        const w = p.cls === "blunder" ? 3 : p.cls === "mistake" ? 2 : 1;
        for (const t of p.tags) { skills[t] = (skills[t] || 0) + w; (examples[t] = examples[t] || []).push({ g, p }); }
      }
      if (g.opening) {
        const k = g.opening.id; const o = (openings[k] = openings[k] || { id: k, name: g.opening.name, yours: g.opening.yours, n: 0, win: 0, draw: 0, loss: 0, devs: {} });
        o.n++; o[g.outcome]++;
        if (g.opening.deviation) { const d = `${g.opening.devBy === g.userColor ? "you" : "opp"}|${g.opening.deviation}|${g.opening.nodeId}`; o.devs[d] = (o.devs[d] || 0) + 1; }
      }
    }
    const ranked = Object.entries(skills).sort((a, b) => b[1] - a[1]);
    return { n: games.length, acc: accN ? Math.round(acc / accN) : null, res, skills: ranked, examples, openings: Object.values(openings).sort((a, b) => b.n - a.n) };
  }

  // ─────────────── practice items from mistakes
  function practiceItems(data, skill) {
    const items = [];
    for (const g of data.games || []) for (const [i, p] of g.plies.entries()) {
      if (!p.cls || !p.best || (skill && !p.tags.includes(skill))) continue;
      items.push({ id: `${g.id}#${i}`, fen: p.fenB, best: p.best, bestU: p.bestU, played: p.san, cls: p.cls, tags: p.tags, color: g.userColor, opp: g.opp, url: g.url, moveNo: Math.floor(i / 2) + 1, g });
    }
    const now = Date.now();
    items.sort((a, b) => ((P.srs[a.id] || {}).due || 0) - ((P.srs[b.id] || {}).due || 0) || (b.cls === "blunder") - (a.cls === "blunder"));
    return items.filter((it) => !P.srs[it.id] || P.srs[it.id].due <= now).concat(items.filter((it) => P.srs[it.id] && P.srs[it.id].due > now));
  }
  const BOX = [0, 1, 3, 7, 21].map((d) => d * 86400000);
  function srsMark(id, ok) {
    const r = P.srs[id] || { box: 0, due: 0 };
    r.box = ok ? Math.min(4, r.box + 1) : 0;
    r.due = Date.now() + (ok ? BOX[r.box] : 10 * 60000);
    r.seen = (r.seen || 0) + 1; P.srs[id] = r; save();
  }

  // ─────────────── VIEW: main page
  function view(sub) {
    const cur = P.mygames.last && P.mygames.users[P.mygames.last];
    app.innerHTML = header("games") + `<main class="mygames">
      <section class="gh"><div><div class="kicker">Analyze your real games</div><h1>My Games</h1>
        <p>Enter a chess.com username. Opening Lab checks your recent games with the Stockfish engine, finds the skills that cost you the most, and turns your mistakes into practice puzzles.</p></div>
        <form class="gform" id="gform">
          <input id="guser" class="tin" placeholder="chess.com username" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(P.mygames.last || "")}">
          <select id="gcount" class="sel"><option value="10">Last 10 games</option><option value="20" selected>Last 20 games</option><option value="40">Last 40 games</option></select>
          <select id="gclass" class="sel"><option value="all">All time controls</option><option value="rapid">Rapid</option><option value="blitz">Blitz</option><option value="bullet">Bullet</option><option value="daily">Daily</option></select>
          <button class="btn pri" id="ggo">Analyze games</button>
        </form>
        <details class="pastebox"><summary>Or paste PGN instead</summary><textarea id="gpgn" class="xta" placeholder="Paste one or more games in PGN format (chess.com: Share → PGN)"></textarea><div class="row"><input id="gpgnuser" class="tin small" placeholder="Your name as it appears in the PGN"><button class="btn" id="gpaste">Analyze pasted games</button></div></details>
      </section>
      <div id="gstatus"></div>
      <div id="gbody">${cur ? "" : emptyState()}</div>
    </main>`;
    bindHeader(); setKey(null);
    document.getElementById("gform").onsubmit = (e) => { e.preventDefault(); run(); };
    document.getElementById("gpaste").onclick = runPaste;
    if (cur) renderDashboard(cur);
  }
  function emptyState() {
    return `<section class="gempty"><h2>How it works</h2><ol>
      <li><b>Pull games:</b> recent rated games come straight from chess.com's public data (no password needed).</li>
      <li><b>Engine check:</b> Stockfish evaluates every position and flags inaccuracies, mistakes and blunders.</li>
      <li><b>Skill diagnosis:</b> each mistake is tagged (hanging pieces, missed tactics, missed mates, king safety, openings, endgames, time pressure…) and ranked.</li>
      <li><b>Practice:</b> your own mistake positions become puzzles that come back until you solve them, plus links to the right lessons and openings.</li></ol>
      <p class="muted">Analysis runs in your browser and takes about 10–15 seconds per game. Results are saved on this device.</p></section>`;
  }
  function status(html, kind = "") { const s = document.getElementById("gstatus"); if (s) s.innerHTML = html ? `<div class="gst ${kind}">${html}</div>` : ""; }

  async function run() {
    if (st.running) return;
    const u = document.getElementById("guser").value.trim();
    if (!u) return status("Type a chess.com username first.", "bad");
    const count = +document.getElementById("gcount").value, tclass = document.getElementById("gclass").value;
    st.running = true;
    status(`<span class="spin"></span> Fetching ${esc(u)}'s games from chess.com…`);
    let data;
    try { data = await loadUser(u, count, tclass); }
    catch (e) {
      st.running = false;
      if (e.message === "notfound") return status(`No chess.com player called “${esc(u)}”. Check the spelling.`, "bad");
      return status(hosted ? "Couldn't reach chess.com right now. Try again in a minute." : `This copy of Opening Lab can't reach chess.com (the Claude artifact sandbox blocks outside websites). Use the hosted version for username lookup, or paste PGN below.`, "bad");
    }
    if (!data.games.length) { st.running = false; return status("No standard games found for that filter.", "bad"); }
    await analyzeAll(data.u, data.games, { prof: data.prof, stats: data.stats });
  }
  async function runPaste() {
    if (st.running) return;
    const txt = document.getElementById("gpgn").value.trim(); const name = document.getElementById("gpgnuser").value.trim().toLowerCase();
    if (!txt) return status("Paste at least one game.", "bad");
    const chunks = txt.split(/\n\s*\n(?=\[Event )/).map((s) => s.trim()).filter(Boolean);
    const games = chunks.map((pgn, i) => {
      const tag = (k) => (pgn.match(new RegExp(`\\[${k} "([^"]*)"\\]`)) || [])[1] || "";
      const W = tag("White"), B = tag("Black"), R = tag("Result");
      const wl = W.toLowerCase(), bl = B.toLowerCase();
      const me = name && (bl === name) ? "b" : "w";
      const wres = R === "1-0" ? "win" : R === "0-1" ? "checkmated" : "agreed", bres = R === "0-1" ? "win" : R === "1-0" ? "checkmated" : "agreed";
      return { uuid: "paste" + i + "-" + pgn.length, url: tag("Link") || "", pgn, time_control: tag("TimeControl"), time_class: "pasted", rules: "chess", end_time: Date.parse(tag("Date").replace(/\./g, "-")) / 1000 || 0, eco: tag("ECOUrl") || tag("ECO"),
        white: { username: me === "w" ? (name || W) : W, rating: +tag("WhiteElo") || null, result: wres }, black: { username: me === "b" ? name : B, rating: +tag("BlackElo") || null, result: bres } };
    });
    st.running = true;
    const user = name || (games[0] && games[0].white.username.toLowerCase()) || "me";
    games.forEach((g) => { if (!name) g.white.username = user; });
    await analyzeAll(user, games, { prof: { username: user }, stats: null });
  }

  async function analyzeAll(u, games, meta) {
    const eng = engine();
    if (eng.failed) { st.running = false; return status("The analysis engine couldn't start in this browser, so games can't be analyzed here.", "bad"); }
    const prev = P.mygames.users[u] || { games: [] };
    const done = new Map(prev.games.map((g) => [g.id, g]));
    const out = [];
    for (let i = 0; i < games.length; i++) {
      const g = games[i];
      const id = g.uuid || g.url;
      if (done.has(id)) { out.push(done.get(id)); continue; }
      status(`<span class="spin"></span> Analyzing game ${i + 1} of ${games.length}: vs ${esc((g.white.username || "").toLowerCase() === u ? g.black.username : g.white.username)}<div class="pbar big"><i id="gpb" style="width:${(i / games.length) * 100}%"></i></div>`);
      const a = await analyzeGame(g, u, (k, n) => { const b = document.getElementById("gpb"); if (b) b.style.width = `${((i + k / n) / games.length) * 100}%`; });
      if (a) out.push(a);
    }
    const data = { u, meta, games: out.sort((a, b) => (b.date || 0) - (a.date || 0)), at: Date.now() };
    P.mygames.users[u] = data; P.mygames.last = u;
    try { save(); } catch (e) {}
    st.running = false;
    status("");
    playSound("good");
    renderDashboard(data);
  }

  // ─────────────── dashboard
  function renderDashboard(data) {
    const S = summarize(data);
    const body = document.getElementById("gbody"); if (!body) return;
    const stats = data.meta && data.meta.stats;
    const rating = (k) => stats && stats[k] && stats[k].last ? num(stats[k].last.rating) || null : null;
    const top = S.skills.slice(0, 3);
    const totalW = S.skills.reduce((a, [, v]) => a + v, 0) || 1;
    body.innerHTML = `
      <section class="gsum">
        <div class="gcard big"><div class="gl">Player</div><div class="gv">${esc(data.meta && data.meta.prof && (data.meta.prof.username || data.u) || data.u)}</div><div class="gs">${["rapid", "blitz", "bullet"].map((k) => rating("chess_" + k) ? `${k[0].toUpperCase() + k.slice(1)} ${rating("chess_" + k)}` : "").filter(Boolean).join(" · ") || "&nbsp;"}</div></div>
        <div class="gcard"><div class="gl">Games analyzed</div><div class="gv">${S.n}</div><div class="gs">${S.res.win}W · ${S.res.draw}D · ${S.res.loss}L</div></div>
        <div class="gcard"><div class="gl">Average accuracy</div><div class="gv">${S.acc ?? "–"}${S.acc != null ? "%" : ""}</div><div class="gs">Engine-based, per move</div></div>
        <div class="gcard"><div class="gl">Mistakes per game</div><div class="gv">${S.n ? (data.games.reduce((a, g) => a + g.counts.blunder + g.counts.mistake, 0) / S.n).toFixed(1) : "–"}</div><div class="gs">${data.games.reduce((a, g) => a + g.counts.blunder, 0)} blunders total</div></div>
      </section>
      ${top.length ? `<section class="gfocus"><h2>What to work on first</h2><div class="gfg">${top.map(([k, v], i) => focusCard(k, v, totalW, i, S)).join("")}</div>
        <div class="row"><button class="btn pri big" id="gpractice">Practice my mistakes (${practiceItems(data).filter((x) => !P.srs[x.id] || P.srs[x.id].due <= Date.now()).length} due) →</button></div></section>` : `<section class="gfocus"><h2>No significant mistakes found 🎉</h2></section>`}
      <section><h2>All skills</h2><div class="skl">${S.skills.map(([k, v]) => `<div class="skr" data-skill="${k}"><span class="skn">${SKILLS[k].name}</span><div class="pbar"><i style="width:${Math.round((v / S.skills[0][1]) * 100)}%"></i></div><span class="skv">${S.examples[k].length} moves</span><button class="btn small" data-prac="${k}">Practice this</button></div>`).join("")}</div></section>
      ${S.openings.length ? `<section><h2>Your openings</h2><div class="gop">${S.openings.map((o) => openingRow(o)).join("")}</div></section>` : ""}
      <section><h2>Games</h2><div class="glist">${data.games.map((g, i) => gameRow(g, i)).join("")}</div></section>`;
    const pb = document.getElementById("gpractice"); if (pb) pb.onclick = () => practice(data, null);
    body.querySelectorAll("[data-prac]").forEach((b) => (b.onclick = (e) => { e.stopPropagation(); practice(data, b.dataset.prac); }));
    body.querySelectorAll("[data-game]").forEach((b) => (b.onclick = () => gameView(data, +b.dataset.game)));
  }
  function focusCard(k, v, totalW, i, S) {
    const sk = SKILLS[k]; const ex = S.examples[k][0];
    const lessonLink = sk.lesson ? `<a href="#lesson-${sk.lesson}">Lesson: ${{ values: "Piece values & trades", check: "Check & checkmate", opening: "Opening rules", endings: "How games end" }[sk.lesson]}</a>` : "";
    return `<div class="gfc"><div class="gfr">#${i + 1}</div><h3>${sk.name}</h3><div class="gfp">${Math.round((v / totalW) * 100)}% of lost points</div><p>${sk.short}</p><p class="tip"><b>Fix it:</b> ${sk.tip}</p>
      ${ex ? `<div class="gfe">Example: move ${Math.floor(ex.g.plies.indexOf(ex.p) / 2) + 1} vs ${esc(ex.g.opp)}: you played <b>${esc(ex.p.san)}</b>, best was <b>${esc(ex.p.best || "?")}</b></div>` : ""}
      <div class="row"><button class="btn small pri" data-prac="${k}">Practice ${S.examples[k].length} positions</button>${lessonLink}</div></div>`;
  }
  function openingRow(o) {
    const devs = Object.entries(o.devs).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([d, n]) => { const [who, san, node] = d.split("|"); return `<a href="#op-${o.id}-learn-n${node}">${who === "you" ? `You left the book with <b>${esc(san)}</b>` : `Opponent played <b>${esc(san)}</b> (not in the repertoire)`} ×${n}</a>`; }).join("");
    return `<div class="gor"><div><a class="gon" href="#op-${o.id}-learn">${esc(o.name)}</a> <span class="muted">${o.yours ? "your repertoire side" : "you faced it"}</span></div><div class="gos">${o.n} game${o.n > 1 ? "s" : ""} · ${o.win}W ${o.draw}D ${o.loss}L</div><div class="god">${devs}</div></div>`;
  }
  function gameRow(g, i) {
    const d = g.date ? new Date(g.date * 1000).toLocaleDateString() : "";
    return `<button class="grow ${g.outcome}" data-game="${i}"><span class="gres">${g.outcome === "win" ? "W" : g.outcome === "draw" ? "D" : "L"}</span><span class="gvs">${g.userColor === "w" ? "♔" : "♚"} vs <b>${esc(g.opp)}</b> ${g.oppRating ? `(${g.oppRating})` : ""}<small>${esc(g.tc)} · ${d}${g.opening ? " · " + esc(g.opening.name) : g.eco ? " · " + esc(g.eco) : ""}</small></span><span class="gacc">${g.acc ?? "–"}%</span><span class="gmk">${g.counts.blunder ? `<i class="b3">${g.counts.blunder}??</i>` : ""}${g.counts.mistake ? `<i class="b2">${g.counts.mistake}?</i>` : ""}${g.counts.inaccuracy ? `<i class="b1">${g.counts.inaccuracy}?!</i>` : ""}</span></button>`;
  }

  // ─────────────── single game viewer
  function gameView(data, gi) {
    const g = data.games[gi];
    const sans = g.plies.map((p) => p.san);
    const fens = [new Chess().fen()]; { const c = new Chess(); for (const s of sans) { c.move(s); fens.push(c.fen()); } }
    let k = (g.plies.findIndex((p) => p.cls === "blunder") + 1) || 0;
    const body = document.getElementById("gbody");
    body.innerHTML = `<div class="row"><button class="btn ghost" id="gback">← All results</button>${safeUrl(g.url, ["chess.com"]) ? `<a class="btn ghost" href="${esc(safeUrl(g.url, ["chess.com"]))}" target="_blank" rel="noopener noreferrer">Open on chess.com ↗</a>` : ""}</div>
      <div class="opgrid"><div class="bcol"><div id="bd"></div><div class="bctl"><button class="cb" id="v0">⏮ Start</button><button class="cb" id="vb">◀ Back</button><button class="cb" id="vf">Next ▶</button><button class="cb" id="ve">End ⏭</button><span class="sp"></span><button class="cb" id="vm">Next mistake ▶</button></div><svg class="evg" id="evg" viewBox="0 0 400 60" preserveAspectRatio="none"></svg></div>
      <div class="pcol"><div class="gvh"><b>${g.userColor === "w" ? "You (White)" : "You (Black)"}</b> vs ${esc(g.opp)} · ${g.outcome.toUpperCase()} · accuracy ${g.acc ?? "–"}%${g.opening ? ` · <a href="#op-${g.opening.id}-learn-n${g.opening.nodeId}">${esc(g.opening.name)}</a>` : ""}</div><div id="gvp"></div><div class="ml" id="gml"></div></div></div>`;
    document.getElementById("gback").onclick = () => renderDashboard(data);
    const board = new Board(document.getElementById("bd"));
    // eval graph
    const pts = g.plies.map((p, i) => { const v = Math.max(-1000, Math.min(1000, p.cpW)); return `${(i / Math.max(1, g.plies.length - 1)) * 400},${30 - (v / 1000) * 28}`; }).join(" ");
    document.getElementById("evg").innerHTML = `<rect width="400" height="60" fill="#1f252e"/><line x1="0" x2="400" y1="30" y2="30" stroke="#3a4552"/><polyline points="${pts}" fill="none" stroke="#3dd6b5" stroke-width="2"/>${g.plies.map((p, i) => p.cls ? `<circle cx="${(i / Math.max(1, g.plies.length - 1)) * 400}" cy="${30 - (Math.max(-1000, Math.min(1000, p.cpW)) / 1000) * 28}" r="3.5" fill="${p.cls === "blunder" ? "#ff5a6e" : p.cls === "mistake" ? "#ff8a5c" : "#e3b341"}"/>` : "").join("")}`;
    function show(n, anim) {
      k = Math.max(0, Math.min(sans.length, n));
      const p = g.plies[k - 1];
      const prevFen = fens[k - 1];
      let last = null;
      if (p) { const m = new Chess(prevFen).move(p.san); last = [m.from, m.to]; }
      const arrows = [];
      const isMk = p && p.cls;
      if (isMk) { arrows.push({ from: last[0], to: last[1], color: "y", op: 0.8, w: 12 }); if (p.bestU) arrows.push({ from: p.bestU.slice(0, 2), to: p.bestU.slice(2, 4), color: "g" }); }
      // For a mistake, show the position BEFORE it, with your move (yellow) and the better move (green)
      board.set({ fen: isMk ? prevFen : fens[k], orient: g.userColor, last: isMk ? null : last, arrows, movable: null, marks: isMk ? { [last[0]]: "hint" } : {}, anim: !isMk && anim && last ? [{ from: last[0], to: last[1] }] : null });
      if (anim && p) playSound(p.san.includes("x") ? "capture" : "move");
      const mine = p && ((k - 1) % 2 === 0 ? "w" : "b") === g.userColor;
      let h = "";
      if (!p) h = `<div class="bubble intro"><p>Step through the game or jump to the next mistake. At each mistake, the <span class="y">yellow arrow</span> is what you played, the <span class="g">green arrow</span> is what the engine wanted.</p></div>`;
      else if (p.cls) {
        const w = whyNot(p.fenB, p.san, p.best ? [p.best] : [], g.userColor);
        const bf = p.best ? explainMove(p.fenB, p.best, null, g.userColor).slice(0, 3) : [];
        h = `<div class="bubble theirs mk-${p.cls}"><div class="who">Move ${Math.ceil(k / 2)}: you played <b>${esc(p.san)}</b> <span class="verdict v-${p.cls}">${p.cls}</span> <span class="eng">${fmtCp(p.cpB)} → ${fmtCp(p.cpW)}</span></div>
          <div class="gtags">${p.tags.map((t) => `<span class="gtag">${SKILLS[t].name}</span>`).join("")}</div>
          ${w ? `<div class="wr">${w.reasons.map((r) => `<div>• ${esc(r)}</div>`).join("")}</div>` : ""}
          ${p.best ? `<div class="facts"><div class="fh">Better was ${esc(p.best)}</div>${bf.map((f) => `<div class="fact k-${f.k}"><i>${FACT_ICON[f.k]}</i><span>${esc(f.t)}</span></div>`).join("")}</div>` : ""}
          <div class="row"><button class="btn small pri" id="gtry">Try to find the better move</button></div></div>`;
      } else h = `<div class="bubble ${mine ? "mine" : ""}"><div class="who">Move ${Math.ceil(k / 2)}: ${mine ? "you" : esc(g.opp)} played <b>${esc(p.san)}</b> <span class="eng">${fmtCp(p.cpW)}</span></div></div>`;
      document.getElementById("gvp").innerHTML = h;
      document.getElementById("gml").innerHTML = g.plies.map((q, i) => `<span class="${i === k - 1 ? "cur" : ""} ${q.cls ? "x-" + q.cls : ""}" data-k="${i + 1}">${i % 2 === 0 ? Math.floor(i / 2) + 1 + "." : ""}${esc(q.san)}${q.cls === "blunder" ? "??" : q.cls === "mistake" ? "?" : q.cls === "inaccuracy" ? "?!" : ""}</span>`).join("");
      document.querySelectorAll("#gml span").forEach((s) => (s.onclick = () => show(+s.dataset.k)));
      const t = document.getElementById("gtry");
      if (t) t.onclick = () => { const it = practiceItems(data).find((x) => x.id === `${g.id}#${k - 1}`); if (it) practice(data, null, [it]); };
    }
    document.getElementById("v0").onclick = () => show(0);
    document.getElementById("vb").onclick = () => show(k - 1);
    document.getElementById("vf").onclick = () => show(k + 1, true);
    document.getElementById("ve").onclick = () => show(sans.length);
    document.getElementById("vm").onclick = () => { const nx = g.plies.findIndex((p, i) => i >= k && p.cls); if (nx >= 0) show(nx + 1); };
    setKey((e) => { if (e.key === "ArrowRight") show(k + 1, true); if (e.key === "ArrowLeft") show(k - 1); });
    show(k);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ─────────────── practice runner (own mistakes, spaced repetition)
  function practice(data, skill, fixed) {
    const list = fixed || practiceItems(data, skill);
    if (!list.length) return;
    let i = 0, tries = 0, solved = false;
    const body = document.getElementById("gbody");
    body.innerHTML = `<div class="row"><button class="btn ghost" id="gback">← All results</button><span class="muted">${skill ? `Practicing: <b>${SKILLS[skill].name}</b>` : "Practicing your mistakes"} · ${list.length} positions</span></div>
      <div class="opgrid"><div class="bcol"><div id="bd"></div><div class="bctl"><button class="cb" id="pp">◀ Previous</button><button class="cb" id="pn">Next ▶</button></div></div><div class="pcol" id="gpp"></div></div>`;
    document.getElementById("gback").onclick = () => renderDashboard(data);
    const board = new Board(document.getElementById("bd"));
    function load(n) {
      i = (n + list.length) % list.length; tries = 0; solved = false;
      const it = list[i];
      board.set({ fen: it.fen, orient: it.color, movable: it.color, arrows: [], marks: {}, last: null, onMove });
      panel();
    }
    function onMove(from, to) {
      const it = list[i]; if (solved) return false;
      const c = new Chess(it.fen); let m; try { m = c.move({ from, to, promotion: "q" }); } catch (e) { return false; }
      board.set({ fen: c.fen(), last: [from, to], movable: null });
      check(it, c, m, from, to);
      return true;
    }
    async function check(it, c, m, from, to) {
      let ok = m.san === it.best;
      // accept moves the engine rates nearly as good as the best
      if (!ok && engine().ok) {
        const r = await engine().evalMoves(it.fen, [it.bestU, m.from + m.to + (m.promotion || "")], 11, 900);
        if (r) { const b = r[it.bestU], u = r[m.from + m.to + (m.promotion || "")]; if (b && u && b.cp - u.cp <= 35) ok = true; }
      }
      tries++;
      if (ok) {
        solved = true; playSound("good"); srsMark(it.id, tries === 1);
        board.set({ fen: c.fen(), last: [from, to], movable: null, marks: { [to]: "good" } });
        panel(`<div class="msg good"><b>✓ ${esc(m.san)}${m.san !== it.best ? ` (engine's top choice was ${esc(it.best)}, yours is just as good)` : ""}</b>${factsOf(it.fen, m.san, it.color)}</div>`);
        return;
      }
      playSound("bad"); board.shake();
      const w = whyNot(it.fen, m.san, [it.best], it.color);
      if (tries === 1) srsMark(it.id, false);
      setTimeout(() => board.set({ fen: it.fen, last: null, movable: it.color, marks: {}, arrows: w && w.refute ? [{ from: w.refute.from, to: w.refute.to, color: "r", op: 0.6 }] : [] }), 50);
      panel(`<div class="msg bad">✗ <b>${esc(m.san)}</b> isn't it.${w ? `<div class="wr">${w.reasons.map((r) => `<div>• ${esc(r)}</div>`).join("")}</div>` : ""}</div>`);
    }
    function factsOf(fen, san, col) { const fs = explainMove(fen, san, null, col).slice(0, 3); return fs.length ? `<div class="facts">${fs.map((f) => `<div class="fact k-${f.k}"><i>${FACT_ICON[f.k]}</i><span>${esc(f.t)}</span></div>`).join("")}</div>` : ""; }
    function panel(msg = "") {
      const it = list[i]; const r = P.srs[it.id];
      document.getElementById("gpp").innerHTML = `<div class="pz"><div class="pzh"><span>Position ${i + 1}/${list.length}</span><span class="muted">${r ? `Box ${r.box + 1}/5 · seen ${r.seen}×` : "New"}</span></div>
        <div class="pzk">From your game vs ${esc(it.opp)}, move ${it.moveNo}</div><h3>Find the better move</h3>
        <p class="prompt">You're <b>${it.color === "w" ? "White" : "Black"}</b>. In the game you played <b>${esc(it.played)}</b> (${it.cls}). ${it.tags.map((t) => SKILLS[t].name).join(", ")}.</p>
        ${msg}
        <div class="row">${solved ? `<button class="btn pri" id="pnx">Next position →</button>` : `<button class="btn" id="phint">💡 Hint</button><button class="btn" id="psol">Show answer</button>`}</div></div>`;
      const nx = document.getElementById("pnx"); if (nx) nx.onclick = () => load(i + 1);
      const hb = document.getElementById("phint"); if (hb) hb.onclick = () => board.set({ marks: { [it.bestU.slice(0, 2)]: "hint" } });
      const sb = document.getElementById("psol"); if (sb) sb.onclick = () => { srsMark(it.id, false); board.set({ arrows: [{ from: it.bestU.slice(0, 2), to: it.bestU.slice(2, 4), color: "g" }] }); };
    }
    document.getElementById("pp").onclick = () => load(i - 1);
    document.getElementById("pn").onclick = () => load(i + 1);
    setKey((e) => { if (e.key === "ArrowRight") load(i + 1); if (e.key === "ArrowLeft") load(i - 1); });
    load(0);
  }

  function dueCount() {
    let n = 0; for (const u of Object.values(P.mygames.users)) n += practiceItems(u).filter((x) => !P.srs[x.id] || P.srs[x.id].due <= Date.now()).length;
    return n;
  }
  return { view, summarize, dueCount, SKILLS };
}
