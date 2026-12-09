// White 1.d4 / flank openings
export default [
{
id:"qg", name:"Queen's Gambit", eco:"D06–D69", side:"w", fam:"d4", lvl:"Beginner",
tag:"Offer the c-pawn to win the center.",
summary:"1.d4 d5 2.c4 offers a side pawn to pull Black's d5 pawn away from the center. It's not a real gambit, since you almost always win the pawn back. It's the most classical opening for White.",
ideas:["c4 attacks d5; if ...dxc4, e3/e4 + Bxc4 regains it.","Bg5 pins f6; Rc1, Bd3, O-O and a minority attack (b4–b5) vs the QGD.","Space and a strong center."],
remember:["In the QGD, never take on d5 with the knight once Black has played ...Nbd7. That's the Elephant Trap.","Vs the Albin (2...e5), play Nf3 and g3, not e3? (Lasker trap).","Vs QGA, if Black hangs on to c4 with ...b5, a4 and Qf3 punish it."],
risks:["The Elephant trap costs a piece.","The Lasker trap underpromotion in the Albin."],
mates:["The minority attack doesn't mate but wins endgames.","Lasker Trap: ...exf2+ Ke2 fxg1=N+! Black promotes to a knight with check."],
lines:[
["Main line: QGD Orthodox","d4 d5 c4 {The Queen's Gambit.} e6 {Declined. Solid.} Nc3 Nf6 Bg5 {Pin the f6-knight: it can't move without exposing the queen, which weakens Black's control of d5 and e4.} Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 dxc4 Bxc4 Nd5 {Capablanca's freeing idea.} Bxe7 Qxe7 O-O Nxc3 Rxc3 e5 {Equal, but White has easier play.}"],
["vs 2...dxc4: QGA","d4 d5 c4 dxc4 {Black takes the pawn. Don't chase it: develop with e3 and Bxc4 to win it back with a lead in development.} e3 {Regain the pawn.} Nf6 Bxc4 e6 Nf3 c5 O-O a6 {Classical QGA. Plan: Qe2, Rd1, e4 or dxc5.}"],
["vs 2...c6: Slav","d4 d5 c4 c6 {Slav.} Nf3 Nf6 Nc3 dxc4 a4 {Stop ...b5.} Bf5 e3 e6 Bxc4 Bb4 O-O O-O Qe2 {Prepare e4.}"],
["vs 2...e5: Albin Countergambit","d4 d5 c4 e5 {Albin.} dxe5 d4 Nf3 {Not e3? (Lasker trap).} Nc6 g3 Be6 Nbd2 Qd7 Bg2 O-O-O O-O {Kingside fianchetto; b4 and Qa4 attack.}"],
["vs 2...Nc6: Chigorin","d4 d5 c4 Nc6 {Chigorin.} Nf3 Bg4 cxd5 Bxf3 gxf3 Qxd5 e3 e5 Nc3 Bb4 Bd2 {Unpin calmly. After ...Bxc3 Bxc3 you have the bishop pair and a strong center.}"],
["vs 3...c5: Tarrasch","d4 d5 c4 e6 Nc3 c5 {Tarrasch.} cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O {Attack the isolated d5 pawn.}"]
],
traps:[
{n:"Elephant Trap",t:"avoid",d:"Grabbing d5 with the knight loses: the pin on f6 is broken and ...Bb4+ wins back the queen with interest.",p:"d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5?? Nxd5! Bxd8 Bb4+ Qd2 Bxd2+ Kxd2 Kxd8 {Black is a piece up.}"},
{n:"QGA: punish ...b5",t:"win",d:"If Black clings to c4 with ...b5, a4 and Qf3 hit the a8 rook.",p:"d4 d5 c4 dxc4 e3 b5? a4 c6 axb5 cxb5 *Qf3 {The long diagonal hits a8. Black loses material.}"},
{n:"Lasker Trap (Albin)",t:"avoid",d:"3.e3? in the Albin allows ...Bb4+ and a knight promotion with check.",p:"d4 d5 c4 e5 dxe5 d4 e3? Bb4+ Bd2 dxe3 Bxb4?? exf2+ Ke2 fxg1=N+! {Underpromotion with check!} Ke1 Qh4+ {Black wins.}"}
]
},
{
id:"london", name:"London System", eco:"D02, A46", side:"w", fam:"d4", lvl:"Beginner",
tag:"Same setup every game: d4, Bf4, e3, c3, Nf3, Bd3.",
summary:"The London is a system: d4, Bf4, e3, c3, Nf3, Nbd2, Bd3, then Ne5 and f4 or a kingside attack. It needs little theory and works against almost anything.",
ideas:["Bishop out to f4 before e3.","Pyramid c3–d4–e3; Bd3 aims at h7.","Ne5 + f4 + Qf3/Qh5 attack; Bg3 retreat vs ...Bd6/...Nh5."],
remember:["Vs ...c5 + ...Qb6 hitting b2: Qb3 (or Qc2 after ...c4).","Retreat Bg3 when Black plays ...Bd6.","Vs KID setups, h3 and Be2 keep things safe."],
risks:["Passive if you just shuffle.","...Qb6 pressure on b2."],
mates:["Greek gift Bxh7+ with Ne5/Ng5 and Qh5.","Qh5 + Rf3–h3 rook lift after f4."],
lines:[
["Main line: vs ...d5/...c5","d4 d5 Bf4 {London!} Nf6 e3 c5 c3 {Pyramid.} Nc6 Nd2 e6 Ngf3 Bd6 Bg3 {Keep the bishop.} O-O Bd3 b6 Ne5 Bb7 f4 {Stonewall attack: Qf3, g4 or Qh5.}"],
["vs ...Qb6","d4 d5 Bf4 c5 e3 Nc6 c3 Qb6 {Hits b2.} Qb3 {Offer a trade.} c4 Qc2 Bf5 Qc1 {Sidestep; b2 is safe.}"],
["vs KID setup","d4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2 d6 h3 c5 c3 {Solid; O-O and Nbd2.}"],
["vs ...Bf5","d4 d5 Bf4 Bf5 e3 e6 c4 {Hit d5 early.} Bb4+ Nc3 Nf6 Qb3 Nc6 {Pressure b7.}"]
],
traps:[
{n:"Undermining ...c4",t:"win",d:"When Black locks the queenside with ...c4 in the ...Qb6 line, the b3 lever opens lines and targets the overextended pawn.",p:"d4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2 Bf5 Qc1 e6 Nd2 Nf6 *b3 {Hit c4 and open the queenside. Now Black's pawn chain is under fire.}"}
]
},
{
id:"catalan", name:"Catalan Opening", eco:"E01–E09", side:"w", fam:"d4", lvl:"Advanced",
tag:"Queen's Gambit + kingside fianchetto: long-diagonal pressure.",
summary:"The Catalan combines d4/c4 with g3/Bg2. The g2-bishop pressures b7 and a8, especially after ...dxc4. Elite favorite; positional squeezing.",
ideas:["Bg2 rakes the long diagonal toward b7/a8.","Regain c4 with Qc2/Qa4 or Ne5.","Endgame pressure on the queenside."],
remember:["If Black holds c4 with ...b5, Ne5 and Bxc6/Bxa8 tactics.","Qc2 + Qxc4 regains the pawn.","Don't rush; the Catalan is about squeezing."],
risks:["Black can equalize with accurate ...c5 or ...Bd7–c6.","Lose the pawn if you're careless."],
mates:["It rarely leads to checkmate, but the long diagonal wins material.","Ne5 + Bxc6+ discovered tricks."],
lines:[
["Main line: Open Catalan","d4 Nf6 c4 e6 g3 {Catalan.} d5 Bg2 Be7 Nf3 O-O O-O dxc4 {Open Catalan.} Qc2 a6 Qxc4 b5 Qc2 Bb7 Bd2 Be4 Qc1 {Long squeeze; Bf4/Rd1.}"],
["vs 4...Bb4+","d4 Nf6 c4 e6 g3 Bb4+ Bd2 Be7 Bg2 d5 Nf3 O-O O-O {Classic Catalan.}"],
["vs 5...dxc4 early","d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 Bb4+ Bd2 a5 Qc2 Bxd2+ Qxd2 c6 a4 {Regain c4 calmly.}"],
["vs 3...c5","d4 Nf6 c4 e6 g3 c5 d5 exd5 cxd5 d6 Nc3 g6 Bg2 Bg7 Nf3 O-O O-O {Benoni-type with your fianchetto.}"]
],
traps:[
{n:"Long diagonal trick",t:"win",d:"If Black holds the c4-pawn with ...b5, Ne5 and Nxc6 hit along the long diagonal.",p:"d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 b5? *Ne5 c6 *Nxc6 Nxc6 Bxc6+ Bd7 Bxa8 Qxa8 {You're up the exchange.}"}
]
},
{
id:"trompowsky", name:"Trompowsky Attack", eco:"A45", side:"w", fam:"d4", lvl:"Intermediate",
tag:"2.Bg5: pin the knight and skip the main Indian theory.",
summary:"1.d4 Nf6 2.Bg5 sidesteps all the Indian defenses. You may take on f6 to wreck Black's structure, or play a quick e4 with a big center.",
ideas:["Bxf6 doubling pawns; quick e3/c4.","After ...Ne4, Bf4 and f3 kicking the knight.","Fast development, flexible structures."],
remember:["Vs 2...Ne4, 3.Bf4 is the main line.","Vs 2...c5, d5 and Nc3 gambit lines.","Vs 2...e6, e4 with a big center."],
risks:["Black gets the bishop pair.","Queen raids on b2."],
mates:["Rarely mating, but quick kingside attacks after e4.","...Qb6/...Qxb2 counterplay."],
lines:[
["Main line: 2...Ne4","d4 Nf6 Bg5 {Trompowsky.} Ne4 Bf4 c5 f3 Qa5+ c3 Nf6 d5 Qb6 Bc1 {Protect b2.} e6 e4 exd5 exd5 Bd6 {Sharp but fine.}"],
["vs 2...e6","d4 Nf6 Bg5 e6 e4 h6 Bxf6 Qxf6 Nc3 d6 Qd2 g5 O-O-O {Space and attack.}"],
["vs 2...d5","d4 Nf6 Bg5 d5 Bxf6 exf6 e3 c6 c4 dxc4 Bxc4 Bd6 Nc3 O-O {Your structure is healthier (Black's f-pawn is doubled); Black's compensation is the bishop pair. Plan: Qc2, Nge2 and e4.}"],
["vs 2...c5","d4 Nf6 Bg5 c5 d5 Qb6 Nc3 Qxb2 Bd2 Qb6 e4 d6 f4 {Gambit with huge center.}"],
["vs 2...g6","d4 Nf6 Bg5 g6 Bxf6 exf6 e3 Bg7 c4 {Black has doubled f-pawns and a blunted g7-bishop. Continue Nc3, Nge2 and play in the center.}"]
],
traps:[]
},
{
id:"jobava", name:"Jobava London", eco:"D00", side:"w", fam:"d4", lvl:"Intermediate",
tag:"d4, Nc3, Bf4: the aggressive London.",
summary:"The Jobava London (1.d4 d5 2.Nc3 Nf6 3.Bf4) puts the knight on c3 for Nb5 jumps and e4 breaks. Aggressive, trendy online, and full of tricks against c7.",
ideas:["Nb5 hitting c7.","e3, Bd3, Qf3, O-O-O with g4 attacks.","f3 + g4 vs ...Bf5."],
remember:["Watch c7. Nb5 and Nxc7 can fork.","Vs ...Bf5, f3 and g4 gain tempo.","Castle long and storm."],
risks:["Your c-pawn is blocked by the knight.","Black can play ...Bb4 pinning."],
mates:["Kingside storm with g4–g5 vs a castled king.","Nb5–c7 fork."],
lines:[
["Main line: 3...e6 4.e3 Bb4","d4 d5 Nc3 {Jobava.} Nf6 Bf4 e6 e3 Bb4 {Black pins the c3-knight. Answer with Bd3 and a3, happily taking doubled pawns for the bishop pair.} Bd3 c5 a3 Bxc3+ bxc3 Nc6 Nf3 Qa5 {Bishop pair; Qd2 next.}"],
["vs 4...Bd6","d4 d5 Nc3 Nf6 Bf4 e6 e3 Bd6 Nb5 {Hit d6 and trade off Black's good bishop.} Bxf4 exf4 O-O Nf3 {Your doubled f-pawns control e5 and g5, giving you a firm grip. Plan: Bd3, Qe2, Ne5.}"],
["vs 3...c5","d4 d5 Nc3 Nf6 Bf4 c5 e3 cxd4 exd4 a6 Nf3 Nc6 Bd3 {Active IQP-style.}"],
["vs 3...Bf5","d4 d5 Nc3 Nf6 Bf4 Bf5 f3 e6 g4 Bg6 h4 h5 g5 Nfd7 e4 {With f3, g4–g5 and now e4, White grabs huge space and kicks Black's pieces around. Black must strike back with ...c5 or ...dxe4 soon.}"],
["vs 3...a6","d4 d5 Nc3 Nf6 Bf4 a6 e3 e6 Nf3 c5 Ne5 {The knight jumps to e5, eyeing f7 and d7. With Bd3 and Qf3 it supports a kingside attack.}"]
],
traps:[]
},
{
id:"english", name:"English Opening", eco:"A10–A39", side:"w", fam:"flank", lvl:"Intermediate",
tag:"1.c4: a reversed Sicilian with an extra move.",
summary:"1.c4 controls d5 from the side. With g3, Bg2 and Nc3 you get a reversed Sicilian with an extra move. It's flexible and often turns into other openings.",
ideas:["Control d5 with c4, Nc3, Bg2.","b4 queenside expansion.","Flexible center: d3, e4 or d4."],
remember:["Vs 1...e5, g3/Bg2 Reversed Sicilian.","Watch for ...Nd4 tricks (the Bremen Trap).","Vs ...c5, symmetrical with Nf3, O-O, d3."],
risks:["Slow. Black can grab the center.","Nxe5?? Bremen trap."],
mates:["Bremen trap: ...Nf3# smothered with the e2 pawn pinned.","Your attacks are queenside: b4–b5."],
lines:[
["Main line: Reversed Sicilian","c4 {English.} e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nb6 Nf3 Nc6 O-O Be7 d3 O-O a3 Be6 b4 {Queenside expansion.}"],
["vs 1...Nf6","c4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O e4 d6 Nge2 e5 O-O {Botvinnik setup.}"],
["vs 1...c5: Symmetrical","c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 e6 O-O Nge7 d3 O-O Bd2 d5 {Black strikes in the center. Recapture with cxd5 and use the c-file and the long diagonal.}"],
["vs 1...e6","c4 e6 Nf3 d5 g3 Nf6 Bg2 Be7 O-O O-O b3 c5 Bb2 Nc6 e3 {Réti-style.}"]
],
traps:[
{n:"Bremen Trap",t:"avoid",d:"After ...Nd4, grabbing e5 allows ...Qe7 and a smothered mate.",p:"c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Nd4 Nxe5? Qe7 Nd3?? Nf3# {The e2 pawn is pinned.}"}
]
},
{
id:"reti", name:"Réti Opening", eco:"A04–A09", side:"w", fam:"flank", lvl:"Intermediate",
tag:"1.Nf3 and c4: pressure on d5 from the side.",
summary:"The Réti attacks Black's center from the flanks with Nf3, c4, g3 and b3. Flexible, positional, and good for transposing into favorable lines.",
ideas:["c4 hits d5; fianchetto both bishops.","Double fianchetto b3/Bb2 + g3/Bg2.","Hold the center at a distance."],
remember:["Vs ...d4, e3 or b4.","Vs ...dxc4, e3 + Bxc4.","Flexible move orders."],
risks:["Black can gain space.","Passive if aimless."],
mates:["Long-diagonal batteries Bb2 + Qc1/Qb1 vs g7.","Rarely sharp."],
lines:[
["Main line","Nf3 {Réti.} d5 c4 e6 g3 Nf6 Bg2 Be7 O-O O-O b3 c5 Bb2 Nc6 e3 b6 Nc3 Bb7 cxd5 Nxd5 {Trade on d5 to open the c-file and the long diagonals; Rc1, d4 or Qc2 next.}"],
["vs 2...dxc4","Nf3 d5 c4 dxc4 e3 Nf6 Bxc4 e6 O-O c5 b3 a6 Bb2 b5 Be2 Bb7 {QGA reversed.}"],
["vs 2...d4","Nf3 d5 c4 d4 e3 Nc6 exd4 Nxd4 Nxd4 Qxd4 Nc3 Nf6 d3 {Black's queen on d4 is exposed: Be3 or Nb5 will gain time on it. White is slightly better.}"],
["vs 2...c6","Nf3 d5 c4 c6 b3 Nf6 g3 Bf5 Bg2 e6 O-O {Slav setup.}"],
["vs 1...Nf6","Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O d3 d6 {Symmetrical.}"]
],
traps:[]
},
{
id:"kia", name:"King's Indian Attack", eco:"A07–A08", side:"w", fam:"flank", lvl:"Beginner",
tag:"One setup vs everything: Nf3, g3, Bg2, O-O, d3, e4.",
summary:"The KIA is a system: Nf3, g3, Bg2, O-O, d3, Nbd2, e4, often followed by e5 and a kingside attack. Works against French, Caro, Sicilian and ...d5 setups.",
ideas:["e4–e5 then Nf1–h2–g4, h4–h5.","Bg2 long diagonal.","Simple plans."],
remember:["Re1 supports e5.","Vs French, e5 cramps Black.","Black often plays ...b5 on the queenside. It's a race."],
risks:["Slow. Black can grab space.","Queenside expansion by Black."],
mates:["h4–h5, Ng5 & Qh5 vs h7.","Bxh7+ with e5 pawn."],
lines:[
["Main line: vs ...d5","Nf3 {KIA.} d5 g3 Nf6 Bg2 c6 O-O Bg4 d3 Nbd7 Nbd2 e5 e4 dxe4 dxe4 Bc5 h3 Bh5 Qe1 {Qe1, Nh4 ideas.}"],
["vs French setup","e4 e6 d3 d5 Nd2 Nf6 Ngf3 c5 g3 Nc6 Bg2 Be7 O-O O-O Re1 b5 e5 Nd7 {Kingside attack: Nf1, h4.}"],
["vs Sicilian","e4 c5 Nf3 e6 d3 Nc6 g3 d5 Nbd2 Nf6 Bg2 Be7 O-O O-O Re1 {Same KIA plan: e4–e5 to cramp Black, then Nf1–h2–g4 and h4–h5 toward Black's king.}"],
["vs 1...Nf6","Nf3 Nf6 g3 d5 Bg2 e6 O-O Be7 d3 O-O Nbd2 c5 e4 Nc6 Re1 {KIA classic.}"]
],
traps:[]
},
{
id:"bird", name:"Bird's Opening", eco:"A02–A03", side:"w", fam:"flank", lvl:"Intermediate",
tag:"1.f4: a Dutch with an extra move.",
summary:"1.f4 grabs e5 and prepares a kingside setup like a reversed Dutch. Surprise value, but know From's Gambit.",
ideas:["Control e5; Nf3, e3, b3/Bb2.","Kingside attack via Qe1–h4.","Stonewall structures."],
remember:["Against From's Gambit (1...e5): 2.fxe5 d6 3.exd6 Bxd6 4.Nf3! Never 4.Nc3??","Bb2 + Ne5.","Castle quickly."],
risks:["Your king is weakened on e1–h4.","From's Gambit trap."],
mates:["From's Gambit: Nc3?? Qh4+ g3 Qxg3+ hxg3 Bxg3#.","Your attack: Qe1–h4."],
lines:[
["Main line: 1...d5","f4 {Bird.} d5 Nf3 Nf6 e3 g6 b3 Bg7 Bb2 O-O Be2 c5 O-O Nc6 Ne5 {e5 is the Bird's key square: the knight blocks the e-file, eyes c6 and f7, and supports Qe1–h4 or Rf3 attacks.}"],
["vs 1...e5: From's Gambit","f4 e5 fxe5 d6 exd6 Bxd6 Nf3 {Essential!} g5 d4 g4 Ne5 Bxe5 dxe5 Qxd1+ Kxd1 Nc6 {You're up a pawn.}"],
["vs 1...Nf6","f4 Nf6 Nf3 g6 e3 Bg7 Be2 O-O O-O d6 d3 {A solid reversed Leningrad setup. Plan: Qe1–h4, e4 and a kingside attack.}"],
["vs 1...c5","f4 c5 Nf3 Nc6 e3 g6 Bb5 Bg7 O-O {Grand Prix reversed.}"]
],
traps:[
{n:"From's Gambit trap",t:"avoid",d:"After 4.Nc3??, ...Qh4+ and ...Bxg3# mates.",p:"f4 e5 fxe5 d6 exd6 Bxd6 Nc3?? Qh4+ g3 Qxg3+ hxg3 Bxg3#"}
]
},
{
id:"colle", name:"Colle System", eco:"D05", side:"w", fam:"d4", lvl:"Beginner",
tag:"d4, Nf3, e3, Bd3, c3, Nbd2, then e4.",
summary:"The Colle is a solid system where White builds a pyramid and then breaks with e4, aiming the d3-bishop at h7. Easy to learn and full of Greek-gift attacks.",
ideas:["e3–e4 break.","Bd3 + Qc2/Qe2 on h7.","e5 cramps Black."],
remember:["Prepare e4 with Nbd2, Re1/Qe2.","Look for Bxh7+ when Black's knight leaves f6.","Vs ...Bf5, trade bishops with Bd3."],
risks:["Passive bishop on c1.","Black equalizes easily."],
mates:["Greek gift: Bxh7+ Kxh7 Ng5+ and Qh5.","Qc2 + Bd3 battery on h7."],
lines:[
["Main line: Colle-Koltanowski","d4 d5 Nf3 Nf6 e3 {Colle.} e6 Bd3 c5 c3 Nc6 Nbd2 Bd6 O-O O-O dxc5 Bxc5 e4 {The break!} Qc7 Qe2 {e5 next.}"],
["vs ...Bf5","d4 d5 Nf3 Nf6 e3 Bf5 Bd3 Bxd3 Qxd3 e6 O-O c5 Nbd2 Nc6 b3 {Zukertort-style.}"],
["vs KID setup","d4 Nf6 Nf3 g6 e3 Bg7 Bd3 O-O O-O d6 Nbd2 Nbd7 e4 e5 c3 {Classical center.}"]
],
traps:[
{n:"Greek Gift setup",t:"win",d:"When e5 kicks Black's knight off f6 and Black's queen can't reach g5, the Bxh7+ sacrifice gives a dangerous attack. It doesn't always work, so calculate!",p:"d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 Nbd2 Bd6 O-O O-O dxc5 Bxc5 e4 Qc7 e5 Nd7? Bxh7+ {Greek gift!} Kxh7 Ng5+ Kg8 Qh5 {Threatens Qh7#. Black must find ...Rd8 and suffer.}"}
]
}
];
