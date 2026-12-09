// Motivation & learning layer (owned by the motivation agent).
// Daily interleaved plan (spaced reviews + one new thing + one playful game), gentle streaks with freezes,
// learning-based XP/levels (exploring capped), badges, weekly recap, short celebrations, and a
// "How this app teaches" page. Routes: #plan, #plan-week (recap), #plan-how.
// API: makeMotivation(ctx) → { view, stats, chip, award, onProgress, plan }
// Other modules may expose planItems({goal, focus, weak}) → [{ id, kind:'review'|'new'|'game', icon, title, sub, href, mins, need:{k,n}, why }]
// and call ctx.motivation.onProgress(k, meta) / award(k, xp, meta) when the learner does one unit of that activity.
import { curHash } from "./nav.js";
import { LESSONS } from "./course-data.js";

const GOALS = { 5: 30, 10: 60, 15: 100 }; // minutes → daily XP target
// Default XP per unit of *learning*. Exploring (line/newop) shares a daily cap so it can't out-earn retrieval practice.
const XP = { solve: 8, firstTry: 12, review: 8, drill: 10, lesson: 25, line: 2, newop: 5, mastery: 10, masteryLevel: 30, game: 15, kids: 10, train: 12, quiz: 6, kidsBuddy: 0 };
const KEY_XP = { "train:game": 15 }; // per-key overrides (kind:key)
const EXPLORE_XP_CAP = 30;
const AWARD_CAP = 60; // no single event can dump a pile of XP
// Event kinds used by the other modules → canonical counter used by plans, recaps and XP defaults.
const GROUP = {
  puzzle: "mastery", skills: "mastery", mastery: "mastery", levelup: "masteryLevel", masteryLevel: "masteryLevel",
  kids: "kids", "kids-level": "kids", "kids-boss": "kids", "kids-buddy": "kidsBuddy",
  game: "game", "train-game": "game", train: "train", "train-endgame": "train", "train-review": "train", "train-coords": "train", "train-vision": "train",
};
const groupOf = (k) => GROUP[k] || k;
const PAIR_MS = 2500; // award() + onProgress() for the same action within this window count once

// Coaches with a full sprite set in public/chars (add ids here when more art lands).
const COACH_IDS = [["zuri", "Zuri"], ["kai", "Kai"], ["rosa", "Professor Rosa"], ["ollie", "Ollie"], ["moss", "Moss"]];
const TITLES = ["Pawn", "Pawn", "Knight", "Knight", "Bishop", "Bishop", "Rook", "Rook", "Queen", "Queen", "King", "Master", "Grandmaster"];
const SKILL_TO_CONCEPT = { hang: "hangingPiece", threat: "defensiveMove", tactic: "fork", mate: "mateIn2", kingsafety: "exposedKing", endgame: "pawnEndgame", plan: "quietMove" };
const SKILL_NAMES = { hang: "Hanging pieces", threat: "Spotting threats", tactic: "Missed tactics", mate: "Checkmate patterns", kingsafety: "King safety", endgame: "Endgames", conversion: "Converting advantages", plan: "Planning" };

const pad = (n) => String(n).padStart(2, "0");
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = (k, n) => { const [y, m, d] = k.split("-").map(Number); return dayKey(new Date(y, m - 1, d + n)); };
const daysBetween = (a, b) => { const [y1, m1, d1] = a.split("-").map(Number); const [y2, m2, d2] = b.split("-").map(Number); return Math.round((new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)) / 864e5); };
const reducedMotion = () => typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function levelOf(xp) {
  let n = 1, need = 60, rest = xp;
  while (rest >= need) { rest -= need; n++; need = Math.round(need * 1.15 + 20); }
  return { n, into: rest, need, title: TITLES[Math.min(TITLES.length - 1, n - 1)] };
}

const PRINCIPLES = [
  { icon: "🧠", t: "Remembering beats re-reading", d: "Lessons end with questions. Practice makes you play moves from memory. Puzzles never show the answer first. Pulling an idea out of your head makes it stick far better than reading it again.", src: [["Agarwal et al. 2021, review of classroom retrieval practice", "https://link.springer.com/10.1007/s10648-021-09595-9"], ["Donoghue & Hattie 2021, meta-analysis of 10 study techniques", "https://www.doi.org/10.3389/feduc.2021.581216"]] },
  { icon: "📅", t: "Short sessions, spread out", d: "Reviews come back after a gap that grows each time you get it right (about 1, 3, 7, then 21 days). Spread-out practice works much better than cramming.", src: [["Latimier et al. 2021, spaced vs. massed retrieval (g = 0.74)", "https://link.springer.com/10.1007/s10648-020-09572-8"]] },
  { icon: "🔀", t: "Mix it up (once you know the basics)", d: "Today's plan mixes a review, something new and a game. Mixing makes you work out which idea fits the position, like in a real game. Brand-new ideas get practiced on their own first, because mixing too early can backfire.", src: [["Brunmair & Richter 2019, interleaving meta-analysis (g = 0.42, varies a lot)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10950551"]] },
  { icon: "👣", t: "Show first, then fade the help", d: "New ideas start as examples with arrows and explanations. Hints shrink as you improve. Step-by-step examples help beginners most but slow down experts, so the help fades.", src: [["Worked-example effect", "https://en.wikipedia.org/wiki/Worked-example_effect"], ["Kalyuga 2007, expertise reversal", "https://www.uky.edu/~gmswan3/EDC608/Kalyuga2007_Article_ExpertiseReversalEffectAndItsI.pdf"]] },
  { icon: "🎯", t: "Master a pattern before moving on", d: "Each tactic has levels, from a few pieces up to crowded boards. You move up after steady success, not one lucky solve. Old patterns come back for review so they don't fade.", src: [["Mastery learning", "https://en.wikipedia.com/wiki/Mastery_learning"], ["Matayoshi et al., mastery thresholds and forgetting (ALEKS)", "https://jedm.educationaldatamining.org/index.php/JEDM/article/download/900/254"]] },
  { icon: "♟️", t: "Strong players think in patterns", d: "Masters recognize thousands of piece patterns at a glance. So practice here is sorted by pattern (pins, forks, back-rank mates). Each one shows up in many different positions, so you learn the idea, not one position.", src: [["Gobet & Campitelli, practice and chunking in chess", "https://core.ac.uk/download/334073.pdf"], ["Steps Method (Royal Dutch Chess Federation)", "https://lichess.org/@/HanSchut/blog/the-steps-method-for-learning-and-teaching-chess/L74I4Ihq"]] },
  { icon: "🧑‍🏫", t: "A friendly coach helps", d: "Coach characters help learners stay motivated and learn more, especially kids. Our coaches react to your moves and point at what matters, without cluttering the board while you think.", src: [["Schroeder et al., pedagogical agents in K-12 (g = 0.42 learning, 0.48 motivation)", "https://par.nsf.gov/servlets/purl/10591742"], ["Castro-Alonso et al. 2021, agent design meta-analysis", "https://repub.eur.nl/pub/133141"]] },
  { icon: "💛", t: "Rewards for learning, never guilt", d: "XP comes from first-try solves, reviews and skill level-ups, not from clicking around (exploring is capped each day). Streaks have freeze days, and you can hide the streak. Pressure rewards can crowd out the fun of getting better, and that fun is what keeps people playing.", src: [["When gamification spoils learning (Duolingo case study)", "https://ar5iv.labs.arxiv.org/html/2203.16175"]] },
  { icon: "🦖", t: "Play is the reward", d: "Finishing today's mix unlocks a bonus round: a game against a coach, a set of quick puzzles, or a boss level on the Kids map. Learning first and then playing is what made Dinosaur Chess so fun, and it keeps the reward about chess.", src: [["TES on Dinosaur Chess", "https://www.tes.com/news/check-out-mate"], ["Story Time Chess review", "https://geekdad.com/2022/11/geekmom-review-story-time-chess/"]] },
];

