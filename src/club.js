// "Club favorite" lines: moves opponents play often at club level that aren't the best,
// with the recommended way to answer them. Merged into each opening's tree with a club flag.
export default {
italian: [
["Club favorite: 3...h6?! (slow 'safety' move)","e4 e5 Nf3 Nc6 Bc4 h6 {Very common at club level: Black stops Ng5 and Bg5 ideas, but spends a whole move on a pawn that develops nothing.} c3 {Use the free tempo to build the ideal center. c3 prepares d4 so that if ...exd4 you can recapture with a pawn and keep two center pawns.} Nf6 {Black finally develops and hits e4.} d4 {Strike now. You're a full move ahead in development, so opening the center favors you.} exd4 cxd4 {Two pawns side by side on e4 and d4 control every central square.} Bb4+ Bd2 {Block the check and offer a trade of dark-squared bishops.} Bxd2+ Nbxd2 {Recapture with the knight so it supports e4.} d5 {Black has to break your center or get crushed.} exd5 Nxd5 O-O {Castle. Next Qb3 hitting d5 and f7, and Rfe1. Black's slow ...h6 left him behind.}"],
["Club favorite: 6...Bg4?! early pin","e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O Bg4 {Popular at club level: Black pins your knight to the queen. It looks active, but it lets you gain time.} h3 {Ask the bishop right away. It must take on f3 or retreat; either way you gain something.} Bxf3 {Most players trade. (If 6...Bh5, g4 and Nbd2 chase it later.)} Qxf3 {You get the bishop pair, and the queen now eyes f7 together with the c4-bishop.} O-O Nd2 {Heading to b3 or f1–g3. Plan: Qg3, f4 or a kingside build-up with your two bishops.}"]
],
ruy: [
["Club favorite: 4...b5 (kick the bishop early)","e4 e5 Nf3 Nc6 Bb5 a6 Ba4 b5 {This is what you'll see most often at club level. Black kicks the bishop off the a4–e8 diagonal right away, before White has castled. It's playable, but committing the b-pawn this early creates a target on b5.} Bb3 {The best retreat: the bishop stays on the a2–g8 diagonal, aiming straight at f7, Black's weakest square.} Nf6 {Black develops and attacks e4.} O-O {Castle. e4 is safe for now: if ...Nxe4, Re1 and Bd5 tricks win it back with interest.} Be7 a4! {The punishment for an early ...b5: attack it with a pawn immediately. Now ...bxa4 wrecks Black's structure, and defending costs time.} Rb8 {The most common defense: the rook protects b5.} axb5 axb5 {The a-file is open and your a1-rook already controls it.} Nc3 {Pile up on b5: the knight threatens Nxb5. Black must spend another move.} b4 {Black pushes past.} Nd5 {The knight lands on a perfect central outpost, attacking e7 and f6. White has a clear edge.}"],
["Club favorite: 5...Na5 (Norwegian: grab the bishop)","e4 e5 Nf3 Nc6 Bb5 a6 Ba4 b5 Bb3 Na5 {The Norwegian Variation: Black chases your bishop to win the bishop pair. The catch is that Black's knight goes to the rim, and Black's center is underdeveloped.} O-O {Simple and strong: castle and let Black take. (Sharp alternative: 6.Bxf7+!? Kxf7 7.Nxe5+ with a dangerous attack.)} d6 d4 {Hit the center while Black's knight sits on a5 doing nothing for e5.} Nxb3 axb3 {Recapturing toward the center opens the a-file for your rook. Black's b5 pawn is now a long-term target.} f6 {Black has to prop up e5.} c4 {Strike at b5 and open more queenside lines. Black is behind in development and his king is still in the center.}"],
["Club favorite: 6...Bc5?! (the fork trick)","e4 e5 Nf3 Nc6 Bb5 a6 Ba4 b5 Bb3 Nf6 O-O Bc5 {Very natural, and very common, but it allows a classic tactic.} Nxe5! {The fork trick! It looks like it drops a knight...} Nxe5 d4 {...but this pawn forks the c5-bishop and the e5-knight. Black can't save both.} Bxd4 Qxd4 {Material is level again, but your queen dominates the center.} d6 f4 {Kick the e5-knight. You have a huge pawn center and a lead in development.}"],
["Club favorite: 3...Nd4 (Bird's Defense)","e4 e5 Nf3 Nc6 Bb5 Nd4 {Bird's Defense: Black trades knights to get a pawn to d4. Club players like it because it dodges theory.} Nxd4 {Take: there's no reason to retreat.} exd4 O-O {Castle. The d4 pawn cramps you a little, but it is cut off from its army and can become weak.} c6 Bc4 {Bishop to its best diagonal, aiming at f7.} Nf6 Re1 {Hit e-file pressure: e4–e5 is coming with tempo on the knight.} d6 c3 {Undermine d4. Once it falls, Black is left with no center at all.}"],
["Club favorite: 3...g6","e4 e5 Nf3 Nc6 Bb5 g6 {A Fianchetto Defense; looks solid, but it's slow and weakens the dark squares around Black's king.} c3 {Prepare d4 to build a big center before Black's bishop reaches g7.} a6 Ba4 d6 d4 {Center first.} Bd7 O-O {Castle. Plan: d5 gaining space, or Bg5 targeting the weakened f6 square.} Bg7 {Black finishes the fianchetto, but you're well ahead in space.}"]
],
scotch: [
["Club favorite: 4...Bb4+?! (pointless check)","e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bb4+ {Checks are tempting, but this one just helps you.} c3 {Block with a pawn that also gains time on the bishop.} Bc5 Be3 {Defend d4 with a developing move. Black has lost a tempo compared to the Classical line.} Bb6 Nf5 {The knight jumps forward, eyeing g7 and d6.}"],
["Club favorite: 3...d6 (holding e5)","e4 e5 Nf3 Nc6 d4 d6 {Black refuses to give up the center but blocks in the f8-bishop.} Bb5 {Pin the c6-knight, adding pressure on e5.} Bd7 Nc3 {Develop. Black's position is cramped.} exd4 Nxd4 Nf6 O-O Be7 {Black is solid but passive. You have more space: plan f4, Kh1, Be3.}"],
["Club favorite: 4...Qf6","e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qf6 {An early queen sortie: eyes d4 and f2, but brings the queen out too early.} Be3 {Defend d4 calmly.} Bc5 c3 {Rock-solid d4. Black's queen will become a target for Nf5/Nb5 or Qd2–g5 ideas.} Nge7 Bc4 {Develop with a hit on f7. You're comfortably ahead in development.}"]
],
vienna: [
["Club favorite: 3...Nc6?! vs the Gambit","e4 e5 Nc3 Nf6 f4 Nc6 {Natural, but it lets you gain lots of time.} fxe5 {Kick the knight.} Nxe5 d4 {Gain time again and grab the center.} Ng6 e5 {Third tempo: the f6-knight must go home.} Ng8 Nf3 {Black has undeveloped himself completely. You have a huge space advantage.}"]
],
kingsgambit: [
["Club favorite: 3...Be7 (Cunningham)","e4 e5 f4 exf4 Nf3 Be7 {Black prepares ...Bh4+ to annoy your king.} Bc4 {Develop; if ...Bh4+, you calmly play Kf1.} Bh4+ Kf1 {Your king is fine on f1. It can't castle, but Black's bishop on h4 is offside.} d5 Bxd5 {Take the pawn: the bishop is strong in the center.} Nf6 Bb3 {Keep the bishop on the a2–g8 diagonal. Next d4 and Bxf4.}"],
["Club favorite: 3...Nc6","e4 e5 f4 exf4 Nf3 Nc6 {Developing, but it doesn't fight for f4.} d4 {Take the center.} d5 exd5 Qxd5 Nc3 {Gain time on the queen.} Qa5 Bxf4 {You've regained the gambit pawn with a lead in development.}"]
],
friedliver: [
["Club favorite: 4...h6?? (stopping Ng5 too late)","e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 h6 {Black tries to chase the knight, but it's already on g5. This is a blunder seen in many club games.} *Nxf7 {Fork! The knight hits the queen on d8 and the rook on h8. Black can't take it, because f7 is protected by your bishop.} Qe7 Nxh8 {You've won a full rook. Black's next ...d5 tries to trap the knight, but you're simply winning.}"]
],
fourknights: [
["Club favorite: 4...d6","e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 d6 {Solid but passive: the f8-bishop is blocked in.} d4 {Strike the center while the c6-knight is pinned in front of e5.} Bd7 O-O {Castle; pressure on e5 builds.} exd4 Nxd4 Be7 Re1 {More space and free pieces for you.}"]
],
smithmorra: [
["Club favorite: 3...d5 (decline in the center)","e4 c5 d4 cxd4 c3 d5 {A common way to avoid the gambit.} exd5 Qxd5 cxd4 {Now you have a classic isolated d-pawn position with active pieces.} Nc6 Nf3 {Develop and protect d4.} Bg4 Be2 {Break the pin before it's a problem. Then O-O, Nc3 with tempo on the queen.}"]
],
alapin: [
["Club favorite: 2...Nc6","e4 c5 c3 Nc6 {Developing, but it doesn't stop d4.} d4 {Exactly what the Alapin wants: a full center.} cxd4 cxd4 d5 {Black hits back.} exd5 Qxd5 Nf3 {Develop; next Nc3 with tempo on the queen.}"]
],
grandprix: [
["Club favorite: 3...e5?!","e4 c5 Nc3 Nc6 f4 e5 {Blocks the center, but it creates a hole on d5 and lets you aim at f7.} Nf3 d6 Bc4 {The bishop eyes f7 and the d5 square. Plan: O-O, d3, f5 for a kingside attack.}"]
],
najdorf: [
["Club favorite: 6.f4 (Amsterdam)","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 f4 {Common at club level: White wants e5 or f5.} e5 {Hit the knight and fight for the e5 square.} Nf3 Nbd7 {Hold e5 with the knight.} a4 Be7 {Solid. Play ...O-O, ...exf4 at the right moment, and ...Nc5.}"],
["Club favorite: 6.Bd3?!","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bd3 {Natural-looking but passive: the bishop blocks the d-file and doesn't pressure anything.} e5 {Kick the d4-knight; Black gets a great center.} Nde2 Be7 O-O O-O Ng3 b5 {Comfortable for Black: queenside expansion and ...Bb7 hitting e4.}"],
["Club favorite: 3.Bc4 (Bowdler)","e4 c5 Nf3 d6 Bc4 {Aims at f7, but the bishop bites on granite after ...e6.} Nf6 d3 e6 {Blunt the bishop.} O-O Be7 {Black is solid; aim for ...a6, ...b5 gaining time on the bishop.}"]
],
dragon: [
["Club favorite: 6.Bc4 (without the Yugoslav)","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Bc4 {Common at club level: the bishop eyes f7.} Bg7 O-O O-O h3 Nc6 {Black has a dream Dragon: ...Nxd4, ...Bd7, ...Rc8 and ...Qa5 come quickly.}"],
["Club favorite: 6.Bg5","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Bg5 {Pins the knight but doesn't fit with f3/Qd2 plans.} Bg7 Qd2 Nc6 Nb3 O-O {Black is comfortable; next ...Be6 and ...Rc8.}"]
],
acceldragon: [
["Club favorite: 5.Nxc6?! bxc6","e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nxc6 {Trading helps Black: the b-pawn recaptures toward the center.} bxc6 Nc3 Bg7 Bd3 Nf6 O-O O-O {Black has an open b-file, a strong bishop and central pawns.}"]
],
sveshnikov: [
["Club favorite: 6.Nxc6?! bxc6","e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Nxc6 {Releases all the tension; Black's structure improves.} bxc6 Bc4 Bb4 O-O O-O {Black is very comfortable: ...d5 is coming.}"],
["Club favorite: 6.Nde2","e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Nde2 {A quiet retreat.} Bc5 Ng3 d6 Bc4 {Equal; Black continues ...O-O and ...Be6 trading White's strong bishop.}"]
],
french: [
["Club favorite: 3.Bd3?!","e4 e6 d4 d5 Bd3 {Develops, but leaves d4 underprotected.} c5 {Hit d4 at once.} exd5 Qxd5 {The queen centralizes with tempo-free development.} Nf3 cxd4 O-O Nc6 {Black has an easy game: the d4 pawn is extra for now.}"]
],
carokann: [
["Club favorite: 3.e5 Bf5 4.g4?!","e4 c6 d4 d5 e5 Bf5 g4 {Aggressive: kicks the bishop, but weakens White's kingside.} Be4 {Calm; the bishop is safe here.} f3 Bg6 h4 h5 {Stop h5! White's pawns are now overextended.}"],
["Club favorite: 3.Bd3?!","e4 c6 d4 d5 Bd3 {Loose development.} Nf6 e5 Nfd7 Nf3 c5 c3 Nc6 {A French-like structure where your bishop isn't locked in.}"]
],
scandi: [
["Club favorite: 4.Nf3 Nf6 5.Bc4","e4 d5 exd5 Qxd5 Nc3 Qa5 Nf3 Nf6 Bc4 c6 d3 Bg4 {Pin; play ...e6, ...Nbd7 and castle.} h3 Bh5 {Solid Scandinavian setup.}"]
],
alekhine: [
["Club favorite: 3.Bc4","e4 Nf6 e5 Nd5 Bc4 {Hits the knight.} Nb6 Bb3 c5 d3 Nc6 {Black is fine: ...d6 or ...c4 next.}"],
["Club favorite: 4.f4?!","e4 Nf6 e5 Nd5 d4 d6 f4 {Overextends.} dxe5 fxe5 c5 c3 Nc6 Nf3 Bg4 {Pressure on d4 and e5.}"]
],
pirc: [
["Club favorite: 4.Bc4","e4 d6 d4 Nf6 Nc3 g6 Bc4 Bg7 Qe2 c6 {Stop Bb5+ and prepare ...d5 or ...b5.} e5 dxe5 dxe5 Nd5 {The knight is safe: c6 guards it.}"]
],
modern: [
["Club favorite: 4.Bc4","e4 g6 d4 Bg7 Nc3 d6 Bc4 c6 {Prepares ...b5 and ...d5.} Qf3 e6 {Block the f7 attack; ...Ne7 and ...d5 follow.}"]
],
petrov: [
["Club favorite: 4.Nxf7?! (Cochrane Gambit)","e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 {White sacrifices a knight for a pawn and attack.} Kxf7 d4 {Center first.} Be7 Bd3 Re8 O-O Kg8 {Castle by hand: you're a piece for two pawns up.}"],
["Club favorite: 5.Qe2 (queen trade)","e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Qe2 Qe7 {Mirror the pin.} d3 Nf6 Bg5 Qxe2+ Bxe2 Be7 {Queens are off and Black has no problems: an equal endgame.}"]
],
berlin: [
["Club favorite: 4.d4","e4 e5 Nf3 Nc6 Bb5 Nf6 d4 exd4 O-O Be7 e5 Ne4 Nxd4 O-O {Black castles with a centralized knight on e4 and easy play.}"]
],
qg: [
["Club favorite: 2...Bf5 (Baltic)","d4 d5 c4 Bf5 {Develops the bishop before ...e6, but leaves b7 weak.} Nc3 {Develop and hit d5.} e6 Nf3 c6 Qb3 {The standard punishment: attack b7 and d5 at the same time.} Qb6 c5 {Gain space with tempo on the queen.}"],
["Club favorite: 2...Nf6?! (Marshall)","d4 d5 c4 Nf6 {Allows you to win the center.} cxd5 Nxd5 e4 {Gain time on the knight.} Nf6 Nc3 {Ideal center: e4 and d4.}"]
],
london: [
["Club favorite: 2...Nf6 3.e3 Bf5","d4 d5 Bf4 Nf6 e3 Bf5 {Black copies the London setup. Break the symmetry with c4, hitting d5 while Black's bishop has left the queenside.} c4 {Hit d5 while the bishop has left the queenside.} e6 Nc3 {Pressure on b7 with Qb3 next.}"]
],
catalan: [
["Club favorite: 3...b6","d4 Nf6 c4 e6 g3 b6 Bg2 Bb7 Nf3 Bb4+ Bd2 Be7 Nc3 {Queen's Indian style; play O-O, Qc2, e4.}"]
],
jobava: [
["Club favorite: 3...g6","d4 d5 Nc3 Nf6 Bf4 g6 Nb5 {Threat Nxc7+.} Na6 e3 Bg7 Nf3 O-O {Plan: Be2, h4–h5 attack.}"]
],
english: [
["Club favorite: 1...d5?!","c4 d5 cxd5 Qxd5 Nc3 {Gain time on the queen.} Qa5 Nf3 Nf6 d4 {Classical center with tempo.}"],
["Club favorite: 1...e5 3...Bc5","c4 e5 Nc3 Nc6 g3 Bc5 Bg2 d6 e3 {Blunt the bishop; Nge2 and d4 next.}"]
],
reti: [
["Club favorite: 1...e5?!","Nf3 e5 Nxe5 {Free pawn.} Nc6 Nxc6 dxc6 {Black has development for the pawn; play d3, e4, Be2.}"]
],
kia: [
["Club favorite: 1...d5 2...Nf6 3...e6","Nf3 d5 g3 Nf6 Bg2 e6 O-O c5 d3 Nc6 Nbd2 Be7 e4 {Typical KIA.}"]
],
bird: [
["Club favorite: 1...d5 2...Bg4","f4 d5 Nf3 Bg4 e3 Nd7 Be2 {Solid; trade the pin.}"]
],
colle: [
["Club favorite: 3...Bg4","d4 d5 Nf3 Nf6 e3 Bg4 Be2 e6 O-O {Calm; c4 or Nbd2 + c3 next.}"]
],
qgd: [
["Club favorite: 3.e3?! (passive)","d4 d5 c4 e6 e3 {Locks in the c1-bishop.} Nf6 Nf3 c5 {Strike at once. Black is fine.}"]
],
qga: [
["Club favorite: 3.Qa4+","d4 d5 c4 dxc4 Qa4+ {Regains the pawn early, but the queen gets exposed.} c6 Qxc4 Nf6 Nf3 Bf5 {Develop with tempo ideas against the queen.}"]
],
slav: [
["Club favorite: 4.Nc3 Bf5?! 5.cxd5 6.Qb3","d4 d5 c4 c6 e3 Nf6 Nc3 Bf5 cxd5 cxd5 Qb3 {Hits b7 and d5.} Qb6 Qxb6 axb6 {Fine endgame for Black.}"]
],
semislav: [
["Club favorite: 6.Qc2","d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Qc2 Bd6 Be2 O-O O-O dxc4 Bxc4 b5 {Meran-style expansion.}"]
],
kid: [
["Club favorite: 5.Bd3?!","d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Bd3 O-O Nge2 e5 d5 a5 {...Na6–c5 hits the d3-bishop.}"]
],
nimzo: [
["Club favorite: 4.Bd2","d4 Nf6 c4 e6 Nc3 Bb4 Bd2 O-O Nf3 d5 e3 b6 {Black develops easily: ...Bb7, ...Nbd7 and ...c5 come next.}"],
["Club favorite: 4.Qb3","d4 Nf6 c4 e6 Nc3 Bb4 Qb3 c5 dxc5 Nc6 Nf3 Ne4 {...Ne4 hits c3 and c5 with tempo; Black is very active.}"]
],
qid: [
["Club favorite: 4.Bf4","d4 Nf6 c4 e6 Nf3 b6 Bf4 Bb7 e3 Bb4+ Nbd2 O-O {Comfortable for Black: the check pushed White's knight to the passive d2 square.}"]
],
grunfeld: [
["Club favorite: 4.e3","d4 Nf6 c4 g6 Nc3 d5 e3 Bg7 Nf3 O-O Be2 c5 O-O cxd4 exd4 Nc6 {Pressure on d4.}"]
],
benoni: [
["Club favorite: 5.Nxd5?!","d4 Nf6 c4 c5 d5 e6 Nc3 exd5 Nxd5 Nxd5 Qxd5 d6 Nf3 Be6 Qd2 {Black is ahead in development.}"]
],
benko: [
["Club favorite: 4.a4","d4 Nf6 c4 c5 d5 b5 a4 b4 {Black gets a queenside space edge for free.}"]
],
dutch: [
["Club favorite: 3.Bf4","d4 f5 Nc3 Nf6 Bf4 {Develops, but doesn't pressure anything.} e6 e3 Be7 {Solid: ...O-O, ...d6 and ...Qe8–h5 for a kingside attack.}"]
],
budapest: [
["Club favorite: 4.e3","d4 Nf6 c4 e5 dxe5 Ng4 e3 Nxe5 Nc3 Nbc6 a3 {Equal; Black is active.}"]
],
albin: [
["Club favorite: 5.Nbd2 Bg4","d4 d5 c4 e5 dxe5 d4 Nf3 Nc6 Nbd2 Bg4 h3 Bxf3 Nxf3 {Black continues ...Bc5, ...Nge7.}"]
]
};
