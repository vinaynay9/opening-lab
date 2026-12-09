// Black vs 1.d4 / 1.c4
export default [
{
id:"qgd", name:"Queen's Gambit Declined", eco:"D30–D69", side:"b", fam:"d4", lvl:"Intermediate",
tag:"...e6: the most solid answer to the Queen's Gambit.",
summary:"The QGD keeps a pawn on d5 with ...e6, develops ...Nf6, ...Be7, ...O-O and frees the game with ...dxc4 + ...Nd5 or ...c5/...e5. Rock solid; a lifelong defense used by every world champion.",
ideas:["Hold d5, develop, castle.","Freeing breaks: ...c5 or ...e5.","Tartakower ...h6 + ...b6 to develop the c8-bishop."],
remember:["Set the Elephant trap with ...Nbd7: if Nxd5?? then ...Nxd5! wins a piece.","Vs Exchange, ...c6, ...Bd6/...Be7, ...Re8, ...Nf8.","Your c8-bishop is your problem piece. Plan how to get it out."],
risks:["Passive if you don't break with ...c5/...e5.","Minority attack in the Exchange variation."],
mates:["Rarely mated; watch Bxh7+ when White's bishop is on d3 and your knight leaves f6.","Elephant trap ...Bb4+ wins back the queen."],
lines:[
["Main line: Tartakower","d4 d5 c4 e6 {Declined: ...e6 holds d5 with a pawn. Solid, but it blocks the c8-bishop, and solving that bishop is Black's main task.} Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 {Tartakower: fianchetto the c8-bishop.} cxd5 Nxd5 Bxe7 Qxe7 Nxd5 exd5 Rc1 Be6 {Solid; ...c5 later.}"],
["vs 4.cxd5: Exchange","d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Qc2 O-O Nge2 Re8 {...Nf8, ...Ne4.}"],
["vs 4.Nf3 5.Bf4","d4 d5 c4 e6 Nc3 Nf6 Nf3 Be7 Bf4 O-O e3 c5 dxc5 Bxc5 {Black hits back with ...c5 and develops with tempo. Equal chances.}"],
["vs 3.Nf3 4.g3: Catalan","d4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O dxc4 Qc2 a6 Qxc4 b5 {Open Catalan.}"],
["Elephant trap setup: 4...Nbd7","d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 {Sets the Elephant trap.} cxd5 exd5 Nxd5?? *Nxd5! Bxd8 Bb4+ Qd2 Bxd2+ Kxd2 Kxd8 {Piece up!}"]
],
traps:[
{n:"Cambridge Springs pin",t:"win",d:"...c6 and ...Qa5 pin c3 and hit g5. Sloppy play by White drops a piece.",p:"d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5 {Pin + hit g5.} Bd3? Ne4! {Attacking c3 and g5.} Bxe4? dxe4 {Black wins a piece (c3 and g5 both hang).}"}
]
},
{
id:"qga", name:"Queen's Gambit Accepted", eco:"D20–D29", side:"b", fam:"d4", lvl:"Intermediate",
tag:"Take c4, give it back, get free development.",
summary:"Black accepts the pawn but doesn't try to keep it; instead he uses the time for ...Nf6, ...e6, ...c5 and ...a6. Clear, classical, and freeing.",
ideas:["Take on c4; develop rapidly.","...c5 hits d4; ...a6 + ...b5 gain queenside space.","Vs 3.e4, ...e5 or ...Nf6 strike the center."],
remember:["Don't hold the pawn with ...b5 early (a4 + Qf3 punish).","Vs 3.e4 e5 4.Nf3, ...exd4 then ...Bb4+.","...c5 is the key break."],
risks:["Holding c4 with ...b5 loses material.","White's center can become big."],
mates:["Qf3 hitting a8 after ...b5 lines.","IQP attacks if you trade on d4."],
lines:[
["Main line: Classical","d4 d5 c4 dxc4 {Black takes the c-pawn without trying to keep it. The idea is free development and a later ...c5 against White's center.} Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6 dxc5 Qxd1 Rxd1 Bxc5 {Queens are traded; Black's pieces are active and there are no weaknesses. A comfortable, equal endgame.}"],
["vs 3.e4","d4 d5 c4 dxc4 e4 e5 Nf3 exd4 Bxc4 Bb4+ Nbd2 Nc6 O-O Nf6 {Black keeps the extra d4-pawn for now and develops naturally. White will regain it, but Black is fine.}"],
["vs 3.e3","d4 d5 c4 dxc4 e3 e5 Bxc4 exd4 exd4 Nf6 Nf3 Be7 O-O O-O {Vs IQP.}"]
],
traps:[
{n:"Holding with ...b5? loses",t:"avoid",d:"Defending c4 with ...b5 runs into a4 and Qf3.",p:"d4 d5 c4 dxc4 e3 b5? a4 c6 axb5 cxb5 Qf3 {a8 rook hangs.}"}
]
},
{
id:"slav", name:"Slav Defense", eco:"D10–D19", side:"b", fam:"d4", lvl:"Beginner",
tag:"...c6: solid like the QGD but with a free bishop.",
summary:"The Slav defends d5 with ...c6. That keeps the c8-bishop free to come to f5 or g4 before ...e6. It's one of the most solid defenses and a good pick for beginners.",
ideas:["...Bf5 before ...e6.","...dxc4 and ...b5 in some lines.","Solid pawn triangle."],
remember:["Vs 4.Nc3, ...dxc4 then ...Bf5 after a4.","Vs e3 lines, ...Bf5 then ...e6.","Vs Exchange, mirror and develop."],
risks:["Less space; b8-knight development.","White's e4 break."],
mates:["Rarely mated.","Qb3 hitting b7/f7."],
lines:[
["Main line","d4 d5 c4 c6 {Slav.} Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4 O-O Nbd7 Qe2 O-O {Black has developed every piece outside the pawn chain. When White plays e4, answer with ...Bg6 and ...e5 or ...c5.}"],
["vs 3.cxd5: Exchange","d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Bf4 Nc6 e3 Bf5 Nf3 e6 Qb3 Bb4 {Black meets the Qb3 pressure on b7 with ...Bb4, pinning the c3-knight. Symmetrical and equal.}"],
["vs 4.e3","d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Nc3 e6 Nh4 Bg6 Nxg6 hxg6 {Open h-file.}"]
],
traps:[]
},
{
id:"semislav", name:"Semi-Slav Defense", eco:"D43–D49", side:"b", fam:"d4", lvl:"Advanced",
tag:"...c6 + ...e6: Meran and Moscow lines.",
summary:"Combining ...c6 and ...e6, the Semi-Slav is very solid but can turn tactical fast (Meran, Botvinnik). Black often takes on c4 and expands with ...b5.",
ideas:["...dxc4 + ...b5 + ...Bb7 (Meran).","...c5 break.","Moscow: ...h6 + ...Qxf6."],
remember:["Vs Meran, ...b5, ...Bb7, ...a6, ...c5.","Vs 5.Bg5, ...h6.","Know when to take on c4."],
risks:["Theory-heavy.","Your c8-bishop again."],
mates:["Botvinnik lines get very sharp.","Bxh7+ ideas."],
lines:[
["Main line: Meran","d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 {Semi-Slav.} e3 Nbd7 Bd3 dxc4 Bxc4 b5 {Meran!} Bd3 Bb7 O-O a6 e4 c5 d5 {Sharp! White pushes d5 to split Black's position; answer with ...c4, ...Qc7 or ...exd5 and active piece play.}"],
["vs 5.Bg5: Moscow","d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 h6 Bxf6 Qxf6 e3 Nd7 Bd3 dxc4 Bxc4 g6 O-O Bg7 {Black has the bishop pair and a sturdy kingside; the g7-bishop gets strong once ...e5 or ...c5 opens the center.}"],
["vs 5.cxd5","d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 cxd5 exd5 Bg5 Be7 e3 Bf5 {Free bishop.}"]
],
traps:[]
},
{
id:"kid", name:"King's Indian Defense", eco:"E60–E99", side:"b", fam:"d4", lvl:"Advanced",
tag:"Let White build, then attack the king.",
summary:"Black fianchettoes, castles and lets White build a big center, then strikes with ...e5 and a kingside pawn storm (...f5–f4–g5–g4). Fischer and Kasparov played it. Very sharp.",
ideas:["...e5 + ...Nc6–e7, ...Nd7 + ...f5 storm.","Race: White on queenside, you on kingside.","Bishop on g7 eyes d4."],
remember:["Vs Classical with d5, ...Ne7, ...Nd7, ...f5 (Mar del Plata).","Vs Four Pawns, ...c5 and ...e6.","Never play passively; race!"],
risks:["White's queenside attack can be faster.","Your king can get exposed after ...f5."],
mates:["Your mating attack: ...f4, ...g5, ...g4, ...Rf6–h6, ...Qh4.","White's c5 break vs your queenside."],
lines:[
["Main line: Mar del Plata","d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 f3 f5 {Kingside storm: ...f4, ...g5.}"],
["vs Sämisch 5.f3","d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 e5 Nge2 c6 Qd2 Nbd7 {...a6, ...b5.}"],
["vs Four Pawns","d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5 d5 e6 Be2 exd5 cxd5 {Benoni-type.}"],
["vs Fianchetto","d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nbd7 Nc3 e5 e4 {Classical King's Indian center: wait for White to commit, then ...exd4 or ...c6 and ...Re8 pressure on e4.}"],
["vs 7.d5: Petrosian","d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 d5 a5 Bg5 h6 Bh4 Na6 {...Qe8, ...Nc5.}"]
],
traps:[]
},
{
id:"nimzo", name:"Nimzo-Indian Defense", eco:"E20–E59", side:"b", fam:"d4", lvl:"Intermediate",
tag:"...Bb4 pins c3 and fights for e4.",
summary:"3...Bb4 pins the c3-knight to stop e4 and is ready to give the bishop pair to double White's pawns. Hugely respected and flexible.",
ideas:["Pin c3; ...Bxc3 doubling pawns.","...c5, ...d5 or ...b6/...Ba6 vs c4.","Fight for e4."],
remember:["Vs Rubinstein (e3), ...O-O, ...d5, ...c5.","Vs Qc2, ...O-O and ...d5.","Vs a3 (Sämisch), ...Bxc3+ and ...c5."],
risks:["White's bishop pair.","Center pawns can roll."],
mates:["Rarely mated.","Your knight on e4 outpost."],
lines:[
["Main line: Rubinstein","d4 Nf6 c4 e6 Nc3 Bb4 {Nimzo.} e3 O-O Bd3 d5 Nf3 c5 O-O Nc6 a3 Bxc3 bxc3 dxc4 Bxc4 Qc7 {Classic.}"],
["vs 4.Qc2: Classical","d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 d5 Nf3 dxc4 Qxc4 b6 Bg5 Ba6 {...Ba6 hits the queen on c4 with tempo; Black develops quickly against White's queen.}"],
["vs 4.a3: Sämisch","d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5 f3 d5 cxd5 Nxd5 {Hit c3.}"],
["vs 4.f3","d4 Nf6 c4 e6 Nc3 Bb4 f3 d5 a3 Be7 e4 dxe4 fxe4 e5 d5 Bc5 {The bishop eyes g1, keeping White's king from castling easily; continue ...Ng4 or ...O-O and ...Nbd7.}"]
],
traps:[]
},
{
id:"qid", name:"Queen's Indian Defense", eco:"E12–E19", side:"b", fam:"d4", lvl:"Intermediate",
tag:"...b6: control e4 with the bishop.",
summary:"Against 3.Nf3, Black plays ...b6 to fianchetto and control e4. Solid and positional, often paired with the Nimzo.",
ideas:["...Bb7/...Ba6 controlling e4 or hitting c4.","...d5 and ...c5 breaks.","Solid."],
remember:["Vs g3, ...Ba6 hitting c4.","Vs Petrosian a3, ...d5.","Vs Nc3, ...Bb4 (Nimzo-style)."],
risks:["Passive.","White's center."],
mates:["Rarely mated.","...Ne4 outpost."],
lines:[
["Main line: 4.g3 Ba6","d4 Nf6 c4 e6 Nf3 b6 {QID.} g3 Ba6 {Hit c4.} b3 Bb4+ Bd2 Be7 Bg2 c6 Bc3 d5 Ne5 Nfd7 Nxd7 Nxd7 Nd2 O-O O-O {Black has traded off White's active knight. Plan: ...Rc8, ...c5 or ...Nf6, with a solid, equal game.}"],
["vs 4.a3: Petrosian","d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 d5 cxd5 Nxd5 Qc2 Nxc3 bxc3 Be7 e4 O-O Bd3 c5 {Hit the center.}"],
["vs 4.e3","d4 Nf6 c4 e6 Nf3 b6 e3 Bb7 Bd3 d5 O-O Bd6 {Black's bishops on b7 and d6 aim at White's king. Plan: ...O-O, ...Nbd7, ...Ne4.}"],
["vs 4.Nc3","d4 Nf6 c4 e6 Nf3 b6 Nc3 Bb4 Bg5 Bb7 e3 h6 Bh4 g5 Bg3 Ne4 {...Ne4 hits c3 twice together with the Bb4 pin. Black is very active, though the kingside pawns are loose.}"]
],
traps:[]
},
{
id:"grunfeld", name:"Grünfeld Defense", eco:"D70–D99", side:"b", fam:"d4", lvl:"Advanced",
tag:"Let White build a center, then blow it up.",
summary:"With ...g6 and ...d5, Black invites White to build a big center and then attacks it with ...Bg7, ...c5 and ...Nc6. Kasparov played it at the top.",
ideas:["...c5, ...Nc6, ...Bg4 vs d4.","Bishop on g7 vs d4.","Trade knights; center is a target."],
remember:["Exchange: ...Nxc3, ...Bg7, ...c5, ...Qa5.","Russian (Qb3): ...dxc4, ...O-O, ...Bg4.","Vs Bf4, ...c5."],
risks:["White's center can crush you.","Theory-heavy."],
mates:["Your counterplay: ...Bxd4.","White's d5–d6 pushes."],
lines:[
["Main line: Exchange","d4 Nf6 c4 g6 Nc3 d5 {Grünfeld.} cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Be3 Qa5 Qd2 O-O Rc1 {Pressure d4.}"],
["vs Classical 7.Bc4","d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3 O-O O-O {...Bg4, ...Na5.}"],
["vs 5.Qb3: Russian","d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4 Bg4 {Hit the center.}"],
["vs 4.Bf4","d4 Nf6 c4 g6 Nc3 d5 Bf4 Bg7 e3 c5 dxc5 Qa5 Rc1 dxc4 Bxc4 O-O {Black castles and will regain the pawn with ...Qxc5. Active pieces and a strong g7-bishop.}"]
],
traps:[
{n:"4.Bf4 ...O-O? drops c7",t:"avoid",d:"Against 4.Bf4, careless castling loses a pawn.",p:"d4 Nf6 c4 g6 Nc3 d5 Bf4 Bg7 e3 O-O? cxd5 Nxd5 Nxd5 Qxd5 Bxc7 {Pawn down.}"}
]
},
{
id:"benoni", name:"Modern Benoni", eco:"A60–A79", side:"b", fam:"d4", lvl:"Advanced",
tag:"Imbalanced: queenside majority vs White's center.",
summary:"After ...c5 and ...e6 x d5, Black gets a queenside majority and the g7-bishop vs White's central majority. Sharp, fighting, and risky.",
ideas:["...b5 queenside expansion.","...Re8, ...Na6–c7.","Bishop on g7."],
remember:["Vs Taimanov (f4 + Bb5+), block with ...Nfd7, not ...Nbd7?.","...a6 + ...b5.","Know the e5 break danger."],
risks:["White's e5 break can crush.","Bb5+ lines are dangerous."],
mates:["White's e5–e6 vs your king.","Your play: ...b5, ...c4."],
lines:[
["Main line: Classical","d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 {Benoni.} e4 g6 Nf3 Bg7 Be2 O-O O-O Re8 Nd2 Na6 f3 Nc7 a4 b6 {...a6, ...Rb8.}"],
["vs Taimanov","d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f4 Bg7 Bb5+ Nfd7 {Correct!} a4 O-O Nf3 Na6 O-O Nb4 {...Nb4 lands on a strong square; Black wants ...a6 and ...Re8 to counter White's central pawns.}"],
["vs Fianchetto","d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 Nf3 g6 g3 Bg7 Bg2 O-O O-O Re8 {...a6, ...b5.}"]
],
traps:[
{n:"Taimanov: ...Nbd7?",t:"avoid",d:"Blocking the check with the wrong knight lets e5 crash through.",p:"d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f4 Bg7 Bb5+ Nbd7? e5 dxe5 fxe5 Nh5 e6 {Black collapses.}"}
]
},
{
id:"benko", name:"Benko Gambit", eco:"A57–A59", side:"b", fam:"d4", lvl:"Intermediate",
tag:"Sacrifice the b-pawn for long-term queenside pressure.",
summary:"3...b5 offers a pawn to open the a- and b-files. Black gets lasting queenside pressure with the rooks and the g7-bishop, even in endgames.",
ideas:["Open a/b files; ...Rb8, ...Ra8.","...Bxf1 so White can't castle easily.","Bishop on g7 vs b2."],
remember:["After bxa6, ...Bxa6 and ...g6.","White's king walks: Kxf1–g2.","Pressure lasts into endgame."],
risks:["Pawn down.","White's e4–e5 break."],
mates:["Rare.","Your queenside play."],
lines:[
["Main line: Accepted","d4 Nf6 c4 c5 d5 b5 {Benko!} cxb5 a6 bxa6 Bxa6 Nc3 d6 e4 Bxf1 Kxf1 g6 Nf3 Bg7 g3 O-O Kg2 Nbd7 {Queenside pressure.}"],
["vs 5.b6","d4 Nf6 c4 c5 d5 b5 cxb5 a6 b6 Qxb6 Nc3 d6 e4 g6 Nf3 Bg7 {Black's g7-bishop and the open queenside files give lasting pressure for the pawn.}"],
["vs 4.Nf3: declined","d4 Nf6 c4 c5 d5 b5 Nf3 Bb7 a4 bxc4 Nc3 e6 e4 exd5 exd5 d6 Bxc4 Be7 O-O O-O {Both sides castle. Black has a free position; ...Nbd7, ...Re8 and ...Bf8 come next.}"]
],
traps:[]
},
{
id:"dutch", name:"Dutch Defense", eco:"A80–A99", side:"b", fam:"d4", lvl:"Intermediate",
tag:"1...f5: fight for e4 and play for a kingside attack.",
summary:"1...f5 controls e4 and prepares a kingside attack. The Leningrad (...g6) and Stonewall are the main setups. Aggressive and unbalancing.",
ideas:["Control e4.","Leningrad: ...g6, ...Bg7, ...d6, ...Qe8, ...e5.","Kingside attack."],
remember:["Vs 2.Bg5 don't overreach with ...h6/...g5/...f4 and ...h5?? (Qxh5+! Rxh5 Bg6#).","Vs Staunton Gambit (2.e4), ...fxe4 + ...Nf6.","Keep your king safe. The e8–h5 diagonal is weak."],
risks:["Weak e6 and e8–h5 diagonal.","Bg6# trap."],
mates:["Danger: Qxh5+! Rxh5 Bg6# (see trap).","Your attack: ...Qe8–h5, ...f4."],
lines:[
["Main line: Leningrad","d4 f5 {Dutch.} g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Qe8 d5 Na6 {...c6, ...Nc5.}"],
["vs 2.e4: Staunton","d4 f5 e4 fxe4 Nc3 Nf6 Bg5 e6 Nxe4 Be7 Bxf6 Bxf6 Nf3 O-O {Black returns the pawn but gets the bishop pair and a safe king.}"],
["vs 2.Bg5","d4 f5 Bg5 h6 Bh4 g5 Bg3 Nf6 e3 d6 {Careful: Black's kingside pawns are advanced. Don't add ...f4 and ...h5 too soon (see Traps).}"],
["vs 2.Nc3","d4 f5 Nc3 Nf6 Bg5 d5 Bxf6 exf6 e3 c6 {...c6 secures d5; the bishop pair makes up for the doubled f-pawns.}"]
],
traps:[
{n:"Bg6# trap",t:"avoid",d:"Overextending vs 2.Bg5 allows a queen sac and Bg6 mate.",p:"d4 f5 Bg5 h6 Bh4 g5 Bg3 f4 e3 h5 Bd3 Rh6?? Qxh5+! Rxh5 Bg6#"}
]
},
{
id:"budapest", name:"Budapest Gambit", eco:"A51–A52", side:"b", fam:"d4", lvl:"Intermediate",
tag:"2...e5!?: a tricky gambit against 2.c4.",
summary:"Against 1.d4 Nf6 2.c4, 2...e5 offers a pawn. Black usually regains it with ...Ng4, ...Nc6 and ...Bb4+, and there's the famous Kieninger smothered mate trap.",
ideas:["...Ng4 + ...Nc6 + ...Qe7 regaining e5.","...Bb4+ pin.","Kieninger trap."],
remember:["Kieninger: 7.a3 Ngxe5 8.axb4?? Nd3#.","Regain e5; don't sac more.","Vs 4.e4, ...Nxe5 and ...Nec6."],
risks:["Pawn down if you don't regain.","Dubious vs best play."],
mates:["Kieninger smothered mate ...Nd3#.","...Bb4+ pins."],
lines:[
["Main line: 4.Bf4","d4 Nf6 c4 e5 {Budapest!} dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 e3 Ngxe5 Nxe5 Nxe5 Be2 O-O O-O {Pawn regained.}"],
["vs 4.Nf3","d4 Nf6 c4 e5 dxe5 Ng4 Nf3 Bc5 e3 Nc6 Be2 O-O O-O Ngxe5 {Black has regained the gambit pawn with active pieces. Equal.}"],
["vs 4.e4","d4 Nf6 c4 e5 dxe5 Ng4 e4 Nxe5 f4 Nec6 Be3 Bb4+ Nc3 Qe7 Bd3 f5 {Hit the center.}"],
["Kieninger trap","d4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 a3 Ngxe5 axb4?? *Nd3# {Smothered mate!}"]
],
traps:[]
},
{
id:"albin", name:"Albin Countergambit", eco:"D08–D09", side:"b", fam:"d4", lvl:"Intermediate",
tag:"2...e5!? against the Queen's Gambit. Sharp and full of traps.",
summary:"Against 2.c4, Black strikes with 2...e5. After 3.dxe5 d4 the d4-pawn cramps White, and the Lasker Trap (with a knight underpromotion) is famous.",
ideas:["d4 wedge cramps White.","...Nc6, ...Be6/...Bg4, ...Qd7, ...O-O-O.","Lasker trap."],
remember:["Vs 4.e3? Bb4+! sets the Lasker trap.","Castle long and attack.","Regain e5 when possible."],
risks:["Pawn down.","White's g3/Bg2 + b4."],
mates:["Lasker trap underpromotion fxg1=N+.","...Bh3 vs castled king."],
lines:[
["Main line: 4.Nf3","d4 d5 c4 e5 {Albin!} dxe5 d4 Nf3 Nc6 g3 Be6 Nbd2 Qd7 Bg2 O-O-O O-O Bh3 {Attack!}"],
["Lasker trap: vs 4.e3?","d4 d5 c4 e5 dxe5 d4 e3? Bb4+ Bd2 dxe3 Bxb4?? exf2+ Ke2 *fxg1=N+! Ke1 Qh4+ {The queen check is crushing: after Ke2 or Kd2, ...Bg4+ or ...Nc6 brings in more pieces and White's king is helpless.}"],
["vs 4.a3","d4 d5 c4 e5 dxe5 d4 Nf3 Nc6 a3 Be6 Nbd2 Qd7 g3 O-O-O {Same plan as against 5.g3: castle long, then ...Bh3 and ...h5–h4 against White's king.}"]
],
traps:[]
}
];