const BADGES = [
  { id: "first", icon: "🌱", name: "First step", d: "Earn your first XP." },
  { id: "goal1", icon: "🎯", name: "Goal getter", d: "Finish a daily goal." },
  { id: "goal10", icon: "🏹", name: "Bullseye x10", d: "Finish 10 daily goals." },
  { id: "plan1", icon: "🥣", name: "Full mix", d: "Finish every item in a daily mix." },
  { id: "plan7", icon: "🍱", name: "Mix master", d: "Finish 7 daily mixes." },
  { id: "streak3", icon: "🔥", name: "Warming up", d: "Learn 3 days in a row." },
  { id: "streak7", icon: "🔥", name: "One-week streak", d: "Learn 7 days in a row." },
  { id: "streak30", icon: "☄️", name: "Unstoppable", d: "Learn 30 days in a row." },
  { id: "welcome", icon: "🎓", name: "Graduate", d: "Finish every Welcome to Chess lesson." },
  { id: "pz10", icon: "🧩", name: "Puzzler", d: "Solve 10 opening puzzles." },
  { id: "pz100", icon: "🧠", name: "Pattern hunter", d: "Solve 100 opening puzzles." },
  { id: "drill10", icon: "🛠️", name: "Repertoire builder", d: "Finish 10 opening drills." },
  { id: "explore5", icon: "🗺️", name: "Explorer", d: "Start 5 different openings." },
  { id: "explore20", icon: "🧭", name: "World traveler", d: "Start 20 different openings." },
  { id: "review25", icon: "🔁", name: "Memory keeper", d: "Do 25 spaced reviews." },
  { id: "master1", icon: "🏅", name: "Level up", d: "Move up a level in a tactic." },
  { id: "master3", icon: "🏆", name: "Pattern collector", d: "Fully master 3 tactics." },
  { id: "kids5", icon: "⭐", name: "Map explorer", d: "Finish 5 levels on the Kids map." },
  { id: "botwin", icon: "🤖", name: "Bot beater", d: "Win a game against a coach bot." },
  { id: "lvl5", icon: "✨", name: "Level 5", d: "Reach level 5." },
  { id: "lvl10", icon: "🌟", name: "Level 10", d: "Reach level 10." },
  { id: "comeback", icon: "👋", name: "Welcome back", d: "Come back after a few days off. Breaks are fine!" },
];

