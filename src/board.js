import { Chess } from "chess.js";

const FILES = "abcdefgh";
export function sqXY(sq, o) {
  const f = sq.charCodeAt(0) - 97, r = +sq[1] - 1;
  return o === "w" ? [f, 7 - r] : [7 - f, r];
}
function xySq(x, y, o) {
  if (x < 0 || x > 7 || y < 0 || y > 7) return null;
  const f = o === "w" ? x : 7 - x, r = o === "w" ? 7 - y : y;
  return FILES[f] + (r + 1);
}

// ---------- 3D view (seated-player perspective) ----------
// Global default persisted in localStorage; every live Board follows it unless a board sets view3d explicitly.
const LIVE = new Set();
let DEF3D = false;
try { DEF3D = localStorage.getItem("openingLab.board3d") === "1"; } catch (e) {}
export const TILT = 40; // degrees the board leans away from the player (seated view)
export function get3DDefault() { return DEF3D; }
export function set3DDefault(on) {
  DEF3D = !!on;
  try { localStorage.setItem("openingLab.board3d", DEF3D ? "1" : "0"); } catch (e) {}
  for (const b of LIVE) { if (!b.el.isConnected) { LIVE.delete(b); continue; } if (b.state.view3d == null) b.apply3D(); }
  document.querySelectorAll(".b3d-tg").forEach((t) => (t.textContent = DEF3D ? "2D board" : "3D board"));
}
export function toggle3D() { set3DDefault(!DEF3D); return DEF3D; }
// Small toggle chip any view can drop in: `${boardToggleHTML()}` then bindBoardToggles().
export function boardToggleHTML(cls = "") { return `<button type="button" class="b3d-tg ${cls}" title="Switch between a flat board and a 3D seated view">${DEF3D ? "2D board" : "3D board"}</button>`; }
const RO = typeof ResizeObserver !== "undefined" ? new ResizeObserver((es) => { for (const e of es) { if (!e.target.isConnected) { RO.unobserve(e.target); continue; } const b = e.target._board; if (b) b.fit3D(); } }) : null;
export function bindBoardToggles(root = document) { root.querySelectorAll(".b3d-tg").forEach((b) => { if (b._bound) return; b._bound = true; b.onclick = (e) => { e.preventDefault(); toggle3D(); }; }); }

// Sound (tiny synthesized click)
let actx = null;
export const sound = { on: true };
export function playSound(kind) {
  if (!sound.on) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const t = actx.currentTime, o = actx.createOscillator(), g = actx.createGain();
    const f = kind === "capture" ? 220 : kind === "bad" ? 140 : kind === "good" ? 660 : 420;
    o.type = kind === "bad" ? "sawtooth" : "triangle";
    o.frequency.setValueAtTime(f, t);
    if (kind === "good") o.frequency.setValueAtTime(880, t + 0.08);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(kind === "bad" ? 0.08 : 0.18, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (kind === "good" ? 0.22 : 0.09));
    o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + 0.25);
  } catch (e) {}
}

