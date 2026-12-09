import { Chess } from "chess.js";
import { LESSONS } from "./src/course-data.js";
import { parseSpec, liteReach } from "./src/board.js";
let errs = 0, steps = 0;
const fenOf = (s) => { if (s.fen) return s.fen; if (s.moves) { const c = new Chess(); for (const m of s.moves.replace(/\{[^}]*\}/g, "").trim().split(/\s+/)) c.move(m.replace(/[!?]+$/, "")); return c.fen(); } return null; };
function bfs(spec) {
  const { map, stars } = parseSpec(spec);
  const hero = Object.keys(map).find((k) => map[k].color === "w" && map[k].type !== "p" || (map[k].color === "w" && !Object.keys(map).some(j=>j!==k && map[j].color==='w' && map[j].type!=='p')));
  // hero = the only white non-wall piece: choose white piece that's not a pawn wall; if only pawns, the single pawn
  let whites = Object.keys(map).filter((k) => map[k].color === "w");
  let h = whites.find((k) => map[k].type !== "p") || whites[0];
  if (whites.filter(k=>map[k].type!=='p').length===0 && whites.length>1) throw new Error("ambiguous hero");
  const targets0 = new Set([...stars, ...Object.keys(map).filter((k) => map[k].color === "b")]);
  const key = (sq, t, rem) => sq + t + [...rem].sort().join(",");
  let q = [[h, map[h].type, targets0, 0]], seen = new Set([key(h, map[h].type, targets0)]);
  while (q.length) {
    const [sq, t, rem, d] = q.shift();
    if (!rem.size) return d;
    if (d > 12) continue;
    const m = {}; for (const k in map) if (map[k].color === "w" && k !== h) m[k] = map[k]; for (const k of rem) if (map[k]) m[k] = map[k];
    m[sq] = { color: "w", type: t };
    for (const to of liteReach(sq, m)) {
      const r2 = new Set(rem); r2.delete(to);
      const t2 = t === "p" && to[1] === "8" ? "q" : t;
      const k = key(to, t2, r2); if (seen.has(k)) continue; seen.add(k);
      q.push([to, t2, r2, d + 1]);
    }
  }
  return Infinity;
}
for (const L of LESSONS) for (const [i, s] of L.steps.entries()) {
  steps++;
  const ctx = `${L.id}#${i + 1} ${s.t}`;
  try {
    const fen = fenOf(s);
    if (fen) new Chess(fen);
    if (s.t === "stars") { const d = bfs(s.pos); if (d !== s.par) { console.log(ctx, "par", s.par, "optimal", d); if (d > s.par) errs++; } }
    if (s.t === "move") {
      const c = new Chess(fen);
      if (s.goal === "mate") { const ok = c.moves().some((m) => { const x = new Chess(fen); x.move(m); return x.isCheckmate(); }); if (!ok) { console.log(ctx, "no mate"); errs++; } }
      else for (const a of s.a) { const x = new Chess(fen); x.move(a); }
    }
    if (s.t === "square" && s.reach) { const { map } = parseSpec(s.pos); const r = liteReach(s.reach, map); console.log(ctx, "reach", r.join(" ")); }
    if (s.t === "mc" && (s.a < 0 || s.a >= s.o.length)) { console.log(ctx, "bad mc idx"); errs++; }
  } catch (e) { console.log("ERR", ctx, e.message); errs++; }
}
console.log(LESSONS.length, "lessons", steps, "steps", errs, "errors");
