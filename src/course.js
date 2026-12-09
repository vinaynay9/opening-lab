import { Chess } from "chess.js";
import { Board, parseSpec, liteReach, playSound, miniBoard } from "./board.js";
import { playLine } from "./tree.js";
import { UNITS, LESSONS } from "./course-data.js";
import { sanitizeProgress } from "./security.js";

const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const QUIZ = new Set(["mc", "text", "square", "move"]);
const LBY = Object.fromEntries(LESSONS.map((l, i) => [l.id, Object.assign(l, { idx: i })]));

function fenOf(s) {
  if (s.fen) return s.fen;
  if (s.moves) { const c = new Chess(); for (const m of s.moves.replace(/\{[^}]*\}/g, " ").trim().split(/\s+/)) c.move(m.replace(/[!?]+$/, "")); return c.fen(); }
  return null;
}
function norm(x) { return String(x).toLowerCase().trim().replace(/^(the|a|an)\s+/, "").replace(/[.!?'"]/g, "").replace(/\s+/g, " ").replace(/0/g, "o").replace(/\s*-\s*/g, "-"); }
function iconHTML(ic, big) {
  const c = big ? "lic big" : "lic";
  if (/^[wb][KQRBNP]$/.test(ic)) return `<span class="${c}"><i class="pi ${ic}"></i></span>`;
  if (ic === "board") return `<span class="${c} ib">${'<i></i>'.repeat(16)}</span>`;
  if (ic === "notation") return `<span class="${c} txt">Nf3</span>`;
  if (ic === "scale") return `<span class="${c} txt">9·5·3</span>`;
  if (ic === "trophy") return `<span class="${c} txt">★</span>`;
  return `<span class="${c}"><i class="pi wP"></i></span>`;
}

export function makeCourse(ctx) {
  const { app, header, bindHeader, P, save, setKey } = ctx;
  P.course = P.course || {};
  const lp = (id) => (P.course[id] = P.course[id] || { step: 0, done: false, score: 0, total: 0, best: 0 });

  function courseStats() {
    const done = LESSONS.filter((l) => P.course[l.id] && P.course[l.id].done).length;
    let sc = 0, tot = 0;
    LESSONS.forEach((l) => { const r = P.course[l.id]; if (r && r.done) { sc += r.score; tot += r.total; } });
    const stepsDone = LESSONS.reduce((a, l) => { const r = P.course[l.id]; return a + (r ? (r.done ? l.steps.length : Math.min(r.step, l.steps.length)) : 0); }, 0);
    const stepsTot = LESSONS.reduce((a, l) => a + l.steps.length, 0);
    return { done, total: LESSONS.length, acc: tot ? Math.round((sc / tot) * 100) : null, pct: Math.round((stepsDone / stepsTot) * 100), graduated: !!(P.course.exam && P.course.exam.passed) };
  }
  function nextLesson() { return LESSONS.find((l) => !(P.course[l.id] && P.course[l.id].done)) || LESSONS[LESSONS.length - 1]; }

  // ─────────────── COURSE HOME
  function courseHome() {
    const cs = courseStats();
    const nl = nextLesson();
    const started = LESSONS.some((l) => P.course[l.id] && (P.course[l.id].step || P.course[l.id].done));
    app.innerHTML = header("learn") + `<main class="course">
      <section class="chero">
        <div class="chtxt">
          <div class="kicker">Free beginner class · no sign-up</div>
          <h1>Welcome to Chess</h1>
          <p>Learn to play from scratch: the board, every piece, all the rules and how to read chess notation. You'll practise with hands-on mini-games and quizzes along the way. It takes about <b>45 minutes</b>, and you can stop and come back any time.</p>
          <div class="cbar"><div class="cbar-t"><span>${cs.done}/${cs.total} lessons complete</span><b>${cs.pct}%</b></div><div class="pbar big"><i style="width:${cs.pct}%"></i></div></div>
          <div class="cta"><a class="btn pri big" href="#lesson-${nl.id}">${cs.done === cs.total ? "Review the course" : started ? `Continue: ${esc(nl.title)} →` : "Start lesson 1 →"}</a><a class="btn" href="#progress">My progress</a></div>
        </div>
        <div class="chart">${miniBoard(START, "w")}</div>
      </section>
      ${UNITS.map((u, ui) => {
        const ls = LESSONS.filter((l) => l.unit === u.id);
        const ud = ls.filter((l) => P.course[l.id] && P.course[l.id].done).length;
        return `<section class="unit"><div class="uhead"><div><span class="unum">Unit ${ui + 1}</span><h2>${esc(u.title)}</h2><p>${esc(u.desc)}</p></div><div class="uprog"><span>${ud}/${ls.length}</span><div class="pbar"><i style="width:${(ud / ls.length) * 100}%"></i></div></div></div>
        <div class="lgridc">${ls.map((l) => {
          const r = P.course[l.id]; const n = l.steps.length;
          const pct = r ? (r.done ? 100 : Math.round((Math.min(r.step, n) / n) * 100)) : 0;
          const status = r && r.done ? `<span class="st done">✓ Done${r.total ? ` · ${r.score}/${r.total}` : ""}</span>` : pct ? `<span class="st prog">In progress</span>` : `<span class="st">${n} steps</span>`;
          return `<a class="lcardc ${r && r.done ? "isdone" : ""} ${l.id === nl.id && cs.done < cs.total ? "isnext" : ""}" href="#lesson-${l.id}">${iconHTML(l.icon)}<div class="lct"><div class="lnum">Lesson ${l.idx + 1}</div><h3>${esc(l.title)}</h3><p>${esc(l.desc)}</p>${status}<div class="pbar"><i style="width:${pct}%"></i></div></div></a>`;
        }).join("")}</div></section>`;
      }).join("")}
      <section class="after"><h2>After the course</h2><p>Once you know the rules, learn a real opening move by move. Good first choices: the <a href="#op-italian-learn">Italian Game</a> as White and the <a href="#op-carokann-learn">Caro-Kann</a> or <a href="#op-scandi-learn">Scandinavian</a> as Black.</p><a class="btn" href="#home">Browse all ${ctx.OPS.length} openings →</a></section>
      <footer class="foot">The order follows how coaches teach beginners: square names, then each piece with star games, then special rules, then notation and opening principles.</footer>
    </main>`;
    bindHeader();
    setKey(null);
  }

  // ─────────────── LESSON PLAYER
  function lessonView(id) {
    const L = Object.prototype.hasOwnProperty.call(LBY, id) ? LBY[id] : null;
    if (!L) return courseHome();
    const rec = lp(id);
    const st = { i: rec.done ? 0 : Math.min(rec.step || 0, L.steps.length), first: {}, review: rec.done };
    if (st.i > 0 && !rec.done) st.score = rec.partialScore || 0; else st.score = 0;
    let board = null;
    let cur = {}; // per-step state

    function quizTotal() { return L.steps.filter((s) => QUIZ.has(s.t)).length; }
    function render() {
      if (st.i >= L.steps.length) return complete();
      const s = L.steps[st.i];
      cur = { tries: 0, solved: false, revealed: false };
      const hasBoard = !!(s.pos !== undefined || s.fen || s.moves);
      const n = L.steps.length;
      app.innerHTML = header("learn") + `<main class="lesson">
        <div class="lhead">
          <a class="back" href="#learn" title="Back to the course">✕ Close</a>
          <div class="lsegs">${L.steps.map((x, k) => `<i class="${k < st.i ? "ok" : ""} ${k === st.i ? "cur" : ""} ${QUIZ.has(x.t) ? "q" : ""}"></i>`).join("")}</div>
          <span class="lcount">${st.i + 1}/${n}</span>
        </div>
        <div class="lsub">${esc(UNITS.find((u) => u.id === L.unit).title)} · <b>Lesson ${L.idx + 1}: ${esc(L.title)}</b></div>
        <div class="lgrid ${hasBoard ? "" : "noboard"}">
          <div class="lcard" id="lcard"></div>
          ${hasBoard ? `<div class="lboard"><div id="bd"></div><div class="lctl" id="lctl"></div></div>` : ""}
        </div>
        <div class="lbar" id="lbar"></div>
      </main>`;
      bindHeader();
      board = hasBoard ? new Board(document.getElementById("bd")) : null;
      ({ info: info, demo: demo, stars: stars, mc: mc, text: text, square: square, move: move })[s.t](s);
    }
    const $c = () => document.getElementById("lcard");
    function bar(html, kind = "") { const b = document.getElementById("lbar"); b.className = "lbar " + kind; b.innerHTML = `<div class="lbin">${html}</div>`; return b; }
    function btns(list) { return `<div class="lbtns">${list.map((x) => `<button class="btn ${x.pri ? "pri" : ""} ${x.cls || ""}" id="${x.id}" ${x.dis ? "disabled" : ""}>${x.l}</button>`).join("")}</div>`; }
    function on(id, f) { const e = document.getElementById(id); if (e) e.onclick = f; }
    function backBtn() { return st.i > 0 ? { id: "bprev", l: "← Back", cls: "ghost" } : null; }
    function bindBack() { on("bprev", () => { st.i--; persist(); render(); }); }
    function persist() { if (!rec.done) { rec.step = st.i; rec.partialScore = st.score; save(); } }
    function next() { st.i++; persist(); render(); window.scrollTo(0, 0); }
    function contBar(msg, kind) {
      bar(`${msg ? `<div class="fb">${msg}</div>` : `<div class="fb"></div>`}${btns([backBtn(), { id: "bnext", l: "Continue →", pri: true }].filter(Boolean))}`, kind);
      on("bnext", next); bindBack();
      setKey((e) => { if (e.key === "Enter") next(); });
    }
    function head(s, label) { return `<div class="sk">${label}</div>${s.h ? `<h2>${esc(s.h)}</h2>` : ""}`; }
    function markResult(ok) {
      if (st.first[st.i] === undefined) { st.first[st.i] = ok; if (ok) st.score++; }
    }
    function liteMap(s) { return parseSpec(s.pos); }
    function staticBoard(s, extra = {}) {
      if (!board) return;
      const marks = Object.assign({}, s.marks || {});
      if (s.pos !== undefined) {
        const { map, stars: stz } = liteMap(s);
        stz.forEach((q) => (marks[q] = "star"));
        (Array.isArray(s.reach) ? s.reach : s.reach ? [s.reach] : []).forEach((sq) => liteReach(sq, map).forEach((t) => (marks[t] = map[t] ? "capt" : "reach")));
        board.set(Object.assign({ lite: map, liteDests: null, fen: START, orient: "w", movable: null, marks, arrows: s.arrows || [], last: null, onSquare: null, onMove: null }, extra));
      } else {
        const fen = fenOf(s);
        board.set(Object.assign({ fen, orient: "w", movable: null, marks, arrows: s.arrows || [], last: null, onSquare: null, onMove: null }, extra));
      }
    }

    // INFO
    function info(s) {
      $c().innerHTML = `${s.icon ? iconHTML(s.icon, true) : ""}${head(s, "Learn")}<div class="lp">${s.p}</div>`;
      staticBoard(s);
      contBar("");
    }
    // DEMO
    function demo(s) {
      const mv = playLine(s.moves, s.h).moves;
      let k = 0;
      $c().innerHTML = `${head(s, "Watch")}<div class="lp">${s.p}</div><div class="demo"><div class="dcap" id="dcap"></div><div class="ml" id="dml"></div></div>`;
      const show = (n, anim) => {
        k = n; const m = mv[n - 1];
        const ch = new Chess(n ? m.fen : START);
        let marks = {};
        if (m && m.mate) { for (const row of ch.board()) for (const p of row) if (p && p.type === "k" && p.color === ch.turn()) marks[p.square] = "mated"; }
        board.set({ fen: n ? m.fen : START, orient: s.orient || "w", last: m ? [m.from, m.to] : null, anim: anim && m ? (/^O-O/.test(m.san) ? [{ from: m.from, to: m.to }, (m.san === "O-O-O" ? { from: "a" + m.from[1], to: "d" + m.from[1] } : { from: "h" + m.from[1], to: "f" + m.from[1] })] : [{ from: m.from, to: m.to }]) : null, marks, movable: null, arrows: mv[n] ? [{ from: mv[n].from, to: mv[n].to, color: "b", op: 0.5 }] : [], onSquare: null, onMove: null });
        if (anim && m) playSound(m.mate ? "good" : m.san.includes("x") ? "capture" : "move");
        document.getElementById("dcap").innerHTML = m ? `<b>${Math.ceil(n / 2)}${n % 2 ? "." : "…"}${m.san}</b> ${esc(m.cm || "")}` : `<span class="muted">Press ▶ to play the first move.</span>`;
        document.getElementById("dml").innerHTML = mv.map((x, j) => `<span class="${j === n - 1 ? "cur" : ""}">${(j + 1) % 2 ? Math.ceil((j + 1) / 2) + "." : ""}${x.san}</span>`).join("");
      };
      document.getElementById("lctl").innerHTML = `<button class="cb" id="d0">⏮ Start</button><button class="cb" id="db">◀ Back</button><button class="cb pri" id="df">▶ Next move</button><button class="cb" id="da">▶▶ Play all</button>`;
      on("d0", () => show(0)); on("db", () => show(Math.max(0, k - 1))); on("df", () => show(Math.min(mv.length, k + 1), true));
      on("da", () => { let t = setInterval(() => { if (!document.getElementById("dcap") || k >= mv.length) return clearInterval(t); show(k + 1, true); }, 1000); });
      show(0);
      contBar("");
      setKey((e) => { if (e.key === "ArrowRight") show(Math.min(mv.length, k + 1), true); else if (e.key === "ArrowLeft") show(Math.max(0, k - 1)); else if (e.key === "Enter") next(); });
    }
    // STARS mini-game
    function stars(s) {
      const base = parseSpec(s.pos);
      let map, starsLeft, moves, done;
      const heroSq0 = Object.keys(base.map).find((k) => base.map[k].color === "w" && base.map[k].type !== "p") || Object.keys(base.map).find((k) => base.map[k].color === "w");
      let hero;
      const targetsLeft = () => starsLeft.length + Object.values(map).filter((p) => p.color === "b").length;
      const reset = () => { map = JSON.parse(JSON.stringify(base.map)); starsLeft = base.stars.slice(); moves = 0; done = false; hero = heroSq0; draw(); upd(); };
      const dests = (sq, m) => (sq === hero && !done ? liteReach(sq, m) : []);
      const draw = (anim, got) => {
        const marks = {}; starsLeft.forEach((q) => (marks[q] = "star")); if (got) marks[got] = "got";
        board.set({ lite: map, liteDests: dests, fen: START, orient: "w", movable: done ? null : "w", marks, arrows: [], last: anim ? [anim.from, anim.to] : null, anim: anim ? [anim] : null, onSquare: null, onMove });
      };
      function onMove(from, to) {
        const p = map[from]; const cap = !!map[to];
        delete map[from];
        let promo = false;
        if (p.type === "p" && to[1] === "8") { p.type = "q"; promo = true; }
        map[to] = p; hero = to; moves++;
        const gotStar = starsLeft.includes(to);
        starsLeft = starsLeft.filter((q) => q !== to);
        playSound(gotStar || cap ? "capture" : "move");
        if (!targetsLeft()) done = true;
        draw({ from, to }, gotStar ? to : null);
        upd(promo ? "Promotion! Your pawn became a queen." : "");
        if (done) playSound("good");
        return true;
      }
      const upd = (note) => {
        const tl = targetsLeft();
        if (!done) {
          bar(`<div class="fb"><span class="gstat">Moves: <b>${moves}</b> · Best possible: <b>${s.par}</b> · Left: <b>${tl}</b></span>${note ? ` <span class="note">${note}</span>` : ""}</div>${btns([backBtn(), { id: "breset", l: "↺ Reset" }, { id: "bskip", l: "Skip", cls: "ghost" }].filter(Boolean))}`);
          on("breset", reset); on("bskip", next); bindBack();
          setKey(null);
        } else {
          const perfect = moves <= s.par;
          const starsEarned = perfect ? 3 : moves <= s.par + 2 ? 2 : 1;
          contBar(`<span class="stars3">${"★".repeat(starsEarned)}<s>${"★".repeat(3 - starsEarned)}</s></span> ${perfect ? `<b>Perfect!</b> You did it in the fewest possible moves (${moves}).` : `<b>Done in ${moves} moves.</b> It can be done in ${s.par}. Try again for 3 stars?`}`, "good");
          const b = document.querySelector(".lbtns"); const r = document.createElement("button"); r.className = "btn"; r.textContent = "↺ Try again"; r.onclick = reset; b.insertBefore(r, b.lastChild);
        }
      };
      $c().innerHTML = `${head(s, "Mini-game")}<div class="lp">${s.p}</div><div class="legend"><span class="lg-star">★</span> collect &nbsp; <span class="lg-cap"></span> capture</div>`;
      reset();
    }
    // MULTIPLE CHOICE
    function mc(s) {
      $c().innerHTML = `${head(s, "Quiz")}<div class="qq">${s.q}</div><div class="mco">${s.o.map((o, k) => `<button class="mcb" data-k="${k}"><span class="mck">${"ABCD"[k]}</span>${esc(o)}</button>`).join("")}</div>`;
      if (board) staticBoard(s);
      let sel = null;
      const checkBar = () => { bar(`<div class="fb"></div>${btns([backBtn(), { id: "bcheck", l: "Check", pri: true, dis: sel === null }].filter(Boolean))}`); on("bcheck", check); bindBack(); setKey((e) => { if (e.key === "Enter" && sel !== null) check(); if ("1234".includes(e.key) && s.o[+e.key - 1]) pick(+e.key - 1); }); };
      const pick = (k) => { if (cur.solved) return; sel = k; document.querySelectorAll(".mcb").forEach((b) => b.classList.toggle("sel", +b.dataset.k === k)); checkBar(); };
      document.querySelectorAll(".mcb").forEach((b) => (b.onclick = () => pick(+b.dataset.k)));
      function check() {
        const ok = sel === s.a; cur.tries++;
        markResult(ok);
        const btn = document.querySelector(`.mcb[data-k="${sel}"]`);
        if (ok) {
          cur.solved = true; btn.classList.add("right"); playSound("good");
          document.querySelectorAll(".mcb").forEach((b) => (b.disabled = true));
          contBar(`<b>Correct!</b> ${esc(s.why || "")}`, "good");
        } else {
          btn.classList.add("wrong"); playSound("bad");
          if (cur.tries >= 2) {
            cur.solved = true; document.querySelector(`.mcb[data-k="${s.a}"]`).classList.add("right");
            document.querySelectorAll(".mcb").forEach((b) => (b.disabled = true));
            contBar(`<b>The answer is “${esc(s.o[s.a])}”.</b> ${esc(s.why || "")}`, "bad");
          } else {
            bar(`<div class="fb"><b>Not quite.</b> Have another look and try again.</div>${btns([backBtn(), { id: "bretry", l: "Try again", pri: true }].filter(Boolean))}`, "bad");
            on("bretry", () => { btn.classList.remove("wrong", "sel"); sel = null; checkBar(); }); bindBack();
            setKey((e) => { if (e.key === "Enter") document.getElementById("bretry").click(); });
          }
        }
      }
      checkBar();
    }
    // TEXT ANSWER
    function text(s) {
      $c().innerHTML = `${head(s, "Type your answer")}<div class="qq">${s.q}</div><input id="tin" class="tin" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type here…"><div class="muted small">A single word or a few characters is enough.</div>`;
      if (board) staticBoard(s);
      const inp = document.getElementById("tin");
      setTimeout(() => { try { inp.focus({ preventScroll: true }); } catch (e) {} }, 50);
      const checkBar = () => { bar(`<div class="fb"></div>${btns([backBtn(), { id: "bcheck", l: "Check", pri: true }].filter(Boolean))}`); on("bcheck", check); bindBack(); setKey(null); };
      inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); if (cur.solved) next(); else check(); } };
      function check() {
        const v = norm(inp.value); if (!v) { inp.focus(); return; }
        const ok = s.a.some((a) => norm(a) === v); cur.tries++;
        markResult(ok);
        if (ok) { cur.solved = true; inp.classList.add("right"); inp.readOnly = true; playSound("good"); contBar(`<b>Correct!</b> ${esc(s.why || "")}`, "good"); setKey(null); }
        else {
          inp.classList.add("wrong"); playSound("bad");
          if (cur.tries >= 2) { cur.solved = true; inp.readOnly = true; contBar(`<b>Answer: “${esc(s.a[0])}”.</b> ${esc(s.why || "")}`, "bad"); setKey(null); }
          else { bar(`<div class="fb"><b>Not quite.</b> Try again. ${s.hint ? esc(s.hint) : ""}</div>${btns([backBtn(), { id: "bcheck", l: "Check", pri: true }].filter(Boolean))}`, "bad"); on("bcheck", check); bindBack(); inp.oninput = () => inp.classList.remove("wrong"); inp.select(); }
        }
      }
      checkBar();
    }
    // TAP A SQUARE
    function square(s) {
      $c().innerHTML = `${head(s, "Quiz: tap the board")}<div class="qq">${s.q}</div>`;
      let answers = s.a;
      if (s.reach) { const { map } = parseSpec(s.pos); answers = liteReach(s.reach, map); }
      const baseMarks = () => { const m = {}; if (s.reach) m[s.reach] = "hl"; return m; };
      const draw = (marks) => staticBoard(s, { marks: Object.assign(baseMarks(), marks || {}), onSquare: tap, movable: null });
      function tap(sq) {
        if (cur.solved) return;
        const ok = answers.includes(sq); cur.tries++;
        markResult(ok);
        if (ok) { cur.solved = true; playSound("good"); draw({ [sq]: "good" }); contBar(`<b>Correct: ${sq}!</b> ${esc(s.why || "")}`, "good"); }
        else {
          playSound("bad"); board.shake();
          if (cur.tries >= 2) {
            const m = {}; answers.forEach((a) => (m[a] = "good")); m[sq] = "bad"; cur.solved = true; draw(m);
            contBar(`<b>That was ${sq}.</b> The correct square${answers.length > 1 ? "s are" : " is"} highlighted. ${esc(s.why || "")}`, "bad");
          } else { draw({ [sq]: "bad" }); bar(`<div class="fb"><b>That's ${sq}.</b> Try again: letter first (file), then number (rank).</div>${btns([backBtn()].filter(Boolean))}`, "bad"); bindBack(); }
        }
      }
      draw();
      bar(`<div class="fb">Tap a square on the board.</div>${btns([backBtn()].filter(Boolean))}`); bindBack(); setKey(null);
    }
    // PLAY A MOVE
    function move(s) {
      const fen = fenOf(s);
      const turn = new Chess(fen).turn();
      $c().innerHTML = `${head(s, "Your move")}<div class="qq">${s.q}</div><div class="muted small">You're playing <b>${turn === "w" ? "White" : "Black"}</b>. Drag a piece, or tap it and then tap a square.</div>`;
      const ans = (s.a || []).map((a) => new Chess(fen).move(a));
      const draw = (extra) => board.set(Object.assign({ fen, orient: turn, movable: turn, marks: {}, arrows: [], last: null, onSquare: null, onMove }, extra || {}));
      function onMove(from, to) {
        if (cur.solved) return false;
        const c = new Chess(fen);
        const cand = ans.find((a) => a.from === from && a.to === to);
        let m; try { m = c.move(cand ? cand.san : { from, to, promotion: "q" }); } catch (e) { return false; }
        const ok = s.goal === "mate" ? c.isCheckmate() : !!cand;
        cur.tries++;
        markResult(ok);
        if (ok) {
          cur.solved = true; playSound("good");
          const marks = { [to]: "good" };
          if (c.isCheckmate()) for (const row of c.board()) for (const p of row) if (p && p.type === "k" && p.color === c.turn()) marks[p.square] = "mated";
          board.set({ fen: c.fen(), last: [from, to], movable: null, marks, arrows: [], anim: null });
          contBar(`<b>${c.isCheckmate() ? "Checkmate!" : "Correct!"} ${esc(m.san)}</b> ${esc(s.why || "")}`, "good");
          return true;
        }
        playSound("bad");
        board.set({ fen: c.fen(), last: [from, to], movable: null, marks: { [to]: "bad" } });
        const msg = c.isStalemate() ? `<b>${esc(m.san)} is STALEMATE!</b> Black has no legal moves but isn't in check, so it's a draw. Find a checkmate instead.` : `<b>${esc(m.san)}</b> isn't what we're looking for. ${s.goal === "mate" ? "It doesn't checkmate." : "Re-read the question and try again."}`;
        setTimeout(() => { if (!cur.solved && document.getElementById("lcard")) draw(); }, 900);
        if (cur.tries >= 2) {
          bar(`<div class="fb">${msg}</div>${btns([backBtn(), { id: "bshow", l: "Show me" }].filter(Boolean))}`, "bad");
          on("bshow", () => {
            let a = ans[0];
            if (!a) { const cc = new Chess(fen); for (const mv of cc.moves({ verbose: true })) { const x = new Chess(fen); x.move(mv.san); if (x.isCheckmate()) { a = mv; break; } } }
            setTimeout(() => draw({ arrows: [{ from: a.from, to: a.to, color: "g" }], marks: { [a.from]: "hint" } }), 50);
            cur.revealed = true;
            bar(`<div class="fb">Play <b>${esc(a.san)}</b> on the board (follow the green arrow).</div>${btns([backBtn()].filter(Boolean))}`); bindBack();
          });
          bindBack();
        } else { bar(`<div class="fb">${msg}</div>${btns([backBtn()].filter(Boolean))}`, "bad"); bindBack(); }
        return true;
      }
      draw();
      bar(`<div class="fb">Make your move on the board.</div>${btns([backBtn()].filter(Boolean))}`); bindBack(); setKey(null);
    }

    // COMPLETE
    function complete() {
      const total = quizTotal();
      const score = st.review ? Math.max(st.score, 0) : st.score;
      const pct = total ? score / total : 1;
      const passed = !L.final || pct >= 0.7;
      if (passed) { rec.done = true; }
      rec.step = 0; rec.partialScore = 0;
      if (!st.review || score > (rec.score || 0)) { rec.score = score; rec.total = total; }
      rec.best = Math.max(rec.best || 0, Math.round(pct * 100));
      if (L.final && passed) rec.passed = true;
      if (!rec.completedAt && passed) rec.completedAt = Date.now();
      save();
      const nxt = LESSONS[L.idx + 1];
      playSound(passed ? "good" : "bad");
      app.innerHTML = header("learn") + `<main class="lesson"><div class="lhead"><a class="back" href="#learn" title="Back to the course">✕ Close</a><div class="lsegs">${L.steps.map(() => `<i class="ok"></i>`).join("")}</div><span class="lcount">✓</span></div>
      <div class="donecard">
        ${L.final && passed ? certificate(score, total) : `
        <div class="bigstar">${passed ? "★" : "☆"}</div>
        <h1>${passed ? "Lesson complete!" : "Almost there!"}</h1>
        <p class="lead">${esc(L.title)}</p>
        ${total ? `<div class="score"><b>${score}/${total}</b> quiz questions right on the first try</div><div class="pbar big"><i style="width:${Math.round(pct * 100)}%"></i></div>` : ""}
        ${!passed ? `<p>You need 7/10 to pass the final exam. Review any lesson, then try again. You've got this!</p>` : ""}
        <div class="row center">${passed && nxt ? `<a class="btn pri big" href="#lesson-${nxt.id}">Next: ${esc(nxt.title)} →</a>` : ""}${!passed ? `<a class="btn pri big" href="#lesson-${L.id}">Retake exam</a>` : ""}<a class="btn" href="#learn">Course overview</a><a class="btn ghost" href="#lesson-${L.id}">Redo this lesson</a></div>`}
      </div></main>`;
      bindHeader();
      const nb = document.getElementById("certname");
      if (nb) nb.oninput = () => { P.name = nb.value.slice(0, 40); save(); document.getElementById("cname").textContent = P.name || "Chess Player"; };
      setKey((e) => { if (e.key === "Enter" && passed && nxt) location.hash = "#lesson-" + nxt.id; });
    }
    function certificate(score, total) {
      return `<div class="cert"><div class="cert-in">
        <div class="kicker">Certificate of completion</div>
        <h1 id="cname">${esc(P.name || "Chess Player")}</h1>
        <p>has completed <b>Welcome to Chess</b>: the board, all six pieces, check and checkmate, castling, en passant, promotion, draws, notation and opening principles.</p>
        <div class="score">Final exam: <b>${score}/${total}</b></div>
        <div class="cert-p">${["wK", "wQ", "wR", "wB", "wN", "wP"].map((p) => `<i class="pi ${p}"></i>`).join("")}</div>
      </div></div>
      <label class="nm">Your name on the certificate: <input id="certname" class="tin" value="${esc(P.name || "")}" placeholder="Type your name"></label>
      <h2>What's next?</h2><p>Learn your first openings move by move, with traps and puzzles:</p>
      <div class="row center"><a class="btn pri big" href="#op-italian-learn">Italian Game (as White) →</a><a class="btn big" href="#op-carokann-learn">Caro-Kann (as Black) →</a><a class="btn" href="#progress">My progress</a></div>`;
    }
    render();
  }

  // ─────────────── PROGRESS
  function progressView() {
    const { OPS, ALL_PUZZLES, progress } = ctx;
    const cs = courseStats();
    const linesTot = OPS.reduce((a, o) => a + o.leaves.length, 0);
    const per = OPS.map((o) => ({ o, p: progress(o) }));
    const linesSeen = per.reduce((a, x) => a + x.p.lines, 0);
    const started = per.filter((x) => (P.seen[x.o.id] || []).length > 1).length;
    const mastered = per.filter((x) => x.p.lines === x.p.linesTotal).length;
    const pzSolved = ALL_PUZZLES.filter((p) => P.solved[p.id]).length;
    const trapsTot = OPS.reduce((a, o) => a + (o.traps || []).length, 0);
    const trapsSeen = Object.keys(P.trapsSeen || {}).length;
    const drills = Object.values(P.drills || {}).reduce((a, b) => a + b, 0);
    const overall = Math.round(cs.pct * 0.3 + (linesSeen / linesTot) * 100 * 0.3 + (pzSolved / ALL_PUZZLES.length) * 100 * 0.25 + (trapsSeen / Math.max(1, trapsTot)) * 100 * 0.15);
    const pieceLessons = ["rook", "bishop", "queen", "king", "knight", "pawn"];
    const ruleLessons = ["check", "castling", "special", "endings"];
    const ld = (ids) => ids.every((i) => P.course[i] && P.course[i].done);
    const badges = [
      ["First steps", "Finish your first lesson", cs.done >= 1],
      ["Know your army", "Complete all six piece lessons", ld(pieceLessons)],
      ["Rule master", "Complete check, castling, special moves and draws", ld(ruleLessons)],
      ["Notation ninja", "Complete the notation lesson", ld(["notation"])],
      ["Graduate", "Pass the Welcome to Chess final exam", cs.graduated],
      ["Opening explorer", "Explore every line of one opening", mastered >= 1],
      ["Repertoire builder", "Start learning 5 different openings", started >= 5],
      ["Puzzle solver", "Solve 10 puzzles", pzSolved >= 10],
      ["Puzzle pro", "Solve 50 puzzles", pzSolved >= 50],
      ["Driller", "Complete 10 opening drills", drills >= 10],
      ["Trap hunter", "Study 10 traps to the end", trapsSeen >= 10],
      ["Grandmaster path", "Reach 50% overall progress", overall >= 50],
    ];
    const ring = (pct) => `<svg class="ring" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="rb"/><circle cx="60" cy="60" r="52" class="rf" stroke-dasharray="${(pct / 100) * 326.7} 326.7" transform="rotate(-90 60 60)"/><text x="60" y="58" class="rt">${pct}%</text><text x="60" y="78" class="rs">overall</text></svg>`;
    const stat = (title, val, tot, sub, href) => `<a class="pstat" href="${href}"><div class="ps-t">${title}</div><div class="ps-v"><b>${val}</b><span>/ ${tot}</span></div><div class="pbar"><i style="width:${tot ? Math.round((val / tot) * 100) : 0}%"></i></div><div class="ps-s">${sub}</div></a>`;
    const nl = nextLesson();
    const inProg = per.filter((x) => x.p.pct > 0 && x.p.pct < 100).sort((a, b) => b.p.pct - a.p.pct)[0];
    app.innerHTML = header("progress") + `<main class="progress">
      <section class="phero">
        ${ring(overall)}
        <div><h1>My progress${P.name ? `: ${esc(P.name)}` : ""}</h1><p>Everything you've learned across the beginner course, the ${OPS.length} openings, puzzles, drills and traps. Saved automatically on this device, no account needed.</p>
        <div class="row">${cs.done < cs.total ? `<a class="btn pri" href="#lesson-${nl.id}">Continue course: ${esc(nl.title)} →</a>` : ""}${inProg ? `<a class="btn" href="#op-${inProg.o.id}-learn">Continue ${esc(inProg.o.name)} →</a>` : `<a class="btn" href="#op-italian-learn">Start your first opening →</a>`}<a class="btn" href="#rush">🧩 Opening puzzles</a></div></div>
      </section>
      <section class="pstats">
        ${stat("Welcome to Chess", cs.done, cs.total, cs.acc !== null ? `${cs.acc}% quiz accuracy` : "Beginner course", "#learn")}
        ${stat("Opening lines explored", linesSeen, linesTot, `${started} openings started · ${mastered} fully explored`, "#home")}
        ${stat("Puzzles solved", pzSolved, ALL_PUZZLES.length, "Across all openings", "#rush")}
        ${stat("Traps studied", trapsSeen, trapsTot, "Stepped through to the end", "#home")}
        <div class="pstat"><div class="ps-t">Drills completed</div><div class="ps-v"><b>${drills}</b></div><div class="ps-s">Lines played from memory</div></div>
      </section>
      <section><h2>Badges</h2><div class="badges">${badges.map(([n, d, ok]) => `<div class="bdg ${ok ? "on" : ""}"><div class="bi">${ok ? "★" : "☆"}</div><b>${n}</b><span>${d}</span></div>`).join("")}</div></section>
      <section><h2>Beginner course</h2><div class="plist">${LESSONS.map((l) => { const r = P.course[l.id]; const pct = r ? (r.done ? 100 : Math.round((Math.min(r.step, l.steps.length) / l.steps.length) * 100)) : 0; return `<a class="prow" href="#lesson-${l.id}"><span class="pn">${l.idx + 1}. ${esc(l.title)}</span><div class="pbar"><i style="width:${pct}%"></i></div><span class="pv">${r && r.done ? (r.total ? `${r.score}/${r.total}` : "✓") : pct + "%"}</span></a>`; }).join("")}</div></section>
      <section><h2>Openings</h2><div class="plist">${per.sort((a, b) => b.p.pct - a.p.pct || a.o.name.localeCompare(b.o.name)).map((x) => `<a class="prow" href="#op-${x.o.id}-learn"><span class="pn">${esc(x.o.name)} <small>${x.o.side === "w" ? "White" : "Black"}</small></span><div class="pbar"><i style="width:${x.p.pct}%"></i></div><span class="pv">${x.p.lines}/${x.p.linesTotal} lines · ${x.p.pz}/${x.p.pzTotal} pz</span></a>`).join("")}</div></section>
      <section class="xfer"><h2>Move your progress to another device</h2><p class="muted">There are no accounts, so progress lives in this browser. To continue on another phone or computer, copy your progress code here and paste it there.</p>
        <div class="row"><button class="btn" id="xcopy">Copy my progress code</button><button class="btn" id="xshow">Paste a code…</button><button class="btn ghost" id="xreset">Reset all progress</button></div>
        <div id="xarea"></div></section>
    </main>`;
    bindHeader();
    setKey(null);
    const code = () => { try { return btoa(unescape(encodeURIComponent(JSON.stringify(P)))); } catch (e) { return ""; } };
    document.getElementById("xcopy").onclick = async () => {
      const c = code(); let ok = false;
      try { await navigator.clipboard.writeText(c); ok = true; } catch (e) {}
      document.getElementById("xarea").innerHTML = `<p>${ok ? "Copied! Paste it on the other device under “Paste a code”." : "Select and copy this code:"}</p><textarea class="xta" readonly>${esc(c)}</textarea>`;
      const ta = document.querySelector(".xta"); if (ta && !ok) { ta.focus(); ta.select(); }
    };
    document.getElementById("xshow").onclick = () => {
      document.getElementById("xarea").innerHTML = `<textarea class="xta" id="xin" placeholder="Paste your progress code here"></textarea><div class="row"><button class="btn pri" id="xload">Load progress</button><span id="xmsg" class="muted"></span></div>`;
      document.getElementById("xload").onclick = () => {
        try {
          // A pasted code is untrusted input (someone could share a crafted one): size-cap and sanitize before use.
          const raw = document.getElementById("xin").value.trim();
          if (raw.length > 4000000) throw 0;
          const data = sanitizeProgress(JSON.parse(decodeURIComponent(escape(atob(raw)))));
          if (!data) throw 0;
          for (const k of Object.keys(P)) delete P[k];
          Object.assign(P, { seen: {}, drills: {}, solved: {}, course: {}, trapsSeen: {} }, data);
          save(); progressView();
        } catch (e) { document.getElementById("xmsg").textContent = "That code didn't work. Check that you copied all of it."; }
      };
    };
    let armed = false;
    document.getElementById("xreset").onclick = (e) => {
      if (!armed) { armed = true; e.target.textContent = "Click again to erase everything"; e.target.classList.add("danger"); setTimeout(() => { armed = false; const b = document.getElementById("xreset"); if (b) { b.textContent = "Reset all progress"; b.classList.remove("danger"); } }, 4000); return; }
      for (const k of Object.keys(P)) delete P[k];
      Object.assign(P, { seen: {}, drills: {}, solved: {}, course: {}, trapsSeen: {}, sound: true });
      save(); progressView();
    };
  }

  function overallPct() {
    const { OPS, ALL_PUZZLES, progress } = ctx;
    const cs = courseStats();
    const linesTot = OPS.reduce((a, o) => a + o.leaves.length, 0);
    const linesSeen = OPS.reduce((a, o) => a + progress(o).lines, 0);
    const pz = ALL_PUZZLES.filter((p) => P.solved[p.id]).length;
    const trapsTot = OPS.reduce((a, o) => a + (o.traps || []).length, 0);
    const tr = Object.keys(P.trapsSeen || {}).length;
    return Math.round(cs.pct * 0.3 + (linesSeen / linesTot) * 30 + (pz / ALL_PUZZLES.length) * 25 + (tr / Math.max(1, trapsTot)) * 15);
  }

  function answerFor(id, i) {
    const s = LBY[id].steps[i]; const fen = fenOf(s);
    if (s.a) { const m = new Chess(fen).move(s.a[0]); return [m.from, m.to]; }
    for (const mv of new Chess(fen).moves({ verbose: true })) { const x = new Chess(fen); x.move(mv.san); if (x.isCheckmate()) return [mv.from, mv.to]; }
  }
  return { courseHome, lessonView, progressView, overallPct, courseStats, LESSONS, answerFor };
}
