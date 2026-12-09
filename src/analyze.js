import { Chess } from "chess.js";

// Explains, from the position itself, what a move does: threats, attacks, pins,
// development, defense, escapes, central control and squares taken away.
const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
const NAME = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };
const SIDE = { w: "White", b: "Black" };
const FILES = "abcdefgh";
const CENTER = new Set(["d4", "e4", "d5", "e5"]);
const EXT_CENTER = new Set(["c4", "c5", "f4", "f5"]);

function flip(fen, turn) { const f = fen.split(" "); f[1] = turn; f[3] = "-"; return f.join(" "); }
function safe(fen) { try { return new Chess(fen); } catch (e) { return null; } }
function pieceAt(ch, sq) { return ch.get(sq) || null; }
function label(p, sq, viewer) { return `${p.color === viewer ? "your" : SIDE[p.color] + "'s"} ${NAME[p.type]} on ${sq}`; }
function allPieces(ch) { const out = []; for (const row of ch.board()) for (const p of row) if (p) out.push(p); return out; }
function attackedBySq(ch, from) {
  // squares attacked by the piece on `from` (pseudo attacks via chess.js attackers)
  const p = ch.get(from); if (!p) return [];
  const out = [];
  for (let f = 0; f < 8; f++) for (let r = 1; r <= 8; r++) { const sq = FILES[f] + r; if (sq !== from && ch.attackers(sq, p.color).includes(from)) out.push(sq); }
  return out;
}
// Best material-winning capture (or mate) available to side `c` in position `ch` (c to move).
function threats(ch, c) {
  const o = c === "w" ? "b" : "w";
  const res = { mate: null, win: null };
  let moves; try { moves = ch.moves({ verbose: true }); } catch (e) { return res; }
  for (const m of moves) {
    const x = new Chess(ch.fen()); x.move(m.san);
    if (x.isCheckmate()) { res.mate = m; break; }
  }
  let best = null, bestGain = 0;
  for (const m of moves) {
    if (!m.captured) continue;
    const x = new Chess(ch.fen()); x.move(m.san);
    const defended = x.attackers(m.to, o).length > 0;
    const gain = defended ? VAL[m.captured] - VAL[m.piece] : VAL[m.captured];
    if (gain > bestGain) { bestGain = gain; best = m; }
  }
  if (best) res.win = { m: best, gain: bestGain };
  return res;
}

