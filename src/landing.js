// Landing page at chess.vinays.dev/ (owned by the landing agent). makeLanding(ctx) -> { view() }
// Hero: Morphy's Opera Game (Paris, 1858) replays on an isometric board behind the headline.
// Feature rows: small flat boards loop one idea each (knight hops, a fork, a back-rank mate).
// Every scripted move is checked with chess.js when the page builds; animations start only when
// visible, pause when the tab is hidden, and stop when the user navigates away.
import { Chess } from "chess.js";

const OPERA = "e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#";
const BUDDIES = [["zuri", "Zuri"], ["kai", "Kai"], ["rosa", "Rosa"], ["ollie", "Ollie"], ["moss", "Moss"], ["dash", "Dash"], ["peel", "Sir Peel"], ["spike", "Spike"], ["sunny", "Sunny"]];
const IMG = (id, pose) => `landing/${id}-${pose}.webp`;
const STOP = Symbol("stop");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

// Play a SAN list with chess.js and return verbose moves (throws on any illegal move).
function line(fen, sans) {
  const c = new Chess(fen);
  const out = sans.map((s) => c.move(s));
  return { moves: out, end: c };
}

// ---------- Stage: a board with keyed pieces that glide between squares ----------
// mode "iso": 2:1 diamond, pieces stand up (hero). mode "flat": normal top-down board (clips).
class Stage {
  constructor(el, mode) {
    this.el = el; this.mode = mode; this.pcs = {};
    el.classList.add("ld-stage", "ld-" + mode);
    el.innerHTML = `<div class="ld-grid">${Array.from({ length: 64 }, (_, i) => `<i class="${((i % 8) + (i >> 3)) % 2 ? "d" : "l"}"></i>`).join("")}</div><div class="ld-pcs"></div>${mode === "flat" ? `<svg class="ld-arw" viewBox="0 0 8 8" aria-hidden="true"></svg>` : ""}`;
    this.cells = el.querySelectorAll(".ld-grid i");
    this.layer = el.querySelector(".ld-pcs");
    this.svg = el.querySelector(".ld-arw");
  }
  xy(sq) { return [sq.charCodeAt(0) - 97, 8 - +sq[1]]; }
  tf(sq) {
    const [x, y] = this.xy(sq);
    if (this.mode === "flat") return `translate(${x * 100}%,${y * 100}%)`;
    const dx = x - 3.5, dy = y - 3.5;
    const k = 1.25; // square width / piece width (piece is 10% of the diamond's width)
    return `translate(${((4 + (dx - dy) / 2) * k - 0.5) * 100}%,${((2 + (dx + dy) / 4) * k - 0.88) * 100}%)`;
  }
  z(sq) { const [x, y] = this.xy(sq); return this.mode === "iso" ? 10 + x + y : 1; }
  place(sq, code) {
    const p = document.createElement("b");
    p.className = "ld-pc " + code;
    p.style.transform = this.tf(sq);
    p.style.zIndex = this.z(sq);
    this.layer.appendChild(p);
    this.pcs[sq] = p;
  }
  setFen(fen) {
    this.layer.innerHTML = ""; this.pcs = {};
    for (const row of new Chess(fen).board()) for (const p of row) if (p) this.place(p.square, p.color + p.type.toUpperCase());
    this.mark({}); this.arrows([]);
  }
  setMap(map) { this.layer.innerHTML = ""; this.pcs = {}; for (const sq in map) this.place(sq, map[sq]); this.mark({}); this.arrows([]); }
  // squares -> class name (last, check, star, got)
  mark(m) {
    this.cells.forEach((c, i) => {
      const sq = "abcdefgh"[i % 8] + (8 - (i >> 3));
      c.className = (((i % 8) + (i >> 3)) % 2 ? "d" : "l") + (m[sq] ? " " + m[sq] : "");
    });
  }
  arrows(list) {
    if (!this.svg) return;
    this.svg.innerHTML = list.map(([a, b]) => {
      const [x1, y1] = this.xy(a), [x2, y2] = this.xy(b);
      const L = Math.hypot(x2 - x1, y2 - y1), ex = x2 + 0.5 - ((x2 - x1) / L) * 0.32, ey = y2 + 0.5 - ((y2 - y1) / L) * 0.32;
      return `<line x1="${x1 + 0.5}" y1="${y1 + 0.5}" x2="${ex}" y2="${ey}"/><circle cx="${x2 + 0.5}" cy="${y2 + 0.5}" r=".3"/>`;
    }).join("");
  }
  // Apply a chess.js verbose move (or {from,to}) with animation.
  move(m) {
    const p = this.pcs[m.from];
    if (!p) return;
    const capSq = m.flags && m.flags.includes("e") ? m.to[0] + m.from[1] : m.to;
    const cap = this.pcs[capSq];
    if (cap && cap !== p) { cap.classList.add("gone"); setTimeout(() => cap.remove(), 500); delete this.pcs[capSq]; }
    this.slide(p, m.from, m.to);
    if (m.flags && (m.flags.includes("k") || m.flags.includes("q"))) {
      const r = m.from[1], [rf, rt] = m.flags.includes("k") ? ["h" + r, "f" + r] : ["a" + r, "d" + r];
      if (this.pcs[rf]) this.slide(this.pcs[rf], rf, rt);
    }
    if (m.promotion) setTimeout(() => { p.className = "ld-pc " + m.color + m.promotion.toUpperCase(); }, 350);
  }
  slide(p, from, to) {
    delete this.pcs[from]; this.pcs[to] = p;
    p.style.zIndex = 99;
    p.style.transform = this.tf(to);
    p.classList.add("moving");
    setTimeout(() => { p.classList.remove("moving"); p.style.zIndex = this.z(to); }, 720);
  }
}

