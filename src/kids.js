// Kids tab: a buddy character guides 5–12 year olds through short levels on a world map.
// Learning design: story + worked example first (say/watch), then practice with mastery (3 in a row),
// hint after the 1st miss, a worked example after the 2nd, and world "boss battles" that mix earlier
// skills (retrieval + interleaving). Rewards are stickers, buddy accessories and stars. No streak pressure.
import { curHash } from "./nav.js";
import { Chess } from "chess.js";
import { Board, playSound, parseSpec, liteReach } from "./board.js";
import { WORLDS, BOSS_EXTRA, ACCESSORIES, FALLBACK_CHARS, START, POSES } from "./kids-data.js";

const $ = (s, r = document) => r.querySelector(s);
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
const CHEERS = ["Yes! You got it!", "Amazing!", "Super move!", "You're a star!", "Woohoo!", "Nailed it!", "Brilliant!"];
const OOPS = ["Oops! Try again.", "Almost! Have another go.", "Not quite. You can do it!", "Hmm, look again!"];
const DAY = 864e5, GAPS = [1, 3, 7, 21]; // spaced review schedule (days)
// default buddy animation for each pose (CSS classes in kids.css)
const POSE_ANIM = { happy: "kpop", cheer: "kjump", trophy: "kjump", think: "kwiggle", sad: "kdroop", grumpy: "kstomp", surprised: "khop", point: "kpop", wave: "kwave", thumbs: "kpop", knight: "khop", oops: "kshake" };
const reduced = () => !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);

