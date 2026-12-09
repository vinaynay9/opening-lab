import { buildTree, buildPuzzles, playLine } from "./src/tree.js";
import CLUB from "./src/club.js";
let all=[]; for (const f of ["d1","d2","d3","d4"]) all = all.concat((await import("./src/"+f+".js")).default);
let errs=0, clubLines=0, pz=0;
for (const op of all) {
  const extra = (CLUB[op.id]||[]).map(([n,p])=>[n,p,{club:true}]); clubLines+=extra.length;
  const o2 = {...op, lines: op.lines.concat(extra)};
  try { const t = buildTree(o2);
    for (const [n,p] of extra) { // divergence must be opponent move
      const mv = playLine(p, op.id+" "+n).moves; let node=t.root; let div=null;
      for (const m of mv){ node=node.ch.find(c=>c.san===m.san); if(node.club && !div) div=node; }
      if (!div) { console.log("NO DIVERGENCE (dup?)", op.id, n); errs++; continue; }
      const userSide = op.side; const moverOfDiv = div.ply%2 ? "w":"b";
      if (moverOfDiv===userSide) { console.log("DIVERGES ON USER MOVE", op.id, n); errs++; }
    }
    pz += buildPuzzles(o2,t).length;
  } catch(e){ console.log("ERR", e.message); errs++; }
}
console.log(all.length,"openings", clubLines,"club lines", pz, "puzzles", errs,"errors");