// ---------- Player: runs an async script while the element is visible ----------
function player(el, script, ctl) {
  let vis = false, waiters = [];
  const on = () => vis && !ctl.paused && !document.hidden;
  const kick = () => { if (on()) { const w = waiters; waiters = []; w.forEach((r) => r()); } };
  const alive = () => el.isConnected && !ctl.stopped;
  async function wait(ms) {
    let left = ms;
    while (left > 0) {
      if (!on()) await new Promise((r) => waiters.push(r));
      if (!alive()) throw STOP;
      const t = performance.now();
      await sleep(Math.min(left, 120));
      if (!alive()) throw STOP;
      if (on()) left -= performance.now() - t;
    }
  }
  const io = new IntersectionObserver((es) => { vis = es[es.length - 1].isIntersecting; kick(); }, { threshold: 0.15 });
  io.observe(el);
  ctl.kicks.push(kick);
  ctl.ios.push(io);
  (async () => { try { for (;;) await script(wait); } catch (e) { if (e !== STOP) console.warn(e); } })();
}

export function makeLanding(ctx) {
  const { esc } = ctx;
  let ctl = null;

  function hasProgress() {
    const P = ctx.P || {};
    const ne = (o) => o && typeof o === "object" && Object.keys(o).length > 0;
    return (P.motivation && P.motivation.xp > 0) || ["seen", "solved", "drills", "course", "trapsSeen", "mistakesSeen"].some((k) => ne(P[k])) || (P.kids && (ne(P.kids.done) || !!P.kids.buddy)) || (P.mastery && ne(P.mastery.c));
  }

  function view() {
    if (ctl) stop();
    ctl = { stopped: false, paused: false, kicks: [], ios: [] };
    const signedIn = !!(ctx.auth && ctx.auth.user && ctx.auth.user());
    const prog = hasProgress();
    const still = reduced();
    const primary = prog ? "Continue where you left off" : "Start free";
    const names = (ctx.OPS || []).map((o) => o.name);
    const pick = ["Italian Game", "London System", "Sicilian Defense", "Queen's Gambit"].filter((n) => names.some((x) => x.startsWith(n.split(" ")[0])));
    const nOps = names.length || 100;
    const chip = ctx.auth && ctx.auth.chip ? ctx.auth.chip() : "";

    ctx.app.innerHTML = `<div class="ld">
  <header class="ld-top">
    <a class="ld-logo" href="#landing" aria-label="Opening Lab home"><span aria-hidden="true">♞</span>Opening Lab</a>
    <nav class="ld-topr" aria-label="Account">
      ${signedIn && chip ? chip : `<a class="ld-link" href="#account">Sign in</a>`}
      <a class="ld-btn sm" href="#plan">${prog ? "Continue" : "Start free"}</a>
    </nav>
  </header>
  <main class="ld-main">
    <section class="ld-hero" aria-labelledby="ld-h1">
      <div class="ld-hboard" aria-hidden="true"><div class="ld-iso"></div></div>
      <div class="ld-hcopy">
        <h1 id="ld-h1">Learn chess.<br>Start from zero.</h1>
        <p class="ld-lede">Fun lessons for kids. Puzzles that grow with you. ${nOps} openings to learn.</p>
        <div class="ld-ctas">
          <a class="ld-btn" href="#plan">${primary}</a>
          ${signedIn ? "" : `<a class="ld-btn ghost" href="#account">Sign in</a>`}
        </div>
        <p class="ld-free">Free. No account needed to try it.</p>
      </div>
      <div class="ld-crew" aria-hidden="true">${["zuri", "ollie", "peel", "kai", "sunny"].map((id, i) => `<img src="${IMG(id, "wave")}" alt="" width="114" height="200" style="--i:${i}" ${i > 2 ? 'loading="lazy"' : ""}>`).join("")}</div>
      <div class="ld-cap">
        <p><span class="ld-capt">Morphy's Opera Game, Paris 1858</span> <span class="ld-mv" aria-hidden="true"></span></p>
        ${still ? "" : `<button type="button" class="ld-pause" aria-pressed="false">Pause game</button>`}
      </div>
    </section>

    <section class="ld-rows" aria-label="What you can do">
      <div class="ld-row">
        <figure class="ld-clip" data-clip="knight">
          <div class="ld-cb" role="img" aria-label="A knight hops in L shapes and collects three stars"></div>
          <img class="ld-buddy" src="${IMG("zuri", "knight")}" alt="" width="114" height="200" loading="lazy">
          <figcaption>Knights jump in an L.</figcaption>
        </figure>
        <div class="ld-txt">
          <h2>Kids start here</h2>
          <p>Short lessons with buddies who cheer you on. For ages 5 and up.</p>
          <a class="ld-go" href="#kids">Open the kids course</a>
        </div>
      </div>
      <div class="ld-row flip">
        <figure class="ld-clip" data-clip="mate">
          <div class="ld-cb" role="img" aria-label="A rook slides to the back row and checkmates the king"></div>
          <img class="ld-buddy" src="${IMG("ollie", still ? "cheer" : "think")}" alt="" width="114" height="200" loading="lazy">
          <figcaption>Checkmate! The king is stuck.</figcaption>
        </figure>
        <div class="ld-txt">
          <h2>Learn the rules, then win</h2>
          <p>How each piece moves. How to checkmate. One small step at a time.</p>
          <a class="ld-go" href="#learn">Start the basics</a>
        </div>
      </div>
      <div class="ld-row">
        <figure class="ld-clip" data-clip="fork">
          <div class="ld-cb" role="img" aria-label="A knight attacks the king and the rook at once, then takes the rook"></div>
          <img class="ld-buddy" src="${IMG("peel", "point")}" alt="" width="114" height="200" loading="lazy">
          <figcaption>A fork: one knight hits two pieces.</figcaption>
        </figure>
        <div class="ld-txt">
          <h2>Puzzles that fit you</h2>
          <p>Get one right and the next is harder. Miss one and it comes back later.</p>
          <a class="ld-go" href="#practice">Solve a puzzle</a>
        </div>
      </div>
      <div class="ld-duo">
        <div>
          <h2>${nOps} openings</h2>
          <p>The first moves strong players use${pick.length ? `, like the ${esc(pick.slice(0, 3).join(", the "))}` : ""}.</p>
          <a class="ld-go" href="#home">See all openings</a>
        </div>
        <div>
          <h2>Your own games</h2>
          <p>Type your chess.com name. See the move where each game turned.</p>
          <a class="ld-go" href="#games">Check my games</a>
        </div>
      </div>
    </section>

    <section class="ld-pals" aria-labelledby="ld-pals-h">
      <h2 id="ld-pals-h">Pick a buddy</h2>
      <ul class="ld-shelf">${BUDDIES.map(([id, n]) => `<li><img src="${IMG(id, "wave")}" alt="" width="114" height="200" loading="lazy"><span>${n}</span></li>`).join("")}</ul>
      <a class="ld-go" href="#kids">Pick one in the kids course</a>
    </section>

    <section class="ld-steps" aria-labelledby="ld-steps-h">
      <h2 id="ld-steps-h">How to start</h2>
      <ol>
        <li><b>Sign in</b><span>Keep your stars on every device.</span>${signedIn ? `<span class="ld-done">You're signed in</span>` : `<a class="ld-go" href="#account">Sign in</a>`}</li>
        <li><b>Get today's plan</b><span>A few minutes of chess, picked for you.</span><a class="ld-go" href="#plan">See today's plan</a></li>
        <li><b>Solve puzzles</b><span>Start with one.</span><a class="ld-go" href="#practice">Solve a puzzle</a></li>
      </ol>
    </section>
  </main>
  <footer class="ld-foot">
    <span class="ld-logo"><span aria-hidden="true">♞</span>Opening Lab</span>
    <p>Puzzles from the <a href="https://database.lichess.org/#puzzles" target="_blank" rel="noopener">Lichess puzzle database</a> (CC0). Analysis by the <a href="https://stockfishchess.org" target="_blank" rel="noopener">Stockfish engine</a> (GPLv3).</p>
    ${ctx.legal ? ctx.legal.legalFooterHTML() : ""}
  </footer>
</div>`;

    const root = ctx.app.querySelector(".ld");
    try { startHero(root, still); startClips(root, still); } catch (e) { console.warn("landing animation", e); }
    const pb = root.querySelector(".ld-pause");
    if (pb) pb.onclick = () => {
      ctl.paused = !ctl.paused;
      pb.textContent = ctl.paused ? "Play game" : "Pause game";
      pb.setAttribute("aria-pressed", String(ctl.paused));
      root.classList.toggle("paused", ctl.paused);
      ctl.kicks.forEach((k) => k());
    };
    const onVis = () => ctl && ctl.kicks.forEach((k) => k());
    document.addEventListener("visibilitychange", onVis);
    ctl.offVis = () => document.removeEventListener("visibilitychange", onVis);
  }

  function stop() {
    ctl.stopped = true;
    ctl.ios.forEach((io) => io.disconnect());
    if (ctl.offVis) ctl.offVis();
    ctl.kicks.forEach((k) => k());
  }

  function startHero(root, still) {
    const box = root.querySelector(".ld-iso"), mv = root.querySelector(".ld-mv");
    const st = new Stage(box, "iso");
    const { moves, end } = line(undefined, OPERA.split(" "));
    const label = (i) => { const m = moves[i]; return `${Math.floor(i / 2) + 1}${i % 2 ? "…" : "."} ${m.san}`; };
    if (still) {
      st.setFen(end.fen());
      st.mark({ d8: "last", d1: "last", e8: "check" });
      mv.textContent = "Final position";
      return;
    }
    const hero = root.querySelector(".ld-hero");
    st.setFen(new Chess().fen());
    // The hero pauses (but stays visible) with the pause button; it shares the page-wide control.
    player(hero, async (wait) => {
      box.classList.remove("fade");
      st.setFen(new Chess().fen());
      mv.textContent = "";
      await wait(1200);
      for (let i = 0; i < moves.length; i++) {
        const m = moves[i];
        st.move(m);
        const mk = { [m.from]: "last", [m.to]: "last" };
        if (m.san.includes("#")) mk.e8 = "check";
        st.mark(mk);
        mv.textContent = label(i);
        await wait(i < 6 ? 1300 : 1900);
      }
      mv.textContent = "17. Rd8# Checkmate!";
      await wait(4500);
      box.classList.add("fade");
      await wait(900);
    }, ctl);
  }

  function startClips(root, still) {
    const clipCtl = { get paused() { return false; }, get stopped() { return ctl.stopped; }, kicks: ctl.kicks, ios: ctl.ios };
    // 1) Knight collects stars (kid level). Hops checked as real knight moves.
    const hops = ["b1", "c3", "e4", "f6"];
    hops.slice(1).forEach((s, i) => { const a = hops[i]; const dx = Math.abs(a.charCodeAt(0) - s.charCodeAt(0)), dy = Math.abs(a[1] - s[1]); if (dx * dy !== 2) throw new Error("bad hop " + a + s); });
    const kn = root.querySelector('[data-clip="knight"] .ld-cb');
    const k = new Stage(kn, "flat");
    const stars = (got) => Object.fromEntries(hops.slice(1).map((s, i) => [s, i < got ? "got" : "star"]));
    if (still) { k.setMap({ f6: "wN" }); k.mark(stars(3)); }
    else player(kn, async (wait) => {
      k.setMap({ b1: "wN" }); k.mark(stars(0));
      await wait(1000);
      for (let i = 1; i < hops.length; i++) {
        k.move({ from: hops[i - 1], to: hops[i] });
        await wait(650); k.mark(stars(i));
        await wait(700);
      }
      await wait(1600);
    }, clipCtl);

    // 2) Back-rank mate.
    const mateFen = "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1";
    const mate = line(mateFen, ["Rd8#"]);
    const mb = root.querySelector('[data-clip="mate"] .ld-cb'), buddy = root.querySelector('[data-clip="mate"] .ld-buddy');
    const m = new Stage(mb, "flat");
    if (still) { m.setFen(mate.end.fen()); m.mark({ d1: "last", d8: "last", g8: "check" }); }
    else player(mb, async (wait) => {
      m.setFen(mateFen); buddy.src = IMG("ollie", "think");
      await wait(1400);
      m.arrows([["d1", "d8"]]);
      await wait(900);
      m.arrows([]); m.move(mate.moves[0]); m.mark({ d1: "last", d8: "last" });
      await wait(700);
      m.mark({ d1: "last", d8: "last", g8: "check" }); buddy.src = IMG("ollie", "cheer");
      await wait(2600);
    }, clipCtl);

    // 3) Knight fork, then the knight takes the rook.
    const forkFen = "r3k3/5ppp/8/1N6/8/8/PPP5/1K6 w - - 0 1";
    const fork = line(forkFen, ["Nc7+", "Ke7", "Nxa8"]);
    const fb = root.querySelector('[data-clip="fork"] .ld-cb');
    const f = new Stage(fb, "flat");
    if (still) { const s = line(forkFen, ["Nc7+"]); f.setFen(s.end.fen()); f.mark({ b5: "last", c7: "last", e8: "check" }); f.arrows([["c7", "e8"], ["c7", "a8"]]); }
    else player(fb, async (wait) => {
      f.setFen(forkFen);
      await wait(1200);
      f.move(fork.moves[0]); f.mark({ b5: "last", c7: "last", e8: "check" });
      await wait(700);
      f.arrows([["c7", "e8"], ["c7", "a8"]]);
      await wait(2000);
      f.arrows([]); f.move(fork.moves[1]); f.mark({ e8: "last", e7: "last" });
      await wait(1100);
      f.move(fork.moves[2]); f.mark({ c7: "last", a8: "last" });
      await wait(2200);
    }, clipCtl);
  }

  return { view };
}
