import { Chess } from "chess.js";
import { explainMove } from "./analyze.js";

// Explains why a move is NOT the recommended one: concrete tactics first
// (hangs material, allows mate, ignores a threat), then opening principles.
const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
const NAME = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };
const SIDE = { w: "White", b: "Black" };

function flip(fen, turn) { const f = fen.split(" "); f[1] = turn; f[3] = "-"; return f.join(" "); }
function safe(fen) { try { return new Chess(fen); } catch (e) { return null; } }
function dots(color) { return color === "b" ? "..." : ""; }

// Best capture (or mate) for the side to move; gain counts a recapture if the square is defended.
function bestShot(ch) {
  const me = ch.turn(), op = me === "w" ? "b" : "w";
  let moves; try { moves = ch.moves({ verbose: true }); } catch (e) { return null; }
  for (const m of moves) { const x = new Chess(ch.fen()); x.move(m.san); if (x.isCheckmate()) return { m, mate: true, gain: 1000 }; }
  let best = null;
  for (const m of moves) {
    if (!m.captured) continue;
    const x = new Chess(ch.fen()); x.move(m.san);
    const defended = x.attackers(m.to, op).length > 0;
    const gain = defended ? VAL[m.captured] - VAL[m.piece] : VAL[m.captured];
    if (gain > 0 && (!best || gain > best.gain)) best = { m, gain };
  }
  return best;
}

export function candidateMoves(fen, exclude, max = 4) {
  const ch = new Chess(fen);
  const me = ch.turn();
  const home = me === "w" ? "1" : "8";
  const moveNo = ch.moveNumber();
  const ms = ch.moves({ verbose: true }).filter((m) => !exclude.includes(m.san));
  const scored = ms.map((m) => {
    let s = 0;
    if (m.captured) s += 3 + VAL[m.captured] * 0.3;
    if (m.san.includes("+")) s += 2.5;
    if ("nb".includes(m.piece) && m.from[1] === home) s += 2.2 + ("cdef".includes(m.to[0]) ? 0.6 : 0);
    if (m.piece === "p" && "cde".includes(m.from[0])) s += 1.8;
    if (m.flags.includes("k") || m.flags.includes("q")) s += 2;
    if (m.piece === "q" && moveNo <= 10) s += 1.4;
    if (m.piece === "p" && "abgh".includes(m.from[0])) s += 0.7;
    if (m.piece === "k" && !m.flags.match(/[kq]/)) s -= 2;
    if (m.piece === "r" && moveNo <= 8) s -= 1;
    // pieces under attack feel urgent
    if (ch.attackers(m.from, me === "w" ? "b" : "w").length) s += 1.5;
    return { m, s: s + (m.to.charCodeAt(0) % 7) * 0.01 };
  }).sort((a, b) => b.s - a.s);
  const out = [], usedPiece = {};
  for (const { m } of scored) {
    const k = m.piece + m.from;
    if ((usedPiece[k] || 0) >= 1 && out.length < max - 1) continue;
    usedPiece[k] = (usedPiece[k] || 0) + 1;
    out.push(m);
    if (out.length >= max) break;
  }
  return out;
}

