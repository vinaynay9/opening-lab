// Clean URLs (chess.vinays.dev/dash, /login, /puzzles, /op/italian/learn) on top of the app's
// internal "#a-b-c" route names. Internal links can keep using href="#plan" etc.: clicks and
// location.hash writes are turned into real paths here, and curHash() gives every module the
// route in the old "#a-b-c" form no matter which URL style is in the address bar.
const OUT = { landing: "", plan: "dash", account: "login", practice: "puzzles", home: "openings", learn: "basics" };
const IN = {}; for (const k in OUT) if (OUT[k]) IN[OUT[k]] = k;

export function isRouteHash(h) { return /^#[a-z]/i.test(h || "") && !/[=&]/.test(h); }
export function hashToPath(h) {
  const parts = String(h).replace(/^#/, "").split("-");
  if (parts[0] in OUT) parts[0] = OUT[parts[0]];
  const segs = parts.filter((x, i) => i > 0 || x);
  return "/" + segs.map(encodeURIComponent).join("/");
}
export function curParts() {
  if (typeof location === "undefined") return ["landing"];
  if (isRouteHash(location.hash)) return location.hash.slice(1).split("-");
  const seg = location.pathname.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean).map((s) => { try { return decodeURIComponent(s); } catch (e) { return s; } });
  if (!seg.length || seg[0] === "index.html") return ["landing"];
  if (IN[seg[0]]) seg[0] = IN[seg[0]];
  return seg;
}
export function curHash() { return "#" + curParts().join("-"); }
export function go(h, replace) {
  const path = hashToPath(h);
  if (replace) history.replaceState(null, "", path); else history.pushState(null, "", path);
}
// Turn a "#route" left in the address bar (old links, location.hash = "...") into a clean path.
export function normalize() {
  if (typeof location !== "undefined" && isRouteHash(location.hash)) history.replaceState(null, "", hashToPath(location.hash) + location.search);
}
export function installNav(route) {
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.target === "_blank") return;
    const h = a.getAttribute("href");
    if (!isRouteHash(h)) return;
    e.preventDefault();
    go(h);
    route();
  });
  window.addEventListener("popstate", () => route());
  window.addEventListener("hashchange", () => { if (isRouteHash(location.hash)) { normalize(); route(); } });
}