export function explainMove(fenBefore, san, prevMove, viewer) {
  const before = new Chess(fenBefore);
  let mv; try { mv = before.move(san); } catch (e) { return []; }
  const after = before; // mutated
  const c = mv.color, o = c === "w" ? "b" : "w";
  const B0 = new Chess(fenBefore);
  const facts = [];
  const add = (k, t, pri) => facts.push({ k, t, pri });
  const who = c === viewer ? "You" : SIDE[c];

  // Check / mate
  if (after.isCheckmate()) add("mate", "Checkmate! The game is over.", 100);
  else if (after.inCheck()) add("check", `Gives check: ${SIDE[o]} must move, block or capture right away.`, 90);

  // Castling
  if (mv.flags.includes("k") || mv.flags.includes("q")) add("castle", "Castles: the king tucks behind its pawns, and the rook steps toward the center files.", 70);

  // Promotion
  if (mv.promotion) add("promo", `Promotes the pawn to a ${NAME[mv.promotion]}.`, 95);

  // Captures
  if (mv.captured) {
    const recap = prevMove && prevMove.to === mv.to && prevMove.captured;
    if (mv.flags.includes("e")) add("capture", "Captures en passant.", 80);
    else add("capture", recap ? `Recaptures on ${mv.to}, restoring the material balance.` : `Captures the ${NAME[mv.captured]} on ${mv.to}.`, 80);
  }

  // New threats (null-move): what would this side do next if allowed to move again?
  if (!after.inCheck()) {
    const nullAfter = safe(flip(after.fen(), c));
    if (nullAfter) {
      const tA = threats(nullAfter, c);
      const tB = threats(B0, c);
      if (tA.mate && !(tB.mate && tB.mate.san === tA.mate.san)) add("threat", `Threatens checkmate with ${tA.mate.san}!`, 99);
      else if (tA.win && !(tB.win && tB.win.m.san === tA.win.m.san)) {
        const m = tA.win.m;
        const what = m.captured === "p" ? "a pawn" : `the ${NAME[m.captured]}`;
        add("threat", `Threat: ${m.san} wins ${what}${tA.win.gain < VAL[m.captured] ? ` for ${m.piece === "p" ? "a pawn" : "a " + NAME[m.piece]}` : " for free"}.`, 85);
      }
    }
  }

  // Attacks by the moved piece
  const targets = [];
  for (const sq of attackedBySq(after, mv.to)) {
    const p = pieceAt(after, sq);
    if (!p || p.color !== o || p.type === "k") continue;
    const defended = after.attackers(sq, o).length > 0;
    if (VAL[mv.piece] < VAL[p.type] || !defended) {
      // was it already attacked by this piece before? (piece moved, so new)
      targets.push({ p, sq, defended });
    }
  }
  if (targets.length && !facts.some((f) => f.k === "threat")) {
    const t = targets.sort((a, b) => VAL[b.p.type] - VAL[a.p.type]).slice(0, 2);
    const verb = mv.piece === "p" ? "Kicks" : "Attacks";
    add("attack", `${verb} ${t.map((x) => label(x.p, x.sq, viewer) + (x.defended ? "" : " (undefended)")).join(" and ")}.`, 75);
  }

  // Pressure on a defender: the attacked piece is the only guard of something you attack
  if (!facts.some((f) => f.k === "attack" || f.k === "threat")) {
    for (const sq of attackedBySq(after, mv.to)) {
      const t = after.get(sq); if (!t || t.color !== o || t.type === "k") continue;
      let found = null;
      for (const u of allPieces(after)) {
        if (u.color !== o || u.square === sq || u.type === "k") continue;
        const defs = after.attackers(u.square, o);
        if (defs.length === 1 && defs[0] === sq && after.attackers(u.square, c).length) { found = u; break; }
      }
      if (found) { add("pressure", `Pressures ${label(t, sq, viewer)}, the only defender of the ${NAME[found.type]} on ${found.square}.`, 73); break; }
    }
  }

  // Discovered attacks (another piece's line opened)
  const disc = [];
  for (const p of allPieces(after)) {
    if (p.color !== o || p.type === "k") continue;
    const nowAtt = after.attackers(p.square, c).filter((s) => s !== mv.to);
    const wasAtt = B0.attackers(p.square, c);
    const newOnes = nowAtt.filter((s) => !wasAtt.includes(s));
    if (newOnes.length) {
      const att = after.get(newOnes[0]);
      const defended = after.attackers(p.square, o).length > 0;
      if (att && (VAL[att.type] < VAL[p.type] || !defended)) disc.push(`the ${NAME[att.type]} on ${newOnes[0]} now hits ${label(p, p.square, viewer)}`);
    }
  }
  if (disc.length && !mv.captured) add("disc", `Opens a line: ${disc[0]}.`, 72);

  // Pins created by the moved piece
  if ("brq".includes(mv.piece)) {
    const dirs = { b: [[1, 1], [1, -1], [-1, 1], [-1, -1]], r: [[1, 0], [-1, 0], [0, 1], [0, -1]] };
    const ds = mv.piece === "q" ? dirs.b.concat(dirs.r) : dirs[mv.piece];
    const f0 = mv.to.charCodeAt(0) - 97, r0 = +mv.to[1];
    for (const [df, dr] of ds) {
      let f = f0 + df, r = r0 + dr, first = null;
      while (f >= 0 && f < 8 && r >= 1 && r <= 8) {
        const sq = FILES[f] + r, p = after.get(sq);
        if (p) {
          if (!first) { if (p.color !== o || p.type === "k" || p.type === "p") break; first = { p, sq }; }
          else { if (p.color === o && VAL[p.type] > VAL[first.p.type] && "kqr".includes(p.type)) add("pin", `Pins ${label(first.p, first.sq, viewer)} to the ${NAME[p.type]}${p.type === "k" ? " (it can't legally move)" : ""}.`, 78); break; }
        }
        f += df; r += dr;
      }
    }
  }

  // Escape: moved piece was attacked and in danger before
  if (!mv.captured && mv.piece !== "k" && mv.piece !== "p") {
    const attackers = B0.attackers(mv.from, o);
    if (attackers.length) {
      const defended = B0.attackers(mv.from, c).length > 0;
      const cheap = attackers.some((s) => VAL[B0.get(s).type] < VAL[mv.piece]);
      if (!defended || cheap) add("escape", `Moves the ${NAME[mv.piece]} out of attack.`, 76);
    }
  }

  // Defends a friendly piece that was under-defended
  const defs = [];
  for (const p of allPieces(after)) {
    if (p.color !== c || p.square === mv.to || p.type === "k") continue;
    const att = after.attackers(p.square, o);
    if (!att.length) continue;
    const nowDef = after.attackers(p.square, c), wasDef = B0.attackers(p.square, c);
    if (nowDef.includes(mv.to) && nowDef.length > wasDef.length && wasDef.length < att.length) defs.push(p);
  }
  if (defs.length) add("defend", `Defends ${label(defs[0], defs[0].square, viewer)}, which was under attack.`, 74);

  // Development
  const home = c === "w" ? "1" : "8";
  if ("nb".includes(mv.piece) && mv.from[1] === home) add("develop", `Develops the ${NAME[mv.piece]}${CENTER.has(mv.to) || "cdef".includes(mv.to[0]) ? " toward the center" : ""}: one more piece in the game.`, 60);
  if (mv.piece === "q" && mv.from[1] === home && after.moveNumber() <= 6) add("note", "Brings the queen out early: active, but watch out for being chased by smaller pieces.", 40);

  // Pawn moves: center, opening lines, fianchetto, squares taken away
  if (mv.piece === "p" && !mv.captured) {
    if (CENTER.has(mv.to)) add("center", "Grabs central space. Center pawns control key squares and give your pieces room.", 55);
    else if (EXT_CENTER.has(mv.to)) add("center", `Fights for the center from the side (pressure on ${c === "w" ? "d5/e5" : "d4/e4"}).`, 50);
    const startRank = c === "w" ? "2" : "7";
    if (mv.from[1] === startRank && "de".includes(mv.from[0]) && after.moveNumber() <= 4) add("lines", "Opens lines for the queen and a bishop.", 45);
    const bishopHome = c === "w" ? { g: "f1", b: "c1" } : { g: "f8", b: "c8" };
    if ("gb".includes(mv.from[0]) && mv.from[1] === startRank && Math.abs(+mv.to[1] - +mv.from[1]) === 1) {
      const bh = bishopHome[mv.from[0]]; const bp = after.get(bh);
      if (bp && bp.type === "b" && bp.color === c) add("fian", `Prepares a fianchetto: the bishop goes to ${mv.from[0]}${c === "w" ? "2" : "7"} on the long diagonal.`, 50);
    }
    // squares taken away from enemy pieces
    const dir = c === "w" ? 1 : -1;
    const tf = mv.to.charCodeAt(0) - 97, tr = +mv.to[1] + dir;
    const nb = safe(flip(fenBefore, o));
    if (nb && tr >= 1 && tr <= 8) {
      for (const df of [-1, 1]) {
        const f = tf + df; if (f < 0 || f > 7) continue;
        const sq = FILES[f] + tr;
        const occ = after.get(sq);
        if (occ && occ.color === c) {
          if (after.attackers(sq, o).length) add("support", `Supports ${label(occ, sq, viewer)} with a pawn.`, 52);
          continue;
        }
        const could = nb.moves({ verbose: true }).filter((m) => m.to === sq && ("nbq".includes(m.piece) || (m.piece === "p" && !m.captured)));
        if (could.length && !(could[0].piece === "p" && after.moveNumber() <= 3)) {
          const m0 = could[0];
          const dots = o === "b" ? "..." : "";
          add("prevent", m0.piece === "p" ? `Discourages ${SIDE[o]}'s ${dots}${m0.san}: that square is now covered by a pawn.` : `Takes the ${sq} square away from ${SIDE[o]}'s ${NAME[m0.piece]} (no more ${dots}${m0.san} without losing it).`, 58);
          break;
        }
      }
    }
  }

  // Pawn attacks on pieces (kick) handled above. Fallback:
  if (!facts.length) add("improve", `Improves the ${NAME[mv.piece]}'s position and keeps to the plan.`, 10);
  facts.sort((a, b) => b.pri - a.pri);
  return facts.slice(0, 4);
}

export const FACT_ICON = { mate: "#", check: "+", threat: "!", capture: "×", castle: "♜", promo: "♛", attack: "→", disc: "⇢", pin: "⊸", escape: "↩", defend: "◆", develop: "↑", note: "i", center: "◎", lines: "/", fian: "↗", prevent: "⊘", improve: "·", support: "▲", pressure: "⇉" };
