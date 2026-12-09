import { Chess } from "chess.js";
import { explainMove } from "./src/analyze.js";
const seq = process.argv[2].split(" ");
const c = new Chess(); let prev = null;
for (const s of seq) { const fen = c.fen(); const f = explainMove(fen, s, prev, "w"); prev = c.move(s); console.log(s.padEnd(6), f.map(x=>x.t).join(" | ")); }