export class Board {
  // opts.toggle === false (or data-no3d-toggle on el) hides the small corner 2D/3D switch.
  constructor(el, opts = {}) {
    this.el = el;
    el._board = this;
    el.classList.add("board");
    el.innerHTML = `<div class="b3w"><div class="sqs"></div><div class="pcs"></div><svg class="arw" viewBox="0 0 800 800"><defs>${["g","o","r","b","y"].map(c=>`<marker id="ah-${c}-${Math.random().toString(36).slice(2,6)}" class="ah-${c}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3" markerHeight="3" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z"/></marker>`).join("")}</defs><g class="ar"></g></svg></div>`;
    this.sqs = el.querySelector(".sqs");
    this.pcs = el.querySelector(".pcs");
    this.arG = el.querySelector(".ar");
    this.markerIds = {};
    el.querySelectorAll("marker").forEach((m) => { this.markerIds[m.getAttribute("class").slice(3)] = m.id; });
    for (let i = 0; i < 64; i++) {
      const d = document.createElement("div");
      d.className = "sq " + (((i % 8) + Math.floor(i / 8)) % 2 ? "dk" : "lt");
      this.sqs.appendChild(d);
    }
    this.state = { fen: new Chess().fen(), orient: "w", movable: null, marks: {}, arrows: [], last: null, onMove: null, view3d: null };
    this.sel = null;
    this.drag = null;
    this.v3 = false;
    LIVE.add(this);
    if (opts.toggle !== false && !("no3dToggle" in el.dataset)) {
      const t = document.createElement("button");
      t.type = "button"; t.className = "b3d-corner";
      t.title = "Switch between a flat board and a 3D seated view";
      t.setAttribute("aria-label", "Toggle 3D board");
      t.addEventListener("pointerdown", (e) => e.stopPropagation());
      t.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); toggle3D(); });
      el.appendChild(t);
    }
    if (RO) RO.observe(el);
    this.bind();
    this.apply3D(true);
  }
  // perspective scales with the board so the 3D view looks the same on phones and desktops
  fit3D() { const w = this.el.clientWidth; if (!w) return; this.el.classList.toggle("tiny", w < 200); if (this.v3) this.el.style.setProperty("--b3p", Math.round(w * 2.4) + "px"); }
  is3D() { return this.state.view3d == null ? DEF3D : !!this.state.view3d; }
  apply3D(quiet) {
    const on = this.is3D();
    if (on === this.v3 && !quiet) return;
    this.v3 = on;
    this.el.classList.toggle("b3d", on);
    this.fit3D();
    if (!quiet && this.chess) this.render();
  }
  set3D(on) { this.state.view3d = on; this.apply3D(); }
  // transform for a piece standing on board cell (x,y)
  ptf(x, y, lift) {
    if (!this.v3) return `translate(${x * 100}%,${y * 100}%)`;
    // foot of the sprite (transform-origin) lands ~62% down the square, then the sprite stands up facing the player
    return `translate(${x * 100}%,${y * 100 - 26}%) translateZ(${lift ? 14 : 1}px) rotateX(${-TILT}deg) scale(1.08)${lift ? " translateY(-7%)" : ""}`;
  }
  set(s) {
    if (!("lite" in s) && "fen" in s) s.lite = null;
    Object.assign(this.state, s);
    if ("view3d" in s) this.apply3D(true);
    this.chess = this.state.lite ? new LitePos(this.state.lite, this.state.liteDests) : new Chess(this.state.fen);
    this.sel = null;
    this.render(s.anim);
  }
  turn() { return this.chess.turn(); }
  canMove(color) { const m = this.state.movable; return m && (m === "both" || m === color) && color === this.chess.turn(); }
  dests(sq) {
    const p = this.chess.get(sq);
    if (!p || !this.canMove(p.color)) return [];
    return this.chess.moves({ square: sq, verbose: true }).map((m) => m.to);
  }
  render(anim) {
    const { orient, marks, last } = this.state;
    const ch = this.chess;
    const kids = this.sqs.children;
    const checkSq = ch.inCheck() ? this.findKing(ch.turn()) : null;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const sq = xySq(x, y, orient), d = kids[y * 8 + x];
      let cls = "sq " + ((x + y) % 2 ? "dk" : "lt");
      if (last && (sq === last[0] || sq === last[1])) cls += " last";
      if (this.sel === sq) cls += " sel";
      if (marks[sq]) cls += " " + marks[sq];
      if (checkSq === sq) cls += " check";
      d.className = cls;
      d.dataset.sq = sq;
      let inner = "";
      if (x === 0) inner += `<span class="co rk">${sq[1]}</span>`;
      if (y === 7) inner += `<span class="co fl">${sq[0]}</span>`;
      d.innerHTML = inner;
    }
    if (this.sel) {
      const ds = this.dests(this.sel);
      ds.forEach((t) => {
        const [x, y] = sqXY(t, orient);
        const occ = ch.get(t);
        const dot = document.createElement("span");
        dot.className = occ ? "ring" : "dot";
        kids[y * 8 + x].appendChild(dot);
      });
    }
    // pieces
    let html = "";
    const bd = ch.board();
    for (const row of bd) for (const p of row) {
      if (!p) continue;
      const [x, y] = sqXY(p.square, orient);
      if (this.v3) html += `<i class="shd" style="transform:translate(${x * 100}%,${y * 100}%)"></i>`;
      html += `<div class="pc ${p.color}${p.type.toUpperCase()}${this.v3 && this.sel === p.square ? " lift" : ""}" data-sq="${p.square}" style="transform:${this.ptf(x, y, this.v3 && this.sel === p.square)}">${this.v3 ? `<b class="ph" data-sq="${p.square}"></b>` : ""}</div>`;
    }
    this.pcs.innerHTML = html;
    if (anim && anim.length) {
      const els = [];
      for (const a of anim) {
        const el = this.pcs.querySelector(`.pc[data-sq="${a.to}"]`);
        if (!el) continue;
        const [fx, fy] = sqXY(a.from, orient);
        el.style.transition = "none";
        el.style.transform = this.ptf(fx, fy);
        els.push([el, a.to]);
      }
      this.pcs.offsetWidth; // reflow
      for (const [el, to] of els) {
        const [tx, ty] = sqXY(to, orient);
        el.style.transition = "";
        el.style.transform = this.ptf(tx, ty);
      }
    }
    this.renderArrows();
  }
  findKing(c) { for (const row of this.chess.board()) for (const p of row) if (p && p.type === "k" && p.color === c) return p.square; return null; }
  renderArrows() {
    const o = this.state.orient;
    let s = "";
    for (const a of this.state.arrows || []) {
      const [x1, y1] = sqXY(a.from, o), [x2, y2] = sqXY(a.to, o);
      const c = a.color || "g";
      const cx1 = x1 * 100 + 50, cy1 = y1 * 100 + 50, cx2 = x2 * 100 + 50, cy2 = y2 * 100 + 50;
      const w = a.w || 16, op = a.op || 0.8;
      const dx = Math.abs(x2 - x1), dy = Math.abs(y2 - y1);
      const mk = `url(#${this.markerIds[c]})`;
      if ((dx === 1 && dy === 2) || (dx === 2 && dy === 1)) {
        // knight: L-shape
        const mx = dy === 2 ? cx1 : cx2, my = dy === 2 ? cy2 : cy1;
        const ex = cx2 - Math.sign(cx2 - mx) * 28, ey = cy2 - Math.sign(cy2 - my) * 28;
        s += `<path class="a-${c}" d="M${cx1},${cy1} L${mx},${my} L${ex},${ey}" stroke-width="${w}" opacity="${op}" fill="none" stroke-linejoin="round" marker-end="${mk}"/>`;
      } else {
        const len = Math.hypot(cx2 - cx1, cy2 - cy1);
        const ex = cx2 - ((cx2 - cx1) / len) * 28, ey = cy2 - ((cy2 - cy1) / len) * 28;
        s += `<line class="a-${c}" x1="${cx1}" y1="${cy1}" x2="${ex}" y2="${ey}" stroke-width="${w}" opacity="${op}" marker-end="${mk}"/>`;
      }
    }
    this.arG.innerHTML = s;
  }
  sqAt(e) {
    if (this.v3) {
      // The board is tilted, so map the pointer through the browser's own 3D hit-testing.
      let els = [];
      try { els = document.elementsFromPoint(e.clientX, e.clientY); } catch (_) {}
      // hits: floor squares (.sq) and piece hit boxes (.ph, sized to the drawn piece), nearest first
      const hits = [];
      for (const n of els) {
        if (!n.dataset || !n.dataset.sq || !this.el.contains(n)) continue;
        if (n.classList.contains("sq")) hits.push({ sq: n.dataset.sq, pc: false });
        else if (n.classList.contains("ph") && !n.parentNode.classList.contains("lifted")) hits.push({ sq: n.dataset.sq, pc: true });
      }
      if (!hits.length) return null;
      const from = this.drag ? this.drag.from : this.sel;
      if (this.state.onSquare) { const f = hits.find((h) => !h.pc); return (f || hits[0]).sq; }
      if (from) {
        // a standing piece can hide the square behind it: prefer a legal destination square under the pointer
        const ds = this.dests(from);
        const hit = hits.find((h) => !h.pc && ds.includes(h.sq)) || hits.find((h) => h.pc && ds.includes(h.sq));
        if (hit) return hit.sq;
      }
      const top = hits[0];
      const movable = (sq) => { const q = this.chess.get(sq); return !!(q && this.canMove(q.color)); };
      if (top.pc && !movable(top.sq)) {
        // the front piece can't move but a movable one stands right behind it: take the movable one
        const alt = hits.find((h) => h.pc && h.sq !== top.sq && movable(h.sq));
        if (alt) return alt.sq;
      }
      return top.sq;
    }
    const r = this.el.getBoundingClientRect();
    const x = Math.floor(((e.clientX - r.left) / r.width) * 8), y = Math.floor(((e.clientY - r.top) / r.height) * 8);
    return xySq(x, y, this.state.orient);
  }
  select(sq) { this.sel = sq; this.render(); }
  bind() {
    const el = this.el;
    el.addEventListener("contextmenu", (e) => e.preventDefault());
    el.addEventListener("pointerdown", (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      if (e.target.closest && e.target.closest(".b3d-tg")) return;
      const sq = this.sqAt(e);
      if (!sq) return;
      if (this.state.onSquare) { this.state.onSquare(sq); return; }
      const p = this.chess.get(sq);
      // tap-to-move onto a destination
      if (this.sel && this.sel !== sq && this.dests(this.sel).includes(sq)) {
        const from = this.sel; this.sel = null; this.tryMove(from, sq, true); return;
      }
      if (p && this.canMove(p.color)) {
        e.preventDefault();
        const pieceEl = this.pcs.querySelector(`.pc[data-sq="${sq}"]`);
        const wasSel = this.sel === sq;
        this.sel = sq; this.render();
        const pe = this.pcs.querySelector(`.pc[data-sq="${sq}"]`);
        this.drag = { from: sq, el: pe, x0: e.clientX, y0: e.clientY, moved: false, wasSel };
        try { el.setPointerCapture(e.pointerId); } catch (_) {}
      } else {
        if (this.sel) { this.sel = null; this.render(); }
      }
    });
    el.addEventListener("pointermove", (e) => {
      const d = this.drag; if (!d) return;
      if (!d.moved && Math.hypot(e.clientX - d.x0, e.clientY - d.y0) < 5) return;
      d.moved = true;
      if (this.v3) {
        const sz = el.getBoundingClientRect().width / 8 * 1.15;
        if (!d.ghost && d.el) {
          d.ghost = document.createElement("div");
          d.ghost.className = "pc-ghost " + [...d.el.classList].filter((c) => /^[wb][KQRBNP]$/.test(c)).join(" ");
          d.ghost.style.width = d.ghost.style.height = sz + "px";
          document.body.appendChild(d.ghost);
          d.el.classList.add("lifted");
        }
        if (d.ghost) d.ghost.style.transform = `translate(${e.clientX - sz / 2}px,${e.clientY - sz * 0.8}px)`;
        const over3 = this.sqAt(e);
        this.sqs.querySelectorAll(".hover").forEach((n) => n.classList.remove("hover"));
        if (over3 && this.dests(d.from).includes(over3)) { const [ox, oy] = sqXY(over3, this.state.orient); this.sqs.children[oy * 8 + ox].classList.add("hover"); }
        return;
      }
      const r = el.getBoundingClientRect(), size = r.width / 8;
      const x = e.clientX - r.left - size / 2, y = e.clientY - r.top - size / 2;
      if (d.el) { d.el.classList.add("dragging"); d.el.style.transform = `translate(${x}px,${y}px) scale(1.12)`; }
      const over = this.sqAt(e);
      this.sqs.querySelectorAll(".hover").forEach((n) => n.classList.remove("hover"));
      if (over && this.dests(d.from).includes(over)) {
        const [ox, oy] = sqXY(over, this.state.orient);
        this.sqs.children[oy * 8 + ox].classList.add("hover");
      }
    });
    const end = (e) => {
      const d = this.drag; if (!d) return;
      const to = this.sqAt(e);
      this.drag = null;
      if (d.ghost) d.ghost.remove();
      if (d.moved) {
        if (to && to !== d.from && this.dests(d.from).includes(to)) { this.sel = null; this.tryMove(d.from, to, false); }
        else { this.render(); }
      } else if (d.wasSel) { this.sel = null; this.render(); }
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", () => { if (this.drag) { if (this.drag.ghost) this.drag.ghost.remove(); this.drag = null; this.render(); } });
  }
  tryMove(from, to, animate) {
    const cb = this.state.onMove;
    const ok = cb ? cb(from, to, animate) : false;
    if (!ok) this.render();
  }
  shake() { this.el.classList.remove("shake"); void this.el.offsetWidth; this.el.classList.add("shake"); }
}

