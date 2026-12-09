# Opening Lab: learning design principles

Every feature should follow these rules. The motivation layer (`src/motivation.js`) implements the daily plan, streaks, XP and badges. Other modules plug into it through `ctx.motivation`.

## 1. Retrieval over review
Learners produce the answer (play the move, pick the option, type the word) before seeing it. Never show the solution first; offer hints in steps (where to look, then which piece, then the move). Testing beats restudying across ages and subjects. [Agarwal et al. 2021](https://link.springer.com/10.1007/s10648-021-09595-9), [Donoghue & Hattie 2021](https://www.doi.org/10.3389/feduc.2021.581216)

## 2. Space it out
Anything learned should come back on a growing schedule (1, 3, 7, 21 days; reset or shorten after a miss). Spaced retrieval vs massed practice: g ≈ 0.74. Expanding and uniform schedules perform about the same, so keep it simple. [Latimier et al. 2021](https://link.springer.com/10.1007/s10648-020-09572-8)

## 3. Interleave, but block brand-new ideas first
Mix concepts in review and daily plans (g ≈ 0.42, with high variability). The first exposure to a new pattern stays blocked: introduce it on its own, then mix it in. [Brunmair & Richter 2019 (via PMC review)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10950551)

## 4. Worked examples, then fade
Novices start with worked examples (animated move, arrows, why). Guidance then fades: example, then completion (the learner plays the last move), then full problem. Strong learners skip ahead (expertise reversal). [Worked-example effect](https://en.wikipedia.org/wiki/Worked-example_effect), [Kalyuga 2007](https://www.uky.edu/~gmswan3/EDC608/Kalyuga2007_Article_ExpertiseReversalEffectAndItsI.pdf)

## 5. Mastery before moving on
Skills have levels. Advance on consistent success, not a single solve. Use about 80–90% over the last 5–8 attempts, with at least 2 distinct positions solved on the first try. Mastered levels keep returning for spaced review. Higher thresholds mostly delay forgetting rather than prevent it, so pair the threshold with review. [Mastery learning](https://en.wikipedia.com/wiki/Mastery_learning), [Matayoshi et al. (ALEKS)](https://jedm.educationaldatamining.org/index.php/JEDM/article/download/900/254)

## 6. Teach patterns in many disguises
Chess skill is pattern recognition (chunking/templates). Each concept (pin, fork, back-rank mate…) gets many different-looking positions, from 3–4 pieces up to crowded middlegames. Always name the pattern after a solve. [Gobet & Campitelli](https://core.ac.uk/download/334073.pdf), [Steps Method](https://lichess.org/@/HanSchut/blog/the-steps-method-for-learning-and-teaching-chess/L74I4Ihq)

## 7. Explain errors concretely
When a move is wrong, say why in one sentence, then show the refutation (the next 2–3 moves) on the board. Feedback must be specific and immediate; kids get one short sentence plus an animation.

## 8. Coaches, not clutter
Coach characters raise motivation and learning for K-12 learners (g ≈ 0.42 for learning, 0.48 for motivation). They should react (happy/thinking/oops) and point at what matters. Avoid decorative animation during problem solving: simple 2D-style presentation beats busy 3D. [Schroeder et al.](https://par.nsf.gov/servlets/purl/10591742), [Castro-Alonso et al. 2021](https://repub.eur.nl/pub/133141)

## 9. Motivation: autonomy, competence, relatedness
- Autonomy: learners choose the daily goal (5/10/15 min), focus, coach, and can hide streaks or shuffle the plan.
- Competence: progress is shown as skills mastered, not raw points. XP rewards first-try solves, reviews and level-ups. Exploring is capped so it can't out-earn retrieval practice.
- No guilt: streaks have freeze days (one earned per 7 days, hold 2); breaks earn a "Welcome back" badge; no shaming copy. Loss-aversion streaks and leaderboards drive logins but can crowd out intrinsic motivation and invite gaming. [Gamification misuse in Duolingo](https://ar5iv.labs.arxiv.org/html/2203.16175)
- Hooks that serve learning: unlocks after mastery (Dinosaur Chess lets kids "fight the dinosaur" after a lesson, which is the grabbing point). Stories and characters for young kids (Story Time Chess). [TES on Dinosaur Chess](https://www.tes.com/news/check-out-mate), [Story Time Chess](https://geekdad.com/2022/11/geekmom-review-story-time-chess/)

## 10. Session shape
Five to fifteen minutes per day: one review, one new idea, one playful activity (game/sprint), then optional extras. Celebrate goal completion and level-ups briefly; respect `prefers-reduced-motion`.

---
### Integration contract (`ctx.motivation`)
- `onProgress(kind, meta)` gives quiet XP for one unit of work. Kinds and XP: `solve` 8 (12 with `meta.firstTry`), `review` 8, `drill` 10, `lesson` 25, `mastery` 10 (one practice item in a concept), `masteryLevel` 30 (celebrates; pass `meta.name`), `game` 15, `kids` 10, `train` 12, `quiz` 6. `meta.key` adds a per-key counter (`kind:key`).
- `award(kind, amount, meta)`: same, with an explicit XP amount and a "+N XP" toast.
- A module may export `planItems({goal, focus, weak})` returning `[{ id, kind:'review'|'new'|'game', icon, title, sub, href, mins, need:{k, n}, why }]`. An item counts as done when `onProgress(k)` has fired `n` times since the plan was made. Read providers are `ctx.mastery`, `ctx.kids` and `ctx.train`.
- Legacy progress (opening puzzles, drills, course lessons, explored lines, game-mistake reviews) is detected automatically by diffing `P`, so those modules need no changes. Do not also call `onProgress` for them, or XP is counted twice.
