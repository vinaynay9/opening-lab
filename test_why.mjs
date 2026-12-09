import { Chess } from "chess.js";
import { whyNot, candidateMoves } from "./src/why.js";
const tests = [["e4 e5 Nf3 Nc6", ["Bb5"]], ["e4 e5 Nf3 Nc6 Bc4 Nf6", ["d3"]], ["e4 e5 Nf3 Nc6 Bc4 Nd4", ["Nxd4"]], ["e4 e5", ["Nf3"]], ["e4 e5 Bc4 Nc6 Qh5", ["g6","Qe7","Qf6"]], ["d4 d5 c4", ["e6"]]];
for (const [mvs, book] of tests) {
  const c = new Chess(); mvs.split(" ").forEach((m) => c.move(m));
  const fen = c.fen();
  console.log("== after", mvs, "book", book.join(","));
  for (const m of candidateMoves(fen, book, 5)) { const w = whyNot(fen, m.san, book, c.turn()); console.log("  ", m.san.padEnd(6), w.label.padEnd(14), w.reasons.join(" / ")); }
  for (const extra of ["Nxe5","a3","h4","Qe2","Ke2","f3"]) { try { const w = whyNot(fen, extra, book, c.turn()); if (w) console.log("  *", extra.padEnd(5), w.label.padEnd(14), w.reasons.join(" / ")); } catch(e){} }
}
