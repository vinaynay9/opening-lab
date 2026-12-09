import { buildTree, buildPuzzles, playLine } from "./src/tree.js";
const files = process.argv.slice(2);
let all = [];
for (const f of files) all = all.concat((await import("./" + f)).default);
let errors = 0;
const ids = new Set();
for (const op of all) {
  if (ids.has(op.id)) { console.log("DUP id", op.id); errors++; }
  ids.add(op.id);
  try {
    const t = buildTree(op);
    // check that user-side lines have comment coverage + that root first move consistent
    for (const tr of op.traps || []) {
      const { moves } = playLine(tr.p, `${op.id} trap "${tr.n}"`);
      const last = moves[moves.length - 1];
      if (/#/.test(tr.p.replace(/\{[^}]*\}/g, "")) && !last.mate) { console.log(`WARN ${op.id} trap ${tr.n}: '#' but not mate`); errors++; }
    }
    for (const [nm,pg] of op.lines) { const {moves}=playLine(pg,op.id); const toks=pg.replace(/\{[^}]*\}/g,'').trim().split(/\s+/); toks.forEach((tk,i)=>{ if(tk.includes('#') && !moves[i].mate){console.log('WARN', op.id, nm, tk,'not mate'); errors++;} if(moves[i].mate && !tk.includes('#')) console.log('NOTE mate unmarked', op.id, nm, tk); }); }
    const pz = buildPuzzles(op, t);
    const uncommented = t.nodes.filter(n => n.san && n.ply % 2 === (op.side === "w" ? 1 : 0) && !n.cm && n.ch.length === 0).length;
    console.log(`${op.id.padEnd(16)} nodes=${String(t.nodes.length).padStart(3)} lines=${op.lines.length} traps=${(op.traps||[]).length} puzzles=${pz.length}`);
    if (pz.length < 3) console.log(`   LOW PUZZLES ${op.id}`);
  } catch (e) { console.log("ERR", e.message); errors++; }
}
console.log(all.length, "openings,", errors, "errors");