export function makeMotivation(ctx) {
  const P = ctx.P, save = () => { try { ctx.save && ctx.save(); } catch (e) {} };
  const esc = ctx.esc || ((s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])));
  let M = null;
  let celebrateQueue = [], celebrating = false;
  const recent = {}; // group → { t, src, xp } for award/onProgress pairing
  let names = Object.fromEntries(COACH_IDS);

  // P.motivation can be replaced wholesale (auth merges synced progress into P), so always re-bind.
  function bind() {
    if (M && P.motivation === M) return M;
    M = P.motivation = Object.assign({
      goal: null, focus: "mixed", hideStreak: false, coach: null, xp: 0, days: {}, opLast: {},
      streak: null, badges: {}, snap: null, goalsDone: 0, plansDone: 0, weekSeen: null,
    }, P.motivation || {});
    M.streak = Object.assign({ cur: 0, best: 0, last: null, freezes: 0, used: [] }, M.streak || {});
    M.days = M.days || {}; M.badges = M.badges || {}; M.opLast = M.opLast || {};
    return M;
  }
  bind();

  // ───────────── profile-aware defaults (adults and kids share the app)
  const isKid = () => { const pr = P.profile; return !!pr && (pr.age === "u8" || pr.age === "8-12"); };
  const onKidsTab = () => typeof location !== "undefined" && /^#kids/.test(curHash());
  function goalMins() {
    if (GOALS[M.goal]) return M.goal;
    const m = P.profile && P.profile.mins;
    return m ? (m <= 5 ? 5 : m <= 10 ? 10 : 15) : 10;
  }
  const goalXp = () => GOALS[goalMins()];

  // ───────────── day records
  function today() {
    const k = dayKey();
    const d = (M.days[k] = M.days[k] || { xp: 0, acts: {}, plan: null, goalHit: false });
    d.acts = d.acts || {}; d.xp = d.xp || 0;
    return d;
  }
  function prune() {
    const cut = addDays(dayKey(), -70);
    for (const k of Object.keys(M.days)) if (k < cut) delete M.days[k];
  }

  // ───────────── read legacy progress from the rest of the app (no edits needed elsewhere)
  function counters() {
    const solved = Object.keys(P.solved || {}).length;
    const drills = Object.assign({}, P.drills || {});
    const lessons = LESSONS.filter((l) => P.course && P.course[l.id] && P.course[l.id].done).map((l) => l.id);
    const seenOps = Object.keys(P.seen || {}).filter((k) => (P.seen[k] || []).length);
    const seen = seenOps.reduce((a, k) => a + P.seen[k].length, 0);
    let srsSeen = 0; for (const r of Object.values(P.srs || {})) srsSeen += (r && r.seen) || 0;
    return { solved, drills, lessons, seenOps, seen, srsSeen };
  }

  function sync() {
    bind();
    const c = counters();
    if (!M.snap) { M.snap = c; save(); return; } // baseline: no XP for progress made before this feature existed
    const s = M.snap, d = today();
    let gained = 0;
    const add = (k, n, xpEach) => { if (n <= 0) return; d.acts[k] = (d.acts[k] || 0) + n; gained += n * xpEach; };
    add("solve", c.solved - (s.solved || 0), XP.solve);
    for (const [op, n] of Object.entries(c.drills)) {
      const dn = n - ((s.drills || {})[op] || 0);
      if (dn > 0) { add("drill", dn, XP.drill); d.acts["drill:" + op] = (d.acts["drill:" + op] || 0) + dn; M.opLast[op] = dayKey(); }
    }
    add("lesson", c.lessons.filter((id) => !(s.lessons || []).includes(id)).length, XP.lesson);
    // exploring: new openings and new lines share one daily cap
    const newOps = c.seenOps.filter((id) => !(s.seenOps || []).includes(id)).length;
    const dl = Math.max(0, c.seen - (s.seen || 0));
    if (newOps > 0 || dl > 0) {
      const before = d.exploreXp || 0;
      d.acts.newop = (d.acts.newop || 0) + newOps; d.acts.line = (d.acts.line || 0) + dl;
      const after = Math.min(EXPLORE_XP_CAP, before + newOps * XP.newop + dl * XP.line);
      d.exploreXp = after; gained += after - before;
    }
    add("review", c.srsSeen - (s.srsSeen || 0), XP.review);
    M.snap = c;
    if (gained > 0) addXp(Math.min(gained, 250));
    else save();
  }

  // ───────────── XP, levels, streaks, badges
  function addXp(n) {
    const d = today();
    const lvBefore = levelOf(M.xp).n;
    M.xp += n; d.xp += n;
    const lv = levelOf(M.xp);
    if (lv.n > lvBefore) celebrate("level", `Level ${lv.n}!`, `You're now a ${lv.title}. Every level is built from real practice.`, true);
    if (d.xp >= 10) markActiveDay();
    if (!d.goalHit && d.xp >= goalXp()) {
      d.goalHit = true; M.goalsDone = (M.goalsDone || 0) + 1;
      celebrate("goal", "Daily goal done!", kidTone() ? "Great job today! You can keep playing, or take a break." : "Nice, focused work. Anything extra is a bonus.", true);
    }
    checkPlanDone();
    checkBadges();
    save();
  }

  function markActiveDay() {
    const k = dayKey(), st = M.streak;
    if (st.last === k) return;
    if (!st.last) st.cur = 1;
    else {
      const gap = daysBetween(st.last, k); // 1 = consecutive
      if (gap <= 0) return;
      if (gap === 1) st.cur++;
      else if (gap - 1 <= st.freezes) { st.freezes -= gap - 1; for (let i = 1; i < gap; i++) st.used.push(addDays(st.last, i)); st.cur++; }
      else { if (gap >= 3) M.badges.comeback = M.badges.comeback || Date.now(); st.cur = 1; }
    }
    st.last = k; st.best = Math.max(st.best || 0, st.cur);
    if (st.cur > 0 && st.cur % 7 === 0) st.freezes = Math.min(2, (st.freezes || 0) + 1);
    st.used = (st.used || []).slice(-20);
  }
  // Streak as shown: alive if the last active day is today/yesterday, or the gap is covered by freezes.
  function liveStreak() {
    const st = M.streak; if (!st.last) return 0;
    const gap = daysBetween(st.last, dayKey());
    return gap <= 1 || gap - 1 <= (st.freezes || 0) ? st.cur : 0;
  }

  function totals() {
    let review = 0, masteryLevel = 0;
    for (const d of Object.values(M.days)) { const a = d.acts || {}; review += a.review || 0; masteryLevel += a.masteryLevel || 0; }
    return { review, masteryLevel };
  }
  function safe(fn, dflt) { try { const v = fn(); return v == null ? dflt : v; } catch (e) { return dflt; } }
  function checkBadges() {
    const c = counters(), t = totals(), lv = levelOf(M.xp).n, st = M.streak.best || 0;
    const drills = Object.values(P.drills || {}).reduce((a, b) => a + (+b || 0), 0);
    const ms = safe(() => ctx.mastery && ctx.mastery.stats && ctx.mastery.stats(), {});
    const kidsDone = safe(() => Object.keys((P.kids && P.kids.done) || {}).length, 0);
    const botWins = safe(() => (P.train && P.train.play && P.train.play.wins) || 0, 0);
    const want = {
      first: M.xp > 0, goal1: M.goalsDone >= 1, goal10: M.goalsDone >= 10, plan1: M.plansDone >= 1, plan7: M.plansDone >= 7,
      streak3: st >= 3, streak7: st >= 7, streak30: st >= 30,
      welcome: c.lessons.length >= LESSONS.length, pz10: c.solved >= 10, pz100: c.solved >= 100, drill10: drills >= 10,
      explore5: c.seenOps.length >= 5, explore20: c.seenOps.length >= 20, review25: t.review >= 25,
      master1: t.masteryLevel >= 1, master3: (ms.mastered || 0) >= 3, kids5: kidsDone >= 5, botwin: botWins >= 1,
      lvl5: lv >= 5, lvl10: lv >= 10, comeback: !!M.badges.comeback,
    };
    for (const b of BADGES) if (want[b.id] && !M.badges[b.id + "_seen"]) {
      M.badges[b.id] = M.badges[b.id] || Date.now(); M.badges[b.id + "_seen"] = 1;
      celebrate("badge", `Badge: ${b.name}`, b.d, false, b.icon);
    }
  }

  // ───────────── celebrations: short, one at a time, dismissable, motion-aware
  const kidTone = () => isKid() || onKidsTab();
  function celebrate(kind, title, text, big, icon) { celebrateQueue.push({ kind, title, text, big, icon }); }
  function flushCelebrations() {
    if (celebrating || !celebrateQueue.length || typeof document === "undefined") return;
    celebrating = true;
    // Keep it short: when several things land at once, fold extra badges into one note.
    if (celebrateQueue.length >= 3) {
      const badges = celebrateQueue.filter((x) => x.kind === "badge");
      if (badges.length >= 2) {
        celebrateQueue = celebrateQueue.filter((x) => x.kind !== "badge");
        celebrateQueue.push({ kind: "badge", title: `${badges.length} new badges!`, text: badges.map((b) => b.title.replace(/^Badge: /, "")).join(", "), icon: badges[0].icon });
      }
      const rank = { plan: 0, goal: 1, level: 2, skill: 3, badge: 4 };
      celebrateQueue.sort((a, b) => (rank[a.kind] ?? 5) - (rank[b.kind] ?? 5));
      celebrateQueue = celebrateQueue.slice(0, 3);
    }
    const c = celebrateQueue.shift();
    const el = document.createElement("div");
    el.className = `mcele k-${c.kind}${reducedMotion() ? " still" : ""}`;
    el.setAttribute("role", "status"); el.setAttribute("aria-live", "polite");
    const pose = c.kind === "badge" ? "trophy" : "cheer";
    el.innerHTML = `${c.icon ? `<span class="mceico">${c.icon}</span>` : `<img src="chars/${coachId()}-${pose}.webp" alt="" data-fb="chars/zuri-cheer.webp">`}<div><b>${esc(c.title)}</b><span>${esc(c.text)}</span></div><button aria-label="Close">×</button>`;
    document.body.appendChild(el);
    if (c.big) confetti();
    bumpChip();
    let gone = false;
    const done = () => { if (gone) return; gone = true; el.classList.add("out"); setTimeout(() => { el.remove(); celebrating = false; flushCelebrations(); }, reducedMotion() ? 0 : 250); };
    el.querySelector("button").onclick = done; el.onclick = done;
    setTimeout(done, c.big ? 3200 : 2400);
  }
  function confetti() {
    if (typeof document === "undefined" || reducedMotion()) return;
    const wrap = document.createElement("div"); wrap.className = "mconf"; wrap.setAttribute("aria-hidden", "true");
    const colors = ["#3dd6b5", "#ffc94d", "#ff8a5c", "#6ea8ff", "#ff5a6e", "#b48cff"];
    for (let i = 0; i < 40; i++) {
      const p = document.createElement("i");
      p.style.cssText = `left:${Math.random() * 100}%;background:${colors[i % colors.length]};--dx:${(Math.random() - 0.5) * 220}px;--rot:${Math.random() * 720 - 360}deg;animation-delay:${Math.random() * 0.25}s;animation-duration:${1.3 + Math.random() * 0.9}s`;
      wrap.appendChild(p);
    }
    document.body.appendChild(wrap); setTimeout(() => wrap.remove(), 2600);
  }
  function xpFloat(n) {
    if (typeof document === "undefined" || n <= 0) return;
    const chipEl = document.querySelector(".mchip");
    const r = chipEl && chipEl.getBoundingClientRect();
    const f = document.createElement("div"); f.className = "mxp" + (reducedMotion() ? " still" : ""); f.textContent = `+${n} XP`; f.setAttribute("aria-hidden", "true");
    if (r && r.width && r.right > 0 && r.left < window.innerWidth) { f.style.left = Math.round(r.left + r.width / 2) + "px"; f.style.top = Math.round(r.bottom + 4) + "px"; }
    else { f.style.right = "14px"; f.style.top = "58px"; f.style.transform = "none"; }
    document.body.appendChild(f); setTimeout(() => f.remove(), 1300);
  }
  function bumpChip() {
    refreshChip();
    const c = typeof document !== "undefined" && document.querySelector(".mchip"); if (!c || reducedMotion()) return;
    c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
  }

  // ───────────── public event API for other modules
  // Modules often call award(kind, xp) and onProgress(kind) for the same action. Those pair up:
  // the plan counter moves once and the learner gets max(explicit XP, default XP), not both.
  function record(kind, amount, meta, src) {
    bind();
    meta = meta || {};
    const d = today(), g = groupOf(kind), now = Date.now();
    const r = recent[g], paired = !!(r && now - r.t < PAIR_MS && r.src !== src && !r.paired);
    if (kind !== g) d.acts[kind] = (d.acts[kind] || 0) + 1;
    if (!paired) d.acts[g] = (d.acts[g] || 0) + 1;
    const keyK = meta.key != null && meta.key !== "" ? g + ":" + meta.key : null;
    if (keyK && !(paired && r.key === keyK)) d.acts[keyK] = (d.acts[keyK] || 0) + 1;
    const dflt = (g === "mastery" || g === "solve") && (meta.firstTry || meta.score === 2) ? XP.firstTry : KEY_XP[keyK] != null ? KEY_XP[keyK] : XP[g] != null ? XP[g] : 5;
    let want = src === "award" && amount != null ? Math.min(AWARD_CAP, Math.max(0, Math.round(+amount || 0))) : dflt;
    let n = want;
    if (paired) n = src === "award" ? Math.max(0, want - r.xp) : Math.max(0, dflt - r.xp);
    recent[g] = paired ? { t: now, src, xp: r.xp + n, paired: true, key: r.key || keyK } : { t: now, src, xp: n, key: keyK };
    if (g === "masteryLevel" && !paired) {
      const nm = meta.name || safe(() => { const c = ctx.mastery && ctx.mastery.concepts && ctx.mastery.concepts.find((x) => x.k === meta.concept); return c && c.name; }, "");
      const big = meta.mastered || (src === "award" && +amount >= 50);
      const what = meta.name ? `${meta.name}. ` : nm ? `${nm}${meta.level && !big ? `: level ${meta.level} cleared` : ""}. ` : "";
      celebrate("skill", big ? "Pattern mastered!" : "Skill level up!", `${what}${big ? "It will come back now and then so it stays sharp." : "Next level: busier boards, same idea."}`, true);
    }
    if (n > 0) { addXp(n); if (src === "award" && !meta.quiet) xpFloat(n); }
    else { checkPlanDone(); checkBadges(); save(); }
    refreshChip();
    setTimeout(flushCelebrations, 350);
    livePlan();
  }
  // If today's plan is on screen when progress arrives (e.g. from another tab's module), redraw it.
  let liveT = 0;
  function livePlan() {
    if (typeof document === "undefined" || !ctx.app || !ctx.app.querySelector(".mplan.v-plan")) return;
    clearTimeout(liveT); liveT = setTimeout(() => { if (ctx.app.querySelector(".mplan.v-plan")) { const y = window.scrollY; planView(true); window.scrollTo(0, y); } }, 120);
  }
  function award(kind, amount, meta) { try { record(kind, amount, meta, "award"); } catch (e) { console.warn("motivation.award", e); } }
  function onProgress(kind, meta) { try { record(kind, undefined, meta, "progress"); } catch (e) { console.warn("motivation.onProgress", e); } }

  // ───────────── weak areas (from analyzed games, if any)
  function weakSkills() {
    const mg = P.mygames; const u = mg && mg.last && mg.users && mg.users[mg.last];
    if (!u || !u.games) return [];
    const sk = {};
    for (const g of u.games) for (const p of g.plies || []) if (p.cls && p.tags) for (const t of p.tags) sk[t] = (sk[t] || 0) + (p.cls === "blunder" ? 3 : p.cls === "mistake" ? 2 : 1);
    return Object.entries(sk).sort((a, b) => b[1] - a[1]).map(([k]) => k).filter((k) => SKILL_NAMES[k]);
  }

  // ───────────── today's plan (interleaved)
  const OK_KIND = { review: 1, new: 1, game: 1 };
  function clean(it) {
    if (!it || !it.id || !it.title || !it.href || !it.need || !it.need.k) return null;
    return Object.assign({ icon: "✨", mins: 4, why: "", sub: "" }, it, { kind: OK_KIND[it.kind] ? it.kind : "game", need: { k: String(it.need.k), n: Math.max(1, +it.need.n || 1) } });
  }
  // Fallbacks for modules that don't (yet) export planItems(): built from their public API / saved state.
  function masteryFallback() {
    const m = ctx.mastery, out = [];
    if (!m) return out;
    const concepts = safe(() => m.concepts, []) || [];
    const byK = {}; concepts.forEach((c) => (byK[c.k] = c));
    const due = safe(() => m.dueCount(), 0);
    if (due > 0) out.push({ id: "skills-review", kind: "review", icon: "🔁", title: `Review ${due === 1 ? "a mastered pattern" : `${Math.min(due, 5)} mastered patterns`}`, sub: "Patterns you mastered come back on a growing schedule so they stay sharp.", href: "#skills-review", mins: 4, need: { k: "mastery", n: Math.min(5, Math.max(3, due)) }, why: "Spaced review" });
    const weak = (safe(() => m.weakConcepts(), []) || []).find((w) => w.need > 0 && w.reason !== "Mastered" && w.reason !== "Review due");
    if (weak && byK[weak.k]) out.push({ id: "skills-" + weak.k, kind: "review", icon: "🎯", title: `Practice: ${byK[weak.k].name}`, sub: `${weak.reason}. Fresh positions, same idea.`, href: `#skills-${weak.k}-play`, mins: 4, need: { k: "mastery", n: 4 }, why: "Retrieval practice" });
    const M2 = P.mastery && P.mastery.c || {};
    const fresh = concepts.find((c) => !(M2[c.k] && M2[c.k].att > 0));
    if (fresh) out.push({ id: "skills-new-" + fresh.k, kind: "new", icon: "🧩", title: `New pattern: ${fresh.name}`, sub: fresh.short || "See a worked example, then try it yourself.", href: `#skills-${fresh.k}`, mins: 5, need: { k: "mastery", n: 3 }, why: "Worked example first" });
    return out;
  }
  function kidsFallback() {
    const K = P.kids || {};
    if (!(isKid() || K.buddy || M.focus === "basics")) return [];
    const done = Object.keys(K.done || {}).length;
    return [{ id: "kids-map", kind: "game", icon: "🦖", title: done ? "Kids map: play the next level" : "Kids map: meet your buddy", sub: "Short levels with stars, stickers and boss fights.", href: "#kids", mins: 5, need: { k: "kids", n: 1 }, why: "Playful practice" }];
  }
  function trainFallback() {
    const out = [];
    if (goalMins() >= 10) out.push({ id: "train-bot", kind: "game", icon: "🤖", title: "Play a game vs a coach bot", sub: "Pick a bot near your level. Afterwards, review your key moments.", href: "#train-play", mins: 8, need: { k: "game", n: 1 }, why: "Use it in a real game" });
    out.push({ id: "train-end", kind: "game", icon: "👑", title: "Endgame drill", sub: "Win a classic endgame against the computer.", href: "#train-end", mins: 3, need: { k: "train", n: 1 }, why: "Technique" });
    return out;
  }
  function providerItems() {
    const weak = weakSkills(), out = [];
    const providers = [["mastery", ctx.mastery, masteryFallback], ["kids", ctx.kids, kidsFallback], ["train", ctx.train, trainFallback]];
    for (const [, m, fb] of providers) {
      let items = null;
      try { if (m && typeof m.planItems === "function") items = m.planItems({ goal: goalMins(), focus: M.focus, weak }); } catch (e) { items = null; }
      if (!Array.isArray(items) || (!items.length && fb === kidsFallback)) items = safe(fb, []);
      for (const it of items) { const c = clean(it); if (c) out.push(c); }
    }
    return out;
  }
  function candidates() {
    const now = Date.now(), c = counters(), R = [], N = [], G = [];
    const ops = ctx.OPS || [];
    const byId = {}; ops.forEach((o) => (byId[o.id] = o));
    // Reviews: game mistakes due (spaced boxes in games.js)
    const due = Object.values(P.srs || {}).filter((r) => r && r.due <= now).length;
    if (due > 0) R.push({ id: "rev-games", kind: "review", icon: "🔁", title: `Review ${Math.min(due, 5)} of your own game mistake${Math.min(due, 5) === 1 ? "" : "s"}`, sub: "They come back right when you're about to forget them.", href: "#games", mins: 4, need: { k: "review", n: Math.min(due, 5) }, why: "Spaced review" });
    // Reviews: openings on an expanding schedule (1, 3, 7, 21 days)
    const gaps = [1, 3, 7, 21];
    const dueOps = c.seenOps.filter((id) => byId[id]).map((id) => {
      const n = (P.drills || {})[id] || 0, last = M.opLast[id];
      const wait = gaps[Math.min(gaps.length - 1, n)];
      const over = last ? daysBetween(last, dayKey()) - wait : 99;
      return { id, over, n };
    }).filter((x) => x.over >= 0).sort((a, b) => b.over - a.over);
    for (const x of dueOps.slice(0, 2)) R.push({ id: "drill-" + x.id, kind: "review", icon: "🛠️", title: `Play the ${byId[x.id].name} from memory`, sub: x.n ? `Drill #${x.n + 1}. Each clean run pushes the next review further out.` : "Your first drill: the coach plays the other side, you play the moves.", href: `#op-${x.id}-drill`, mins: 3, need: { k: "drill:" + x.id, n: 1 }, why: "Spaced review" });
    // Weak area from analyzed games → targeted practice in Skills
    const conceptOk = (k) => safe(() => !ctx.mastery || !ctx.mastery.concepts || ctx.mastery.concepts.some((x) => x.k === k), true);
    const weak = weakSkills().find((w) => SKILL_TO_CONCEPT[w] && conceptOk(SKILL_TO_CONCEPT[w]));
    if (weak) R.unshift({ id: "weak-" + weak, kind: "review", icon: "🎯", title: `Your weak spot: ${SKILL_NAMES[weak]}`, sub: "Picked from your analyzed games. Practice the pattern in fresh positions.", href: `#skills-${SKILL_TO_CONCEPT[weak]}-play`, mins: 4, need: { k: "mastery", n: 4 }, why: "Targets your mistakes" });
    // New: next beginner lesson (blocked: a brand-new idea on its own)
    const next = LESSONS.find((l) => !(P.course && P.course[l.id] && P.course[l.id].done));
    if (next) N.push({ id: "lesson-" + next.id, kind: "new", icon: "🎓", title: `Lesson: ${next.title}`, sub: next.desc || "", href: `#lesson-${next.id}`, mins: 5, need: { k: "lesson", n: 1 }, why: "Worked examples" });
    // New: an opening not started yet (easiest first)
    const lvlRank = { beginner: 0, intermediate: 1, advanced: 2 };
    const fresh = ops.filter((o) => !c.seenOps.includes(o.id)).sort((a, b) => (lvlRank[a.lvl] ?? 1) - (lvlRank[b.lvl] ?? 1));
    if (fresh.length) { const o = fresh[new Date().getDate() % Math.min(6, fresh.length)]; N.push({ id: "op-" + o.id, kind: "new", icon: "🗺️", title: `New opening: ${o.name}`, sub: o.tag || o.summary || "Learn the main line and why each move is played.", href: `#op-${o.id}-learn`, mins: 5, need: { k: "line", n: 4 }, why: "One new idea" }); }
    // Games
    G.push({ id: "rush", kind: "game", icon: "⚡", title: "Puzzle sprint: solve 5", sub: "Mixed puzzles from all the openings.", href: "#rush", mins: 4, need: { k: "solve", n: 5 }, why: "Mixed practice" });
    for (const it of providerItems()) (it.kind === "review" ? R : it.kind === "new" ? N : G).push(it);
    // Kids: the playful item and the lesson lead
    if (isKid()) { G.sort((a, b) => /^kids/.test(b.id) - /^kids/.test(a.id)); }
    // Focus preference re-orders the pools (learner autonomy)
    const pref = { openings: /^(drill|op)-/, tactics: /^(weak|rush|skills)/, basics: /^(lesson|kids)/ }[M.focus];
    if (pref) for (const arr of [R, N, G]) arr.sort((a, b) => pref.test(b.id) - pref.test(a.id));
    return { R, N, G };
  }
  function buildPlan(seed = 0, keep = []) {
    const { R, N, G } = candidates();
    const want = goalMins() >= 15 ? 5 : goalMins() >= 10 ? 4 : 3;
    const pick = keep.slice();
    const has = (c) => pick.some((p) => p.id === c.id);
    // Interleave: review → new → game → review → new
    for (const [arr, i] of [[R, 0], [N, 0], [G, 0], [R, 1], [N, 1]]) {
      if (pick.length >= want) break;
      const c = arr.length > i ? arr[(i + seed) % arr.length] : null;
      if (c && !has(c)) pick.push(c);
    }
    // "One new idea" per day (two on the 15-minute goal); top up with reviews and play before more new things.
    const maxNew = goalMins() >= 15 ? 2 : 1;
    const nNew = () => pick.filter((p) => p.kind === "new").length;
    if (nNew() > maxNew) { const extra = pick.filter((p) => p.kind === "new" && !keep.includes(p)).slice(maxNew - nNew()); for (const e of extra) pick.splice(pick.indexOf(e), 1); }
    for (const arr of [R, G]) for (const c of arr) if (pick.length < want && !has(c)) pick.push(c);
    for (const c of N) if (pick.length < want && !has(c)) pick.push(c);
    const d = today();
    d.plan = pick.map((p) => (p.base != null ? p : Object.assign({}, p, { base: d.acts[p.need.k] || 0 })));
    d.planSeed = seed; d.planDone = !!d.planDone;
    save();
    return d.plan;
  }
  function plan() {
    const d = today();
    if (d.plan && d.plan.length) { // dedupe (sync merges arrays by union)
      const seen = new Set(); d.plan = d.plan.filter((p) => p && p.id && p.need && !seen.has(p.id) && seen.add(p.id));
      if (d.plan.length) return d.plan;
    }
    return buildPlan(0);
  }
  const itemProg = (it) => Math.max(0, Math.min(it.need.n, (today().acts[it.need.k] || 0) - (it.base || 0)));
  const itemDone = (it) => itemProg(it) >= it.need.n;
  function checkPlanDone() {
    const d = today();
    if (d.planDone || !d.plan || !d.plan.length) return;
    if (d.plan.every(itemDone)) {
      d.planDone = true; M.plansDone = (M.plansDone || 0) + 1;
      celebrate("plan", "Today's mix complete!", "Bonus round unlocked. Go play, you earned it.", true);
    }
  }

  // ───────────── header chip (compact: progress ring + streak number)
  function ring(pct, size = 22, stroke = 3.5) {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r;
    return `<svg class="mring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="bgc" stroke-width="${stroke}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="fgc" stroke-width="${stroke}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c * (1 - Math.max(0, Math.min(1, pct)))).toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"/></svg>`;
  }
  function chipInner() {
    const d = today(), s = liveStreak();
    return `${ring(d.xp / goalXp())}<span class="mct">Today</span>${M.hideStreak ? "" : `<span class="mfl ${s ? "" : "off"}">🔥</span><b>${s}</b>`}`;
  }
  function chipTitle() { const d = today(); return `Today's plan: ${Math.min(100, Math.round((d.xp / goalXp()) * 100))}% done${M.hideStreak ? "" : `. ${liveStreak()}-day streak`}`; }
  function chip() {
    try { sync(); setTimeout(flushCelebrations, 400); } catch (e) {}
    const d = today();
    return `<a href="#plan" class="mchip ${d.goalHit ? "done" : ""}" title="${esc(chipTitle())}" aria-label="${esc(chipTitle())}">${chipInner()}</a>`;
  }
  function refreshChip() {
    if (typeof document === "undefined") return;
    const c = document.querySelector(".mchip"); if (!c) return;
    c.innerHTML = chipInner(); c.classList.toggle("done", !!today().goalHit); c.title = chipTitle(); c.setAttribute("aria-label", chipTitle());
  }

  // ───────────── stats (for other views)
  function stats() {
    bind();
    const lv = levelOf(M.xp), d = today();
    return { xp: M.xp, level: lv.n, title: lv.title, levelInto: lv.into, levelNeed: lv.need, todayXp: d.xp, goalXp: goalXp(), goalMins: goalMins(), goalHit: !!d.goalHit, streak: liveStreak(), bestStreak: M.streak.best, freezes: M.streak.freezes, badges: BADGES.filter((b) => M.badges[b.id]).length, badgesTotal: BADGES.length, planDone: plan().filter(itemDone).length, planTotal: plan().length };
  }

  // ───────────── views
  function coachId() {
    const ok = (id) => id && COACH_IDS.some((c) => c[0] === id);
    return ok(M.coach) ? M.coach : ok(P.kids && P.kids.buddy) ? P.kids.buddy : "zuri";
  }
  const coachImg = (pose, cls = "") => `<img class="${cls}" src="chars/${coachId()}-${pose}.webp" alt="" data-fb="chars/zuri-${pose}.webp">`;
  function greeting() {
    const h = new Date().getHours(), s = liveStreak(), d = today();
    const hi = h < 5 ? "Hi there" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
    if (d.planDone) return `${hi}! You finished today's mix. Enjoy the bonus round, or rest: sleep helps new patterns stick.`;
    if (d.goalHit) return `${hi}! Daily goal done. Anything extra is a bonus.`;
    const gap = M.streak.last ? daysBetween(M.streak.last, dayKey()) : 0;
    if (gap >= 3) return `${hi}, welcome back! Breaks are normal. Here's a short plan to warm up again.`;
    if (s >= 2 && !M.hideStreak) return `${hi}! Day ${s + (M.streak.last === dayKey() ? 0 : 1)} of learning. Here's today's mix.`;
    return `${hi}! Here's a short, mixed plan for today. It takes about ${goalMins()} minutes.`;
  }
  function weekDays(offset = 0) {
    const out = []; for (let i = 6; i >= 0; i--) { const k = addDays(dayKey(), -i - offset); out.push({ k, d: M.days[k] }); } return out;
  }
  const sumActs = (days, k) => days.reduce((a, x) => a + ((x.d && x.d.acts && x.d.acts[k]) || 0), 0);
  const wd = ["S", "M", "T", "W", "T", "F", "S"];
  function bars(days) {
    const max = Math.max(goalXp(), ...days.map((x) => (x.d ? x.d.xp : 0)));
    return days.map((x) => {
      const v = x.d ? x.d.xp : 0; const [y, m, dd] = x.k.split("-").map(Number); const dow = wd[new Date(y, m - 1, dd).getDay()];
      const frozen = (M.streak.used || []).includes(x.k);
      return `<div class="wb ${x.k === dayKey() ? "now" : ""}" title="${x.k}: ${v} XP${frozen ? " (freeze day)" : ""}"><div class="wbt"><i style="height:${Math.round((v / max) * 100)}%" class="${x.d && x.d.goalHit ? "hit" : ""}"></i>${frozen ? '<span class="frz">❄️</span>' : ""}</div><span>${dow}</span></div>`;
    }).join("");
  }
  const ACT_LABELS = [["mastery", "🧩", "tactic puzzle"], ["solve", "⚡", "opening puzzle"], ["review", "🔁", "spaced review"], ["drill", "🛠️", "opening drill"], ["lesson", "🎓", "lesson"], ["masteryLevel", "🏅", "skill level-up"], ["kids", "🦖", "kids level"], ["game", "🤖", "game"], ["train", "👑", "training drill"], ["newop", "🗺️", "new opening"]];
  function weekStats(days) { return ACT_LABELS.map(([k, ic, lab]) => { const n = sumActs(days, k); return [ic, n, n === 1 ? lab : lab + "s"]; }).filter((x) => x[1]); }
  function weekCard() {
    const days = weekDays(), xp = days.reduce((a, x) => a + (x.d ? x.d.xp : 0), 0), active = days.filter((x) => x.d && x.d.xp >= 10).length;
    return `<section class="mcard mweek"><div class="mrow"><h3>This week</h3><a class="btn sm" href="#plan-week">Weekly recap →</a></div><div class="wbars">${bars(days)}</div>
      <p class="muted msmall">${xp} XP over ${active} active day${active === 1 ? "" : "s"}. ${active >= 4 ? "Spreading practice across days is exactly what makes it stick." : "Even 5 minutes on more days beats one long session."}</p></section>`;
  }
  function progressRow() {
    const ms = safe(() => ctx.mastery && ctx.mastery.stats && ctx.mastery.stats(), null);
    const c = counters();
    const kidsDone = Object.keys((P.kids && P.kids.done) || {}).length;
    const items = [];
    if (ms && ms.total) items.push(["🏅", `${ms.mastered}/${ms.total}`, "tactics mastered"]);
    items.push(["🎓", `${c.lessons.length}/${LESSONS.length}`, "lessons"]);
    items.push(["🗺️", `${c.seenOps.length}`, "openings started"]);
    const dr = Object.values(P.drills || {}).reduce((a, b) => a + (+b || 0), 0); if (dr) items.push(["🛠️", dr, "drills"]);
    if (kidsDone) items.push(["⭐", kidsDone, "kids levels"]);
    return `<div class="mprog" aria-label="Skills progress">${items.map(([i, v, l]) => `<span>${i} <b>${v}</b> ${l}</span>`).join("")}</div>`;
  }
  function bonusCard() {
    const opts = [["🤖", "Play a coach bot", "#train-play"], ["⚡", "Puzzle sprint", "#rush"], (isKid() || (P.kids && P.kids.buddy)) ? ["🦖", "Fight a boss on the Kids map", "#kids"] : ["👑", "Endgame challenge", "#train-end"], ["🗺️", "Explore a new opening", "#home"]];
    return `<section class="mcard mbonus"><div class="mbh">${coachImg("trophy", "mbimg")}<div><h3>Bonus round unlocked</h3><p class="muted">You did the learning part. Now pick something just for fun.</p></div></div>
      <div class="mbopts">${opts.map(([i, t, h]) => `<a class="mbo" href="${h}"><span>${i}</span>${esc(t)}</a>`).join("")}</div></section>`;
  }
  function goalPicker() {
    return `<section class="mcard mpick"><h3>How much time do you want to spend each day?</h3><p class="muted msmall" style="margin-top:0">You can change this any time. Short and often works best.</p>
      <div class="mpk">${[[5, "Easy", "1 review, 1 new thing, 1 game"], [10, "Regular", "A fuller mix"], [15, "Serious", "Extra reviews and practice"]].map(([g, n, s]) => `<button data-g="${g}" class="${goalMins() === g ? "on" : ""}"><b>${g} min</b><span>${n}</span><small>${s}</small></button>`).join("")}</div></section>`;
  }
  function header(active) { return ctx.header ? ctx.header(active) : ""; }
  function finish() { try { ctx.bindHeader && ctx.bindHeader(); } catch (e) {} setTimeout(flushCelebrations, 300); }
  function subnav(on) {
    return `<nav class="msub" aria-label="Training sections">${[["", "Today"], ["week", "Weekly recap"], ["how", "How this app teaches"]].map(([k, n]) => `<a href="#plan${k ? "-" + k : ""}" class="${on === k ? "on" : ""}">${n}</a>`).join("")}</nav>`;
  }

  function planView(live) {
    const lv = levelOf(M.xp), d = today(), pl = plan(), done = pl.filter(itemDone).length, s = liveStreak();
    const pose = d.planDone ? "cheer" : d.goalHit ? "trophy" : done ? "thumbs" : "wave";
    const fz = M.streak.freezes || 0;
    const html = `${header("plan")}<main class="wrap mplan v-plan${live ? " live" : ""}">${subnav("")}
    <section class="mhero">
      <div class="mcoach">${coachImg(pose)}</div>
      <div class="mhi"><h1>Today's training</h1><p>${esc(greeting())}</p>
        <div class="mmeters">
          <div class="mgoal">${ring(d.xp / goalXp(), 60, 7)}<div><b>${d.xp}<small>/${goalXp()} XP</small></b><span>daily goal · ${goalMins()} min</span></div></div>
          ${M.hideStreak ? "" : `<div class="mstreak"><span class="mfl ${s ? "" : "off"}">🔥</span><div><b>${s}<small> day${s === 1 ? "" : "s"}</small></b><span>${fz ? `${"❄️".repeat(fz)} ${fz > 1 ? "2 freezes" : "1 freeze"} saved` : "streak"}</span></div></div>`}
          <div class="mlvl"><div class="mlvh"><b>Level ${lv.n}</b><span>${lv.title}</span></div><div class="pbar"><i style="width:${Math.round((lv.into / lv.need) * 100)}%"></i></div><span class="muted">${lv.need - lv.into} XP to level ${lv.n + 1}</span></div>
        </div>
        ${progressRow()}</div>
    </section>
    ${M.goal ? "" : goalPicker()}
    ${d.planDone ? bonusCard() : ""}
    <section class="mcard"><div class="mrow"><h3>Your mix for today <span class="muted">${done}/${pl.length} done</span></h3><button class="btn sm" id="mshuffle" title="Swap the unfinished items for different ones">↻ Swap items</button></div>
      <ol class="mlist">${pl.map((it, i) => { const ok = itemDone(it), pr = itemProg(it); return `<li class="mit ${ok ? "ok" : ""} k-${esc(it.kind)}" style="--i:${i}">
        <span class="mic">${ok ? "✓" : esc(it.icon)}</span>
        <div class="mtx"><span class="mkind">${it.kind === "review" ? "Remember" : it.kind === "new" ? "New" : "Play"}</span><b>${esc(it.title)}</b><span>${esc(it.sub || "")}</span>
          <div class="mmeta">${it.why ? `<em>${esc(it.why)}</em>` : ""}<span>~${+it.mins || 4} min</span>${it.need.n > 1 ? `<span class="mpr"><i style="width:${Math.round((pr / it.need.n) * 100)}%"></i></span><span>${pr}/${it.need.n}</span>` : ""}</div></div>
        <a class="btn ${ok ? "" : "pri"} sm" href="${esc(it.href)}">${ok ? "↺ Do again" : "▶ Start"}</a></li>`; }).join("")}</ol>
      <p class="muted msmall">Each day mixes something to <b>remember</b>, something <b>new</b> and something <b>playful</b>. Finish the mix to unlock a bonus round. <a href="#plan-how">Why this works</a></p>
    </section>
    ${weekCard()}
    <section class="mcard"><h3>Badges <span class="muted">${BADGES.filter((b) => M.badges[b.id]).length}/${BADGES.length}</span></h3>
      <div class="mbadges">${BADGES.map((b) => `<div class="mbg ${M.badges[b.id] ? "on" : ""}" title="${esc(b.d)}"><span>${b.icon}</span><b>${esc(b.name)}</b><small>${esc(b.d)}</small></div>`).join("")}</div></section>
    <section class="mcard"><h3>Make it yours</h3>
      <div class="mset"><label>Daily goal</label><div class="seg" id="mgoal">${[5, 10, 15].map((g) => `<button data-g="${g}" class="${goalMins() === g ? "on" : ""}">${g} min</button>`).join("")}</div></div>
      <div class="mset"><label>Focus</label><div class="seg" id="mfocus">${[["mixed", "Balanced"], ["openings", "Openings"], ["tactics", "Tactics"], ["basics", "Basics"]].map(([k, n]) => `<button data-f="${k}" class="${M.focus === k ? "on" : ""}">${n}</button>`).join("")}</div></div>
      <div class="mset"><label>Coach</label><div class="mcoaches" id="mcoach">${COACH_IDS.map(([id]) => `<button data-c="${id}" class="${coachId() === id ? "on" : ""}" title="${esc(names[id] || id)}" aria-label="${esc(names[id] || id)}"><img src="chars/${id}-happy.webp" alt="" data-fb-hide="button"></button>`).join("")}</div></div>
      <div class="mset"><label>Streak</label><label class="mtog"><input type="checkbox" id="mhide" ${M.hideStreak ? "checked" : ""}> Hide the streak counter</label></div>
      <p class="muted msmall">Freeze days: every 7 days in a row earns one (you can hold 2). If you miss a day, a freeze is used automatically. Missing days never costs XP, badges or levels.</p>
    </section>
    </main>`;
    ctx.app.innerHTML = html; finish();
    const $ = (s) => ctx.app.querySelector(s);
    $("#mshuffle").onclick = () => { const dd = today(); buildPlan((dd.planSeed || 0) + 1, plan().filter(itemDone)); planView(); };
    const setGoal = (g) => { M.goal = g; const dd = today(); buildPlan(dd.planSeed || 0, plan().filter(itemDone)); if (!dd.goalHit && dd.xp >= goalXp()) addXp(0); save(); planView(); };
    ctx.app.querySelectorAll("#mgoal button, .mpk button").forEach((b) => (b.onclick = () => setGoal(+b.dataset.g)));
    ctx.app.querySelectorAll("#mfocus button").forEach((b) => (b.onclick = () => { M.focus = b.dataset.f; buildPlan(0, plan().filter(itemDone)); save(); planView(); }));
    ctx.app.querySelectorAll("#mcoach button").forEach((b) => (b.onclick = () => { M.coach = b.dataset.c; save(); planView(); }));
    $("#mhide").onchange = (e) => { M.hideStreak = e.target.checked; save(); planView(); };
  }

  function recapView() {
    const days = weekDays(), prev = weekDays(7);
    const xp = days.reduce((a, x) => a + (x.d ? x.d.xp : 0), 0), pxp = prev.reduce((a, x) => a + (x.d ? x.d.xp : 0), 0);
    const active = days.filter((x) => x.d && x.d.xp >= 10).length, goals = days.filter((x) => x.d && x.d.goalHit).length;
    const best = days.reduce((b, x) => (x.d && x.d.xp > (b.d ? b.d.xp : 0) ? x : b), { d: null });
    const st = weekStats(days);
    const since = Date.now() - 7 * 864e5;
    const newBadges = BADGES.filter((b) => M.badges[b.id] && M.badges[b.id] >= since);
    const frozen = days.filter((x) => (M.streak.used || []).includes(x.k)).length;
    const lv = levelOf(M.xp);
    const msg = active === 0 ? "A quiet week. That's fine! Five minutes is a great way to start again." : active >= 5 ? "What a week! Little and often is exactly how memory works best." : active >= 3 ? "Solid week. Practice spread over several days sticks much better than one long session." : "Good start. Try adding one more short day next week.";
    const weak = weakSkills()[0];
    const ms = safe(() => ctx.mastery && ctx.mastery.weakConcepts && ctx.mastery.weakConcepts().find((w) => w.need > 0 && w.reason !== "Mastered"), null);
    const next = ms ? `Keep working on <b>${esc(ms.name)}</b> in Skills (${esc(ms.reason)}).` : weak && SKILL_NAMES[weak] ? `Your games point to <b>${esc(SKILL_NAMES[weak])}</b>. It will show up in your daily mix.` : "Keep following the daily mix. It brings back what you're about to forget.";
    const bd = best.d ? (() => { const [y, m, dd] = best.k.split("-").map(Number); return new Date(y, m - 1, dd).toLocaleDateString(undefined, { weekday: "long" }); })() : null;
    M.weekSeen = dayKey(); save();
    ctx.app.innerHTML = `${header("plan")}<main class="wrap mplan">${subnav("week")}
      <section class="mhero mrecap"><div class="mcoach">${coachImg(active >= 3 ? "trophy" : "happy")}</div>
        <div class="mhi"><h1>Your week</h1><p>${esc(msg)}</p>
          <div class="mbig"><div><b>${active}<small>/7</small></b><span>days practiced</span></div><div><b>${xp}</b><span>XP earned${pxp && xp > pxp ? ` · up from ${pxp}` : ""}</span></div><div><b>${goals}</b><span>goals reached</span></div><div><b>${lv.n}</b><span>level · ${lv.title}</span></div></div></div></section>
      <section class="mcard"><h3>Day by day</h3><div class="wbars tall">${bars(days)}</div>
        <p class="muted msmall">${bd ? `Best day: ${bd} (${best.d.xp} XP). ` : ""}${frozen ? `${frozen} freeze day${frozen > 1 ? "s" : ""} kept your streak safe. ` : ""}Gold bars mark days you reached your goal.</p></section>
      <section class="mcard"><h3>What you practiced</h3>${st.length ? `<div class="wstats">${st.map((x) => `<span>${x[0]} <b>${x[1]}</b> ${x[2]}</span>`).join("")}</div>` : `<p class="muted">Nothing yet this week. Your first puzzle will show up here.</p>`}
        <h4 class="mh4">Overall progress</h4>${progressRow()}</section>
      ${newBadges.length ? `<section class="mcard"><h3>New badges this week</h3><div class="mbadges">${newBadges.map((b) => `<div class="mbg on"><span>${b.icon}</span><b>${esc(b.name)}</b><small>${esc(b.d)}</small></div>`).join("")}</div></section>` : ""}
      <section class="mcard"><h3>Next week</h3><p>${next}</p><a class="btn pri" href="#plan">Go to today's mix →</a></section>
    </main>`;
    finish();
  }

  function howView() {
    ctx.app.innerHTML = `${header("plan")}<main class="wrap mplan">${subnav("how")}
      <section class="mhero mhowh"><div class="mcoach">${coachImg("point")}</div><div class="mhi"><h1>How this app teaches</h1>
        <p>This app is built on research about how people learn and how strong players train. Tap a card to read more and see the sources.</p></div></section>
      <section class="mcard"><h3>A day in Opening Lab</h3>
        <ol class="mday"><li><span>🔁</span><b>Remember</b><small>Something you learned before comes back just as you're about to forget it.</small></li><li><span>✨</span><b>Learn one new thing</b><small>Shown step by step first, then you try it.</small></li><li><span>🎲</span><b>Play</b><small>A game or quick puzzles that mix everything together.</small></li><li><span>🦖</span><b>Bonus round</b><small>Finish the mix and pick something just for fun.</small></li></ol>
        <p class="muted msmall">5 to 15 minutes is plenty. You choose the length on the <a href="#plan">Today</a> page.</p></section>
      <section class="mcard mhow"><h3>The ideas behind it</h3><div class="mprin">${PRINCIPLES.map((p, i) => `<details ${i === 0 ? "open" : ""}><summary><span>${p.icon}</span><b>${esc(p.t)}</b></summary><p>${esc(p.d)}</p><div class="msrc">${p.src.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join("")}</div></details>`).join("")}</div></section>
      <section class="mcard"><h3>What we don't do</h3><ul class="mnot"><li>No leaderboards that compare you with strangers.</li><li>No lives or hearts that stop you practicing after a mistake.</li><li>No guilt messages when you take a break. Missed days use a freeze, and coming back earns a badge.</li><li>No XP for just clicking around: exploring is capped each day so real practice always counts most.</li></ul></section>
      <section class="mcard"><h3>For parents and teachers</h3><p>Kids get their own tab with a buddy, short levels, stars and stickers. Boss fights open after they learn a skill. Adults get the same plan with less decoration. Anyone can hide the streak, pick the daily time and choose a focus.</p></section>
    </main>`;
    finish();
  }

  function view(h) {
    bind(); sync();
    if (!Array.isArray(h)) h = (typeof location !== "undefined" ? curHash() : "").replace(/^#/, "").split("-");
    const sub = h[0] === "how" ? "how" : h[1] || "";
    if (sub === "week" || sub === "recap") return recapView();
    if (sub === "how") return howView();
    return planView();
  }

  // Fallback router: if app.js doesn't route #plan / #how yet, render after its route() runs.
  function maybeRoute() {
    if (typeof location === "undefined" || !ctx.app) return;
    if (/^#(plan|how)(-|$)/.test(curHash()) && !ctx.app.querySelector(".mplan")) view();
  }
  if (typeof window !== "undefined") {
    window.addEventListener("hashchange", () => setTimeout(maybeRoute, 0));
    setTimeout(maybeRoute, 0);
    try { fetch("chars/manifest.json").then((r) => (r.ok ? r.json() : null)).then((list) => { if (Array.isArray(list)) for (const c of list) if (c && c.id && c.name) names[c.id] = c.name; }).catch(() => {}); } catch (e) {}
  }

  prune();
  const api = { view, stats, chip, award, onProgress, plan: () => plan().map((p) => Object.assign({ done: itemDone(p), progress: itemProg(p) }, p)), refreshChip, _sync: sync, get _M() { return bind(); } };
  if (typeof window !== "undefined") window.__OL_motivation = api; // debug/test hook
  return api;
}
