import * as esbuild from "esbuild";
import fs from "fs";
import crypto from "crypto";
import { SUPABASE_URL } from "./src/config.js";
{ const cfg = fs.readFileSync("src/config.js", "utf8"); const jwtRole = (cfg.match(/eyJ[\w-]+\.([\w-]+)\./) || [])[1]; if (/sb_secret_[\w-]{8,}/.test(cfg) || (jwtRole && /service_role/.test(Buffer.from(jwtRole, "base64").toString()))) throw new Error("secret key in config"); }
const r = await esbuild.build({ entryPoints: ["src/app.js"], bundle: true, minify: true, format: "iife", write: false, target: "es2019" });
const js = r.outputFiles[0].text;
const pieces = JSON.parse(fs.readFileSync("src_pieces.json", "utf8"));
const pcss = Object.entries(pieces).map(([k, v]) => `.${k}{background-image:url("${v}")}`).join("\n");
const OUT = process.env.OUT || "dist";
const extraCss = fs.readdirSync("src").filter((f) => f.endsWith(".css") && f !== "style.css").sort().map((f) => fs.readFileSync("src/" + f, "utf8")).join("\n");
const css = fs.readFileSync("src/style.css", "utf8") + "\n" + extraCss + "\n" + pcss;
const script = js.replace(/<\/script/gi, "<\\/script");
// Content-Security-Policy (GitHub Pages can't send headers, so it goes in a <meta>; frame-ancestors, report-uri and
// sandbox are ignored in <meta> — see supabase/SECURITY.md). The one inline <script> is allowed by its SHA-256 hash, so
// injected inline scripts / on*="" handlers / javascript: URLs can't run. Styles stay 'unsafe-inline' (templates use
// style="" attributes; CSS can't execute script). The Stockfish worker is a same-origin file (worker-src 'self').
const sha = (t) => "'sha256-" + crypto.createHash("sha256").update(t, "utf8").digest("base64") + "'";
const supa = /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test((SUPABASE_URL || "").replace(/\/$/, "")) ? " " + SUPABASE_URL.replace(/\/$/, "") : "";
const CSP = [
  "default-src 'none'",
  `script-src ${sha(script)}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src https://fonts.gstatic.com",
  "img-src 'self' data: https://*.googleusercontent.com",
  `connect-src 'self' https://api.chess.com${supa}`,
  "worker-src 'self'",
  "manifest-src 'self'",
  "media-src 'self'",
  "base-uri 'self'",
  "form-action 'none'",
  "object-src 'none'",
].join("; ");
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="no-referrer">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0f1216">
<base href="/">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22%3E%3Crect width=%22100%22 height=%22100%22 rx=%2222%22 fill=%22%230f1216%22/%3E%3Ctext x=%2250%22 y=%2276%22 font-size=%2272%22 text-anchor=%22middle%22 fill=%22%233dd6b5%22%3E%E2%99%9E%3C/text%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Outfit:wght@500;600;700;800&display=swap" rel="stylesheet">
<title>Opening Lab: Learn chess, one small step a day</title>
<meta name="description" content="Learn chess with short daily lessons for kids and grown-ups: the rules, openings, puzzles and game review. Free to start. No ads.">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Opening Lab">
<meta property="og:title" content="Opening Lab: Learn chess, one small step a day">
<meta property="og:description" content="Short daily chess lessons for kids and grown-ups: the rules, openings, puzzles and game review. Free to start. No ads.">
<meta property="og:url" content="https://chess.vinays.dev/">
<meta property="og:image" content="https://chess.vinays.dev/og.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Opening Lab's cartoon chess buddies next to the words: Learn chess, one small step a day.">
<meta name="twitter:card" content="summary_large_image">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-title" content="Opening Lab">
<style>${css}</style></head>
<body><div id="app"></div><div id="toast"></div>
<script>${script}</script>
</body></html>`;
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(OUT + "/index.html", html);
for (const f of ["stockfish-19-lite-single.js", "stockfish-19-lite-single.wasm"]) fs.copyFileSync("engine/" + f, OUT + "/" + f);
// static assets: anything in public/ is copied as-is (puzzle data, character sprites)
function cp(dir, to) { if (!fs.existsSync(dir)) return; fs.mkdirSync(to, { recursive: true }); for (const f of fs.readdirSync(dir)) { const s = dir + "/" + f, d = to + "/" + f; if (fs.statSync(s).isDirectory()) cp(s, d); else fs.copyFileSync(s, d); } }
cp("public", OUT);
// Clean URLs on GitHub Pages: each top-level path gets its own copy of the app (served with 200),
// and 404.html catches deeper paths like /op/italian/learn.
for (const d of ["dash", "login", "puzzles", "openings", "basics", "kids", "games", "skills", "train", "practice", "progress", "help", "plan", "how", "op", "lesson", "rush", "account", "privacy", "terms", "parents", "train/play", "train/end", "train/coords", "train/vision", "train/review", "plan/week", "plan/how", "skills/mix", "skills/review", "account/welcome"]) { fs.mkdirSync(OUT + "/" + d, { recursive: true }); fs.writeFileSync(OUT + "/" + d + "/index.html", html); }
fs.writeFileSync(OUT + "/404.html", html);
console.log("built", (html.length / 1024).toFixed(0) + "KB");