// Returns { san, severity (0-3), label, reasons[], refute }
export function whyNot(fen, san, bookSans, viewer) {
  const before = new Chess(fen);
  const me = before.turn(), op = me === "w" ? "b" : "w";
  let mv; try { mv = before.move(san); } catch (e) { return null; }
  const after = before;
  const B0 = new Chess(fen);
  const reasons = [];
  let sev = 0, refute = null;
  const moveNo = B0.moveNumber();
  const home = me === "w" ? "1" : "8";

  if (after.isCheckmate()) return { san: mv.san, severity: -1, label: "Checkmate!", reasons: ["This move is checkmate. Even better than the book!"], refute: null, mv };

  // 1) What did the opponent threaten before? (null move)
  const nb = safe(flip(fen, op));
  const threatBefore = nb ? bestShot(nb) : null;

  // 2) Opponent's best shot after this move
  const shot = bestShot(after);
  const capGain = mv.captured ? VAL[mv.captured] : 0;
  if (shot && shot.mate) {
    sev = 3; refute = shot.m;
    reasons.push(`Allows checkmate: ${SIDE[op]} plays ${dots(op)}${shot.m.san.replace(/#$/, "")}#.`);
  } else if (shot) {
    const net = capGain - shot.gain;
    const ignored = threatBefore && !threatBefore.mate && threatBefore.m.san === shot.m.san && threatBefore.m.to === shot.m.to;
    const lost = shot.m.captured;
    if (net <= -1 || (ignored && !mv.captured)) {
      sev = Math.max(sev, net <= -3 || VAL[lost] >= 5 ? 3 : 2); refute = shot.m;
      if (ignored) reasons.push(`Ignores ${SIDE[op]}'s threat: ${dots(op)}${shot.m.san} still wins ${lost === "p" ? "a pawn" : "your " + NAME[lost]}.`);
      else if (mv.captured) reasons.push(`The capture backfires: after ${dots(op)}${shot.m.san} you've given up ${lost === "p" ? "a pawn" : "your " + NAME[lost]} for ${mv.captured === "p" ? "a pawn" : "a " + NAME[mv.captured]}.`);
      else reasons.push(`Hangs material: ${SIDE[op]} answers ${dots(op)}${shot.m.san}, winning ${lost === "p" ? "a pawn" : "your " + NAME[lost]}.`);
    }
  }
  if (mv.captured && !reasons.length) {
    reasons.push(`Grabs ${mv.captured === "p" ? "a pawn" : "a " + NAME[mv.captured]} and keeps it for now. The book move is better here, usually because the grab costs time or opens lines for ${SIDE[op]}.`);
  }

  // 3) Principles (only if no tactical problem already)
  const pr = [];
  if (mv.piece === "k" && !mv.flags.match(/[kq]/)) pr.push("Moves the king and gives up the right to castle, leaving it stuck in the center.");
  if (mv.piece === "q" && moveNo <= 10 && !mv.captured) pr.push("Brings the queen out early. Smaller pieces can chase it, and each queen move costs you time.");
  if ("nbrq".includes(mv.piece) && mv.from[1] !== home && moveNo <= 10 && !mv.captured && !B0.attackers(mv.from, op).length && mv.piece !== "q")
    pr.push(`Moves the same ${NAME[mv.piece]} twice while other pieces are still undeveloped.`);
  if (mv.piece === "n" && "ah".includes(mv.to[0])) pr.push("Puts the knight on the rim, where it controls only a few squares (“a knight on the rim is dim”).");
  if (mv.piece === "r" && moveNo <= 10 && !mv.captured && !mv.flags.match(/[kq]/)) pr.push("Moves a rook before castling, so it doesn't reach an open file and may cost you castling on that side.");
  if (mv.piece === "p") {
    const bh = me === "w" ? { d: "c1", e: "f1" } : { d: "c8", e: "f8" };
    const startRank = me === "w" ? "2" : "7";
    if (mv.from[1] === startRank && Math.abs(+mv.to[1] - +mv.from[1]) === 1) {
      if (mv.from[0] === "d") { const b = B0.get(bh.d); if (b && b.type === "b" && b.color === me) pr.push(`Blocks your own bishop on ${bh.d}: it will be hard to develop it now.`); }
      if (mv.from[0] === "e") { /* e3/e6 blocks c1/c8 bishop's diagonal */ const cb = me === "w" ? "c1" : "c8"; const b = B0.get(cb); if (b && b.type === "b" && b.color === me) pr.push(`Shuts in your bishop on ${cb} behind the pawn.`); }
    }
    if ("fg".includes(mv.from[0]) && moveNo <= 12) {
      const castledShort = B0.get(me === "w" ? "g1" : "g8"); const kingHome = B0.get(me === "w" ? "e1" : "e8");
      if ((castledShort && castledShort.type === "k") || (kingHome && kingHome.type === "k")) pr.push(mv.from[0] === "f" ? `Weakens your king: the ${me === "w" ? "e1–h4" : "e8–h5"} diagonal and the g-file squares open up.` : "Loosens the pawns in front of your king without a clear purpose.");
    }
    if ("ah".includes(mv.from[0]) && moveNo <= 8) pr.push("A rim-pawn move that doesn't develop anything or fight for the center.");
  }
  if (!reasons.length) {
    if (pr.length) { sev = Math.max(sev, 1); reasons.push(...pr.slice(0, 2)); }
    else {
      const fs = explainMove(fen, mv.san, null, viewer);
      const useful = fs.filter((f) => !["improve"].includes(f.k));
      if (!useful.length) { sev = Math.max(sev, 1); reasons.push("Doesn't add anything: no development, no threat, no fight for the center."); }
      else { const t0 = useful[0].t.replace(/\.$/, ""); reasons.push(`Reasonable idea (${t0.charAt(0).toLowerCase() + t0.slice(1)}), but the book move does more here.`); }
    }
  } else if (pr.length && sev < 3) reasons.push(pr[0]);

  const label = sev >= 3 ? "Blunder" : sev === 2 ? "Mistake" : sev === 1 ? "Less accurate" : "Playable";
  return { san: mv.san, severity: sev, label, reasons, refute, mv };
}

// Engine-based verdict given centipawn loss vs the book move
export function engineVerdict(loss) {
  if (loss <= 25) return { label: "About equal", sev: 0, text: "The engine rates it about as good as the book move. It's playable and just leads to a different game." };
  if (loss <= 70) return { label: "Inaccuracy", sev: 1, text: `About ${(loss / 100).toFixed(1)} pawns worse than the book move, says the engine. Not a disaster, but you give away part of your edge.` };
  if (loss <= 180) return { label: "Mistake", sev: 2, text: `Roughly ${(loss / 100).toFixed(1)} pawns worse than the book move by the engine's count.` };
  return { label: "Blunder", sev: 3, text: loss >= 900 ? "The engine finds a forced win for the opponent after this." : `Around ${(loss / 100).toFixed(1)} pawns worse: a serious blunder.` };
}
export function fmtEval(cp) { if (Math.abs(cp) >= 9000) return cp > 0 ? "mate" : "−mate"; const v = cp / 100; return (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(1); }
