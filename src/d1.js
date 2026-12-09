// White 1.e4 open games
export default [
{
id:"italian", name:"Italian Game", eco:"C50–C54", side:"w", fam:"e4", lvl:"Beginner",
tag:"Aim at f7, castle fast, build with c3 + d3/d4.",
summary:"The Italian is the most popular first opening for White. Your bishop goes to c4 and aims at f7. You castle, then build slowly with c3, d3 and a knight trip to g3. It teaches every opening principle and has plenty of traps.",
ideas:["Bishop on c4 targets f7, the square only Black's king defends.","c3 + d3 (or d4) builds a flexible center; Nbd2–f1–g3 brings a knight to the kingside.","a4 grabs queenside space and gives your bishop a safe retreat on a2."],
remember:["Castle before you start pushing pawns.","If Black plays ...Nd4 early, do NOT take on e5. Trade with Nxd4.","Against ...d6 and ...Bg4, h3 and the Nxe5 trick (Legal's mate) is always in the air."],
risks:["Pushing d4 too early can leave e4 weak and lets Black free his game.","Your f2 is as weak as Black's f7. Watch for ...Ng4 and ...Bxf2+ tricks."],
mates:["Legal's mate: Nxe5!, Bxf7+, Nd5# when Black greedily takes your queen.","Smothered mate danger: in the Blackburne Shilling, Nxe5?? Qg5! leads to ...Nf3#.","Bc4 + Ng5 or Qh5/Qf3 ganging up on f7 is the recurring attacking motif."],
lines:[
["Main line: Giuoco Pianissimo","e4 {Grab the center and open lines for your queen and light-squared bishop.} e5 {Black claims the center too.} Nf3 {Develop with tempo: the knight attacks e5.} Nc6 {The most natural defense of e5.} Bc4 {The Italian! The bishop aims at f7, defended only by Black's king.} Bc5 {Giuoco Piano: Black copies you and eyes your f2.} c3 {Prepares d4 and gives the bishop a retreat later.} Nf6 {Black develops and hits e4.} d3 {Modern and calm: protect e4, keep the position solid. d4 can come later.} d6 {Black supports e5 and frees the c8-bishop.} O-O {King safety first.} O-O a4 {Queenside space; gives your bishop the a2 square and prepares a5.} a6 Re1 {Supports e4 and frees f1 for the knight tour Nbd2–f1–g3.} Ba7 Nbd2 {Heading to f1 and g3, the classic Italian regroup.} Ne7 Bb3 {Tuck the bishop back so ...d5 or ...Na5 never comes with tempo.}"],
["vs 3...Nf6: Two Knights Defense","e4 e5 Nf3 Nc6 Bc4 Nf6 {Two Knights: Black counterattacks e4. (For the wild 4.Ng5 see the Fried Liver opening.)} d3 {Calm and strong: protect e4 and keep the Italian setup.} Be7 {If 4...Bc5, play c3 and you're back in the main line.} O-O O-O Re1 {Defend e4 and prepare c3 + d4.} d6 c3 {Same plan as always: c3, Nbd2–f1–g3, or a timely d4.}"],
["vs 3...Be7: Hungarian Defense","e4 e5 Nf3 Nc6 Bc4 Be7 {Hungarian: very solid but passive.} d4 {Punish the slow setup. Open the center while you're ahead in development.} exd4 {If 4...d6, d5 gains space.} Nxd4 Nf6 Nc3 O-O O-O {You have more space and freer pieces. A comfortable edge.}"],
["vs 3...d6: Passive defense","e4 e5 Nf3 Nc6 Bc4 d6 {Solid but it locks in the f8-bishop.} d4 {Strike the center at once.} exd4 {If 4...Bg4, d5 or dxe5 gains space.} Nxd4 Nf6 Nc3 Be7 O-O O-O {Classic space advantage. Plan: f4, Kh1 or Be3 + Qd2.}"],
["vs 3...Nd4: Blackburne Shilling Gambit","e4 e5 Nf3 Nc6 Bc4 Nd4 {A cheap trick: Black hopes for Nxe5?? Qg5! (see Traps).} Nxd4 {Simplest: trade the annoying knight.} exd4 O-O {Castle. You're far ahead in development.} Nf6 Re1 {Overprotect e4 and prepare c3.} d6 c3 {Remove the d4 pawn and open lines; White is clearly better.}"]
],
traps:[
{n:"Legal's Mate",t:"win",d:"The pin on your knight is fake. If Black takes your queen, three minor pieces checkmate.",p:"e4 e5 Nf3 Nc6 Bc4 d6 Nc3 {Develop and invite ...Bg4.} Bg4 h3 Bh5 {Keeping the 'pin'.} *Nxe5! {Ignore the pin! Best for Black now is 6...Nxe5 7.Qxh5 Nxc4 8.Qb5+ winning the piece back.} Bxd1 {Black grabs the queen...} Bxf7+ {Bishop check, protected by the e5-knight.} Ke7 *Nd5# {Legal's mate!}"},
{n:"Blackburne Shilling Trap",t:"avoid",d:"Never grab the e5 pawn after 3...Nd4. The queen comes to g5 and it ends in smothered mate.",p:"e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5? {Looks like a free pawn...} Qg5! {Hits the knight AND g2.} Nxf7?? {Greed: forking queen and rook.} Qxg2 {Now the h1-rook is attacked.} Rf1 Qxe4+ Be2 Nf3# {Smothered mate. The e2-bishop is pinned. Play 4.Nxd4 or 4.O-O instead.}"}
]
},
{
id:"ruy", name:"Ruy Lopez (Spanish)", eco:"C60–C99", side:"w", fam:"e4", lvl:"Intermediate",
tag:"Pressure the e5 defender; long-term squeeze.",
summary:"Top players have used the Ruy Lopez for 500 years. Instead of hitting f7, the bishop pressures the knight that defends e5. White castles, plays Re1, c3 and d4, and slowly builds a big center. It's a great way to learn long-term planning.",
ideas:["Bb5 pressures the c6-knight, the defender of e5.","Classic setup: O-O, Re1, c3, h3, d4. That builds a big, stable center.","Bishop retreats to a4 and b3/c2 where it keeps aiming at Black's king."],
remember:["After 3...a6 4.Ba4, Bxc6 and Nxe5 doesn't win a pawn yet (...Qd4 forks). It works only once e5 is undefended.","h3 before d4 stops ...Bg4 pinning your knight.","Know the Marshall Gambit (8...d5) or avoid it with 8.h3/8.a4."],
risks:["Don't take the bait on g4 in the Fishing Pole trap. Opening the h-file gets you mated.","In the Noah's Ark trap, grabbing on d4 with your queen gets your bishop trapped by ...c5–c4."],
mates:["Fishing Pole: if you play hxg4 after ...Ng4/...h5, the h-file opens and ...Qh4–h2# arrives.","Your long-term attack often comes via Nbd2–f1–g3 and Nf5 aiming at g7."],
lines:[
["Main line: Closed Ruy Lopez","e4 e5 Nf3 Nc6 Bb5 {The Spanish: pressure the knight that guards e5.} a6 {Morphy Defense: ask the bishop right away.} Ba4 {Keep the bishop: on a4 it still pressures c6, the defender of e5. There's no rush to take: 4.Bxc6 dxc6 5.Nxe5? Qd4! forks e5 and e4 and wins the pawn back. (4.Bxc6 is the Exchange Variation, a different plan.)} Nf6 {Develop and hit e4.} O-O {Castle. The e4 pawn is 'poisoned' (see the Open Ruy line).} Be7 {Closed Ruy: calm development.} Re1 {Defend e4 with the rook. That creates a real threat: Bxc6 dxc6 and Nxe5, winning a pawn, because ...Qd4 no longer works.} b5 {Black meets the threat by kicking the bishop, so Bxc6 is no longer possible.} Bb3 {The bishop stays on the a2–g8 diagonal, eyeing f7.} d6 c3 {Two jobs: prepare d4 (so a recapture with the c-pawn keeps your center), and give the bishop a retreat square on c2 if Black plays ...Na5.} O-O h3 {Stop ...Bg4 before you play d4. Otherwise the pin on your f3-knight would add pressure on d4 and make your center hard to hold.} Nb8 {The Breyer: the knight reroutes to d7 to support e5.} d4 Nbd7 Nbd2 {Heading for f1–g3.} Bb7 Bc2 {Bishop eyes the kingside. Plan: Nf1–g3, b4/a4 on the queenside.}"],
["vs 3...Nf6: Berlin Defense","e4 e5 Nf3 Nc6 Bb5 Nf6 {The Berlin: Black counterattacks e4 right away.} d3 {Anti-Berlin: protect e4 and avoid the famous Berlin endgame.} Bc5 c3 {Prepare d4 and give your bishop a4–c2.} O-O O-O d6 h3 {Same calm plan: Re1, Nbd2–f1–g3.}"],
["vs 5...Nxe4: Open Ruy Lopez","e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 {Open Ruy: Black takes the pawn, but you win it back.} d4 {Open the center while Black's king is still uncastled.} b5 Bb3 d5 dxe5 {The e5 pawn cramps Black.} Be6 c3 {Keep your bishop and prepare Nbd2 to challenge the e4-knight.}"],
["vs 3...Bc5: Classical Defense","e4 e5 Nf3 Nc6 Bb5 Bc5 {Classical: active bishop.} c3 {Prepare d4 with tempo on the bishop.} Nf6 O-O O-O d4 Bb6 Re1 {Big center, Black slightly passive.}"],
["vs 3...f5: Schliemann Gambit","e4 e5 Nf3 Nc6 Bb5 f5 {Schliemann: a sharp counter-gambit.} d3 {Calm and good: keep e4 covered, open nothing.} fxe4 dxe4 Nf6 O-O {Black's f-pawn trade left his king airy and e5 weak.}"],
["vs 7...O-O 8...d5: Marshall Attack","e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O {Castling first invites the Marshall. (You can avoid it with 8.h3 or 8.a4.)} c3 d5 {The Marshall Gambit: Black sacrifices a pawn for a kingside attack.} exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6 d4 Bd6 Re1 Qh4 g3 {Keep the pawn but defend carefully. Qh3 is coming, so be ready with Be3, Qd3 and Re4.}"]
],
traps:[
{n:"Fishing Pole Trap",t:"avoid",d:"Black dangles the g4-knight. Taking it opens the h-file for a mating attack.",p:"e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Ng4 {The 'bait'.} h3 h5 {Fishing pole! Leave the knight alone and play d4 or c3.} hxg4?? hxg4 {The h-file is open.} Ne1 Qh4 {Threatens ...Qh2#/...Qh1#.} f3 g3 {Nothing stops ...Qh2#.} d4 Qh2# {Mate on the open h-file.}"},
{n:"Noah's Ark Trap",t:"avoid",d:"Grabbing d4 with your queen lets Black trap your bishop with ...c5 and ...c4.",p:"e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4 Qxd4?? {Natural but losing. Correct was 8.c3 or 8.Bd5.} c5 {Hits the queen.} Qd5 Be6 Qc6+ Bd7 Qd5 c4 {The b3-bishop is trapped. That's Noah's Ark.}"}
]
},
{
id:"scotch", name:"Scotch Game", eco:"C44–C45", side:"w", fam:"e4", lvl:"Beginner",
tag:"Open the center on move 3 and play with space.",
summary:"The Scotch blows the center open with 3.d4. White trades a center pawn, gets free piece play and space, and avoids the deep theory of the Ruy and Italian. Kasparov played it often.",
ideas:["3.d4 forces the issue. Black must give up the center.","Nxd4 centralizes; after Nxc6 bxc6 e5 you gain space and kick the f6-knight.","Simple development: Be3 or Qe2, Nc3, then castle either side."],
remember:["In the Mieses line (5.Nxc6 bxc6 6.e5 Qe7 7.Qe2), play c4 to keep the knight off d5.","Against 4...Bc5, Be3 + c3 rock-solidly defends d4.","Against 4...Qh4, play Nc3 or Nb5. Don't panic about e4."],
risks:["After e5, your e-pawn can become a target if you don't support it.","Early queen trades give an even, drawish game. Keep pieces on if you want to win."],
mates:["Steinitz (4...Qh4) grabs e4 but leaves Black's king in the center: Nb5 hitting c7 and quick castling create mating nets.","Black's bishop on c5 and queen on f6 both hit f2. Keep your bishop on e3."],
lines:[
["Main line: Mieses Variation","e4 e5 Nf3 Nc6 d4 {The Scotch: open the center now.} exd4 {Almost forced. ...d6 is passive.} Nxd4 {Centralize and recapture.} Nf6 {The most popular reply, hitting e4.} Nxc6 {Trade so you can gain space with e5.} bxc6 e5 {Kick the knight.} Qe7 {Pins your e-pawn to the king.} Qe2 {Unpin and defend e5.} Nd5 c4 {Kick the knight again.} Ba6 {Pins c4 to your queen.} b3 {Defend c4. Next come Bb2 and g3/Bg2. You have more space.}"],
["vs 4...Bc5: Classical","e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 {Hits your d4-knight.} Be3 {Defend with a developing move.} Qf6 {Black piles on d4 and eyes f2.} c3 {Now d4 is rock solid.} Nge7 Bc4 {Develop with pressure on f7.} O-O O-O Bb6 Nc2 {Unpin from the d4 tension; you're comfortable.}"],
["vs 4...Qh4: Steinitz","e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 {Steinitz: grabs at e4.} Nc3 {Develop! e4 is a gambit pawn.} Bb4 Be2 {Development over material.} Qxe4 Nb5 {Hits c7. If Black isn't careful, queen and rook get forked.} Bxc3+ bxc3 Kd8 O-O {Black's king is stuck in the center. You have a big attack for the pawn.}"],
["vs 4...Nxd4: early trade","e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 {Trades, but brings your queen to the center with tempo-free play.} Qxd4 Ne7 Bc4 {Develop, eye f7.} Nc6 Qd5 {Threatens Qxf7#! Black must defend.}"]
],
traps:[
{n:"Qd5 mate threat",t:"win",d:"If Black trades on d4 and then plays carelessly, Qd5 hits f7 with the bishop's help.",p:"e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 Qxd4 Ne7 Bc4 Ng6? {Natural, but it leaves f7 hanging.} *Qd5 {Threatens Qxf7#.} Qf6? {Defends f7 but... } O-O {You're way ahead in development; a pawn grab like ...Qxb2 loses to Bxb2.}"}
]
},
{
id:"vienna", name:"Vienna Game & Gambit", eco:"C25–C29", side:"w", fam:"e4", lvl:"Beginner",
tag:"Nc3 first, then f4. An attacking 1.e4 system.",
summary:"The Vienna plays 2.Nc3 to support e4, then often f4 (the Vienna Gambit) to open the f-file. It's aggressive and full of traps, with less theory than the Ruy Lopez.",
ideas:["2.Nc3 keeps the f-pawn free for f4.","Vienna Gambit: f4, fxe5 and a big center with Nf3, d4.","Against 2...Nc6, Bc4 + d3 + f4 gives a King's Gambit-style attack with fewer risks."],
remember:["After 3.f4 d5!, take with fxe5 and develop. Don't grab more pawns.","Once your f-pawn is gone, ...Qh4+ can hit your king. Keep g3 or Nf3 ready.","Castle kingside quickly and use the half-open f-file."],
risks:["If you play f4 and get careless, ...Qh4+ checks are a recurring danger.","The Frankenstein-Dracula (2...Nf6 3.Bc4 Nxe4) gets wild. Know your lines or avoid it with 3.f4."],
mates:["The f-file + Bc4 pressure on f7 often ends with Rxf7 or Qf3–f7 mates.","Danger for you: ...Qh4+ followed by ...Qxe1/…Qf2 when your king is stuck on e1."],
lines:[
["Main line: Vienna Gambit vs 2...Nf6","e4 e5 Nc3 {The Vienna: support e4, keep f4 in reserve.} Nf6 {Most popular.} f4 {The Vienna Gambit!} d5 {Black's best: strike back in the center.} fxe5 {Kick the f6-knight.} Nxe4 {Centralized, but you'll gain time on it.} Nf3 {Develop and support d4.} Be7 d4 {Big center.} O-O Bd3 {Develop with pressure on the e4-knight and h7.} f5 exf6 Bxf6 O-O {Half-open f-file + active pieces = a pleasant attack.}"],
["vs 3...exf4: Gambit accepted","e4 e5 Nc3 Nf6 f4 exf4 {Black grabs the pawn.} e5 {Kick the knight; it has no good squares.} Ng8 {Back home!} Nf3 {Develop; you'll win f4 back with d4 and Bxf4.} d6 d4 {Huge center; Black is cramped.}"],
["vs 2...Nc6: Vienna Hybrid","e4 e5 Nc3 Nc6 Bc4 {Aim at f7.} Nf6 d3 {Solid; now f4 is coming.} Bc5 f4 {King's Gambit-style, but safer.} d6 Nf3 {Develop; if ...exf4, Bxf4 with a great game.}"],
["vs 2...Bc5","e4 e5 Nc3 Bc5 Nf3 {Develop and hit e5.} d6 d4 {Gain the center with tempo on the bishop.} exd4 Nxd4 Nf6 Bg5 {Active development, pressure on f6.}"],
["vs 3...d6: solid defense","e4 e5 Nc3 Nf6 f4 d6 {Solid but passive.} Nf3 {Develop with pressure on e5: the f4 pawn and the knight both hit it, so Black must keep defending instead of developing freely.} Nc6 Bb5 {Pressure e5; you'll castle and open the f-file.}"]
],
traps:[
{n:"Kicked knight: 4.e5 vs ...exf4",t:"win",d:"If Black takes on f4 and then misplaces the knight, your center steamrolls.",p:"e4 e5 Nc3 Nf6 f4 exf4 *e5 {Kick the knight.} Ng8 Nf3 d6 d4 dxe5 dxe5 Qxd1+ Kxd1 {You'll regain f4 with Bxf4 and lead in development.}"}
]
},
{
id:"kingsgambit", name:"King's Gambit", eco:"C30–C39", side:"w", fam:"e4", lvl:"Intermediate",
tag:"Sacrifice the f-pawn for center and attack.",
summary:"The most romantic opening in chess: 2.f4 offers a pawn to deflect e5, build a big center with d4 and attack down the f-file. Risky but great fun, and many club players don't know how to defend it.",
ideas:["Deflect e5 so you can play d4 with a big center.","Recapture on f4 with your bishop or rook; open f-file toward f7.","Quick Nf3 prevents ...Qh4+."],
remember:["Play 3.Nf3 first to stop ...Qh4+.","Don't take on e5 against the King's Gambit Declined (2...Bc5): ...Qh4+ wins.","Vs ...g5 lines, h4 (Kieseritzky) undermines Black's pawn chain."],
risks:["Your king stays a bit open on the e1–h4 and g1–a7 diagonals.","If the attack stalls you're simply a pawn down."],
mates:["Danger: 2...Bc5 3.fxe5?? Qh4+ 4.Ke2 Qxe4# (or 4.g3 Qxe4+ winning the rook).","Your attacking pattern: Bc4 + O-O + Rxf4/Rxf7 smashing open f7."],
lines:[
["Main line: Kieseritzky Gambit","e4 e5 f4 {The King's Gambit!} exf4 {Gambit accepted.} Nf3 {Stop ...Qh4+ and develop.} g5 {Black tries to hold the f4 pawn.} h4 {Kieseritzky: undermine the pawn chain.} g4 Ne5 {Active knight, eyeing f7 and g4.} Nf6 d4 {Center first.} d6 Nd3 Nxe4 Bxf4 {You regain the pawn with active pieces.} Bg7 c3 {Solid; plan Nd2, Qe2, O-O-O.}"],
["vs 3...d6: Fischer-style","e4 e5 f4 exf4 Nf3 d6 {Prepares ...g5 while stopping e5.} Bc4 {Develop with pressure on f7.} h6 d4 g5 O-O {Castle into the attack; f4 pawn is a target for g3 later.} Bg7 c3 {Big center + development for the pawn.}"],
["vs 3...Nf6","e4 e5 f4 exf4 Nf3 Nf6 {Counterattack on e4.} e5 {Kick the knight.} Nh5 d4 {Center; you'll regain f4 soon.} d5 Be2 {Develop, threatening Bxh5.} g6 O-O {Castle; f4 is weak.}"],
["vs 2...Bc5: Declined","e4 e5 f4 Bc5 {Declined: aiming at g1 so you can't castle easily. Don't take on e5!} Nf3 {Develop and stop ...Qh4+.} d6 c3 {Prepare d4 with tempo on the bishop.} Nf6 d4 exd4 cxd4 Bb4+ Bd2 {Big center.}"],
["vs 2...d5: Falkbeer","e4 e5 f4 d5 {Falkbeer Counter-Gambit.} exd5 exf4 {Modern approach.} Nf3 Nf6 Bc4 Nxd5 O-O {Develop and castle; f4 will fall.}"]
],
traps:[
{n:"2...Bc5 3.fxe5?? Queen check",t:"avoid",d:"Taking on e5 against the Declined line walks into ...Qh4+ with mate or a lost rook.",p:"e4 e5 f4 Bc5 fxe5?? {Greed.} Qh4+ {The e1–h4 diagonal is open.} Ke2 {(3.g3 Qxe4+ wins the h1-rook.)} Qxe4# {Checkmate. The c5-bishop covers f2.}"}
]
},
{
id:"evans", name:"Evans Gambit", eco:"C51–C52", side:"w", fam:"e4", lvl:"Intermediate",
tag:"Give a b-pawn to build a center with tempo.",
summary:"In the Italian, 4.b4!? sacrifices a pawn to deflect the c5-bishop, then c3 and d4 build a huge center with gain of time. Kasparov played it too. Black must know the theory.",
ideas:["b4 lures the bishop so c3 comes with tempo.","d4 + O-O + Qb3 aim everything at f7.","Ba3 stops Black from castling kingside in many lines."],
remember:["After 5...Ba5 play 6.d4. Speed beats material.","Qb3 hitting f7 is a key resource in many lines.","If Black declines with 4...Bb6, a4 gains space."],
risks:["You're a pawn (sometimes two) down; slow play lets Black consolidate.","Your b-file and a-pawn can become weak in an endgame."],
mates:["Qb3 + Bc4 on f7, and Ba3 keeping Black's king in the center create Bxf7+ / Qxf7# finishes.","Danger: Black's ...Qf6/...Qg6 counterattack against your e-pawn and g2."],
lines:[
["Main line: 5...Ba5 6.d4 exd4","e4 e5 Nf3 Nc6 Bc4 Bc5 b4 {The Evans Gambit!} Bxb4 {Black takes the gambit pawn. Now c3 comes with tempo on the bishop, and d4 follows with a big center.} c3 {With tempo on the bishop.} Ba5 {Most common.} d4 {Strike the center.} exd4 {Black grabs more.} O-O {Development first.} Nge7 {Black's best: avoid ...Nf6 tricks with e5.} cxd4 d5 {Black returns material to free his game.} exd5 Nxd5 Ba3 {Stop Black from castling!}"],
["vs 6...d6: Lasker defense","e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 d6 {Solid: keep e5.} Qb3 {Hit f7 and b7.} Qd7 dxe5 Bb6 Nbd2 {Development and pressure for the pawn.}"],
["vs 5...Be7","e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 {Safe retreat.} d4 Na5 {Hits your bishop.} Nxe5 Nxc4 Nxc4 d5 exd5 Qxd5 Ne3 {Active pieces, healthy position.}"],
["vs 4...Bb6: Declined","e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6 {Declined: Black keeps the bishop on the a7–g1 diagonal and refuses the pawn. Your b4 pawn now gains queenside space for free.} a4 {Gain queenside space; threat a5 trapping the bishop.} a6 Nc3 d6 Nd5 {Hit the b6-bishop; strong knight.} Ba7 d3 {Comfortable space edge.}"]
],
traps:[
{n:"Compromised defense punished",t:"win",d:"If Black grabs a third pawn with ...dxc3, Qb3 and rapid development crash through.",p:"e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O dxc3? {Too greedy.} *Qb3 {Hits f7. Black is far behind in development.} Qf6 e5 {Kick the queen.} Qg6 Nxc3 {Material is close, but you are much better developed. Ba3 and Rad1 or Nd5 are coming.}"}
]
},
{
id:"friedliver", name:"Two Knights: Fried Liver Attack", eco:"C57–C59", side:"w", fam:"e4", lvl:"Beginner",
tag:"4.Ng5 attacks f7. The most famous beginner attack.",
summary:"After 3...Nf6 (Two Knights), 4.Ng5 attacks f7 immediately. If Black plays the natural 5...Nxd5?, the Fried Liver knight sacrifice drags the king out. Strong players defend with 5...Na5, so you need to know both sides.",
ideas:["Ng5 + Bc4 double-attack f7.","After 5...Nxd5?, Nxf7! Kxf7 Qf3+ drags the king to e6.","Against best defense 5...Na5, Bb5+ and Be2 keeps the extra pawn."],
remember:["6.d4 (Lolli) is even stronger than 6.Nxf7 vs 5...Nxd5.","Against 5...Na5, never retreat to d3. Play Bb5+ c6 dxc6 bxc6 Be2.","Against 4...Bc5 (Traxler), play 5.Bxf7+! Not Nxf7, which walks into ...Bxf2+."],
risks:["After 5...Na5, Black gets real play for the pawn: faster development and kingside space.","The Traxler is deadly if you grab the rook with 5.Nxf7."],
mates:["After Nxf7 Kxf7 Qf3+ Ke6 Nc3, the king in the middle faces Qe4, d4, Bf4 and Re1 mating ideas.","Traxler danger: 5.Nxf7? Bxf2+ and ...Nxe4+ hunts your king."],
lines:[
["Main line: 5...Na5 (best defense)","e4 e5 Nf3 Nc6 Bc4 Nf6 {Two Knights Defense.} Ng5 {Attack f7 with two pieces!} d5 {Black's only good move: block the bishop.} exd5 Na5 {The best defense: hit your bishop. (5...Nxd5?? is the Fried Liver line.)} Bb5+ {Check first.} c6 dxc6 bxc6 Be2 {Retreat; you're a pawn up.} h6 Nf3 e4 Ne5 Bd6 {Black has activity for the pawn. Plan: d4, O-O, f4.}"],
["vs 5...Nxd5?: FRIED LIVER","e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5? {The natural mistake.} *Nxf7! {The Fried Liver sacrifice!} Kxf7 Qf3+ {Drag the king forward; the d5-knight is pinned.} Ke6 Nc3 {Pile on d5.} Ncb4 {Black defends d5.} Qe4 {Hit e5 and keep the king in the middle.} c6 a3 Na6 d4 {Open more lines. Black's king is in real danger.}"],
["vs 5...Nd4: Fritz","e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nd4 {Fritz Variation.} c3 {Kick the knight.} b5 Bf1 {Bishop backs off; you'll keep extra material.} Nxd5 Ne4 {Safe and good.}"],
["vs 4...Bc5: Traxler","e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 {The Traxler: Black ignores f7!} Bxf7+ {Safest: take with the bishop. 5.Nxf7? Bxf2+ is a nightmare.} Ke7 Bd5 {Keep the bishop active.} Rf8 O-O d6 c3 {Your king is safe and you're a pawn up.}"]
],
traps:[
{n:"Fried Liver",t:"win",d:"After 5...Nxd5?, sacrifice on f7 to drag the king into the open.",p:"e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 *Nxf7 Kxf7 *Qf3+ Ke6 Nc3 Ncb4 Qe4 c6 a3 {Black's king will not survive long.}"}
]
},
{
id:"fourknights", name:"Four Knights Game", eco:"C46–C49", side:"w", fam:"e4", lvl:"Beginner",
tag:"Symmetrical, solid, and full of hidden tricks.",
summary:"All four knights come out: 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6. The Spanish Four Knights (4.Bb5) gives a safe, classical game where you can learn piece play. It's simple to learn and there are sneaky traps for both sides.",
ideas:["Develop knights before bishops, castle quickly.","Bb5 pressures c6; Bg5 pins f6 in the symmetrical line.","The 'fork trick' Nxe5 + d4 wins back material vs ...Bc5."],
remember:["Against 4...Nd4 (Rubinstein), don't grab e5 with Nxe5. Trade on d4.","Vs 4...Bc5, 5.O-O O-O 6.Nxe5! is the fork trick.","In the symmetrical line, Bg5 + Nd5 are key ideas."],
risks:["Very symmetrical. It gets drawish unless you create imbalances.","Black's ...Nd4 tricks can cost you a piece."],
mates:["The Bg5 pin on f6 + Nd5 can crash through to h7/g7 once Black's kingside is broken by Bxf6 gxf6.","Rubinstein trap: 5.Nxe5? Qe7 6.f4 Nxb5 ... Qxe4+ and ...Ng4+ hunts your king."],
lines:[
["Main line: Spanish Four Knights","e4 e5 Nf3 Nc6 Nc3 Nf6 {Four Knights.} Bb5 {Spanish Four Knights.} Bb4 {Black copies you, pinning your c3-knight just as you pressure c6. Break the symmetry first, with Bg5 and d4.} O-O O-O d3 d6 Bg5 {Pin the f6-knight.} Bxc3 bxc3 Qe7 Re1 Nd8 d4 Ne6 {Metger unpin. Plan: Bc1, a4, Bf1 with a center edge.}"],
["vs 4...Nd4: Rubinstein","e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 {Rubinstein: counterattack. Don't take on e5!} Nxd4 {Trade.} exd4 e5 {Kick the knight.} dxc3 exf6 Qxf6 dxc3 Qe5+ Qe2 Qxe2+ Bxe2 {Equal endgame with the bishop pair.}"],
["vs 4...Bc5: fork trick","e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 {Natural but allows a trick.} O-O O-O *Nxe5! {The fork trick.} Nxe5 d4 {Forks bishop and knight.} Bd6 f4 {Regain the piece with a big center.}"],
["vs 4...a6","e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 a6 {Asks the bishop, but here e5 falls.} Bxc6 dxc6 Nxe5 Nxe4 Nxe4 Qd4 O-O Qxe5 Re1 {Pins the queen to the e-file; strong initiative.}"]
],
traps:[
{n:"Rubinstein trap",t:"avoid",d:"Grabbing e5 against 4...Nd4 unleashes ...Qe7 and a king hunt.",p:"e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Nxe5? Qe7 {Hits e5 and e4.} f4 Nxb5 Nxb5 d6 Nf3 Qxe4+ Kf2 Ng4+ {Black's attack is crushing. Play 5.Nxd4 or 5.Ba4 instead.}"}
]
},
{
id:"danish", name:"Danish Gambit", eco:"C21", side:"w", fam:"e4", lvl:"Intermediate",
tag:"Sacrifice two pawns for two monster bishops.",
summary:"1.e4 e5 2.d4 exd4 3.c3 offers pawns to get both bishops raking Black's kingside. It's a coffeehouse killer: unprepared opponents grab everything and get mated, while prepared ones return material with ...d5.",
ideas:["After 3...dxc3 4.Bc4 cxb2 5.Bxb2, your bishops on c4 and b2 aim at f7 and g7.","Rapid development: Nc3, Nf3/ Ne2, Qb3, O-O.","Target f7 and g7 relentlessly."],
remember:["Against 5...d5!, Bxd5 Nf6 Bxf7+ leads to an equal endgame. Fine, but not winning.","If Black greedily keeps everything, Qb3 and Nc3 crash through.","Watch for ...Bb4+ checks. Answer with Nc3 or Kf1."],
risks:["You're two pawns down. If Black gives material back wisely, the game is only equal.","Your center can be attacked by ...d5 breaks."],
mates:["Bishops on c4 + b2 combine with Qb3/Qd5 against f7 and g7.","The 'Goodbye my dear' queen trap: ...Qg5? Nf3 Qxg2 Rg1 Qh3 Bxf7+! and Ng5+ forks."],
lines:[
["Main line: 5...d5 (best)","e4 e5 d4 exd4 c3 {The Danish Gambit!} dxc3 Bc4 {Second pawn offered.} cxb2 Bxb2 {Two bishops raking Black's position.} d5 {Black's best: give back a pawn to free the game.} Bxd5 Nf6 Bxf7+ {Grab back a pawn.} Kxf7 Qxd8 Bb4+ Qd2 Bxd2+ Nxd2 {Equal endgame. Fine against strong players.}"],
["vs 5...Bb4+","e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 Bb4+ {Annoying check.} Nc3 Nf6 Ne2 {Develop; your bishops still dominate.} O-O O-O {Huge development for two pawns.}"],
["vs 3...d5: declined","e4 e5 d4 exd4 c3 d5 {Classic decline.} exd5 Qxd5 cxd4 Nc6 Nf3 Bg4 Be2 {An open game with an isolated d-pawn.}"]
],
traps:[
{n:"Goodbye my dear (queen trap)",t:"win",d:"If Black's queen grabs g2, Bxf7+ and Ng5+ fork king and queen.",p:"e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 Qg5? Nf3 {Develop with tempo.} Qxg2 Rg1 Qh3 *Bxf7+! Kxf7 *Ng5+ {Fork! The queen falls.}"}
]
},
{
id:"bishops", name:"Bishop's Opening", eco:"C23–C24", side:"w", fam:"e4", lvl:"Beginner",
tag:"2.Bc4: flexible, and it eyes f7.",
summary:"2.Bc4 immediately targets f7 and keeps the f-pawn and knight flexible. Often transposes to the Italian or Vienna, but has its own ideas with d3, Nf3, c3 and a kingside expansion. Great for avoiding the Petrov.",
ideas:["Bishop to c4 aims at f7 right away.","Flexible: d3, Nf3, c3, O-O, or f4 King's Gambit style.","Avoid the Petrov Defense (2.Nf3 Nf6)."],
remember:["Against 2...Nf6, 3.d3 is solid; keep e4 protected.","Bb3 retreat saves time vs ...d5 and ...Na5.","Can transpose to Italian if Black plays ...Nc6 and you play Nf3."],
risks:["Slow. Black can equalize with ...c6 and ...d5.","Bishop on c4 can be hit by ...d5 or ...Na5."],
mates:["f7 pressure with Bc4 + Ng5/Qh5.","After ...dxe4, Ng5 hits f7 and h7 together."],
lines:[
["Main line: 2...Nf6 3.d3 c6","e4 e5 Bc4 {Bishop's Opening.} Nf6 {Hits e4.} d3 {Solid support.} c6 {Prepares ...d5.} Nf3 d5 Bb3 {Keep the bishop on the diagonal.} Bd6 Nc3 dxe4 Ng5 {Hits f7 and e4.} O-O Ngxe4 Nxe4 Nxe4 Bc7 {Balanced; play O-O, Qf3, Bg5.}"],
["vs 2...Bc5","e4 e5 Bc4 Bc5 Nf3 {Develop and hit e5 with tempo: Black has to defend it before continuing development.} d6 c3 {Prepare d4.} Nf6 d4 exd4 cxd4 Bb4+ Bd2 {Big center.}"],
["vs 2...Nf6 3.d3 Bc5","e4 e5 Bc4 Nf6 d3 Bc5 Nf3 d6 c3 {Transposes to an Italian Pianissimo.}"],
["vs 2...Nc6","e4 e5 Bc4 Nc6 Nf3 {Transposes to the Italian Game.}"]
],
traps:[]
},
{
id:"smithmorra", name:"Smith-Morra Gambit", eco:"B21", side:"w", fam:"e4", lvl:"Intermediate",
tag:"Anti-Sicilian pawn sacrifice for rapid development.",
summary:"Against the Sicilian, 2.d4 cxd4 3.c3 offers a pawn for fast development and open c- and d-files. Club players often don't know how to defend, and there are many traps.",
ideas:["Nxc3, Nf3, Bc4, O-O, Qe2, Rd1. Every piece gets developed.","Pressure on d6 and f7; Nd5 and Nb5 jumps.","e5 break and Rd1 x-ray on the d-file."],
remember:["The Siberian Trap: after ...Qc7 and ...Ng4, never play h3?? (…Nd4! Qh2#).","Against ...d6 & ...Nf6, e5 tricks win material.","Vs 3...Nf6, 4.e5 transposes to Alapin lines."],
risks:["Prepared players return material (or not) and you're just a pawn down.","Your queen on e2 can be hit by ...Nd4."],
mates:["Bxf7+ / Nd5 / Nb5–c7 tactics against Black's king and queen.","Danger: Siberian Trap ...Nd4 + ...Qh2#."],
lines:[
["Main line: Classical Morra","e4 c5 d4 {The Morra!} cxd4 c3 dxc3 Nxc3 {A pawn for development.} Nc6 Nf3 d6 Bc4 e6 O-O Nf6 Qe2 Be7 Rd1 {Pressure on d6.} e5 h3 O-O Be3 {Rapid development and the d5 outpost.}"],
["vs 3...Nf6: declined","e4 c5 d4 cxd4 c3 Nf6 {Decline by attacking e4.} e5 Nd5 cxd4 {Alapin-like structure.} d6 Nf3 Nc6 Bc4 {The bishop hits the d5-knight and aims at f7. With Nf3 and O-O to come, White's pieces are far more active than Black's.}"],
["vs 3...d3","e4 c5 d4 cxd4 c3 d3 {Returns the pawn but cramps you a bit.} Bxd3 Nc6 c4 {Maroczy-style space.}"],
["vs 5...Nc6 7...Nf6?: e5 trick","e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 Nf6? *e5! {Exploit the f7 pin and d-file.} dxe5 Qxd8+ Nxd8 Nb5 {Threatens Nc7+, forking king and rook, and Nxe5 too.}"]
],
traps:[
{n:"Siberian Trap",t:"avoid",d:"After ...Qc7 and ...Ng4, h3?? allows ...Nd4! and ...Qh2#.",p:"e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Qc7 O-O Nf6 Qe2 Ng4 h3?? {Kicking the knight loses.} Nd4! Nxd4 Qh2# {Siberian Trap.}"},
{n:"e5 pawn trick",t:"win",d:"After ...d6 and ...Nf6, e5! wins material.",p:"e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 Nf6? *e5 Nxe5 Nxe5 dxe5 *Bxf7+ Kxf7 Qxd8 {Wins the queen.}"}
]
},
{
id:"alapin", name:"Alapin Sicilian (2.c3)", eco:"B22", side:"w", fam:"e4", lvl:"Beginner",
tag:"Avoid Sicilian theory: c3 then d4.",
summary:"2.c3 prepares d4 for a big pawn center and avoids the huge Najdorf and Dragon theory. The plans are simple and the structure is solid, which makes it a great club choice.",
ideas:["c3 + d4 gives a full pawn center.","Vs 2...Nf6, e5 kicks the knight; vs 2...d5, exd5 Qxd5 d4.","Often leads to IQP positions where you attack."],
remember:["Against 2...d5 3.exd5 Qxd5 4.d4, note that Nc3 can't kick the queen yet.","Against 2...Nf6 3.e5 Nd5 4.d4, follow with Nf3, Bc4 or cxd4.","Isolated d-pawn: attack, don't trade pieces."],
risks:["Black equalizes easily with accurate play.","IQP can become weak in endgames."],
mates:["IQP attack: Bd3/Bc2 + Qd3 battery on h7, Ne5 and Rook lift.","Avoid getting hit by ...Qa5+ tricks winning loose pieces."],
lines:[
["Main line: 2...Nf6","e4 c5 c3 {Alapin.} Nf6 e5 {Kick the knight.} Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 {Active pieces; play O-O and Nc3.}"],
["vs 2...d5","e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 Bg4 Be2 e6 O-O Nc6 Be3 {Solid; IQP may arise.}"],
["vs 2...e6","e4 c5 c3 e6 d4 d5 exd5 exd5 Nf3 Nc6 Bb5 {French-like; active bishop.}"],
["vs 2...d6","e4 c5 c3 d6 d4 Nf6 Bd3 {Full center.}"]
],
traps:[]
},
{
id:"grandprix", name:"Grand Prix Attack", eco:"B23", side:"w", fam:"e4", lvl:"Intermediate",
tag:"Nc3 and f4: a direct kingside attack against the Sicilian.",
summary:"2.Nc3 and 3.f4 head straight for Black's king with f5, Qe1–h4 and Bc4. Few theoretical lines, very practical at club level.",
ideas:["f4 + Nf3 + Bc4/Bb5, O-O, then f5.","Queen lift Qe1–h4, Bh6 trading the fianchetto bishop.","Open f-file for rooks."],
remember:["Vs ...g6 setups, Bc4 + f5 is the thematic break.","Vs ...e6, Bb5 to pressure c6.","Keep your center flexible with d3."],
risks:["Black can strike with ...d5 in the center.","Overextended pawns if the attack fails."],
mates:["Qh4 + Bh6 + Ng5 vs h7 is the dream attack.","f5 opens f7/g6 for Bxf7+ or Qxh7#."],
lines:[
["Main line: vs ...g6","e4 c5 Nc3 {Closed/Grand Prix.} Nc6 f4 {Grand Prix.} g6 Nf3 Bg7 Bc4 e6 f5 {Thematic break!} Nge7 fxe6 dxe6 d3 {Open f-file, Bc4 eyeing e6.}"],
["vs 3...e6","e4 c5 Nc3 Nc6 f4 e6 Nf3 d5 Bb5 Nge7 O-O a6 Bxc6 Nxc6 d3 {Solid; attack later.}"],
["vs 3...d6","e4 c5 Nc3 Nc6 f4 d6 Nf3 g6 Bb5 Bd7 O-O Bg7 d3 {Bb5 pin; f5 later.}"]
],
traps:[]
}
];
