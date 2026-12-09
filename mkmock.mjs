import { Chess } from "chess.js";
import fs from "fs";
const user = "cousin_test";
function pgnOf(moves, white, black, result, tc = "180") {
  const c = new Chess(); let clk = +tc; const parts = [];
  moves.forEach((m, i) => { const mv = c.move(m); clk -= 2 + (i % 5); const t = Math.max(1, clk); const s = `${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`; parts.push((i % 2 === 0 ? `${i/2+1}. ` : `${Math.floor(i/2)+1}... `) + `${mv.san} {[%clk 0:${s}]}`); });
  return `[Event "Live Chess"]\n[Site "Chess.com"]\n[White "${white}"]\n[Black "${black}"]\n[Result "${result}"]\n[TimeControl "${tc}"]\n\n${parts.join(" ")} ${result}`;
}
function rnd(seed){ let x=seed; return ()=>{ x=(x*1103515245+12345)%2147483648; return x/2147483648; }; }
function randomGame(seed, prefix) {
  const r = rnd(seed); const c = new Chess(); const out = [];
  for (const m of prefix) { c.move(m); out.push(m); }
  while (!c.isGameOver() && out.length < 70) { const ms = c.moves({ verbose: true }); const caps = ms.filter(m => m.captured); const pick = (caps.length && r() < 0.6) ? caps[Math.floor(r()*caps.length)] : ms[Math.floor(r()*ms.length)]; c.move(pick.san); out.push(pick.san); }
  return out;
}
const G = [];
const add = (moves, w, b, wres, bres, tc, cls) => G.push({ url: `https://www.chess.com/game/live/${1000+G.length}`, pgn: pgnOf(moves, w, b, wres === "win" ? "1-0" : bres === "win" ? "0-1" : "1/2-1/2", tc), time_control: tc, end_time: 1795000000 + G.length * 1000, rated: true, uuid: "mock-" + G.length, initial_setup: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", time_class: cls, rules: "chess", eco: "https://www.chess.com/openings/Italian-Game", white: { username: w, rating: 900, result: wres }, black: { username: b, rating: 950, result: bres } });
add("e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5 Nxf7 Qxg2 Rf1 Qxe4+ Be2 Nf3#".split(" "), user, "opp1", "checkmated", "win", "180", "blitz");
add("e4 e5 Bc4 Nc6 Qh5 Nf6 Qxf7#".split(" "), "opp2", user, "win", "checkmated", "600", "rapid");
add("e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Qe2 Ngf6 Nd6#".split(" "), "opp3", user, "win", "checkmated", "600", "rapid");
add(randomGame(7, ["e4","e5","Nf3","Nc6","Bb5","a6"]), user, "opp4", "win", "resigned", "180", "blitz");
add(randomGame(11, ["d4","d5","c4"]), "opp5", user, "resigned", "win", "600", "rapid");
add(randomGame(23, ["e4","e5","Nf3","Nc6","Bc4","Bc5"]), user, "opp6", "timeout", "win", "180", "blitz");
fs.writeFileSync("/home/claude/test/mock/games.json", JSON.stringify({ games: G }));
fs.writeFileSync("/home/claude/test/mock/profile.json", JSON.stringify({ username: user, player_id: 1, url: "https://www.chess.com/member/" + user }));
fs.writeFileSync("/home/claude/test/mock/stats.json", JSON.stringify({ chess_rapid: { last: { rating: 930 } }, chess_blitz: { last: { rating: 880 } } }));
fs.writeFileSync("/home/claude/test/mock/archives.json", JSON.stringify({ archives: ["https://api.chess.com/pub/player/" + user + "/games/2026/11"] }));
console.log(G.length, "games");