export function makeKids(ctx) {
  const { app, header, bindHeader, P, save, esc } = ctx;
  const K = (P.kids = Object.assign({ buddy: null, done: {}, bosses: {}, stickers: [], unlockAll: false, read: false, rev: {} }, P.kids || {}));
  if (!K.rev) K.rev = {};
  for (const id of Object.keys(K.done)) if (!K.rev[id]) K.rev[id] = { n: 0, due: Date.now() }; // levels finished before reviews existed
  if (K.buddy) K.char = K.buddy; // the motivation coach reads P.kids.char
  const progressEv = (kind, meta) => { try { ctx.motivation && ctx.motivation.onProgress && ctx.motivation.onProgress(kind, meta); } catch (e) {} };

  // ---------- characters ----------
  let CHARS = FALLBACK_CHARS.slice();
  const avail = {}; // id -> true | false (sprite loaded?)
  let manifestTried = false;
  const sprite = (id, pose) => `chars/${id}-${pose}.webp`;
  // A character shows up in the picker as soon as its happy sprite loads. Missing ones are re-checked
  // (cache-busted) each time the picker opens, so newly drawn characters appear without a rebuild.
  let probeRound = 0;
  function probe(c, done, retry) {
    if (avail[c.id] === true || (c.id in avail && !retry)) return done && done();
    const im = new Image();
    im.onload = () => { avail[c.id] = true; done && done(); };
    im.onerror = () => { avail[c.id] = false; done && done(); };
    im.src = sprite(c.id, "happy") + (retry ? "?r=" + probeRound : "");
  }
  function loadChars(cb, retry) {
    if (retry) probeRound++;
    const finish = () => { let n = CHARS.length; if (!n) return cb && cb(); CHARS.forEach((c) => probe(c, () => { if (--n === 0 && cb) cb(); }, retry)); };
    if (manifestTried && !retry) return finish();
    manifestTried = true;
    fetch("chars/manifest.json", { cache: "no-cache" }).then((r) => (r.ok ? r.json() : null)).then((m) => {
      if (Array.isArray(m) && m.length) CHARS = m.filter((c) => c && c.id);
    }).catch(() => {}).finally(finish);
  }
  const buddy = () => CHARS.find((c) => c.id === K.buddy) || null;
  const bname = () => (buddy() ? buddy().name : "Buddy");
  const T = (s) => String(s || "").replace(/\{buddy\}/g, bname());

  // ---------- progress helpers ----------
  const ORDER = [];
  for (const w of WORLDS) { for (const l of w.levels) ORDER.push({ type: "lvl", w, l, id: l.id }); ORDER.push({ type: "boss", w, id: "boss-" + w.id }); }
  const isDone = (o) => (o.type === "lvl" ? !!K.done[o.l.id] : !!K.bosses[o.w.id]);
  const isOpen = (o) => { if (K.unlockAll) return true; const i = ORDER.indexOf(o); return i === 0 || isDone(ORDER[i - 1]) || isDone(o); };
  const doneCount = () => Object.keys(K.done).length;
  const totalStars = () => Object.values(K.done).reduce((a, b) => a + b, 0);
  const accessories = () => ACCESSORIES.filter((a) => doneCount() >= a.at);
  const nextUp = () => ORDER.find((o) => !isDone(o) && isOpen(o));
  const LVL = {}; ORDER.forEach((o) => { if (o.type === "lvl") LVL[o.l.id] = o; });
  const dueLevels = () => Object.keys(K.rev).filter((id) => LVL[id] && K.done[id] && K.rev[id].due <= Date.now()).sort((a, b) => K.rev[a].due - K.rev[b].due);
  const drillItems = (l) => { const d = l.steps.find((s) => s.t === "drill"); return d ? d.items : []; };

  // ---------- speech ----------
  function speak(text) {
    try {
      if (!("speechSynthesis" in window)) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace(/<[^>]+>/g, "").replace(/[\u{1F300}-\u{1FAFF}☀-➿]/gu, ""));
      u.rate = 0.95; u.pitch = 1.1; speechSynthesis.speak(u);
    } catch (e) {}
  }
  const canSpeak = typeof window !== "undefined" && "speechSynthesis" in window;

  // ---------- buddy widget ----------
  function buddyHTML(cls = "") {
    const b = buddy();
    const acc = accessories().map((a, i) => `<span class="kacc kacc${i}" title="${esc(a.name)}">${a.icon}</span>`).join("");
    return `<div class="kbuddy ${cls}" id="kbuddy" role="img" aria-label="${esc(bname())}"><div class="kbody" id="kbody">${b ? `<img class="kimg on" alt="" src="${sprite(b.id, "wave")}"><img class="kimg" alt="" aria-hidden="true">` : `<div class="kfallback">♞</div>`}</div>${acc}<div class="kshadow"></div></div>`;
  }
  function bubbleHTML(text, more) {
    return `<div class="kbubble" id="kbubble"><div class="kbtext" id="kbtext">${text}</div>${more ? `<div class="kmore" id="kmore" hidden>${more}</div>` : ""}<div class="kbtools">${more ? `<button class="kchip" id="kmorebtn">🤔 Tell me more</button>` : ""}${canSpeak ? `<button class="kchip" id="kspeak" title="Read aloud">🔊 Read to me</button>` : ""}</div></div>`;
  }
  function bindBubble() {
    const mb = $("#kmorebtn");
    if (mb) mb.onclick = () => { const m = $("#kmore"); m.hidden = !m.hidden; mb.textContent = m.hidden ? "🤔 Tell me more" : "👍 Got it"; if (!m.hidden && K.read) speak(m.textContent); };
    const sp = $("#kspeak");
    if (sp) sp.onclick = () => { const m = $("#kmore"); speak($("#kbtext").textContent + (m && !m.hidden ? ". " + m.textContent : "")); };
  }
  let poseT = null, preloaded = null;
  function preload() {
    const b = buddy(); if (!b || preloaded === b.id) return;
    preloaded = b.id; POSES.forEach((p) => { const im = new Image(); im.src = sprite(b.id, p); });
  }
  const ANIMS = ["kpop", "kjump", "kshake", "kwave", "kdroop", "kwiggle", "khop", "kstomp"];
  // Crossfade to a new pose (two stacked images), then play a short body animation.
  function mood(pose, anim) {
    const body = $("#kbody"); const b = buddy();
    if (!body || !b) return;
    const imgs = body.querySelectorAll("img.kimg"); if (imgs.length < 2) return;
    const cur = body.querySelector("img.kimg.on") || imgs[0], nxt = cur === imgs[0] ? imgs[1] : imgs[0];
    const src = sprite(b.id, pose);
    if (!cur.src.endsWith(src)) {
      nxt.onload = () => { nxt.onload = null; nxt.classList.add("on"); cur.classList.remove("on"); };
      nxt.onerror = () => { nxt.onerror = null; if (!nxt.src.endsWith(sprite(b.id, "happy"))) nxt.src = sprite(b.id, "happy"); };
      nxt.src = src;
    }
    body.classList.remove(...ANIMS);
    void body.offsetWidth;
    body.classList.add(anim || POSE_ANIM[pose] || "kpop");
    clearTimeout(poseT);
  }
  function bindBuddyTap() {
    const el = $("#kbuddy"); if (!el) return;
    el.onclick = () => { const p = pickOne(["cheer", "wave", "thumbs", "knight", "surprised"]); moodFor(p, null, 1400); };
  }
  function moodFor(pose, anim, ms, back = "happy") { mood(pose, anim); poseT = setTimeout(() => mood(back, "kpop"), ms); }
  let seq = 0; // bumps on every new item/view so stale timers do nothing
  const later = (fn, ms) => { const my = seq; return setTimeout(() => { if (my === seq) fn(); }, ms); };
  function say(text, more, pose, anim) {
    const wrap = $("#kcoachtalk"); if (!wrap) return;
    const kb = $("#kbuddy"); if (kb && !kb.onclick) bindBuddyTap();
    wrap.innerHTML = bubbleHTML(T(text), more ? T(more) : "");
    bindBubble();
    if (pose) mood(pose, anim);
    if (K.read) speak(T(text));
  }

  // ---------- confetti ----------
  function confetti(n = 70) {
    if (reduced()) return;
    const box = document.createElement("div"); box.className = "kconfetti";
    const cols = ["#ffc94d", "#3dd6b5", "#ff8a5c", "#6ea8ff", "#c07cff", "#ff5a8a"];
    for (let i = 0; i < n; i++) {
      const s = document.createElement("i");
      s.style.left = Math.random() * 100 + "%"; s.style.background = pickOne(cols);
      s.style.animationDelay = Math.random() * 0.4 + "s"; s.style.animationDuration = 1.6 + Math.random() * 1.2 + "s";
      s.style.setProperty("--dx", (Math.random() * 160 - 80).toFixed(0) + "px");
      s.style.setProperty("--rot", (Math.random() * 720 - 360).toFixed(0) + "deg");
      if (Math.random() < 0.3) s.className = "rd";
      box.appendChild(s);
    }
    document.body.appendChild(box); setTimeout(() => box.remove(), 3200);
  }

  // ---------- views ----------
  function view(h) {
    h = h || curHash().replace(/^#/, "").split("-");
    seq++;
    if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) {}
    const picking = !K.buddy || h[1] === "pick";
    loadChars(() => { if (picking && $("#kpickgrid")) renderPickGrid(); }, picking && manifestTried);
    if (picking) return pickView();
    preload();
    if (h[1] === "review") return reviewView();
    if (h[1] === "lvl") { const o = ORDER.find((x) => x.type === "lvl" && x.l.id === h[2]); if (o) return levelView(o); }
    if (h[1] === "boss") { const o = ORDER.find((x) => x.type === "boss" && x.w.id === h[2]); if (o) return bossView(o); }
    if (h[1] === "stickers") return stickerView();
    return mapView();
  }
  function shell(inner, cls = "") {
    app.innerHTML = header("kids") + `<main class="kw ${cls}">${inner}</main>`;
    bindHeader();
    ctx.setKey(null);
  }

  // ----- buddy picker -----
  let pickFilter = "all";
  function pickView() {
    shell(`<section class="kpick"><h1 class="ktitle">Pick your chess buddy!</h1><p class="ksub">Your buddy will learn with you, cheer for you, and grow as you play.</p>
      <div class="kfilters">${[["all", "Everyone"], ["kid", "Kids"], ["grownup", "Grown-ups"], ["animal", "Animals"], ["plant", "Plants"]].map(([k, l]) => `<button class="kfil ${pickFilter === k ? "on" : ""}" data-f="${k}">${l}</button>`).join("")}</div>
      <div class="kpickgrid" id="kpickgrid"></div>${K.buddy ? `<div class="kcenter"><a class="kbtn" href="#kids">← Back to the map</a></div>` : ""}</section>`);
    document.querySelectorAll(".kfil").forEach((b) => (b.onclick = () => { pickFilter = b.dataset.f; document.querySelectorAll(".kfil").forEach((x) => x.classList.toggle("on", x === b)); renderPickGrid(); }));
    renderPickGrid();
  }
  function renderPickGrid() {
    const g = $("#kpickgrid"); if (!g) return;
    const list = CHARS.filter((c) => avail[c.id] === true && (pickFilter === "all" || c.kind === pickFilter));
    const pending = CHARS.some((c) => !(c.id in avail));
    g.innerHTML = list.map((c, i) => `<button class="kcard ${K.buddy === c.id ? "sel" : ""}" data-id="${c.id}" style="animation-delay:${i * 60}ms"><div class="kcardimg"><img src="${sprite(c.id, "happy")}" alt=""></div><b>${esc(c.name)}</b><span>${esc(c.blurb || "")}</span></button>`).join("") + (list.length ? "" : `<div class="kempty">${pending ? "Loading buddies…" : "No buddies here yet. Try another group!"}</div>`);
    g.querySelectorAll(".kcard").forEach((b) => {
      const img = b.querySelector("img"), id = b.dataset.id;
      b.onmouseenter = () => (img.src = sprite(id, "wave"));
      b.onmouseleave = () => (img.src = sprite(id, "happy"));
      img.onerror = () => (img.src = sprite(id, "happy"));
      b.onclick = () => {
        K.buddy = id; K.char = id; save();
        g.querySelectorAll(".kcard").forEach((x) => x.classList.toggle("sel", x === b));
        img.src = sprite(id, "cheer"); b.classList.add("chosen"); playSound("good"); confetti(40);
        setTimeout(() => { location.hash = "#kids"; }, 900);
      };
    });
  }

  // ----- world map -----
  function mapView() {
    const nu = nextUp(), due = dueLevels();
    const greet = due.length && nu ? `Welcome back! Let's warm up with a <b>quick review</b>, then play <b>${nu.type === "lvl" ? esc(nu.l.name) : esc(nu.w.boss.name)}</b>!` : doneCount() === 0 ? `Hi! I'm ${bname()}. Ready for a chess adventure? Tap the glowing circle to start!` : nu ? `Welcome back! Next up: <b>${nu.type === "lvl" ? esc(nu.l.name) : esc(nu.w.boss.name)}</b>. Let's go!` : `You beat EVERY level! You're a chess champion! 👑`;
    const worldsHTML = WORLDS.map((w, wi) => {
      const items = ORDER.filter((o) => o.w === w);
      const nodes = items.map((o, i) => {
        const open = isOpen(o), done = isDone(o), cur = o === nu;
        const href = !open ? "" : o.type === "lvl" ? `#kids-lvl-${o.l.id}` : `#kids-boss-${w.id}`;
        const st = o.type === "lvl" ? K.done[o.l.id] || 0 : 0;
        const label = o.type === "lvl" ? o.l.name : w.boss.name;
        const face = o.type === "boss" ? `<i class="pc ${w.boss.piece} kbosspc"></i>` : done ? `<span class="kstk">${o.l.sticker}</span>` : `<span class="knum">${i + 1}</span>`;
        return `<${open ? "a" : "div"} class="knode ${o.type} ${done ? "done" : ""} ${open ? "open" : "locked"} ${cur ? "cur" : ""}" ${href ? `href="${href}"` : ""} style="--i:${i}">
          <div class="kdisc">${face}${!open ? `<span class="klock">🔒</span>` : ""}</div>
          <div class="klabel">${esc(label)}</div>${o.type === "lvl" ? `<div class="kst">${[1, 2, 3].map((k) => `<span class="${k <= st ? "on" : ""}">★</span>`).join("")}</div>` : done ? `<div class="kst won">Beaten!</div>` : `<div class="kst boss">Boss battle</div>`}
        </${open ? "a" : "div"}>`;
      }).join("");
      const doneN = items.filter(isDone).length;
      return `<section class="kworld" style="--wc:${w.color}"><div class="kwhead"><span class="kwicon">${w.icon}</span><div><b>World ${wi + 1}: ${esc(w.name)}</b><div class="kwbar"><i style="width:${Math.round((doneN / items.length) * 100)}%"></i></div></div><span class="kwcount">${doneN}/${items.length}</span></div><div class="kpath">${nodes}</div></section>`;
    }).join("");
    const grow = 1 + Math.min(0.12, Object.keys(K.bosses).length * 0.025);
    shell(`<section class="khero">
        <div class="kcoach big" style="--grow:${grow}">${buddyHTML("big")}<div id="kcoachtalk"></div></div>
        <div class="kherostats"><div class="kpill">⭐ <b>${totalStars()}</b> stars</div><div class="kpill">🎟️ <b>${K.stickers.length}</b> stickers</div><div class="kpill">🧸 ${esc(bname())} · level <b>${1 + accessories().length}</b></div>
          <div class="krow"><a class="kbtn pri big" href="${nu ? (nu.type === "lvl" ? "#kids-lvl-" + nu.l.id : "#kids-boss-" + nu.w.id) : "#kids-stickers"}">${nu ? "▶ Play" : "🎉 See stickers"}</a>${due.length ? `<a class="kbtn rev" href="#kids-review">🔁 Quick review <b class="kbadge">${Math.min(4, due.length)}</b></a>` : ""}<a class="kbtn" href="#kids-stickers">🎟️ Sticker book</a><a class="kbtn" href="#kids-pick">🧸 Change buddy</a></div>
        </div></section>
      ${worldsHTML}
      <details class="kgrown"><summary>For grown-ups</summary><p>Each level takes 2–5 minutes: a short story, a worked example, then practice until your child gets 3 in a row. A miss gives a hint; a second miss shows the answer step by step. Boss battles mix skills from the whole world (and a few from earlier worlds). Finished levels come back as a short "quick review" after 1, 3, 7 and 21 days, so nothing is forgotten. Progress is saved on this device.</p>
        <label class="kchk"><input type="checkbox" id="kread" ${K.read ? "checked" : ""}> Read everything aloud automatically</label>
        <label class="kchk"><input type="checkbox" id="kunlock" ${K.unlockAll ? "checked" : ""}> Unlock all levels</label>
        <button class="kbtn small" id="kreset">Reset kids progress</button></details>`, "kmap");
    say(greet, "", "wave", "kwave");
    setTimeout(() => mood("happy", "kpop"), 1800);
    $("#kread").onchange = (e) => { K.read = e.target.checked; save(); };
    $("#kunlock").onchange = (e) => { K.unlockAll = e.target.checked; save(); mapView(); };
    $("#kreset").onclick = () => { if (!$("#kreset").dataset.sure) { $("#kreset").dataset.sure = 1; $("#kreset").textContent = "Tap again to reset everything"; return; } K.done = {}; K.bosses = {}; K.stickers = []; K.rev = {}; save(); mapView(); };
    const cur = document.querySelector(".knode.cur"); if (cur && doneCount() > 0 && !due.length) setTimeout(() => cur.scrollIntoView({ block: "center", behavior: "smooth" }), 300);
  }

  // ----- sticker book -----
  function stickerView() {
    const all = WORLDS.flatMap((w) => w.levels.map((l) => ({ l, w })));
    shell(`<section class="kstickers"><div class="ktop"><a class="kbtn" href="#kids">← Map</a><h1 class="ktitle sm">Sticker book</h1></div>
      <div class="kcoach">${buddyHTML()}<div id="kcoachtalk"></div></div>
      <div class="kbook">${all.map(({ l, w }) => { const got = K.stickers.includes(l.id); return `<div class="ksticker ${got ? "got" : ""}" style="--wc:${w.color}"><span>${got ? l.sticker : "?"}</span><b>${got ? esc(l.name) : "???"}</b></div>`; }).join("")}</div>
      <h2 class="ksec">${esc(bname())}'s accessories</h2><div class="kbook acc">${ACCESSORIES.map((a) => { const got = doneCount() >= a.at; return `<div class="ksticker ${got ? "got" : ""}"><span>${got ? a.icon : "🔒"}</span><b>${got ? esc(a.name) : `Finish ${a.at} levels`}</b></div>`; }).join("")}</div></section>`, "kbookv");
    say(K.stickers.length ? `You have ${K.stickers.length} sticker${K.stickers.length > 1 ? "s" : ""}! Can you collect them all?` : "Finish a level to get your first sticker!", "", K.stickers.length ? "thumbs" : "point");
  }

  // ---------- level player ----------
  let board = null;
  function levelShell(title, icon, color, extra = "") {
    shell(`<div class="kl" style="--wc:${color}">
      <div class="kltop"><a class="kbtn small" href="#kids">← Map</a><div class="kltitle"><span>${icon}</span> ${esc(title)}</div><div class="kdots" id="kdots"></div>${extra}</div>
      <div class="klgrid"><div class="klboard" id="klboard"><div id="kboard"></div></div>
        <div class="klside"><div class="kcoach">${buddyHTML()}<div id="kcoachtalk"></div></div><div class="ktask" id="ktask"></div></div></div>
      <div class="kbar" id="kbar"></div></div>`, "klv");
    board = new Board($("#kboard"), { toggle: false });
    if (board.set3D) board.set3D(false); // kids always get the flat board: simple 2D beats busy 3D for young learners
  }
  function setBar(btns) {
    const bar = $("#kbar"); if (!bar) return;
    bar.innerHTML = btns.map((b) => `<button class="kbtn ${b.cls || ""}" id="${b.id}" ${b.dis ? "disabled" : ""}>${b.l}</button>`).join("");
    btns.forEach((b) => { const el = document.getElementById(b.id); if (el && b.on) el.onclick = b.on; });
    const pri = btns.find((b) => /pri/.test(b.cls || ""));
    ctx.setKey(pri ? (e) => { if (e.key === "Enter") { const el = document.getElementById(pri.id); el && !el.disabled && el.click(); } } : null);
  }
  function showBoard(on) { const b = $("#klboard"); if (b) b.classList.toggle("off", !on); }
  function staticPos(s, extra = {}) {
    if (s.pos != null && !s.fen) { const { map, stars } = parseSpec(s.pos); const marks = Object.assign({}, s.marks || {}); stars.forEach((q) => (marks[q] = "star")); board.set(Object.assign({ lite: map, liteDests: null, fen: START, orient: "w", movable: null, marks, arrows: s.arrows || [], last: null, onSquare: null, onMove: null }, extra)); return true; }
    if (s.fen) { const turn = new Chess(s.fen).turn(); board.set(Object.assign({ fen: s.fen, orient: s.orient || (s.k === "move" || s.k === "pick" || s.k === "tap" ? turn : "w"), movable: null, marks: s.marks || {}, arrows: s.arrows || [], last: null, onSquare: null, onMove: null }, extra)); return true; }
    return false;
  }

  function levelView(o) {
    if (!isOpen(o)) { location.hash = "#kids"; return; }
    const { l, w } = o;
    const steps = l.steps;
    let si = 0, misses = 0;
    levelShell(l.name, l.sticker, w.color);
    const dots = () => { $("#kdots").innerHTML = steps.map((_, i) => `<i class="${i < si ? "d" : i === si ? "c" : ""}"></i>`).join(""); };
    const next = () => { si++; if (si >= steps.length) return finish(); run(); };
    function run() {
      dots(); const s = steps[si]; $("#ktask").innerHTML = "";
      ({ say: stepSay, stars: stepStars, watch: stepWatch, drill: stepDrill })[s.t](s);
    }
    function stepSay(s) {
      showBoard(staticPos(s));
      say(s.say, s.more, s.pose || "point", s.pose === "wave" ? "kwave" : "kpop");
      setBar([{ id: "knext", l: si === steps.length - 1 ? "Finish ▶" : "Next ▶", cls: "pri big", on: next }]);
    }
    function stepStars(s) {
      showBoard(true);
      const base = parseSpec(s.pos);
      const hero0 = Object.keys(base.map).find((k) => base.map[k].color === "w" && base.map[k].type !== "p") || Object.keys(base.map).find((k) => base.map[k].color === "w");
      let map, left, moves, done, hero;
      const targets = () => left.length + Object.values(map).filter((p) => p.color === "b").length;
      const dests = (sq, m) => (sq === hero && !done ? liteReach(sq, m) : []);
      const draw = (anim, got) => { const marks = {}; left.forEach((q) => (marks[q] = "star")); if (got) marks[got] = "got"; board.set({ lite: map, liteDests: dests, fen: START, orient: "w", movable: done ? null : "w", marks, arrows: [], last: anim ? [anim.from, anim.to] : null, anim: anim ? [anim] : null, onSquare: null, onMove }); };
      const reset = () => { map = JSON.parse(JSON.stringify(base.map)); left = base.stars.slice(); moves = 0; done = false; hero = hero0; draw(); task(); bar(); };
      function onMove(from, to) {
        const p = map[from]; const cap = !!map[to]; delete map[from];
        let promo = false; if (p.type === "p" && to[1] === "8") { p.type = "q"; promo = true; }
        map[to] = p; hero = to; moves++;
        const got = left.includes(to); left = left.filter((q) => q !== to);
        playSound(got || cap ? "capture" : "move");
        if (!targets()) done = true;
        draw({ from, to }, got ? to : null);
        if (promo) say("Promotion! Your pawn turned into a QUEEN!", "", "surprised", "kjump");
        else if (got || cap) mood(pickOne(["thumbs", "happy", "cheer"]), "kpop");
        task();
        if (done) {
          const st = moves <= s.par ? 3 : moves <= s.par + 2 ? 2 : 1;
          playSound("good"); confetti(st === 3 ? 60 : 30);
          say(st === 3 ? `PERFECT! Only ${moves} moves!` : `You did it in ${moves} moves! Can you do it in ${s.par}?`, "", st === 3 ? "trophy" : "cheer", "kjump");
        }
        bar();
        return true;
      }
      const task = () => { $("#ktask").innerHTML = `<div class="kgame"><div class="kgstat"><span>Moves <b>${moves}</b></span><span>Best <b>${s.par}</b></span><span>Left <b>${targets()}</b> ★</span></div><div class="ktip">Drag the piece, or tap it and then tap a square.</div></div>`; };
      const bar = () => setBar(done ? [{ id: "kagain", l: "↺ Again", on: reset }, { id: "knext", l: "Next ▶", cls: "pri big", on: next }] : [{ id: "kreset", l: "↺ Start over", on: reset }, { id: "kskip", l: "Skip ▶", cls: "ghost", on: next }]);
      say(s.say, s.more, "point");
      reset();
    }
    function stepWatch(s) {
      showBoard(true);
      const c = new Chess(s.fen); const moves = [];
      for (const m of s.moves) moves.push(c.move(m));
      let k = 0;
      const show = (anim) => {
        const pos = new Chess(s.fen); for (let i = 0; i < k; i++) pos.move(moves[i].san);
        const m = moves[k - 1];
        const anims = m ? (/^O-O/.test(m.san) ? [{ from: m.from, to: m.to }, m.san === "O-O-O" ? { from: "a" + m.from[1], to: "d" + m.from[1] } : { from: "h" + m.from[1], to: "f" + m.from[1] }] : [{ from: m.from, to: m.to }]) : null;
        const marks = {}; if (pos.isCheckmate()) for (const row of pos.board()) for (const p of row) if (p && p.type === "k" && p.color === pos.turn()) marks[p.square] = "mated";
        board.set({ fen: pos.fen(), orient: s.orient || new Chess(s.fen).turn(), movable: null, marks, arrows: k < moves.length ? [{ from: moves[k].from, to: moves[k].to, color: "b", op: 0.45 }] : [], last: m ? [m.from, m.to] : null, anim: anim ? anims : null, onSquare: null, onMove: null });
        if (anim && m) playSound(m.captured ? "capture" : "move");
        if (k === 0) say(s.say, s.more, s.pose || "point");
        else { const mate = pos.isCheckmate(); say(`<b class="kmv">${m.san}</b> ${s.notes[k - 1]}`, "", mate ? "surprised" : k % 2 ? "point" : "think", mate ? "kjump" : "kpop"); }
        $("#ktask").innerHTML = `<div class="kwatch">${moves.map((mm, i) => `<span class="${i < k ? "d" : i === k ? "c" : ""}">${mm.san}</span>`).join("")}</div>`;
        setBar(k < moves.length
          ? [k > 0 ? { id: "kback", l: "◀ Back", on: () => { k--; show(false); } } : null, { id: "kplay", l: k === 0 ? "▶ Watch" : "Next move ▶", cls: "pri big", on: () => { k++; show(true); } }].filter(Boolean)
          : [{ id: "kreplay", l: "↺ Watch again", on: () => { k = 0; show(false); } }, { id: "knext", l: "Next ▶", cls: "pri big", on: next }]);
      };
      show(false);
    }
    function stepDrill(s) {
      const rule = steps.find((x) => x.t === "say" && x.more);
      runDrill(s.items, s.need || 3, s.say, (m) => { misses += m; next(); }, s.more || (rule ? rule.more : ""));
    }
    function finish() {
      const st = misses <= 1 ? 3 : misses <= 3 ? 2 : 1;
      const first = !K.done[l.id];
      K.done[l.id] = Math.max(K.done[l.id] || 0, st);
      if (!K.stickers.includes(l.id)) K.stickers.push(l.id);
      if (first || !K.rev[l.id]) K.rev[l.id] = { n: 0, due: Date.now() + GAPS[0] * DAY };
      save();
      progressEv("kids", { key: l.id, stars: st, first });
      const newAcc = ACCESSORIES.find((a) => a.at === doneCount() && first);
      $("#kdots").innerHTML = steps.map(() => `<i class="d"></i>`).join("");
      showBoard(false);
      $("#ktask").innerHTML = `<div class="kwin"><div class="kwinstk">${l.sticker}</div><div class="kwinst">${[1, 2, 3].map((k) => `<span class="${k <= st ? "on" : ""}" style="animation-delay:${0.3 + k * 0.25}s">★</span>`).join("")}</div><b>${esc(l.name)} complete!</b><span>You earned the <b>${esc(l.name)}</b> sticker.</span>${newAcc ? `<div class="knewacc">${newAcc.icon} ${esc(bname())} got a new <b>${esc(newAcc.name)}</b>!</div>` : ""}</div>`;
      say(st === 3 ? "WOW! Three stars! You're amazing!" : "You did it! I'm so proud of you!", "", "trophy", "kjump");
      playSound("good"); confetti(90);
      const nu = nextUp();
      setBar([{ id: "kmap", l: "🗺️ Map", on: () => (location.hash = "#kids") }, nu ? { id: "knext", l: nu.type === "boss" ? "⚔️ Boss battle!" : "Next level ▶", cls: "pri big", on: () => (location.hash = nu.type === "lvl" ? "#kids-lvl-" + nu.l.id : "#kids-boss-" + nu.w.id) } : null].filter(Boolean));
    }
    run();
  }

  // ---------- practice items (shared by drills and bosses) ----------
  // renderItem(item, cb) where cb({ ok, final }): final=true when the item is finished (solved or shown).
  function renderItem(it, opts, cb0) {
    seq++;
    const dbg = (window.__kidsDbg = { it, done: false }); // read by the automated UI tests
    const cb = (r) => { if (r.final) dbg.done = true; cb0(r); };
    const kl = $(".kl"); if (kl) kl.classList.toggle("kpickmode", it.k === "pick" || it.k === "oops");
    const tries = { n: 0 };
    const twoWay = (it.k === "pick" && it.o.length <= 2) || it.k === "oops";
    const maxTries = twoWay ? 1 : opts.maxTries || 2; // with only 2 choices, a miss goes straight to the worked answer
    const T2 = $("#ktask");
    const finishWrong = (show) => { show(); cb({ final: true, solved: false }); };
    const oops = (hintText) => { playSound("bad"); board && board.el && board.shake && board.shake(); mood(pickOne(["oops", "surprised"]), "kshake"); };
    if (it.k === "oops") {
      showBoard(true);
      const turn = new Chess(it.fen).turn();
      const mv = { bad: new Chess(it.fen).move(it.bad), good: new Chess(it.fen).move(it.good) };
      const opts2 = Math.random() < 0.5 ? [["b", "good"], ["o", "bad"]] : [["b", "bad"], ["o", "good"]];
      it._safe = opts2.find((x) => x[1] === "good")[0] === "b" ? "blue" : "orange";
      const arrows = opts2.map(([c, k]) => ({ from: mv[k].from, to: mv[k].to, color: c, op: 0.85 }));
      board.set({ fen: it.fen, orient: turn, movable: null, marks: {}, arrows, last: null, onSquare: null, onMove: null });
      T2.insertAdjacentHTML("beforeend", `<div class="kq">One arrow is a SAFE move. One is an OOPS! Which one is safe?</div><div class="ktip">You're <b>${turn === "w" ? "White" : "Black"}</b>.</div><div class="kopts two">${opts2.map(([c, k]) => `<button class="kopt karw" data-k="${k}"><span class="kdot ${c}"></span>${c === "b" ? "Blue" : "Orange"} arrow</button>`).join("")}</div>`);
      const btns = T2.querySelectorAll(".kopt");
      // play the oops move and its bite on the board (worked example of WHY it's a mistake)
      const bite = () => {
        const c = new Chess(it.fen); const line = [it.bad].concat(it.bite); let k = 0;
        const stepB = () => {
          if (k >= line.length) return;
          const m = c.move(line[k++]);
          const marks = { [m.to]: k === 1 ? "bad" : "hint" };
          if (c.isCheckmate()) for (const row of c.board()) for (const p of row) if (p && p.type === "k" && p.color === c.turn()) marks[p.square] = "mated";
          board.set({ fen: c.fen(), orient: turn, movable: null, marks, arrows: [], last: [m.from, m.to], anim: [{ from: m.from, to: m.to }], onSquare: null, onMove: null });
          playSound(m.captured ? "capture" : "move");
          later(stepB, 1100);
        };
        later(stepB, 700);
      };
      btns.forEach((b) => (b.onclick = () => {
        if (b.disabled) return;
        const ok = b.dataset.k === "good";
        btns.forEach((x) => { x.disabled = true; if (x.dataset.k === "good") x.classList.add("right"); });
        if (!ok) { b.classList.add("wrong"); oops(); }
        bite();
        cb(ok ? { final: true, solved: true, firstTry: true } : { final: true, solved: false });
      }));
      return;
    }
    if (it.k === "pick") {
      const hasBoard = staticPos(it);
      showBoard(hasBoard);
      const short = it.o.every((x) => String(x).length <= 12);
      T2.insertAdjacentHTML("beforeend", `<div class="kq">${esc(it.q)}</div><div class="kopts ${it.o.length > 3 ? "four" : ""} ${hasBoard ? "" : "big"} ${short && it.o.length <= 4 ? "short" : ""}">${it.o.map((x, k) => `<button class="kopt" data-k="${k}"><span>${"ABCD"[k]}</span>${esc(x)}</button>`).join("")}</div>`);
      const btns = T2.querySelectorAll(".kopt");
      btns.forEach((b) => (b.onclick = () => {
        const k = +b.dataset.k; if (b.disabled) return;
        if (k === it.a) {
          b.classList.add("right"); btns.forEach((x) => (x.disabled = true));
          cb({ final: true, solved: true, firstTry: tries.n === 0 });
        } else {
          tries.n++; b.classList.add("wrong"); b.disabled = true; oops();
          if (tries.n >= maxTries) finishWrong(() => { T2.querySelector(`.kopt[data-k="${it.a}"]`).classList.add("right"); btns.forEach((x) => (x.disabled = true)); });
          else cb({ final: false });
        }
      }));
      return;
    }
    if (it.k === "tap") {
      showBoard(true);
      let answers = it.a;
      if (it.reach) { const { map } = parseSpec(it.pos); answers = liteReach(it.reach, map); }
      it._answers = answers;
      const base = () => { const m = Object.assign({}, it.marks || {}); if (it.reach) m[it.reach] = "hl"; return m; };
      const draw = (marks, done) => staticPos(it, { marks: Object.assign(base(), marks || {}), onSquare: done ? null : tap });
      T2.insertAdjacentHTML("beforeend", `<div class="kq">${esc(it.q)}</div><div class="ktip">Tap a square on the board.</div>`);
      let over = false;
      function tap(sq) {
        if (over) return;
        if (answers.includes(sq)) { over = true; draw({ [sq]: "good" }, true); cb({ final: true, solved: true, firstTry: tries.n === 0 }); }
        else {
          tries.n++; oops(); draw({ [sq]: "bad" });
          if (tries.n < maxTries) later(() => { if (!over) draw(); }, 900);
          if (tries.n >= maxTries) { over = true; finishWrong(() => { const m = {}; answers.forEach((a) => (m[a] = "good")); m[sq] = "bad"; draw(m, true); }); }
          else cb({ final: false });
        }
      }
      draw();
      return;
    }
    if (it.k === "move") {
      showBoard(true);
      const fen = it.fen, turn = new Chess(fen).turn();
      const good = (san) => { const c = new Chess(fen); const m = c.move(san); return it.goal === "mate" ? c.isCheckmate() : it.goal === "check" ? c.inCheck() : (it.a || []).some((a) => { const d = new Chess(fen); const am = d.move(a); return am.from === m.from && am.to === m.to; }); };
      const solutions = new Chess(fen).moves({ verbose: true }).filter((m) => good(m.san));
      let over = false;
      const draw = (extra) => board.set(Object.assign({ fen, orient: turn, movable: over ? null : turn, marks: {}, arrows: [], last: null, onSquare: null, onMove }, extra || {}));
      T2.insertAdjacentHTML("beforeend", `<div class="kq">${esc(it.q)}</div><div class="ktip">You're <b>${turn === "w" ? "White" : "Black"}</b>. Drag a piece, or tap it and then tap a square.</div>`);
      function onMove(from, to) {
        if (over) return false;
        const c = new Chess(fen); let m;
        try { m = c.move({ from, to, promotion: "q" }); } catch (e) { return false; }
        const ok = good(m.san);
        const marks = { [to]: ok ? "good" : "bad" };
        if (c.isCheckmate()) for (const row of c.board()) for (const p of row) if (p && p.type === "k" && p.color === c.turn()) marks[p.square] = "mated";
        board.set({ fen: c.fen(), orient: turn, movable: null, marks, arrows: [], last: [m.from, m.to], anim: [{ from, to }], onSquare: null, onMove: null });
        playSound(m.captured ? "capture" : "move");
        if (ok) { over = true; cb({ final: true, solved: true, firstTry: tries.n === 0, san: m.san }); }
        else {
          tries.n++; oops();
          if (tries.n >= maxTries) {
            over = true;
            later(() => finishWrong(() => {
              const sol = solutions[0];
              if (!sol) return draw();
              const after = new Chess(fen); after.move(sol.san);
              board.set({ fen: fen, orient: turn, movable: null, marks: { [sol.from]: "hint" }, arrows: [{ from: sol.from, to: sol.to, color: "g" }], last: null, onSquare: null, onMove: null });
              later(() => { const mk = { [sol.to]: "good" }; if (after.isCheckmate()) for (const row of after.board()) for (const p of row) if (p && p.type === "k" && p.color === after.turn()) mk[p.square] = "mated"; board.set({ fen: after.fen(), orient: turn, movable: null, marks: mk, arrows: [], last: [sol.from, sol.to], anim: [{ from: sol.from, to: sol.to }], onSquare: null, onMove: null }); playSound(sol.captured ? "capture" : "move"); }, 900);
              const st = $("#kshowsan"); if (st) st.textContent = sol.san;
            }), 650);
          } else { later(() => { if (!over) draw({ marks: it._hintMarks ? it._hintMarks() : {} }); }, 700); cb({ final: false }); }
        }
        return true;
      }
      it._solutions = solutions;
      it._hintMarks = () => { const m = {}; solutions.forEach((s) => (m[s.from] = "hint")); return m; };
      it._redraw = (extra) => draw(extra);
      draw();
    }
  }
  function hintFor(it) {
    if (it.hint) return it.hint;
    if (it.k === "oops") return "Ask: after this move, what can the other player grab or attack?";
    if (it.k === "move") return it.goal === "mate" ? "Look for a check that leaves the king NO safe square." : it.goal === "check" ? "Which piece can point straight at the king?" : "I lit up the piece to move!";
    if (it.k === "tap" && it.reach) return "Think about how this piece moves. Try a square along its path.";
    return "Read it again slowly. You've got this!";
  }
  function showAnswerText(it) {
    if (it.k === "pick") return `The answer is <b>${esc(it.o[it.a])}</b>.`;
    if (it.k === "tap") return `Here are the right squares, lit up in green.`;
    if (it.k === "oops") return `The safe move was the <b>${it._safe}</b> arrow. Watch how the oops bites:`;
    return `Watch: <b id="kshowsan">${it._solutions && it._solutions[0] ? it._solutions[0].san : ""}</b>`;
  }

  // ----- mastery drill: need N correct in a row -----
  function runDrill(items, need, intro, done, more) {
    let streak = 0, misses = 0, order = [items[0]].concat(shuffle(items.slice(1))), idx = 0, first = true;
    const streakHTML = () => `<div class="kstreak"><span class="kstl">${streak >= need ? "Mastered!" : "Get " + need + " in a row"}</span>${Array.from({ length: need }, (_, i) => `<i class="${i < streak ? "on" : ""}">${i < streak ? "★" : ""}</i>`).join("")}</div>`;
    function nextItem() {
      const it = order[idx % order.length]; idx++;
      if (idx % order.length === 0) order = shuffle(items);
      const T2 = $("#ktask"); T2.innerHTML = streakHTML();
      if (first) { say(intro || "Let's practice!", more || "", "point"); first = false; } else say(pickOne(["Here's another one!", "Try this one!", "Next challenge!", "Ready? Go!"]), more || "", "think");
      setBar(it.k === "oops" || (it.k === "pick" && it.o.length <= 2) ? [] : [{ id: "khint", l: "💡 Hint", cls: "ghost", on: () => { say(hintFor(it), "", "think"); if (it._hintMarks && it._redraw) it._redraw({ marks: it._hintMarks() }); } }]);
      renderItem(it, { maxTries: 2 }, (r) => {
        const sk = () => { const el = $("#ktask .kstreak"); if (el) el.outerHTML = streakHTML(); };
        if (!r.final) {
          misses++; streak = 0; sk();
          say(pickOne(OOPS) + " " + hintFor(it), "", "oops", "kshake");
          return;
        }
        if (r.solved && r.firstTry) {
          streak++; playSound("good"); sk();
          if (streak >= need) {
            confetti(70);
            say(`${need} in a row! You MASTERED it!${it.why ? " " + esc(it.why) : ""}`, "", "trophy", "kjump");
            setBar([{ id: "knext", l: "Next ▶", cls: "pri big", on: () => done(misses) }]);
          } else {
            say(pickOne(CHEERS) + (it.why ? ` ${esc(it.why)}` : ""), "", pickOne(["cheer", "thumbs", "knight"]), "kjump");
            setBar([{ id: "knext", l: "Next ▶", cls: "pri big", on: nextItem }]);
          }
          return;
        }
        streak = 0; sk();
        if (r.solved) { playSound("good"); say(`Yes, that's it! Now let's get ${need} in a row.${it.why ? " " + esc(it.why) : ""}`, "", "happy", "kpop"); }
        else { misses++; say(`Let me show you. ${showAnswerText(it)}${it.why ? " " + esc(it.why) : ""}`, "", "point", "kpop"); }
        setBar([{ id: "knext", l: "Next ▶", cls: "pri big", on: nextItem }]);
      });
    }
    nextItem();
  }

  // ---------- boss battle ----------
  function bossView(o) {
    if (!isOpen(o)) { location.hash = "#kids"; return; }
    const w = o.w, B = w.boss;
    // one item from every level in this world + boss extras + up to 2 items from earlier worlds (interleaved retrieval)
    const earlier = shuffle(WORLDS.slice(0, WORLDS.indexOf(w)).flatMap((ww) => ww.levels.map((l) => drillItems(l)).filter((x) => x.length).map((x) => pickOne(x)))).slice(0, 2);
    const pool = shuffle((BOSS_EXTRA[w.id] || []).concat(w.levels.map((l) => drillItems(l)).filter((x) => x.length).map((x) => pickOne(x)), earlier));
    let hp = B.hp, hearts = 3, qi = 0;
    levelShell(B.name, "⚔️", w.color, `<div class="khearts" id="khearts"></div>`);
    $("#klboard").insertAdjacentHTML("afterbegin", `<div class="kboss" id="kboss"><div class="kbossbody"><i class="pc ${B.piece}"></i><span class="keyes"><b></b><b></b></span><span class="kbrows"></span></div><div class="kbosshp" id="kbosshp"></div><div class="kbossname">${esc(B.name)}</div></div>`);
    const drawHP = () => {
      $("#kbosshp").innerHTML = Array.from({ length: B.hp }, (_, i) => `<i class="${i < hp ? "on" : ""}">♥</i>`).join("");
      $("#khearts").innerHTML = `<span class="kyou">You</span>` + Array.from({ length: 3 }, (_, i) => `<i class="${i < hearts ? "on" : ""}">❤️</i>`).join("");
      $("#kdots").innerHTML = "";
    };
    const hitBoss = () => { const b = $("#kboss"); b.classList.remove("hit"); void b.offsetWidth; b.classList.add("hit"); };
    const taunt = () => { const b = $("#kboss"); b.classList.remove("taunt"); void b.offsetWidth; b.classList.add("taunt"); };
    function ask() {
      drawHP();
      const it = pool[qi % pool.length]; qi++;
      $("#ktask").innerHTML = "";
      say(qi === 1 ? `${B.say} Each right answer is a hit!` : pickOne(["Again! Hit him with this one!", "He's wobbling! Keep going!", "You're doing great! Next!", "Show him what you know!"]), "", qi === 1 ? "knight" : "think");
      setBar([]);
      renderItem(it, { maxTries: 1 }, (r) => {
        if (r.final && r.solved && r.firstTry) {
          hp--; hitBoss(); playSound("capture"); drawHP();
          if (hp <= 0) return win();
          say(pickOne(["POW! Great hit!", "BAM! Right on!", "Boom! He felt that!"]) + (it.why ? " " + esc(it.why) : ""), "", pickOne(["cheer", "knight", "thumbs"]), "kjump");
          setBar([{ id: "knext", l: "Next ▶", cls: "pri big", on: ask }]);
        } else {
          hearts--; taunt(); drawHP();
          if (hearts <= 0) return lose();
          say(`He blocked that one! ${showAnswerText(it)}${it.why ? " " + esc(it.why) : ""}`, "", "oops", "kshake");
          setBar([{ id: "knext", l: "Keep fighting ▶", cls: "pri big", on: ask }]);
        }
      });
    }
    function win() {
      const first = !K.bosses[w.id];
      K.bosses[w.id] = true; save();
      progressEv("kids", { key: "boss-" + w.id, first });
      $("#kboss").classList.add("ko");
      showBoard(false);
      $("#ktask").innerHTML = `<div class="kwin"><div class="kwinstk">🏆</div><b>You beat ${esc(B.name)}!</b><span>World ${WORLDS.indexOf(w) + 1} complete. ${WORLDS[WORLDS.indexOf(w) + 1] ? `<b>${esc(WORLDS[WORLDS.indexOf(w) + 1].name)}</b> is now open!` : "You're the chess champion!"}</span></div>`;
      say("YOU WON! That was AMAZING!", "", "trophy", "kjump"); playSound("good"); confetti(120);
      const nu = nextUp();
      setBar([{ id: "kmap", l: "🗺️ Map", cls: nu ? "" : "pri big", on: () => (location.hash = "#kids") }, nu ? { id: "knext", l: "Next world ▶", cls: "pri big", on: () => (location.hash = nu.type === "lvl" ? "#kids-lvl-" + nu.l.id : "#kids-boss-" + nu.w.id) } : null].filter(Boolean));
    }
    function lose() {
      showBoard(false);
      $("#ktask").innerHTML = `<div class="kwin lose"><div class="kwinstk">💪</div><b>${esc(B.name)} wins this time…</b><span>Every champion loses sometimes. You hit him ${B.hp - hp} time${B.hp - hp === 1 ? "" : "s"}! Let's try again.</span></div>`;
      say("That's okay! We learn from every battle. Ready for a rematch?", "", "sad", "kdroop");
      setTimeout(() => mood("happy", "kpop"), 2200);
      setBar([{ id: "kmap", l: "🗺️ Map", on: () => (location.hash = "#kids") }, { id: "kagain", l: "⚔️ Rematch!", cls: "pri big", on: () => bossView(o) }]);
    }
    ask();
  }

  // ---------- quick review (spaced retrieval of finished levels) ----------
  function reviewView() {
    const ids = dueLevels().slice(0, 4);
    if (!ids.length) { location.hash = "#kids"; return; }
    const items = shuffle(ids.flatMap((id) => shuffle(drillItems(LVL[id].l)).slice(0, ids.length > 2 ? 1 : 2).map((it) => ({ it, id }))));
    const missed = {}; let qi = 0, right = 0;
    levelShell("Quick review", "🔁", "#6ea8ff");
    function ask() {
      const dots = $("#kdots"); if (dots) dots.innerHTML = items.map((_, i) => `<i class="${i < qi ? "d" : i === qi ? "c" : ""}"></i>`).join("");
      if (qi >= items.length) return done();
      const { it, id } = items[qi];
      $("#ktask").innerHTML = `<div class="krevfrom">From: <b>${LVL[id].l.sticker} ${esc(LVL[id].l.name)}</b></div>`;
      say(qi === 0 ? "Remember these? Let's see what you know!" : pickOne(["Next one!", "Try this one!", "You're doing great!"]), "", qi === 0 ? "wave" : "think");
      setBar(it.k === "oops" || (it.k === "pick" && it.o.length <= 2) ? [] : [{ id: "khint", l: "💡 Hint", cls: "ghost", on: () => { say(hintFor(it), "", "think"); if (it._hintMarks && it._redraw) it._redraw({ marks: it._hintMarks() }); } }]);
      renderItem(it, { maxTries: 2 }, (r) => {
        if (!r.final) { missed[id] = true; say(pickOne(OOPS) + " " + hintFor(it), "", "oops", "kshake"); return; }
        if (r.solved && r.firstTry) { right++; playSound("good"); say(pickOne(CHEERS) + (it.why ? " " + esc(it.why) : ""), "", pickOne(["cheer", "thumbs", "happy"])); }
        else if (r.solved) { missed[id] = true; playSound("good"); say("Yes, that's it!" + (it.why ? " " + esc(it.why) : ""), "", "happy"); }
        else { missed[id] = true; say(`Let me show you. ${showAnswerText(it)}${it.why ? " " + esc(it.why) : ""}`, "", "point"); }
        qi++;
        setBar([{ id: "knext", l: qi >= items.length ? "Finish ▶" : "Next ▶", cls: "pri big", on: ask }]);
      });
    }
    function done() {
      for (const id of ids) { const r = K.rev[id] || { n: 0 }; r.n = missed[id] ? 0 : r.n + 1; r.due = Date.now() + GAPS[Math.min(r.n, GAPS.length - 1)] * DAY; K.rev[id] = r; }
      save();
      progressEv("kids", { key: "review", right, of: items.length });
      showBoard(false);
      $("#ktask").innerHTML = `<div class="kwin"><div class="kwinstk">🧠</div><b>Review done!</b><span>You got <b>${right}</b> of <b>${items.length}</b> right on the first try.</span></div>`;
      say(right === items.length ? "You remembered EVERYTHING! Your brain is super strong!" : "Great remembering! Practice makes your brain stronger.", "", right === items.length ? "trophy" : "thumbs");
      playSound("good"); confetti(50);
      const nu = nextUp();
      setBar([{ id: "kmap", l: "🗺️ Map", on: () => (location.hash = "#kids") }, nu ? { id: "knext", l: nu.type === "boss" ? "⚔️ Boss battle!" : "Next level ▶", cls: "pri big", on: () => (location.hash = nu.type === "lvl" ? "#kids-lvl-" + nu.l.id : "#kids-boss-" + nu.w.id) } : null].filter(Boolean));
    }
    ask();
  }

  // Daily-plan provider for the motivation layer (only once a child has started the Kids tab).
  function planItems() {
    if (!K.buddy) return [];
    const out = [], due = dueLevels(), nu = nextUp();
    if (due.length) out.push({ id: "kids-review", kind: "review", icon: "🔁", title: `Kids: quick review (${Math.min(4, due.length)} level${due.length > 1 ? "s" : ""})`, sub: "A few questions from levels already finished.", href: "#kids-review", mins: 3, need: { k: "kids:review", n: 1 }, why: "Spaced review" });
    if (nu && nu.type === "lvl") out.push({ id: "kids-" + nu.l.id, kind: "new", icon: nu.l.sticker, title: `Kids level: ${nu.l.name}`, sub: `A short story, a worked example, then 3 in a row.`, href: "#kids-lvl-" + nu.l.id, mins: nu.l.time || 4, need: { k: "kids:" + nu.l.id, n: 1 }, why: "One new idea" });
    if (nu && nu.type === "boss") out.push({ id: "kids-boss-" + nu.w.id, kind: "game", icon: "⚔️", title: `Kids boss battle: ${nu.w.boss.name}`, sub: `Mixes every skill from ${nu.w.name}.`, href: "#kids-boss-" + nu.w.id, mins: 4, need: { k: "kids:boss-" + nu.w.id, n: 1 }, why: "Mixed practice" });
    return out;
  }

  function stats() { return { levels: doneCount(), levelsTotal: ORDER.filter((o) => o.type === "lvl").length, stars: totalStars(), stickers: K.stickers.length, bosses: Object.keys(K.bosses).length }; }
  return { view, stats, planItems };
}
