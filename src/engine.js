// Stockfish (lite, single-threaded) in a Web Worker. Optional: if it fails to load,
// `engine.ok` stays false and the app falls back to rule-based explanations only.
const FILE = "stockfish-19-lite-single.js";

class Engine {
  constructor() { this.ok = false; this.failed = false; this.queue = []; this.busy = false; this.cache = new Map(); this.listeners = []; this.start(); }
  start() {
    try {
      this.w = new Worker(FILE);
      this.w.onmessage = (e) => this.onLine(String(e.data));
      this.w.onerror = () => this.fail();
      this.w.postMessage("uci");
      this.timer = setTimeout(() => { if (!this.ok) this.fail(); }, 12000);
    } catch (e) { this.fail(); }
  }
  fail() { this.failed = true; this.ok = false; try { this.w && this.w.terminate(); } catch (e) {} this.queue.forEach((j) => j.resolve(null)); this.queue = []; this.notify(); }
  onReady(fn) { this.listeners.push(fn); }
  notify() { this.listeners.forEach((f) => { try { f(this.ok); } catch (e) {} }); }
  onLine(line) {
    if (line === "uciok") { this.w.postMessage("setoption name Hash value 16"); this.w.postMessage("isready"); return; }
    if (line === "readyok" && !this.ok) { this.ok = true; clearTimeout(this.timer); this.notify(); this.pump(); return; }
    const job = this.cur; if (!job) return;
    if (line.startsWith("info") && line.includes(" multipv ") && line.includes(" score ")) {
      const mpv = +line.match(/ multipv (\d+)/)[1];
      const sm = line.match(/ score (cp|mate) (-?\d+)/);
      const pv = (line.match(/ pv (.+)$/) || [])[1];
      if (!sm || !pv) return;
      const v = sm[1] === "cp" ? +sm[2] : (+sm[2] > 0 ? 10000 - +sm[2] : -10000 - +sm[2]);
      const mv = pv.split(" ");
      job.res[mv[0]] = { cp: v, pv: mv.slice(0, 6), mate: sm[1] === "mate" ? +sm[2] : null };
    } else if (line.startsWith("info") && line.includes(" score ") && !line.includes(" multipv ")) {
      const sm = line.match(/ score (cp|mate) (-?\d+)/); const pv = (line.match(/ pv (.+)$/) || [])[1];
      if (sm && pv) { if (job.single) job.res = {}; const v = sm[1] === "cp" ? +sm[2] : (+sm[2] > 0 ? 10000 - +sm[2] : -10000 - +sm[2]); const mv = pv.split(" "); job.res[mv[0]] = { cp: v, pv: mv.slice(0, 6), mate: sm[1] === "mate" ? +sm[2] : null }; }
    } else if (line.startsWith("bestmove")) {
      this.cur = null; this.busy = false;
      this.cache.set(job.key, job.res);
      job.resolve(job.res);
      this.pump();
    }
  }
  pump() {
    if (!this.ok || this.busy || !this.queue.length) return;
    const job = this.queue.shift();
    this.busy = true; this.cur = job; job.res = {};
    if (job.single) {
      this.w.postMessage("setoption name MultiPV value 1");
      this.w.postMessage(`position fen ${job.fen}`);
      this.w.postMessage(`go depth ${job.depth} movetime ${job.ms}`);
      return;
    }
    this.w.postMessage("ucinewgame");
    this.w.postMessage(`setoption name MultiPV value ${job.moves.length}`);
    this.w.postMessage(`position fen ${job.fen}`);
    this.w.postMessage(`go depth ${job.depth} movetime ${job.ms} searchmoves ${job.moves.join(" ")}`);
  }
  // Analyse one position: resolves {cp, mate, best, pv} from the side to move's point of view.
  analyze(fen, depth = 11, ms = 250) {
    if (this.failed) return Promise.resolve(null);
    return new Promise((resolve) => {
      this.queue.push({ fen, moves: [], depth, ms, single: true, key: "a|" + fen + "|" + depth, resolve: (res) => {
        if (!res) return resolve(null);
        const top = Object.values(res).sort((a, b) => b.cp - a.cp)[0] || null;
        resolve(top ? { cp: top.cp, mate: top.mate, best: top.pv[0], pv: top.pv } : null);
      } });
      this.pump();
    });
  }
  // Evaluate specific moves (UCI) from fen. Scores are centipawns from the side to move.
  evalMoves(fen, uciMoves, depth = 12, ms = 1600) {
    const moves = [...new Set(uciMoves)].slice(0, 8);
    const key = fen + "|" + moves.slice().sort().join(",") + "|" + depth;
    if (this.cache.has(key)) return Promise.resolve(this.cache.get(key));
    if (this.failed) return Promise.resolve(null);
    return new Promise((resolve) => { this.queue.push({ fen, moves, depth, ms, key, resolve }); this.pump(); });
  }
  clearQueue() { this.queue.forEach((j) => j.resolve(null)); this.queue = []; }
}

let inst = null;
export function engine() { if (!inst) inst = new Engine(); return inst; }
