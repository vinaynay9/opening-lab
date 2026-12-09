# Parallel build — ownership rules
Each agent edits ONLY the files it owns. Shared files (app.js, board.js, style.css, tree.js, analyze.js, why.js, engine.js) belong to the agent named below; ask the integrator (main session) in your final report for anything else.
- openings-a: src/d5.js, src/club2.js
- openings-b: src/d6.js, src/club3.js
- openings-ui: src/mistakes.js (+ src/mistakes.css), and in src/app.js ONLY homeView() and openingView() regions
- kids: src/kids.js, src/kids-data.js, src/kids.css
- mastery: src/mastery.js, src/mastery-data.js, src/mastery.css, tools/ for puzzle prep, public/data/
- train: src/train.js, src/train.css, src/board.js (3D view option only, keep API backward compatible)
- motivation: src/motivation.js, src/motivation.css
- auth: src/auth.js, src/auth.css, supabase/ (SQL schema)
- main session: everything else, public/chars/, Chrome/browser, deploys.
Build to your own folder: `OUT=/tmp/<agent>-dist node build.mjs` (never write dist/). Serve with `python3 -m http.server <your port> -d /tmp/<agent>-dist`.
Ports: openings-a 8801, openings-b 8802, openings-ui 8803, kids 8804, mastery 8805, train 8806, motivation 8807, auth 8808.
Shared context passed to modules (CTX in app.js): { app, header(active), bindHeader(), P (persisted state object; namespace your keys, e.g. P.kids), save(), setKey(fn), OPS, BY, hosted, toast(msg), esc(s), route(), motivation, auth, mastery }.
motivation API (others may call, must be safe if stub): motivation.award(kind, amount, meta), motivation.onProgress(kind, meta), motivation.chip().