// Static mini board HTML (for cards)
export function miniBoard(fen, orient) {
  const ch = new Chess(fen);
  let s = `<div class="mini">`;
  const bd = ch.board();
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
    const r = orient === "w" ? y : 7 - y, f = orient === "w" ? x : 7 - x;
    const p = bd[r][f];
    s += `<i class="${(x + y) % 2 ? "dk" : "lt"}${p ? " pc " + p.color + p.type.toUpperCase() : ""}"></i>`;
  }
  return s + "</div>";
}

// Lightweight position for lessons: arbitrary pieces (no kings required), white always to move.
// spec: map square -> {color, type}
export class LitePos {
  constructor(map, destsFn) { this.map = map || {}; this.destsFn = destsFn; }
  get(sq) { const p = this.map[sq]; return p ? { color: p.color, type: p.type } : null; }
  turn() { return "w"; }
  inCheck() { return false; }
  board() {
    const rows = [];
    for (let r = 7; r >= 0; r--) {
      const row = [];
      for (let f = 0; f < 8; f++) { const sq = FILES[f] + (r + 1); const p = this.map[sq]; row.push(p ? { square: sq, type: p.type, color: p.color } : null); }
      rows.push(row);
    }
    return rows;
  }
  moves({ square }) { return (this.destsFn ? this.destsFn(square, this.map) : []).map((to) => ({ to })); }
}
export function parseSpec(spec) {
  const map = {}, stars = [];
  for (const t of (spec || "").split(/\s+/).filter(Boolean)) {
    if (t[0] === "*") { stars.push(t.slice(1)); continue; }
    const L = t[0], sq = t.slice(1);
    map[sq] = { color: L === L.toUpperCase() ? "w" : "b", type: L.toLowerCase() };
  }
  return { map, stars };
}
// Pseudo-legal moves for a single piece (white moves up the board), used in lessons.
export function liteReach(sq, map) {
  const p = map[sq]; if (!p) return [];
  const f0 = sq.charCodeAt(0) - 97, r0 = +sq[1] - 1;
  const out = [];
  const at = (f, r) => (f < 0 || f > 7 || r < 0 || r > 7 ? undefined : map[FILES[f] + (r + 1)] || null);
  const add = (f, r) => out.push(FILES[f] + (r + 1));
  const slide = (dirs) => { for (const [df, dr] of dirs) { let f = f0 + df, r = r0 + dr; while (true) { const q = at(f, r); if (q === undefined) break; if (q) { if (q.color !== p.color) add(f, r); break; } add(f, r); f += df; r += dr; } } };
  const step = (dirs) => { for (const [df, dr] of dirs) { const q = at(f0 + df, r0 + dr); if (q === undefined) continue; if (!q || q.color !== p.color) add(f0 + df, r0 + dr); } };
  const R = [[1, 0], [-1, 0], [0, 1], [0, -1]], B = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  if (p.type === "r") slide(R);
  else if (p.type === "b") slide(B);
  else if (p.type === "q") slide(R.concat(B));
  else if (p.type === "k") step(R.concat(B));
  else if (p.type === "n") step([[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]]);
  else if (p.type === "p") {
    const d = p.color === "w" ? 1 : -1;
    if (at(f0, r0 + d) === null) { add(f0, r0 + d); const start = p.color === "w" ? 1 : 6; if (r0 === start && at(f0, r0 + 2 * d) === null) add(f0, r0 + 2 * d); }
    for (const df of [-1, 1]) { const q = at(f0 + df, r0 + d); if (q && q.color !== p.color) add(f0 + df, r0 + d); }
  }
  return out;
}
