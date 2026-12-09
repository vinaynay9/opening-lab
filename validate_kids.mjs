import { Chess } from "chess.js";
import { WORLDS, BOSS_EXTRA, OOPS_ITEMS } from "./src/kids-data.js";
import { parseSpec, liteReach } from "./src/board.js";
let bad = 0;
const err = (w, m) => { bad++; console.log("✗", w, m); };
function checkItem(it, where) {
  if (it.k === "move") {
    let c; try { c = new Chess(it.fen); } catch (e) { return err(where, "bad fen " + it.fen); }
    const legal = c.moves();
    if (it.goal) {
      const ok = legal.filter((m) => { const d = new Chess(it.fen); d.move(m); return it.goal === "mate" ? d.isCheckmate() : d.inCheck(); });
      if (!ok.length) err(where, "no " + it.goal + " in " + it.fen); else console.log("  ", where, it.goal, ok.join(","));
    } else for (const a of it.a) { const d = new Chess(it.fen); try { d.move(a); } catch (e) { err(where, "illegal " + a + " in " + it.fen); } }
  } else if (it.k === "tap") {
    if (it.pos != null && it.reach) { const { map } = parseSpec(it.pos); if (!liteReach(it.reach, map).length) err(where, "no reach"); }
    if (it.a && it.pos != null && !it.fen) { /* captures: verify via any white piece reach */ const { map } = parseSpec(it.pos); const reach = new Set(Object.keys(map).filter((k) => map[k].color === "w").flatMap((k) => liteReach(k, map))); for (const a of it.a) if (map[a] && map[a].color === "b" && !reach.has(a)) err(where, "tap target not attacked " + a); }
  } else if (it.k === "oops") {
    let c; try { c = new Chess(it.fen); } catch (e) { return err(where, "bad oops fen"); }
    const t = c.turn();
    for (const m of [it.bad, it.good]) { try { new Chess(it.fen).move(m); } catch (e) { err(where, "oops illegal " + m); } }
    if (it.bad === it.good) err(where, "oops bad == good");
    const d = new Chess(it.fen); d.move(it.bad); for (const b of it.bite) { try { d.move(b); } catch (e) { err(where, "bite illegal " + b); } }
    if (!it.why) err(where, "oops without kid text");
  } else if (it.k === "pick") { if (!(it.a >= 0 && it.a < it.o.length)) err(where, "bad pick"); if (it.fen) try { new Chess(it.fen); } catch (e) { err(where, "bad fen"); } }
}
function par(pos) { // BFS on hero piece collecting stars+captures
  const { map, stars } = parseSpec(pos); const hero0 = Object.keys(map).find((k) => map[k].color === "w" && map[k].type !== "p") || Object.keys(map).find((k) => map[k].color === "w");
  const key = (m, h, st) => h + "|" + st.sort().join(",") + "|" + Object.keys(m).sort().join(",") + map[hero0].type;
  let q = [[map, hero0, stars, 0]]; const seen = new Set();
  while (q.length) { const [m, h, st, d] = q.shift(); const tl = st.length + Object.values(m).filter((p) => p.color === "b").length; if (!tl) return d; if (d > 8) return -1;
    for (const to of liteReach(h, m)) { const m2 = JSON.parse(JSON.stringify(m)); const p = m2[h]; delete m2[h]; if (p.type === "p" && to[1] === "8") p.type = "q"; m2[to] = p; const st2 = st.filter((x) => x !== to); const k = key(m2, to, st2.slice()); if (seen.has(k)) continue; seen.add(k); q.push([m2, to, st2, d + 1]); } }
  return -1;
}
for (const w of WORLDS) for (const l of w.levels) l.steps.forEach((s, i) => {
  const where = w.id + "/" + l.id + "#" + i;
  if (s.fen) try { new Chess(s.fen); } catch (e) { err(where, "bad say fen"); }
  if (s.t === "watch") { const c = new Chess(s.fen); for (const m of s.moves) try { c.move(m); } catch (e) { err(where, "watch illegal " + m); } if (s.notes.length !== s.moves.length) err(where, "notes len"); }
  if (s.t === "stars") { const p = par(s.pos); if (p !== s.par) err(where, "par " + p + " vs " + s.par); }
  if (s.t === "drill") { if (s.items.length < (s.need || 3)) err(where, "fewer items than needed in a row"); s.items.forEach((it, j) => checkItem(it, where + "." + j)); }
  if (!["say", "stars", "watch", "drill"].includes(s.t)) err(where, "unknown step type " + s.t);
});
for (const [w, items] of Object.entries(BOSS_EXTRA)) items.forEach((it, j) => checkItem(it, "boss " + w + "." + j));
OOPS_ITEMS.forEach((it, j) => checkItem(it, "oops " + it.id));
const ids = WORLDS.flatMap((w) => w.levels.map((l) => l.id)); if (new Set(ids).size !== ids.length) err("ids", "duplicate level ids");
console.log(WORLDS.length + " worlds, " + ids.length + " levels, " + OOPS_ITEMS.length + " oops items");
console.log(bad ? bad + " problems" : "all good");
