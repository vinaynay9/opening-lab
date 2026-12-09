import fs from "fs";
const G = new Set(["Solid.","Equal.","Active.","Fine.","Balanced.","Comfortable.","Classical.","Same plan.","Fine for Black.","Equal endgame.","Active pieces.","Symmetry.","Develop.","Better structure.","Bishop pair.","Typical.","Pin.","Accepted.","Declined.","Space!","Active.","Fight.","Careful.","Dynamic.","Sharp.","Winning.","Fine.","Easy development.","Solid; ...O-O, ...d6 and ...Qe8–h5 for a kingside attack."]);
let id=0;
for (const f of ["d1","d2","d3","d4","club"]) {
  const src = fs.readFileSync(`src/${f}.js`,"utf8");
  const re = /\{([^}]{1,40})\}/g; let m;
  while ((m = re.exec(src))) {
    if (!G.has(m[1].trim())) continue;
    // find enclosing opening id
    const before = src.slice(0, m.index);
    const oid = (before.match(/id:"(\w+)"[^]*$/)||before.match(/\n(\w+): \[[^]*$/)||[])[1];
    const pre = before.slice(-70).replace(/\{[^}]*\}/g,"").replace(/\s+/g," ").trim().split(" ").slice(-4).join(" ");
    console.log(`${f}|${m.index}|${oid}|${pre}|${m[1]}`);
  }
}
