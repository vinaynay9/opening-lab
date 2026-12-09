import { Chess } from "chess.js";

// Parse a PGN-ish string: moves, {comments}, *key markers, !/? annotations.
export function parseLine(str) {
  const toks = str.match(/\{[^}]*\}|\S+/g) || [];
  const out = []; let intro = "";
  for (const t of toks) {
    if (t[0] === "{") {
      const c = t.slice(1, -1).trim();
      if (out.length) out[out.length - 1].cm = (out[out.length - 1].cm ? out[out.length - 1].cm + " " : "") + c;
      else intro += c;
      continue;
    }
    let m = t.replace(/^\d+\.+/, "");
    if (!m) continue;
    let key = false;
    if (m[0] === "*") { key = true; m = m.slice(1); }
    const nagm = m.match(/[!?]+$/);
    const nag = nagm ? nagm[0] : "";
    m = m.replace(/[!?]+$/, "").replace(/[+#]+$/, "");
    out.push({ m, key, nag, cm: "" });
  }
  return { moves: out, intro };
}

// Play parsed moves; returns array of {san, from, to, promotion, fen, cm, nag, key, check, mate}
export function playLine(str, errCtx) {
  const { moves, intro } = parseLine(str);
  const ch = new Chess();
  const res = [];
  for (let i = 0; i < moves.length; i++) {
    const pm = moves[i];
    let mv;
    try { mv = ch.move(pm.m); } catch (e) { mv = null; }
    if (!mv) throw new Error(`${errCtx}: illegal move #${i + 1} "${pm.m}" in position ${ch.fen()}`);
    res.push({
      san: mv.san, from: mv.from, to: mv.to, promotion: mv.promotion || "", fen: ch.fen(),
      cm: pm.cm, nag: pm.nag, key: pm.key, check: ch.inCheck(), mate: ch.isCheckmate(),
    });
  }
  return { moves: res, intro };
}

export const START = new Chess().fen();

// Build a move tree from an opening's lines.
export function buildTree(op) {
  let id = 0;
  const root = { id: id++, san: null, fen: START, ch: [], ply: 0, parent: null, cm: "", label: "" };
  const nodes = [root];
  const keyPuzzles = [];
  op.lines.forEach(([name, pgn, flags], li) => {
    const { moves } = playLine(pgn, `${op.id} line "${name}"`);
    let node = root, created = false;
    moves.forEach((mv, i) => {
      let c = node.ch.find((x) => x.san === mv.san);
      if (!c) {
        c = { id: id++, san: mv.san, from: mv.from, to: mv.to, promotion: mv.promotion, fen: mv.fen,
          ch: [], ply: node.ply + 1, parent: node, cm: "", nag: mv.nag, label: "", line: li, check: mv.check, mate: mv.mate };
        if (!created) { c.label = name; created = true; if (flags && flags.club) c.club = true; }
        if (flags && flags.club) c.inClub = true;
        node.ch.push(c); nodes.push(c);
      }
      if (mv.cm && !c.cm) c.cm = mv.cm;
      if (mv.nag && !c.nag) c.nag = mv.nag;
      if (mv.key) keyPuzzles.push({ node: c, line: name });
      node = c;
    });
  });
  return { root, nodes, keyPuzzles };
}

export function sideOfPly(ply) { return ply % 2 === 0 ? "w" : "b"; } // side to move at node with given ply

export function pathTo(node) { const p = []; while (node && node.san) { p.unshift(node); node = node.parent; } return p; }

// Build puzzles for an opening.
export function buildPuzzles(op, tree) {
  const user = op.side;
  const out = [];
  const seen = new Set();
  // 1) explicit key moves in lines
  for (const { node, line } of tree.keyPuzzles) {
    const P = node.parent;
    if (sideOfPly(P.ply) !== user) continue;
    const answers = P.ch.map((c) => c.san);
    out.push(mk(P, answers, node, `${line}`, "key"));
    seen.add(P.id);
  }
  // 2) explicit key moves in win traps
  (op.traps || []).forEach((t, ti) => {
    if (t.t !== "win") return;
    const { moves } = playLine(t.p, `${op.id} trap "${t.n}"`);
    moves.forEach((mv, i) => {
      if (!mv.key) return;
      const ply = i; // side to move before this move
      if (sideOfPly(ply) !== user) return;
      out.push({ id: `${op.id}-t${ti}-${i}`, op: op.id, prelude: moves.slice(0, i).map((m) => m.san),
        fen: i ? moves[i - 1].fen : START, answers: [mv.san], answerMove: mv,
        explain: mv.cm, title: t.n, kind: "trap", follow: moves.slice(i + 1, i + 3).map((m) => m.san) });
    });
  });
  // 3) branch puzzles: opponent chose among alternatives, find your reply
  const cands = [];
  for (const P of tree.nodes) {
    if (!P.san || seen.has(P.id)) continue;
    if (sideOfPly(P.ply) !== user) continue;
    if (P.ply < 2 || !P.ch.length) continue;
    const G = P.parent;
    if (!G || G.ch.length < 2) continue;
    const best = P.ch[0];
    cands.push(mk(P, P.ch.map((c) => c.san), best, P.label || labelOf(P), "branch"));
  }
  cands.sort((a, b) => a.depth - b.depth);
  // keep variety: at most 8 branch puzzles
  const used = new Set();
  for (const c of cands) { if (out.length >= 12) break; if (used.has(c.gid)) continue; used.add(c.gid); out.push(c); }
  for (const c of cands) { if (out.length >= 10) break; if (!out.includes(c)) out.push(c); }
  // 4) recall puzzles: deeper positions in the lines where you must remember your move
  if (out.length < 6) {
    const have = new Set(out.map((p) => p.nodeId));
    const rec = tree.nodes.filter((P) => P.san && sideOfPly(P.ply) === user && P.ply >= 5 && P.ch.length && P.ch[0].cm && !have.has(P.id));
    rec.sort((a, b) => (a.ply % 4) - (b.ply % 4) || a.ply - b.ply);
    for (const P of rec) { if (out.length >= 6) break; out.push(mk(P, P.ch.map((c) => c.san), P.ch[0], labelOf(P), "recall")); }
  }
  return out;

  function mk(P, answers, best, title, kind) {
    const path = pathTo(P);
    return { id: `${op.id}-n${P.id}`, op: op.id, prelude: path.map((n) => n.san), fen: P.fen, answers,
      answerMove: best, explain: explainFor(P, best), title, kind, depth: P.ply, gid: P.parent ? P.parent.id : 0, nodeId: P.id,
      follow: best.ch.length ? [best.ch[0].san] : [] };
  }
}

export function labelOf(n) { while (n) { if (n.label) return n.label; n = n.parent; } return ""; }

function explainFor(P, best) {
  if (best.cm) return best.cm;
  let n = best.ch[0], d = 0;
  while (n && d < 3) { if (n.cm) return `${best.san} keeps the standard setup. Where it leads: ${n.san}. ${n.cm}`; n = n.ch[0]; d++; }
  if (P.cm) return `After ${P.san} (${P.cm.replace(/\.$/, "")}), ${best.san} is the book reply in the ${labelOf(best) || "main"} line.`;
  return `${best.san} is the book reply in the ${labelOf(best) || "main"} line. It keeps your development on track.`;
}
