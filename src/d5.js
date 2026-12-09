// Openings 51–75: open-game systems, Sicilian and French sub-variations, offbeat defenses.
// Same schema as d1–d4, plus `mistakes` (common errors, why they fail, and how they bite), like d6.js.
export default [
{
id:"ponziani", name:"Ponziani Opening", eco:"C44", side:"w", fam:"e4", lvl:"Intermediate",
tag:"3.c3: prepare d4 and build a two-pawn center.",
summary:"Instead of 3.Bb5 or 3.Bc4, White plays 3.c3 so that d4 can be recaptured with a pawn. If Black hesitates, White gets the ideal e4 + d4 center. The queen often jumps to a4 to pin the c6-knight. Black must hit back fast with ...d5 or ...Nf6, so the game gets tactical early. Most opponents have never seen it.",
ideas:["c3 + d4: if Black takes on d4, cxd4 keeps two pawns in the center.","Qa4 pins the c6-knight to Black's king, which makes the e5-pawn loose.","Against ...Nxe4, the pawn push d5 kicks the c6-knight and you win e5 back."],
remember:["c3 takes the c3 square from your knight: it develops via d2 instead.","Against 3...Nf6, push 4.d4 at once. Do not play Bc4 first; the e4-pawn would hang.","Never play dxe5 after ...Nxe4: ...Bc5 hits f2 and your king is stuck in the middle."],
risks:["...d5 hits e4 before you have developed a single minor piece.","If your center gets broken up, the c3-pawn has used the knight's best square for nothing."],
mates:["Qa4 pin + Nxe5: the c6-knight can't recapture while it's pinned to the king.","If Black's king stays in the center, Bb5 + d5 lines open the e-file against it."],
lines:[
["Main line: 3...Nf6 4.d4 Nxe4 5.d5","e4 e5 Nf3 Nc6 c3 {Prepare d4 so that ...exd4 can be met by cxd4, keeping two pawns in the center.} Nf6 {The most testing reply: Black counterattacks e4 at once.} d4 {Ignore the attack on e4. If Black grabs it, d5 gains time on the c6-knight.} Nxe4 d5 {Kick the knight off c6 so the e5-pawn loses its defender.} Ne7 Nxe5 {Material is level again and your d5-pawn cramps Black.} Ng6 Nxg6 {Trade the knight that was eyeing e5, and Black has to recapture away from the center.} hxg6 Bd3 {Hit the e4-knight and develop. It must retreat.} Nc5 Bc2 {Keep the bishop on the b1-h7 diagonal. Next O-O and Be3: White has extra space thanks to the d5-pawn.}"],
["vs 3...d5: 4.Qa4","e4 e5 Nf3 Nc6 c3 d5 {Black hits back in the center straight away.} Qa4 {The point of c3: the queen pins the c6-knight to Black's king, so the e5-pawn can't count on it.} f6 {Solid: the f-pawn guards e5.} Bb5 {Add pressure to the pinned knight.} Ne7 exd5 Qxd5 d4 {Open the center while Black's king is still on e8.} Bd7 O-O {Castle. Black's kingside is loose after ...f6, and White is better developed.}"],
["vs 4...dxe4: take e5","e4 e5 Nf3 Nc6 c3 d5 Qa4 dxe4 {Black grabs the pawn, but now e5 is loose.} Nxe5 {The c6-knight is pinned and can't recapture.} Qd6 Nxc6 bxc6 Qxe4+ {You win the pawn back with check and Black's queenside pawns are broken.} Be7 Be2 Nf6 Qc2 {Calm retreat. Next O-O and d4: Black has two isolated pawns on the c-file.}"],
["vs 4...exd4: 5.e5","e4 e5 Nf3 Nc6 c3 Nf6 d4 exd4 {Black takes, hoping to open lines.} e5 {Kick the knight first. This gains a tempo before you recapture on d4.} Nd5 cxd4 {Now two pawns stand on d4 and e5, and the knight on d5 can be hit by Bc4 or Bb5.} Bb4+ Bd2 Bxd2+ Nbxd2 d6 Bb5 {Pin the knight again and develop. Next O-O: White has more space.}"],
["vs 3...d6: big center","e4 e5 Nf3 Nc6 c3 d6 {Passive: Black defends e5 but doesn't fight for the center.} d4 {Exactly what c3 prepared: two pawns in the middle.} Nf6 Bd3 {Protect e4 with the bishop so the knight on f3 stays flexible.} Be7 O-O O-O h3 {Stop ...Bg4 pinning your knight. Next Nbd2 and Re1: a comfortable space edge.}"]
],
traps:[],
mistakes:[
{n:"dxe5 lets ...Bc5 hit f2",p:"e4 e5 Nf3 Nc6 c3 Nf6 d4 Nxe4 dxe5?",bad:"dxe5",good:["Bd3","Bb5","d5"],why:"Taking on e5 opens the a7-g1 diagonal. Black's bishop comes to c5 and the e4-knight joins in against f2, while your king is still uncastled.",bite:"Bc5 Be3 Bxe3 fxe3 Qe7 {Your king is exposed, your pawns are doubled on e3 and the e5-pawn is about to drop.}",kid:"Before you take, look at your king. Does it open a line?"},
{n:"Bc4 before d4 drops e4",p:"e4 e5 Nf3 Nc6 c3 Nf6 Bc4?",bad:"Bc4",good:["d4","Bb5","d3"],why:"With c3 played, your knight can't come to c3 to defend e4, and d3/d4 hasn't happened. The e4-pawn has no defender.",bite:"Nxe4 O-O d5 Bb5 Bd6 {Black is a clean pawn up with a big center, and his pieces come out fast.}",kid:"Count the guards before you leave a pawn."}
]
},
{
id:"centergame", name:"Center Game", eco:"C22", side:"w", fam:"e4", lvl:"Intermediate",
tag:"2.d4 exd4 3.Qxd4: queen out early, castle long, attack.",
summary:"White opens the center at once and recaptures with the queen. After ...Nc6 the queen retreats to e3 (Paulsen's square), and White castles queenside with Bd2, Nc3 and O-O-O, then throws the kingside pawns forward. It's direct and easy to learn; the price is a lost tempo with the queen, so you must play energetically.",
ideas:["Qe3 keeps the queen central and away from ...Nb4 and ...Nd4 tricks.","Bd2 + Nc3 + O-O-O puts a rook on the open d-file right away.","With kings on opposite wings, push f4/g4/h4 and attack."],
remember:["After ...Nc6, retreat to e3. Not d1 (passive) or a4 (out of play).","Don't push e5 early: ...Ng4 or ...Nd5 wins the pawn.","Defend e4 with Nc3 and f3; Black's ...Re8 and ...Nxe4 tricks are the main danger."],
risks:["Your queen will be chased; every queen move is a free developing move for Black.","Opposite-side castling cuts both ways: Black attacks your king with ...a5-a4 and ...b5."],
mates:["Queen + bishop battery on the b1-h7 or c1-h6 diagonals against a castled king.","Rook on d1 + pin on the d-file against a black queen or king."],
lines:[
["Main line: Paulsen Attack","e4 e5 d4 exd4 Qxd4 {Take back with the queen, keeping the center open.} Nc6 {The point of Black's play: hit the queen with tempo.} Qe3 {Paulsen's square: central, out of reach of ...Nb4 and ...Nd4, and eyeing e7 on the open file.} Nf6 Nc3 {Defend e4 and develop.} Bb4 Bd2 {Unpin and prepare O-O-O. Now Nc3 is defended twice.} O-O O-O-O {Opposite castling: your rook lands on the open d-file at once.} Re8 Qg3 {Leave e3 before ...Nd5 or ...Ng4 comes with tempo, and line up on Black's king along the g-file.}"],
["vs 4...Bb4+","e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Bb4+ {A check to disrupt your development.} c3 {Block with a pawn and gain time on the bishop.} Be7 Nf3 Nf6 Bb5 {Pin the c6-knight; next O-O and Nbd2.} O-O O-O {Calm position: your c3 + e4 give a little more space.}"],
["vs 4...g6: Black fianchettoes","e4 e5 d4 exd4 Qxd4 Nc6 Qe3 g6 {Black aims the bishop at your queenside.} Nc3 Bg7 Bd2 Nge7 O-O-O {Same plan: castle long.} O-O h4 {Use the h-pawn as a battering ram against the g6-pawn.}"],
["vs 3...Nf6: Black skips ...Nc6","e4 e5 d4 exd4 Qxd4 Nf6 {Black attacks e4 instead of the queen.} Nc3 {Defend e4 and develop.} Nc6 Qd3 {Retreat to d3: it protects e4 and keeps the d-file.} Bc5 Bf4 {Develop with a hint of Nb5 and O-O-O.} d6 Qd2 O-O O-O-O {Queenside castling again, with the rook on the d-file.}"]
],
traps:[],
mistakes:[
{n:"e5 push drops the pawn",p:"e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 e5?",bad:"e5",good:["Nc3","Bd2","Bd3"],why:"The e5-pawn has no pawn support. The knight goes to g4 and, together with the c6-knight, wins it.",bite:"Ng4 Qe4 Ngxe5 Nc3 Bb4 {Black is a pawn up and develops while pinning your knight.}",kid:"A pawn that runs ahead alone gets captured."},
{n:"Nf3 instead of O-O-O walks into ...d5",p:"e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 Bb4 Bd2 O-O Nf3?",bad:"Nf3",good:["O-O-O"],why:"Your king and queen are both still on the e-file. Black opens it with ...d5, and the pawn fork ...d4 hits your queen and knight.",bite:"d5 e5 d4 Nxd4 Nxd4 O-O-O Ng4 {The pawn fork cost you a knight: Black is a piece for a pawn up.}",kid:"Get your king to safety first. Then open the middle."}
]
},
{
id:"scotchgambit", name:"Scotch Gambit & Göring", eco:"C44", side:"w", fam:"e4", lvl:"Intermediate",
tag:"3.d4 exd4 4.Bc4: give the d4-pawn time, develop at speed.",
summary:"White plays d4 and doesn't recapture right away. With 4.Bc4 (Scotch Gambit) or 4.c3 (Göring Gambit), White develops with tempo, aims at f7 and wins the d4-pawn back later or gets a big lead in development. It leads to open, tactical positions where club players often go wrong.",
ideas:["Bc4 hits f7; e5 kicks a knight off f6; O-O and Re1 open the e-file.","c3 trades the d4-pawn for a lead in development (Göring).","If Black plays ...Bc5, c3 opens the center while the bishop is a target."],
remember:["Against 4...Nf6, play 5.e5: the knight must move and d5 ideas appear.","Against 4...Bc5, 5.c3 asks Black to give the pawn back.","In the Göring, recapture with the knight (Nxc3) to develop, not with a pawn."],
risks:["If Black returns the pawn correctly, White has only a small edge.","Overpressing with Ng5 + Bxf7 tricks often loses a piece for two pawns."],
mates:["Bxf7+ and Ng5 vs an uncastled king.","Re1 pin on the e-file against a knight or bishop in front of the king."],
lines:[
["Main line: 4...Bc5 5.c3","e4 e5 Nf3 Nc6 d4 exd4 Bc4 {Don't rush to win d4 back: develop and aim at f7 first.} Bc5 {Black keeps the pawn and develops.} c3 {Offer to trade the d4-pawn: if ...dxc3, Nxc3 gives a huge lead in development.} Nf6 e5 {Gain space and drive the knight away from the kingside.} d5 {Black's best: counterattack the bishop.} Bb5 Ne4 cxd4 {Win the pawn back and keep a pawn on e5.} Bb4+ Bd2 Nxd2 Nbxd2 O-O O-O {Level material, but White has the space and the e5-pawn.}"],
["vs 4...Nf6: 5.e5","e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 {This transposes to a Two Knights Defense.} e5 {Kick the knight before you win back d4.} d5 {Hits your bishop.} Bb5 Ne4 Nxd4 {Pawn regained. Your knight is centralized.} Bd7 Bxc6 bxc6 O-O Bc5 f3 {Kick the e4-knight; Black's queenside pawns are weak.}"],
["vs 4...Bb4+","e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bb4+ {Check to slow you down.} c3 {Block with a pawn and offer more material.} dxc3 O-O {Castle! Now bxc3 or Nxc3 develops with tempo.} Nf6 bxc3 Bc5 e5 {Push the knight away; your pieces are flooding the board.}"],
["Göring Gambit: 4.c3","e4 e5 Nf3 Nc6 d4 exd4 c3 {The Göring: give a pawn to develop fast.} dxc3 {Accepted.} Nxc3 {Recapture with a developing move.} Bb4 Bc4 d6 O-O Bxc3 bxc3 {Your pawns are broken, but you have two bishops and a big lead in development.} Nf6 Re1 {Prepare e5 to open lines.}"],
["Göring declined: 4...d5","e4 e5 Nf3 Nc6 d4 exd4 c3 d5 {Black's best answer: return the pawn and open the center.} exd5 Qxd5 cxd4 {Win back the pawn with a classical center.} Bg4 Be2 Bb4+ Nc3 {Develop and block the check; the d4-pawn is isolated but your pieces are active.}"]
],
traps:[],
mistakes:[
{n:"Bxf7+ with no follow-up",p:"e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5 Bxf7+?",bad:"Bxf7+",good:["c3","Ng5","O-O"],why:"The bishop sac only works if a knight can come to g5 with a fork or mate. Here it can't, so you just give a piece for a pawn.",bite:"Kxf7 Ng5+ Ke8 c3 Qe7 O-O d6 {Black's king is safe on e8, the queen guards everything, and you're simply a piece down.}",kid:"Don't give a piece for a pawn. Not without a big reason!"},
{n:"bxc3 in the Göring is too slow",p:"e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 bxc3?!",bad:"bxc3",good:["Nxc3","Bc4","a3"],why:"Taking with the pawn doesn't develop anything, and it leaves your center open to ...d5 at once.",bite:"Nf6 Bd3 d5 exd5 Qxd5 {Black returns nothing: he develops, opens the center and you are a clean pawn down.}",kid:"Take back with a piece. Then it joins the game."}
]
},
{
id:"rossolimo", name:"Rossolimo & Moscow (Bb5 vs the Sicilian)", eco:"B30–B31, B51–B52", side:"w", fam:"e4", lvl:"Intermediate",
tag:"Bishop to b5: skip the Open Sicilian maze.",
summary:"After 1.e4 c5 2.Nf3, White plays Bb5 (against 2...Nc6) or Bb5+ (against 2...d6) instead of opening the center with d4. White often trades the bishop for the c6-knight or the d7-bishop, castles, and builds with c3 + d4 or with d3. Very little theory, safe king, and Black's typical Sicilian counterplay is missing.",
ideas:["Bb5 attacks the knight that controls d4 and e5.","Bxc6 gives Black doubled pawns; then d3, h3, Nc3 and Be3 build a solid setup.","In the Moscow, c3 + d4 grabs the center once the light bishops are traded."],
remember:["Castle early and put the rook on e1 to support e4-e5.","Don't push e5 or d4 before it's prepared: it gives Black free play.","After Bxc6 dxc6, play d3 and h3; keep Black's bishops quiet."],
risks:["Black gets the bishop pair after Bxc6.","If you're slow, ...e5 and ...f5 give Black space."],
mates:["Re1 + e5 can kick a knight off f6 and leave h7 weak.","Bh6 trading Black's dark bishop, then Qd2-h6 ideas vs a fianchetto."],
lines:[
["Main line: Rossolimo 3...g6 4.Bxc6","e4 c5 Nf3 Nc6 Bb5 {The Rossolimo: attack the knight that fights for d4.} g6 {Black fianchettoes.} Bxc6 {Give the bishop for the knight to double Black's pawns.} dxc6 {Recapture toward the center, opening the d-file.} d3 {Keep the center closed so Black's bishops have less scope.} Bg7 h3 {Stop ...Bg4, which would trade off your good knight.} Nf6 Nc3 O-O Be3 b6 Qd2 {Next Bh6 to trade Black's best bishop.} e5 Bh6 {The plan: trade off the g7-bishop and keep a safe, solid edge.}"],
["vs 3...e6","e4 c5 Nf3 Nc6 Bb5 e6 {Black wants ...Nge7 and ...a6 to kick the bishop.} O-O Nge7 Re1 {Support e4 and prepare c3 + d4.} a6 Bf1 {Retreat but keep the bishop. Next c3 and d4.} d5 exd5 Nxd5 d4 {Open the center while Black's king is still in the middle.}"],
["vs 3...d6","e4 c5 Nf3 Nc6 Bb5 d6 O-O Bd7 Re1 Nf6 c3 {Prepare d4.} a6 Bf1 {Keep the bishop.} Bg4 d4 cxd4 cxd4 {A classical pawn center: White has more space.}"],
["Moscow: 2...d6 3.Bb5+ Bd7","e4 c5 Nf3 d6 Bb5+ {The Moscow Variation: check first.} Bd7 Bxd7+ Qxd7 O-O {Castle before anything else.} Nc6 c3 {Prepare d4.} Nf6 Re1 e6 d4 cxd4 cxd4 {Two center pawns against one: a comfortable space edge.}"],
["Moscow: 3...Nd7","e4 c5 Nf3 d6 Bb5+ Nd7 {Black blocks with the knight to keep the bishops.} d4 {Strike in the center while Black is a bit tied up.} Nf6 Nc3 cxd4 Qxd4 {Centralize: ...Nc6 is impossible because the d7-knight blocks.} e5 Qd3 h6 O-O {Black has a hole on d5; aim Nd2-c4 and Nd5.}"]
],
traps:[],
mistakes:[
{n:"e5 before d4 drops a pawn",p:"e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nc6 c3 Nf6 e5?",bad:"e5",good:["d4","Re1","Qe2"],why:"The e5-pawn has no pawn behind it: d4 hasn't been played. Black simply takes it, and Nxe5 doesn't work because of ...Nxe5.",bite:"dxe5 d3 Rd8 Qb3 e6 {Black is a clean pawn up with pressure down the d-file.}",kid:"Clear a path before your pawn runs."},
{n:"Nxd4? vs ...Qb6 + ...Nd4",p:"e4 c5 Nf3 Nc6 Bb5 Qb6 Nc3 e6 O-O Nd4 Nxd4?",bad:"Nxd4",good:["Ba4","Bc4","a4"],why:"After ...cxd4 the pawn attacks your c3-knight, and Black's queen on b6 is already attacking your b5-bishop. You can't save both.",bite:"cxd4 Ne2 Qxb5 {Black wins the bishop: a whole piece up.}",kid:"Before you trade, check what the recapture attacks."}
]
},
{
id:"closedsic", name:"Closed Sicilian", eco:"B23–B26", side:"w", fam:"e4", lvl:"Intermediate",
tag:"Nc3, g3, Bg2, d3: no open center, a slow kingside attack.",
summary:"White meets 1...c5 with 2.Nc3 and a kingside fianchetto, keeping the center closed. The usual plan is Be3 + Qd2 (to trade Black's g7-bishop with Bh6), or f4 + Nf3 and a pawn storm with f5. There's little theory. Spassky and Smyslov used it at the top level.",
ideas:["g3 + Bg2 presses on d5 and the long diagonal.","Be3 + Qd2 + Bh6 trades Black's best piece.","f4-f5 with Nf3 and O-O starts a kingside attack."],
remember:["Develop the g1-knight to e2 (or f3 after f4) so the f-pawn stays free.","When Black's knight lands on d4, kick it with Nd1 and c3. Don't take it with a knight if the pawn recapture forks.","Don't open the center: your pieces are aimed at the kingside."],
risks:["Black often gets queenside play with ...Rb8, ...b5-b4.","If you play too slowly, Black gets a nice space edge on the queenside."],
mates:["Bh6 + Qd2-h6 vs a castled king without the g7-bishop.","f5 + Qh5/Ng5 attacking h7."],
lines:[
["Main line: Be3 + Qd2","e4 c5 Nc3 {The Closed Sicilian: the knight supports e4 and keeps the c-pawn home.} Nc6 g3 {Fianchetto: the bishop will sweep the long diagonal.} g6 Bg2 Bg7 d3 {Support e4 for good; the center stays closed.} d6 Be3 {Aim at c5 and prepare Qd2 + Bh6.} e6 Qd2 {Queen and bishop line up for Bh6.} Rb8 Nge2 {The knight goes to e2 so the f-pawn can advance later.} Nd4 O-O {Castle. The d4-knight will be challenged with Nd1 + c3.} b5 Nd1 {The classic regroup: c3 next kicks the knight away.} Ne7 c3 Ndc6 Bh6 {Trade the Dragon bishop. Black's king loses its main defender.}"],
["vs ...e5 setup: f4","e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 f4 {The f4-plan: Nf3, O-O, then f5.} e5 {Black stops f5 for now and claims d4.} Nf3 Nge7 O-O O-O f5 {Gain kingside space anyway: after ...gxf5 the g-file and the h5 square are yours.}"],
["vs 2...e6","e4 c5 Nc3 e6 g3 d5 {Black grabs the center at once.} exd5 exd5 Bg2 Nf6 d3 {Now d5 is an isolated target for Bg2 and your knights.} Be7 Nge2 O-O O-O Nc6 Bg5 {Pressure d5 by attacking its defender on f6.}"],
["vs 2...a6","e4 c5 Nc3 a6 {Black prepares ...b5 on the queenside.} g3 b5 Bg2 Bb7 d3 e6 f4 {Your play is on the kingside: f4, Nf3, O-O.} d6 Nf3 Nf6 O-O {Solid and flexible; next Qe1-f2 or e5.}"]
],
traps:[],
mistakes:[
{n:"Nxd4? runs into a pawn fork",p:"e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 Be3 e6 Qd2 Rb8 Nge2 Nd4 Nxd4?",bad:"Nxd4",good:["O-O","Nd1","h4"],why:"After ...cxd4 the pawn attacks your bishop on e3 and your knight on c3 at the same time. One of them falls.",bite:"cxd4 Nb5 dxe3 Qxe3 {You saved the knight but lost the bishop: Black is a piece up.}",kid:"Watch out! One pawn can attack two pieces."},
{n:"Bh6?? while the g8-knight guards h6",p:"e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 Be3 e6 Qd2 Rb8 Bh6?",bad:"Bh6",good:["Nge2","Nf3","a4"],why:"The Bh6 plan only works once Black's knight has left g8. Here h6 is guarded twice, by the bishop and the knight, so you just lose a piece.",bite:"Bxh6 Qd1 Bg7 {Black is a bishop up. If you take back with Qxh6, ...Nxh6 takes your queen.}",kid:"Count every guard. Even the knight at home!"},
{n:"e5 push loses a pawn",p:"e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 f4 e6 Nf3 Nge7 O-O O-O e5?",bad:"e5",good:["Be3","a4","Qe2"],why:"Opening the center helps Black: after the trades on e5, your e-pawn is gone and the long diagonal opens for Black's bishop toward your king.",bite:"dxe5 fxe5 Nxe5 Nxe5 Bxe5 {Black is a clean pawn up and the g7-bishop rules the board.}",kid:"Keep the middle closed if your pieces aren't ready."}
]
},
{
id:"barry", name:"Barry Attack", eco:"D00", side:"w", fam:"d4", lvl:"Intermediate",
tag:"d4, Nf3, Nc3, Bf4 vs the Grünfeld/King's Indian setup.",
summary:"When Black sets up with ...Nf6, ...g6 and ...d5, White plays Nc3 and Bf4, then e3, Be2 and often Ne5 with h4-h5 against Black's king. It sidesteps Grünfeld and King's Indian theory and gives quick attacking chances. Against ...Bg7 without ...d5, White simply plays e4 and gets a classical Pirc position.",
ideas:["Bf4 controls e5 and c7; Ne5 is the key outpost.","h4-h5 opens the h-file against a fianchettoed king.","If Black never plays ...d5, take the center with e4."],
remember:["Play e3 early to protect d4 and open the f1-bishop.","Answer ...c5 calmly with Be2 and Ne5 or dxc5; don't overextend.","Keep the king flexible: O-O is safe, O-O-O goes with h4-h5."],
risks:["...c5 and ...Qb6 can hit d4 and b2.","...Ne4 trades knights and eases Black's game."],
mates:["h4-h5xg6 + Bh6 + Qd2: the classic fianchetto demolition.","Ne5 + Bh6 + Qd2 ganging up on g7."],
lines:[
["Main line: 6.Be2 c5 7.Ne5","d4 Nf6 Nf3 g6 Nc3 {Develop and support e4.} d5 Bf4 {The Barry Attack: the bishop eyes c7 and e5.} Bg7 e3 {Protect d4 and open the f1-bishop.} O-O Be2 {Quiet development; the bishop supports h4 later.} c5 Ne5 {Grab the key outpost before Black's knight reaches c6.} Nc6 O-O Bf5 Nxc6 bxc6 Na4 {Aim at c5 and the weak c-pawns.}"],
["vs 5...c5: 6.Nb5","d4 Nf6 Nf3 g6 Nc3 d5 Bf4 Bg7 e3 c5 {Black strikes before castling, but c7 is now loose.} Nb5 {The Barry trick: Nc7+ is threatened, forking king and rook.} Na6 h4 {With Black tied up, start the h-pawn.} c4 a4 Bd7 Be2 {Black's queenside is cramped and your knight on b5 is annoying.}"],
["vs 3...Bg7: take the center","d4 Nf6 Nf3 g6 Nc3 Bg7 {No ...d5: Black wants a King's Indian or a Pirc.} e4 {Take the center with two pawns.} d6 Be2 O-O O-O {A classical Pirc with a safe, solid space edge.} c6 a4 {Stop ...b5 counterplay. Next h3 and Be3.}"],
["vs 6...Nbd7","d4 Nf6 Nf3 g6 Nc3 d5 Bf4 Bg7 e3 O-O Be2 Nbd7 {Slow: Black prepares ...c5 with the knight covering e5.} Ne5 {Occupy e5 anyway.} c5 h4 {The Barry plan: h4-h5 against Black's king.} cxd4 exd4 Nxe5 Bxe5 {Your bishop is a monster on e5.}"]
],
traps:[],
mistakes:[
{n:"e4 push after ...d5",p:"d4 Nf6 Nf3 g6 Nc3 d5 Bf4 Bg7 e4?",bad:"e4",good:["e3","Qd2","h3"],why:"With Black's pawn on d5 and knight on f6, e4 is attacked twice and defended only once. After ...dxe4 your f3-knight is hit too.",bite:"dxe4 Ne5 O-O Be2 Nc6 Nxc6 bxc6 {Black is a clean pawn up; e4 stays strong.}",kid:"Count attackers and defenders before you push a pawn."},
{n:"h4-h5 before Black has to play ...g6xh5",p:"d4 Nf6 Nf3 g6 Nc3 d5 Bf4 Bg7 e3 O-O h4 c5 h5?",bad:"h5",good:["Qd2","Be2","Ne5"],why:"The h5-pawn isn't attacking anything yet: Black's knight simply eats it, and the h-file stays closed by the knight.",bite:"Nxh5 Be5 Nc6 Bxg7 Kxg7 {Black is a clean pawn up and your attack has no fuel.}",kid:"A pawn alone gets eaten. Bring pieces to help!"}
]
},
{
id:"ruyexchange", name:"Ruy Lopez: Exchange Variation", eco:"C68–C69", side:"w", fam:"e4", lvl:"Beginner",
tag:"4.Bxc6: give the bishop, get a better pawn structure.",
summary:"After 3...a6 White trades the bishop for the knight, then castles and plays d4. If the pawns come off, White has four pawns against three on the kingside, while Black's queenside majority is crippled by the doubled c-pawns. That gives a long-term endgame edge. Fischer and Lasker won famous games with it, and it needs little theory.",
ideas:["Bxc6 + d4 + trades: White's 4-v-3 kingside majority can make a passed pawn; Black's doubled pawns can't.","Castle before taking on e5: then the pawn is really threatened.","Head for the endgame; your structure is the trump."],
remember:["Don't play Nxe5 right after Bxc6: ...Qd4 wins it back with a fork.","Against ...Bg4 + ...h5, never take on g4: the h-file opens toward your king.","Trade queens when you can: the structure matters more in an endgame."],
risks:["Black has the bishop pair, so open positions favor Black.","...Bg4 and ...Qf6/...Qd6 can create early pressure."],
mates:["Black's ...h5 and ...Bg4 trick: hxg4 hxg4 opens the h-file for ...Qh4. Don't fall for it."],
lines:[
["Main line: 5...f6 6.d4","e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 {The Exchange Variation: give the bishop to double Black's pawns.} dxc6 {Black recaptures toward the center.} O-O {Castle first. Now d4 is a real threat to win e5.} f6 {The most solid defense of e5.} d4 exd4 Nxd4 {Your 4-v-3 kingside majority appears.} c5 Nb3 Qxd1 Rxd1 {Queens off: the structure is now everything.} Bg4 f3 Be6 Nc3 Bd6 Be3 {Develop and keep an eye on c5. Next Kf2, Rd2 and a later e5-f4: White's healthy kingside majority is the long-term edge.}"],
["vs 5...Bg4","e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Bg4 {Black pins the knight, hoping to win e5.} h3 {Ask the bishop at once.} h5 {The trap! If hxg4 hxg4, the h-file opens on your king.} d3 {Don't take. Defend calmly.} Qf6 Nbd2 Ne7 Re1 Ng6 d4 {Now the center opens while Black's king is still in the middle.}"],
["vs 5...Qd6","e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Qd6 {Black defends e5 with the queen and plans ...O-O-O.} Na3 {Heading for c4, where the knight hits the queen and eyes e5.} b5 c3 {Make room: the knight now goes to c2 and supports d4.} c5 Nc2 {Next d4 opens the center while Black's pawns are overextended.}"],
["vs 5...Bd6","e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Bd6 {Black defends e5 with the bishop.} d4 exd4 Qxd4 {Centralize the queen; ...Bc5 isn't possible.} f6 Be3 {Develop first. Careful: Nbd2?? would allow ...Bxh2+ and ...Qxd4.} Ne7 Nbd2 Be6 Rfe1 {Next Nc4 trades off the d6-bishop. Black's queenside pawns can never make a passed pawn.}"],
["vs 4...bxc6","e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 bxc6 {Toward the center, but Black's pawns are weaker.} d4 exd4 Qxd4 {Central queen, easy development. Black can't easily put pieces on good squares.} d6 Nc3 Nf6 Bg5 Be7 O-O-O {You're better developed and own the center.}"]
],
traps:[],
mistakes:[
{n:"hxg4?? opens the h-file",p:"e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Bg4 h3 h5 hxg4?",bad:"hxg4",good:["d3"],why:"After ...hxg4 Black's rook on h8 owns the h-file, and the queen joins on h4. Your king has no defenders.",bite:"hxg4 Nxe5 Qh4 f4 g3 {...Qh2# and ...Qh1# can't both be stopped.}",kid:"Don't open the road to your own king."},
{n:"Nxe5 before castling",p:"e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 Nxe5?!",bad:"Nxe5",good:["O-O","d3","Qe2"],why:"Black's queen goes to d4, attacking the knight and the e4-pawn. The pawn is won back and Black keeps the two bishops.",bite:"Qd4 Nf3 Qxe4+ Qe2 Qxe2+ Kxe2 {Material is level, your king can't castle, and Black has the bishop pair.}",kid:"Castle first, then grab, so nobody can fork you."}
]
},
{
id:"frenchadvance", name:"French: Advance Variation", eco:"C02", side:"w", fam:"e4", lvl:"Beginner",
tag:"3.e5: grab space and cramp Black's pieces.",
summary:"Against the French (1...e6 2...d5), White pushes 3.e5 at once. The e5-pawn takes f6 away from Black's knight and gives White kingside space. White supports the chain with c3 and Nf3, and Black hits it with ...c5, ...Nc6 and ...Qb6. The plans are clear for both sides, so it's a great way to learn pawn chains.",
ideas:["c3 + Nf3 hold d4, the base of the chain.","a3 + b4 gains queenside space and kills Black's ...c5 pressure.","The e5-pawn gives you a kingside attack: Bd3, Qg4, Ng5 ideas."],
remember:["Watch b2 when Black's queen is on b6: don't develop the c1-bishop to e3 too early.","If Black grabs d4 while your bishop is on d3, Bb5+ can win his queen.","Keep the d4-pawn protected: Nf3, c3, and Be2 (unblocking the queen) all help."],
risks:["...c5, ...Nc6, ...Qb6 and ...Nf5 can pile up on d4.","...f6 attacks the head of the chain."],
mates:["Bd3 + Qg4/Qh5 against a king on g8 once the f6-square is taken.","Greek gift Bxh7+ when Black's knight has left f6/f5."],
lines:[
["Main line: 6.a3","e4 e6 d4 d5 e5 {The Advance: grab space and take f6 away from Black's knight.} c5 {Black attacks the base of the chain at once.} c3 {Support d4 with a pawn.} Nc6 Nf3 Qb6 {Now three black pieces hit d4.} a3 {Prepare b4: gain space and kill the ...c5 pressure.} c4 {Black locks the queenside.} Nbd2 {Head for b1? No: protect e4/c4 squares and keep b3 covered.} Na5 Rb1 {Prepare b4 under good conditions.} Bd7 Be2 Ne7 O-O {Your king is safe and your chain is solid; next Re1, Nf1-g3 or h4.}"],
["vs 6...Nh6","e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Nh6 {The knight heads for f5 to hit d4.} b4 {Gain space first.} cxd4 Bxh6 {Remove the knight before it reaches f5.} gxh6 cxd4 Bd7 Be2 {Black has the bishop pair but a broken kingside.}"],
["vs 5...Bd7","e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Bd7 {Black prepares ...Nge7-f5.} Be2 Nge7 Na3 {The knight heads to c2 to defend d4.} cxd4 cxd4 Nf5 Nc2 {d4 is held; next O-O and g4 or Bd3.}"],
["vs 4...Qb6: 5...Bd7","e4 e6 d4 d5 e5 c5 c3 Qb6 Nf3 Bd7 {Black wants ...Bb5 to trade his bad bishop.} Be2 Bb5 Bxb5+ {Trade, but on your terms.} Qxb5 a4 {Push the queen away and gain queenside space.} Qd7 O-O {A pleasant space edge; Black's queen is misplaced.}"]
],
traps:[
{n:"Milner-Barry: ...Nxd4?? loses the queen",t:"win",d:"With your bishop on d3, the d4-pawn is bait. If Black takes twice, Bb5+ uncovers your queen on his queen.",p:"e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 {Develop; d4 looks loose.} cxd4 cxd4 Nxd4? Nxd4 Qxd4 *Bb5+ {Discovered attack: the bishop checks the king and your queen on d1 hits the queen on d4.} Kd8 Qxd4 {You win the queen.}"}
],
mistakes:[
{n:"Be3 leaves b2 hanging",p:"e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Be3?",bad:"Be3",good:["a3","Bd3","Be2"],why:"The bishop leaves c1, so nothing protects b2. Black's queen eats it and attacks your rook in the corner.",bite:"Qxb2 Nbd2 c4 Rb1 Qxa2 {Black is two pawns up and the c4-pawn cramps your queenside.}",kid:"Queen on b6? Guard your b2 pawn!"},
{n:"b4?! lets ...cxb3 en passant",p:"e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 c4 b4?!",bad:"b4",good:["Nbd2","Be2","g3"],why:"Once Black has played ...c4, b4 is answered by en passant. Your queenside pawns end up weak and the c4 square is gone for nothing.",bite:"cxb3 Bb2 Na5 Nbd2 Bd7 {Black's pieces use the holes on c4 and b3; your a3- and c3-pawns are targets.}",kid:"A pawn that jumps past yours can be taken. That's en passant!"}
]
},
{
id:"ckadvance", name:"Caro-Kann: Advance Variation", eco:"B12", side:"w", fam:"e4", lvl:"Intermediate",
tag:"3.e5 vs the Caro-Kann: space first, then c4 or a kingside push.",
summary:"Against 1...c6 2...d5, White pushes 3.e5 and gains space. Black gets the bishop out to f5 before playing ...e6, so White's modern plan (the Short System) is calm: Nf3, Be2, O-O, then c3 or c4, keeping an edge in space. White's main goal is to keep the e5-pawn strong and use the extra room.",
ideas:["Nf3 + Be2 + O-O: quiet development, then c3/c4.","Be3 + dxc5 ideas against an early ...c5.","Nh4 can trade Black's good f5-bishop."],
remember:["Don't play Bd3: it trades your good bishop for Black's best piece.","Against ...c5, Be3 and Nc3 or c3; take on c5 only when it gains time.","The e5-pawn needs d4: don't let ...c5 + ...Nc6 + ...Qb6 knock it out."],
risks:["Black's ...c5 break can free his position.","Early g4 pushes are double-edged."],
mates:["Kingside space + Qd2/Bh6 or Ng5 against a king on g8."],
lines:[
["Main line: Short System","e4 c6 d4 d5 e5 {Advance: space, and the e5-pawn takes f6 from Black's knight.} Bf5 {Black gets the bishop out before ...e6. That's the point of the Caro.} Nf3 e6 Be2 {The Short System: develop quietly and castle.} Nd7 O-O {Your king is safe, now plan c3 or c4.} Ne7 Nh4 {Chase the good f5-bishop. If it stays, you trade it.} Bg6 Nd2 c5 c3 {Hold d4. Your space and the bishop pair (after Nxg6) give a lasting edge.}"],
["vs 5...c5: 6.Be3","e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 {Black hits d4 at once.} Be3 {Protect d4 again and eye c5.} cxd4 Nxd4 Ne7 Nd2 {Develop and keep the e5-pawn. Next O-O and c4 or f4.} Nbc6 O-O Nxd4 Bxd4 Nc6 Bb5 {Pin the knight; e5 stays strong.}"],
["vs 3...c5","e4 c6 d4 d5 e5 c5 {Black spends a second move on the c-pawn.} dxc5 {Take the pawn: Black needs time to win it back.} e6 Nf3 Bxc5 Bd3 {Develop. The e5-pawn cramps Black and his bishop on c8 is stuck.} Nc6 O-O Nge7 Bf4 {A pleasant space edge.}"],
["vs 5...Ne7: calm c3","e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 Ne7 O-O h6 c3 {Calm build-up: no target for ...c5 and ...Qb6.} Nd7 Nbd2 {Next Nb3 or Ne1-d3; your space edge remains.}"]
],
traps:[],
mistakes:[
{n:"Bd2? after ...Qxb2 (instead of Nb5)",p:"e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 Qb6 Nc3 Qxb2 Bd2?",bad:"Bd2",good:["Nb5"],why:"Once Black's queen grabs b2, only Nb5 gives you play: it threatens Nc7+ and Rb1 to trap the queen. Bd2 is passive, and the c2-pawn drops next.",bite:"Bxc2 Qc1 Qxc1+ Rxc1 Bg6 {The queens are off and Black is two pawns up.}",kid:"The queen grabbed a pawn? Chase her right away!"},
{n:"dxc5 gives up the e5-pawn's support",p:"e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 dxc5?",bad:"dxc5",good:["Be3","O-O","c3"],why:"The d4-pawn was the base of your chain. Without it, the e5-pawn has no pawn support and Black develops with tempo.",bite:"Bxc5 c4 Ne7 Nc3 Nbc6 {Black's pieces are active and the e5-pawn will soon need defending by pieces.}",kid:"Keep the pawn that holds up your other pawns."}
]
},
{
id:"qgdexch", name:"QGD: Exchange Variation (Carlsbad)", eco:"D35–D36", side:"w", fam:"d4", lvl:"Intermediate",
tag:"4.cxd5 exd5: the minority attack with b4-b5.",
summary:"White trades on d5 early to fix Black's pawn structure, then plays Bg5, e3, Bd3, Qc2 and castles. The famous plan is the minority attack: White's a- and b-pawns (two) attack Black's three queenside pawns with b4-b5, to leave Black with a weak c-pawn. It's a model for how pawn structure decides plans.",
ideas:["cxd5 fixes the center: Black's d5-pawn will be the target.","Bd3 + Qc2 stop ...Bf5, which would trade Black's bad bishop.","Rb1 + b4-b5 (minority attack) creates a weak pawn on c6 or d5."],
remember:["Don't take on d5 with a knight when Black has ...Nbd7: the Elephant Trap wins a piece for Black.","Qc2 before Nf3 helps stop ...Bf5.","Prepare b4 with Rb1 and a3 if needed: don't just push."],
risks:["Black's kingside attack with ...Ne4, ...f5 and ...Rf6 can be fast.","The position is quieter: you need patience."],
mates:["Qc2 + Bd3 battery on h7 when Black's knight leaves f6."],
lines:[
["Main line: minority attack","d4 d5 c4 e6 Nc3 Nf6 cxd5 {The Exchange: fix the structure now.} exd5 Bg5 {Pin the f6-knight and pressure d5.} Be7 e3 c6 Qc2 {Stop ...Bf5 before it trades off your good bishop.} Nbd7 Bd3 O-O Nf3 Re8 O-O Nf8 Rab1 {The minority attack starts: b4-b5 next.} Ng6 b4 {Push b5 next to create a weak c6- or d5-pawn.}"],
["vs 5...c6: 6.Qc2","d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 {Black prepares ...Bf5.} Qc2 {Prevent it with the queen.} Be7 e3 Nbd7 Bd3 O-O Nge2 {The knight to e2 supports f3 + e4, a second plan.} Re8 O-O Nf8 f3 {Prepare e4 to open the center.}"],
["vs 6...Bf5: 7.Qf3","d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 Bf5 {Black tries to trade his bad bishop.} Qf3 {Attack f5 and d5 at once.} Bg4 Qg3 Bf5 Bxf6 Bxf6 Qf3 Be6 Nge2 {You've gained time and Black's pawns are fixed.}"],
["vs 4...Nxd5","d4 d5 c4 e6 Nc3 Nf6 cxd5 Nxd5 {Black recaptures with the knight.} e4 {Take the center with tempo.} Nxc3 bxc3 Be7 Nf3 O-O Bd3 c5 O-O {Big pawn center and a kingside attack ahead.}"]
],
traps:[],
mistakes:[
{n:"Elephant Trap: Nxd5??",p:"d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 Nxd5?",bad:"Nxd5",good:["e3","Nf3","Qc2"],why:"The f6-knight looks pinned, but it isn't: Black takes on d5, gives his queen, then Bb4+ wins your queen back.",bite:"Nxd5 Bxd8 Bb4+ Qd2 Bxd2+ Kxd2 Kxd8 {Black ends up a piece ahead.}",kid:"Some pins are fake. The stuck piece can still make a big threat."},
{n:"b4 before Rb1 drops the pawn",p:"d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 c6 Qc2 Nbd7 Bd3 O-O Nf3 Re8 b4?",bad:"b4",good:["O-O","Rb1","h3"],why:"The minority attack needs Rb1 (and often a3) first. Here the b4-pawn has no defender and Black's e7-bishop takes it.",bite:"Bxb4 O-O h6 Bh4 Qa5 {Black is a clean pawn up and pins your c3-knight.}",kid:"Prepare a pawn push so the pawn is guarded."}
]
},
{
id:"latvian", name:"Latvian Gambit", eco:"C40", side:"b", fam:"e4", lvl:"Intermediate",
tag:"2...f5!?: a King's Gambit with colors reversed, a move down.",
summary:"Black answers 2.Nf3 with 2...f5, attacking e4 and trying to open the f-file. It's objectively risky: White gets an edge with accurate play. But the positions are sharp and full of traps, and most club players have never studied it. Play it for surprise and fun, knowing the main ideas: ...Qf6, ...fxe4, and fast development.",
ideas:["After 3.Nxe5, ...Qf6 attacks the knight and supports ...fxe4.","The e4-pawn (after ...fxe4) cramps White's knights.","Against 3.Bc4, ...fxe4 and ...Qg5 counterattacks g2 and e5."],
remember:["Your king is exposed after ...f5: watch Qh5+ every move.","Don't grab material with the queen if it leaves your king alone.","Develop fast: ...Nc6, ...d5/...d6, ...Bd6 or ...Be7."],
risks:["Objectively, White is better after 3.Nxe5.","Qh5+ and Bc4 tricks on f7 and the e8-h5 diagonal."],
mates:["Qh5+ g6 Nxg6: know this pattern so you don't walk into it.","Against a greedy Nf7, Black's queen on g2 can attack White's king."],
lines:[
["Main line: 3.Nxe5 Qf6 4.Nc4","e4 e5 Nf3 f5 {The Latvian: hit e4 at once and try to open the f-file.} Nxe5 {White's best: take the pawn.} Qf6 {Attack the knight and prepare ...fxe4 with the queen behind the pawn.} Nc4 {The knight retreats, eyeing e3 and d6.} fxe4 {Now your pawn on e4 cramps White's knights.} Nc3 Qf7 {Defend e4 indirectly and get ready for ...c6 + ...d5.} Ne3 c6 {Build ...d5 to support the e4-pawn.} d3 exd3 Bxd3 d5 {You have a pawn center and open lines. White is better developed, so get your pieces out fast.}"],
["vs 4.d4","e4 e5 Nf3 f5 Nxe5 Qf6 d4 d6 {Kick the knight first.} Nc4 fxe4 Nc3 Qg6 {The queen hits g2 and keeps an eye on e4.} f3 Nc6 {Develop. You don't have to take on f3 yet: ...exf3 can come when it opens lines for your pieces. Next ...Nf6, ...Be7 and ...Bg4.}"],
["vs 3.Bc4: 4...Qg5","e4 e5 Nf3 f5 Bc4 {Aiming at f7 and the g8-a2 diagonal.} fxe4 Nxe5 Qg5 {Counterattack: your queen hits the e5-knight and the g2-pawn.} d4 Qxg2 Qh5+ g6 Bf7+ Kd8 {The king steps aside. White's pieces are loose too.} Bxg6 Qxh1+ Ke2 c6 {Make room for the king and threaten ...Qxc1. A wild position where White must be accurate.}"],
["vs 3.exf5","e4 e5 Nf3 f5 exf5 {White takes the pawn.} e4 {Kick the knight away from the center.} Ne5 Nf6 {Develop and protect against Qh5+.} d4 d6 {Kick the knight again.} Ng4 Bxf5 {You've won your pawn back with active pieces.} Nxf6+ Qxf6 {Black is fully developed and the e4-pawn cramps White.}"],
["vs 3.Nc3","e4 e5 Nf3 f5 Nc3 {A calm reply: develop and support e4.} fxe4 Nxe4 d5 {Gain space and kick the knight.} Ng3 e4 {Push the f3-knight back.} Nd4 Nf6 {Your center pawns give you space. Next ...c5 or ...Bc5.}"]
],
traps:[
{n:"Greedy 5.Nf7? Qxg2",t:"win",d:"After 3.Bc4 fxe4 4.Nxe5 Qg5, the fork Nf7 looks tempting but your queen strikes first.",p:"e4 e5 Nf3 f5 Bc4 fxe4 Nxe5 Qg5 Nf7? *Qxg2 {Your queen hits the rook on h1 and White's king.} Rf1 d5 {Open the c8-bishop and attack the c4-bishop.} Nxh8 *Nf6 {The knight on h8 is trapped and your pieces swarm White's king; Black is better.}"}
],
mistakes:[
{n:"...d5? opens the h5-e8 diagonal",p:"e4 e5 Nf3 f5 Bc4 fxe4 Nxe5 d5?",bad:"d5",good:["Qg5"],why:"Hitting the bishop looks natural, but your king is now open to Qh5+, and after ...g6 the knight takes on g6 with a fork of the h8-rook.",bite:"Qh5+ g6 Nxg6 hxg6 Qxh8 {White wins the rook in the corner.}",kid:"Pushed the f-pawn? Watch for queen check on h5!"},
{n:"...d6? opens the e8-h5 diagonal",p:"e4 e5 Nf3 f5 exf5 e4 Ne5 Nf6 Be2 d6?",bad:"d6",good:["Be7","Bb4"],why:"With your king still on e8, kicking the knight lets Bh5+ come with check. Your king has to walk.",bite:"Bh5+ Ke7 Nf7 Qe8 d3 {The knight forks your queen side and the h8-rook, and your king is stuck in the middle.}",kid:"Don't chase a piece if it opens your king."}
]
},
{
id:"elephant", name:"Elephant Gambit", eco:"C40", side:"b", fam:"e4", lvl:"Intermediate",
tag:"2...d5!?: give a pawn, open lines, develop fast.",
summary:"Black answers 2.Nf3 with 2...d5, striking at e4 at once. After 3.exd5 e4 the pawn kicks White's knight, and Black's pieces come out quickly with ...Nf6, ...Be7/...Bd6 and ...O-O, often pinning White's queen on the e-file. White is objectively better, but the positions are tricky and few players know the right way.",
ideas:["...e4 gains time on the f3-knight.","...Re8 pins anything on the e-file against White's uncastled king.","Fast development: ...Nf6, ...Be7, ...O-O, ...Re8."],
remember:["Against 4.Qe2, develop with ...Nf6 and ...Be7: the e-file pin is coming.","Don't grab d5 with the queen if Nc3 hits it with tempo.","If White plays 3.Nxe5, use ...Bd6 and ...dxe4."],
risks:["You're a pawn (sometimes two) down.","If the e-file pin fails, White just consolidates."],
mates:["Re8 + Bg4 pinning White's queen against the king."],
lines:[
["Main line: 3.exd5 e4 4.Qe2","e4 e5 Nf3 d5 {The Elephant: strike back in the center at once.} exd5 e4 {Kick the knight; this is the point of the gambit.} Qe2 {Pins your e-pawn so it can't move.} Nf6 {Develop and defend e4.} Nc3 Be7 Nxe4 Nxd5 {Win one pawn back and centralize the knight.} c4 Nb4 {The knight eyes c2 and d3.} d4 O-O {You're a pawn down, but White's queen and king are both on the e-file: ...Re8 and ...Bf5 come next.}"],
["vs 4.Ne5","e4 e5 Nf3 d5 exd5 e4 Ne5 {Centralize the knight instead.} Qxd5 {Win the pawn back.} f4 exf3 Nxf3 Bg4 {Develop with a pin.} Qe2+ Be7 {Level material and easy development.}"],
["vs 3.Nxe5","e4 e5 Nf3 d5 Nxe5 {White grabs e5 instead.} Bd6 {Hit the knight and develop.} d4 dxe4 Bc4 Bxe5 {Remove the attacker of f7.} dxe5 Qxd1+ Kxd1 Nc6 {Queens off and equal material: e5 will fall.}"],
["vs 5.d3: win the pawn back","e4 e5 Nf3 d5 exd5 e4 Qe2 Nf6 d3 {White attacks e4 again.} Qxd5 {Now the queen can recapture: no Nc3 with tempo yet.} Nbd2 Nc6 dxe4 Qe6 {The queen trade on e-file would be fine for you; ...Bc5 and ...O-O next. Material is level.}"]
],
traps:[],
mistakes:[
{n:"...f5? weakens your king",p:"e4 e5 Nf3 d5 exd5 e4 Qe2 f5?",bad:"f5",good:["Nf6","Qe7"],why:"The pawn protects e4, but it opens the e8-h5 diagonal and blocks your c8-bishop's route. d3 opens the e-file while your king is still on e8.",bite:"d3 Qxd5 Nc3 Bb4 Bd2 {White develops with tempo and the e-file pin is on your king, not his.}",kid:"Leave the pawns in front of your king alone."},
{n:"...Bb4? lets White grab e4 safely",p:"e4 e5 Nf3 d5 exd5 e4 Qe2 Nf6 Nc3 Bb4?",bad:"Bb4",good:["Be7"],why:"The pin on c3 doesn't stop Nxe4, and you no longer have ...Nxd5. White just ends up two pawns up.",bite:"Nxe4 O-O Nxf6+ Qxf6 a3 {Two pawns down with no real attack: the gambit has failed.}",kid:"Before you pin, check. Can that piece still hurt you?"}
]
},
{
id:"owen", name:"Owen's Defense", eco:"B00", side:"b", fam:"e4", lvl:"Beginner",
tag:"1...b6: fianchetto and hit e4 from the side.",
summary:"Black meets 1.e4 with ...b6 and ...Bb7, attacking e4 from a distance. Then ...e6, ...c5 and ...Nf6 give a French- or Sicilian-like structure where the b7-bishop is excellent. Very little theory and rare at club level, so White is on his own early.",
ideas:["Bb7 hits e4 at once; ...Nf6 adds a second attacker.","...e6 + ...c5 hits d4 from the side.","...d5 can lead to a French where your light bishop is already active."],
remember:["Never take on e4 if it's defended: Bd3 guards it.","Watch the f7- and g7-squares: ...f5 early often fails to exf5 and Qh5+.","...e6 first, then ...c5 or ...d5."],
risks:["White gets a big center with d4 + e4.","If White pushes e5, your knight lacks f6."],
mates:["The ...f5?? trap: exf5 Bxg2 Qh5+ g6 fxg6 and White wins.","Bb7 + Qh4 vs a weak g2 when White castles short."],
lines:[
["Main line: 3.Bd3 e6 4.Nf3 c5","e4 b6 {Owen's Defense: fianchetto the queen's bishop.} d4 Bb7 {Hit e4 at once.} Bd3 {White defends e4 with the bishop.} e6 {Open the f8-bishop and support ...c5/...d5.} Nf3 c5 {Strike d4 from the side.} c3 Nf6 {Now e4 is attacked twice.} Qe2 Be7 O-O Nc6 {Black is solidly developed; ...cxd4 and ...Qc7 next.}"],
["vs 3.Nc3","e4 b6 d4 Bb7 Nc3 {Defend e4 with the knight.} e6 Nf3 Bb4 {Pin the knight: e4 loses its defender.} Bd3 Nf6 Qe2 d5 {Strike the center now that your pieces are out.}"],
["vs 3.Bd3 e6 4.Qe2","e4 b6 d4 Bb7 Bd3 e6 Qe2 {White plans f4 or Nf3 and c4.} d5 {A French setup with your light bishop already active.} exd5 Qxd5 Nf3 Nc6 {Develop with tempo; ...O-O-O ideas.}"],
["vs 3.f3","e4 b6 d4 Bb7 f3 {Solid: e4 is protected by a pawn.} e6 c4 Bb4+ {Develop with check.} Nc3 f5 {Now ...f5 hits the center: f3 weakened e3 and the e1-h4 diagonal.}"]
],
traps:[],
mistakes:[
{n:"...f5?? and the long diagonal opens",p:"e4 b6 d4 Bb7 Bd3 f5?",bad:"f5",good:["e6","g6","Nc6"],why:"After exf5 your bishop grabs g2, but Qh5+ g6 fxg6 opens your king. The h-pawn falls and White promotes with check.",bite:"exf5 Bxg2 Qh5+ g6 fxg6 Bg7 gxh7+ Kf8 {White's pawn on h7 eyes g8, your king is naked, and Bg5 or Nf3 brings more attackers.}",kid:"Pawns near your king are a door. Keep it shut!"},
{n:"...Bxe4?? grabs a defended pawn",p:"e4 b6 d4 Bb7 Bd3 Bxe4?",bad:"Bxe4",good:["e6","g6","Nc6"],why:"The e4-pawn is defended by the d3-bishop. You lose your best bishop for a pawn.",bite:"Bxe4 Nc6 Nf3 {White is a piece for a pawn up.}",kid:"Before you take, check who protects the pawn."}
]
},
{
id:"nimzodef", name:"Nimzowitsch Defense", eco:"B00", side:"b", fam:"e4", lvl:"Intermediate",
tag:"1...Nc6: develop first, hit the center with ...d5 or ...e5.",
summary:"Black answers 1.e4 with the knight, putting pressure on d4 and e5 before choosing a pawn structure. Against 2.d4 Black strikes with ...d5; against 2.Nf3 the solid ...d6 and ...Bg4 (Williams Variation) is a good choice. It's rare at club level and leads to positions where understanding beats memory.",
ideas:["Nc6 + ...d5 hits e4 and d4 at once.","...Bf5 or ...Bg4 develops the light bishop outside the pawn chain.","Against e5, ...f6 or ...Bf5 + ...e6 builds a better French."],
remember:["Against 3.e5, play ...Bf5 before ...e6.","Against 3.exd5 Qxd5, use ...Bg4 and ...O-O-O to pressure d4.","Don't move the c6-knight twice without a reason."],
risks:["White can gain space with d4-d5 hitting the c6-knight.","Your c-pawn is blocked by the knight."],
mates:["Long castling + ...Qxd4 tricks on the d-file."],
lines:[
["Main line: 2.d4 d5 3.e5","e4 Nc6 {Develop and hit d4.} d4 d5 {Attack e4 straight away.} e5 {White gains space.} Bf5 {Develop the bishop outside the pawn chain first.} c3 e6 {Now a French setup with your light bishop already out.} Nd2 f6 {Hit the e5-pawn, the head of White's chain.} f4 Nh6 {The knight heads for f7 or f5, adding pressure to e5.} Ndf3 Be7 {Solid: next ...O-O, then ...fxe5 to open the f-file for your rook.}"],
["vs 3.Nc3","e4 Nc6 d4 d5 Nc3 {White defends e4.} dxe4 d5 Ne5 {The knight is safe in the center.} Bf4 Ng6 Bg3 Nf6 {Develop and pressure e4.} f3 exf3 Nxf3 e5 {Hit back in the center.}"],
["vs 3.exd5","e4 Nc6 d4 d5 exd5 Qxd5 Nf3 Bg4 {Pin the knight and pressure d4.} Be2 O-O-O {Castle long: the rook joins the attack on d4.} c3 e5 {Open the center while you're ahead in development.}"],
["vs 2.Nf3: Williams","e4 Nc6 Nf3 d6 {Solid: keep e5 under control.} d4 Nf6 Nc3 Bg4 {Pin the knight and pressure d4.} Be3 e5 {Claim your share of the center before White plays d5.} d5 Ne7 h3 Bd7 {The knight reroutes to g6, and ...c6 or ...Ng6 + ...Be7 follows: a King's Indian-style setup.}"]
],
traps:[],
mistakes:[
{n:"...Nb4? goes to the edge",p:"e4 Nc6 d4 d5 Nc3 dxe4 d5 Nb4?",bad:"Nb4",good:["Ne5"],why:"The knight has no future on b4: a3 kicks it to a6, and you've spent three moves to put it on the rim while White wins e4 back.",bite:"a3 Na6 f3 e5 fxe4 {White has a huge center and your knight is stranded on a6.}",kid:"A knight on the edge is weak. Put it in the middle!"},
{n:"...Bg4?? into the queen's diagonal",p:"e4 Nc6 d4 d5 e5 Bg4?",bad:"Bg4",good:["Bf5","f6"],why:"With the e-pawn gone from e2, White's queen on d1 sees all the way to g4. The bishop is simply lost.",bite:"Qxg4 e6 c3 {White is a bishop up for nothing.}",kid:"When a pawn moves, new lines open up."}
]
},
{
id:"taimanov", name:"Sicilian Taimanov", eco:"B46–B49", side:"b", fam:"e4", lvl:"Intermediate",
tag:"2...e6, 4...Nc6, ...Qc7 and ...a6: flexible and solid.",
summary:"Black plays ...e6 and ...Nc6, then ...Qc7 and ...a6 before deciding where the f8-bishop and g8-knight go. The setup controls d4, b4 and e5, keeps options for ...Bb4 pins and ...Ne5 outposts, and avoids the sharpest Najdorf/Dragon theory. Taimanov, Karpov and Carlsen have all played it.",
ideas:["...Qc7 + ...a6 stop Nb5 tricks and prepare ...Nf6.","...Bb4 pins the c3-knight and hits e4.","...Ne5 and ...b5 give queenside play."],
remember:["Play ...a6 before ...Nf6 when White's knight can jump to b5.","Against Be3 + Qd2 + O-O-O, use ...Bb4 and ...Ne5.","Don't rush ...d5 before your king is safe."],
risks:["Ndb5 + Nd6+ if you forget ...a6.","e5 pushes kicking the f6-knight."],
mates:["...Bb4 + ...Qa5 attacking c3 when White has castled long."],
lines:[
["Main line: English Attack 6.Be3 a6 7.Qd2","e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 {The Taimanov: develop and hit the d4-knight.} Nc3 Qc7 {Control e5 and b6; stop Ndb5 ideas.} Be3 a6 {Take b5 away from White's knights.} Qd2 Nf6 O-O-O Bb4 {Pin the knight and pressure e4.} f3 Ne5 {The knight heads for c4 to attack Be3 and Qd2.} Nb3 b5 {Queenside play: ...Nc4 and ...b4 are coming.}"],
["vs 6.Be2","e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be2 a6 O-O Nf6 Be3 Bb4 {Pressure e4 again.} Na4 b5 {Gain space with tempo on the a4-knight.} Nxc6 dxc6 Nc5 O-O {Castle; ...e5 and ...Rd8 give you free, active play.}"],
["vs 6.g3","e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 g3 a6 Bg2 Nf6 O-O Nxd4 Qxd4 Bc5 {Develop with tempo on the queen.} Bf4 d6 Qd2 h6 {Prepare ...e5 or ...Bd7 and ...O-O-O.}"],
["vs 5.Nb5","e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nb5 d6 {Cover d6 at once.} c4 Nf6 N1c3 a6 Na3 Be7 Be2 O-O O-O b6 {A Hedgehog: compact, with ...Bb7 and ...d5 or ...b5 breaks.}"],
["vs 5.Nc3 Qc7 6.Ndb5","e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Ndb5 Qb8 {The queen steps aside; Nd6+ is covered.} Be3 a6 {Kick the knight back.} Nd4 Nf6 Be2 b5 {Now you get ...Bb7 and ...b4 with tempo: White's knight trip cost him time.}"]
],
traps:[],
mistakes:[
{n:"...Nxe4?? trick fails",p:"e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be3 a6 Qd2 Nf6 O-O-O Bb4 f3 Nxe4?",bad:"Nxe4",good:["Ne5","Ne7"],why:"You hope that the pin on c3 makes e4 free. But f3 defends e4, and after the trades on d4 and c3, White is simply a piece up.",bite:"fxe4 Nxd4 Qxd4 Bxc3 Qxc3 Qxc3 bxc3 {Queens are off and White is a piece for a pawn ahead.}",kid:"Count defenders: the little f3-pawn was guarding e4."},
{n:"...Nc4? pulls your queen away",p:"e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be3 a6 Qd2 Nf6 O-O-O Bb4 f3 Ne5 Nb3 Nc4?",bad:"Nc4",good:["b5","d5"],why:"White trades the knight and your queen lands on c4, far from your king. Then Bd4 and Bxf6 strip your kingside.",bite:"Bxc4 Qxc4 Bd4 O-O Bxf6 gxf6 Qh6 {Your king is wide open and White's queen is already there.}",kid:"Keep your queen close enough to help your king."}
]
},
{
id:"kan", name:"Sicilian Kan", eco:"B41–B43", side:"b", fam:"e4", lvl:"Intermediate",
tag:"2...e6, 4...a6: flexible, with ...Qc7 and ...Bc5 or ...Nf6.",
summary:"Black plays ...e6 and ...a6, keeping the knights flexible. The queen goes to c7, the dark bishop to c5, d6 or e7, and Black waits to see White's setup before committing. The ...a6 move stops Bb5 and Nb5 and prepares ...b5. Lots of plans, little forced theory.",
ideas:["...a6 stops Nb5 and Bb5, and prepares ...b5 + ...Bb7.","...Bc5 hits the d4-knight right away against Bd3 setups.","...Qc7 + ...Nf6 + ...d6 builds a Hedgehog against c4."],
remember:["Against Bd3, play ...Bc5 or ...Nf6, not ...b5 at once.","Against c4, switch to the Hedgehog with ...Nf6, ...d6, ...b6.","Keep your king safe before you open the center with ...d5."],
risks:["The d6-square can become a hole.","White's e5 pushes and Bd3 + Qg4 ideas against g7."],
mates:["...Qc7 + ...Bd6 battery against h2 when White castles."],
lines:[
["Main line: 5.Bd3 Bc5","e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 {The Kan: stop Nb5 and Bb5 for good.} Bd3 {White's main move: the bishop protects e4 and aims at h7.} Bc5 {Hit the d4-knight right away.} Nb3 Ba7 {The bishop keeps the long diagonal toward f2.} Qe2 Nc6 Be3 Bxe3 Qxe3 Qc7 {Develop and watch e5. Next ...Nf6 and ...d6.}"],
["vs 5.Bd3 Nf6 6.O-O","e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Bd3 Nf6 O-O Qc7 Qe2 d6 c4 g6 {A Hedgehog with ...Bg7: the bishop sweeps the long diagonal.}"],
["vs 5.Nc3","e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Nc3 Qc7 {Control e5 and c3.} Bd3 Nc6 Nxc6 bxc6 {Recapture toward the center.} O-O Nf6 {...d5 is next: your c6 and e6 pawns support it.}"],
["vs 5.c4","e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 c4 Nf6 Nc3 Bb4 {Pin the knight and hit e4.} Bd3 Nc6 Nxc6 dxc6 {Trade, then ...e5 and ...Bc5: active pieces.}"]
],
traps:[],
mistakes:[
{n:"...b5? before development",p:"e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Bd3 b5?!",bad:"b5",good:["Bc5","Nc6","Qc7"],why:"Without ...Bb7 developed, ...b5 just weakens c6 and gives White's knights targets. a4 hits it at once.",bite:"O-O Bb7 a4 b4 Nd2 {White's knights head for c4 and the b4-pawn is a target.}",kid:"Get your pieces out before marching pawns."},
{n:"...Nf6 + ...Nc6 lets e5 hit hard",p:"e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Bd3 Nf6 O-O Nc6?",bad:"Nc6",good:["Qc7","d6","Bd6"],why:"After Nxc6 dxc6 (or bxc6), e5 kicks your f6-knight and White's queen joins on g4 against g7.",bite:"Nxc6 dxc6 e5 Nd5 Nd2 {Your knight on d5 will be kicked by c4 or Ne4, and White has space and the d6-square.}",kid:"Pawns are coming? Find your knights safe squares."}
]
},
{
id:"scheveningen", name:"Sicilian Scheveningen", eco:"B80–B85", side:"b", fam:"e4", lvl:"Advanced",
tag:"Pawns on e6 and d6: a small but solid center.",
summary:"Black's pawns on d6 and e6 cover all the key central squares. Pieces go to f6, c6, e7, c7 and d7 or b7, and Black aims for ...b5 on the queenside, or a central ...d5 or ...e5 break. It's a flexible system played by Kasparov in his world championship matches.",
ideas:["d6 + e6 control c5, d5, e5 and f5.","...a6 + ...b5 gain queenside space.","Answer a flank attack (g4) with a central break (...d5)."],
remember:["Against the Keres Attack (6.g4), play ...h6 and then ...Nc6 and ...d5.","Castle short only when White's g-pawn storm isn't fast.","...e5 can be strong when White's knight has left d4."],
risks:["The Keres Attack (g4-g5) is dangerous if you're unprepared.","Weak d6-pawn if the center opens."],
mates:["...Bxc3 + ...Nxe4 tricks when White's queen is on d2."],
lines:[
["Main line: Classical 6.Be2","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 {The Scheveningen: a small, rock-solid center.} Be2 a6 {Prepare ...b5 and stop Nb5.} O-O Be7 f4 O-O Be3 Qc7 a4 Nc6 {Pressure d4 and e5. Next ...Re8, ...Bd7 or ...Nxd4 + ...e5.}"],
["vs 6.g4: Keres Attack","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 g4 {The Keres Attack: g5 next to kick your knight.} h6 {Stop g5 for now.} h4 Nc6 Rg1 d5 {Hit back in the center: a flank attack is met in the middle.} Bb5 Bd7 exd5 Nxd5 Nxd5 exd5 {Active pieces and open lines for your bishops.}"],
["vs 6.Be3: English Attack","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 Be3 a6 f3 b5 {Start queenside play before White's pawns arrive.} Qd2 Nbd7 g4 h6 O-O-O Bb7 {The bishop hits e4; ...b4 and ...Nb6 next.}"],
["vs 6.Bc4","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 Bc4 Be7 Bb3 O-O O-O a6 f4 Nc6 Be3 Nxd4 Bxd4 b5 {Kick the bishop away and use the c-file.}"]
],
traps:[],
mistakes:[
{n:"...Nxg4?? hangs a knight",p:"e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 g4 Nxg4?",bad:"Nxg4",good:["h6","e5"],why:"The g4-pawn is protected by White's queen on d1. You lose a knight for a pawn.",bite:"Qxg4 Nc6 Nxc6 bxc6 Be3 {White is a knight for a pawn up.}",kid:"Check who guards a pawn before you capture it."},
{n:"...Nxe4?? fork trick fails",p:"e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 Be2 a6 O-O Be7 f4 O-O Be3 Qc7 a4 Nc6 Kh1 Nxe4?",bad:"Nxe4",good:["Bd7","Re8","Nxd4"],why:"You hope ...d5 forks something after Nxe4. But White first trades on c6, and the e4-knight escapes with tempo.",bite:"Nxe4 d5 Nxc6 Qxc6 Ng3 {White is a piece up and your d5-pawn hangs too.}",kid:"Before a trick, check the enemy's 'in-between' moves."}
]
},
{
id:"classicalsic", name:"Sicilian Classical (Richter-Rauzer)", eco:"B56–B69", side:"b", fam:"e4", lvl:"Advanced",
tag:"5...Nc6: natural development with ...d6, ...e6 and ...Be7.",
summary:"Black develops both knights before choosing the pawn structure. After 6.Bg5 (the Richter-Rauzer) Black plays ...e6, ...a6 and ...Bd7, often accepting doubled f-pawns for the bishop pair. Against 6.Bc4, ...Qb6 hits the d4-knight; against 6.Be2, ...e5 is the Boleslavsky. Classical development with good counterplay.",
ideas:["...Nc6 + ...Nf6 pressure d4 and e4 before committing.","...a6 + ...b5 + ...Bb7 give queenside play.","After Bxf6 gxf6, the bishop pair and the g-file compensate."],
remember:["Against Bg5, play ...e6 (not ...g6): the f6-knight needs the e7-bishop behind it.","Against Bc4, ...Qb6 forces the d4-knight to decide.","Watch the f5- and d5-holes after ...e5."],
risks:["Bxf6 doubles your f-pawns.","White's O-O-O + f4-f5 attack is fast."],
mates:["...Qb6 + ...Bxd4 forks on b2/f2 if White is careless."],
lines:[
["Main line: Richter-Rauzer 6.Bg5","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 {The Classical: both knights out first.} Bg5 {The Richter-Rauzer: pressure f6 and stop ...g6.} e6 Qd2 a6 O-O-O Bd7 f4 Be7 Nf3 b5 {Queenside play starts.} Bxf6 gxf6 {The bishop pair and the half-open g-file compensate for the doubled pawns.}"],
["vs 6.Bc4: Benko ...Qb6","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bc4 Qb6 {Hit the d4-knight and b2.} Nb3 e6 O-O Be7 Be3 Qc7 f4 a6 {Solid: White's bishop on c4 bites on e6.}"],
["vs 6.Be2: Boleslavsky ...e5","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Be2 e5 {Kick the knight and gain central space.} Nb3 Be7 O-O O-O Be3 Be6 {Fight for d5: ...a5-a4 and ...d5 are your plans.}"],
["vs 6.Be3: ...Ng4","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Be3 Ng4 {Chase the bishop: it's the point of ...Nc6.} Bg5 h6 Bh4 g5 Bg3 Bg7 {Your bishop rakes the long diagonal toward d4.}"]
],
traps:[],
mistakes:[
{n:"...Nxe4?? vs the Sozin bishop",p:"e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bc4 Nxe4?",bad:"Nxe4",good:["Bd7","e5","e6"],why:"The fork trick ...d5 doesn't work: White trades on c6 first, then the bishop retreats, and your d-pawn only wins one knight back.",bite:"Nxe4 d5 Nxc6 bxc6 Bb3 dxe4 Bxf7+ Kxf7 Qxd8 {The d-file opened with your queen on d8: White wins it.}",kid:"Before your trick, check what the enemy can take."},
{n:"...e5? leaves d5 and the d6-pawn weak",p:"e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bg5 e5?",bad:"e5",good:["Bd7","a6","e6"],why:"After ...e5 the f6-knight is your only guard of d5. Bxf6 removes it and Nd5 or Nf5 dominates.",bite:"Bxf6 gxf6 Nf5 Bxf5 exf5 {Your pawns are broken, the d5-square is White's, and your d6-pawn is weak forever.}",kid:"Keep your key square guarded when pawns move."}
]
},
{
id:"czechbenoni", name:"Czech Benoni", eco:"A56", side:"b", fam:"d4", lvl:"Intermediate",
tag:"...c5 and ...e5: lock the center, then break with ...f5 or ...b5.",
summary:"After 1.d4 Nf6 2.c4 c5 3.d5 e5, Black closes the center with pawns on c5, d6 and e5. The position is quiet and strategic: Black plays ...Be7, ...O-O, ...Ne8 and ...f5 on the kingside, or ...a6 and ...b5 on the queenside. White has more space, but Black has no weaknesses and a clear plan.",
ideas:["c5 + d6 + e5 lock the center: there are no tactics to fear.","...Ne8 + ...g6 + ...f5 is the main kingside break.","...a6 + ...b5 (prepared by ...Rb8) is the queenside break."],
remember:["Don't rush ...f5: prepare it with ...Ne8 and ...g6.","Keep the light bishop: it's important for the light squares around d5 and f5.","Your knight belongs on d7, not c6 (blocked by the c5-pawn)."],
risks:["White's space edge and Bd3 + Nge2 + f4.","If you play passively, White's g4 or b4 breaks can hurt."],
mates:["After ...f5 and ...fxe4, the f-file and the f2-square are targets."],
lines:[
["Main line: 6.Bd3 + Nge2","d4 Nf6 c4 c5 {Hit d4 at once.} d5 e5 {The Czech Benoni: lock the center.} Nc3 d6 e4 Be7 {Solid development; ...O-O next.} Bd3 O-O Nge2 Ne8 {Prepare ...f5: the knight clears the f-pawn's path and heads for g7.} O-O Nd7 {The other knight supports e5 and f6.} f3 g6 Be3 Ng7 Qd2 f5 {The kingside break: your rook will use the f-file.}"],
["vs 6.Nf3","d4 Nf6 c4 c5 d5 e5 Nc3 d6 e4 Be7 Nf3 O-O h3 {Stop ...Bg4, which would trade off White's good knight.} h6 Bd3 Nh7 {The knight heads for g5 to trade White's f3-knight, the guard of e5 and g5.}"],

["vs 4.dxe6","d4 Nf6 c4 c5 d5 e5 dxe6 fxe6 {Recapture toward the center.} Nc3 d5 {You get a big center: d5 and e6, plus the open f-file.}"]
],
traps:[],
mistakes:[
{n:"...Nxe4?? drops a piece",p:"d4 Nf6 c4 c5 d5 e5 Nc3 d6 e4 Nxe4?",bad:"Nxe4",good:["g6","Be7","Nbd7"],why:"The e4-pawn is defended by the c3-knight. You give a knight for one pawn.",bite:"Nxe4 f5 Nc3 {White is a piece up; ...f5 doesn't win anything back.}",kid:"Count defenders before you capture."},
{n:"...b5? Benko-style gambit fails here",p:"d4 Nf6 c4 c5 d5 e5 Nc3 d6 e4 b5?",bad:"b5",good:["g6","Be7","Nbd7"],why:"In the Benko the gambit works because the a- and b-files open against an empty queenside. Here White has Nc3 and e4, the center is closed, and your pawn just drops.",bite:"cxb5 a6 Bd2 axb5 Bxb5+ Bd7 a4 {You're a clean pawn down and the open files give you nothing.}",kid:"A trick from one opening may fail in another."}
]
},
{
id:"scandimodern", name:"Scandinavian: Modern (2...Nf6)", eco:"B01", side:"b", fam:"e4", lvl:"Intermediate",
tag:"1...d5 2.exd5 Nf6: win the pawn back with the knight, not the queen.",
summary:"Instead of 2...Qxd5, Black plays 2...Nf6 and recaptures on d5 with the knight, so the queen isn't chased around. Black then develops with ...Bg4 or ...g6 and puts pressure on White's d4-pawn. If White tries to hold the extra pawn with c4, Black gets fast development or transposes to a Caro-Kann Panov.",
ideas:["...Nxd5 recaptures with development, not with the queen.","...Bg4 pins the f3-knight and hits d4.","...Nb6 + ...Nc6 + ...Bg4 pile up on d4 when White plays c4."],
remember:["After c4, retreat the knight to b6, not to b4 or f4.","Don't play ...Bg4 with the knight on b6 and the bishop on b3 aiming at f7: Bxf7+ and Ng5+ win.","Against 3.c4, ...c6 offers a gambit or transposes to the Panov."],
risks:["White's c4 + d4 can gain lots of space.","Your knights can get kicked around by pawns."],
mates:["Bxf7+ Kxf7 Ng5+ and Qxg4: the trick to avoid when your bishop sits on g4."],
lines:[
["Main line: 3.d4 Nxd5 4.Nf3 Bg4","e4 d5 exd5 Nf6 {The Modern Scandinavian: win the pawn back with the knight.} d4 Nxd5 {Recapture with development.} Nf3 Bg4 {Pin the knight and pressure d4.} Be2 e6 O-O Be7 c4 Nb6 {The knight retreats but keeps an eye on d5 and c4.} Nc3 O-O Be3 Nc6 {All your pieces aim at d4. A solid position with clear play.}"],
["vs 3.c4: gambit with ...c6","e4 d5 exd5 Nf6 c4 {White tries to keep the extra pawn.} c6 {Offer a second pawn: if dxc6, you develop fast.} dxc6 Nxc6 Nf3 e5 {Huge lead in development and central control for the pawn.} d3 Bc5 Be2 O-O O-O {Next ...Re8, ...Bf5 and ...e4: White is cramped.}"],
["vs 3.Bb5+","e4 d5 exd5 Nf6 Bb5+ {A check to keep the pawn.} Bd7 Bc4 Bg4 {Provoke f3, weakening White's kingside.} f3 Bf5 Nc3 Nbd7 {Next ...Nb6 and ...Nbxd5: you win the pawn back with active pieces.}"],
["vs 3.Nc3","e4 d5 exd5 Nf6 Nc3 Nxd5 Bc4 Nb6 Bb3 Nc6 Nf3 e6 {Not ...Bg4 here: the f7-pawn needs cover.} O-O Be7 d4 O-O {Solid: ...Bd7, ...Na5 can trade White's good bishop.}"],
["vs 3.d4 Bg4: Portuguese","e4 d5 exd5 Nf6 d4 Bg4 {The Portuguese Gambit: develop first, win d5 later.} f3 Bf5 Bb5+ Nbd7 c4 a6 {Kick the bishop.} Ba4 b5 cxb5 axb5 Bxb5 Nxd5 {You've given a pawn but your pieces are active and White's kingside is loose.}"]
],
traps:[],
mistakes:[
{n:"...Bg4? and Bxf7+ wins",p:"e4 d5 exd5 Nf6 Nc3 Nxd5 Bc4 Nb6 Bb3 Nc6 Nf3 Bg4?",bad:"Bg4",good:["e6","g6","Bf5"],why:"With your knight on b6 and White's bishop on b3, f7 is guarded only by your king. Bxf7+ Kxf7 Ng5+ and Qxg4 wins a pawn and wrecks your king.",bite:"Bxf7+ Kxf7 Ng5+ Ke8 Qxg4 {White is a clean pawn up and your king can't castle.}",kid:"Before you pin, check the squares near your king."},
{n:"...Nb4? goes nowhere",p:"e4 d5 exd5 Nf6 d4 Nxd5 c4 Nb4?",bad:"Nb4",good:["Nf6","Nb6"],why:"The knight looks active but it can be kicked with a3, and then d5 kicks the other knight too. White gains huge space with tempo.",bite:"a3 N4c6 d5 Ne5 Qe2 Ng6 h4 {Your knights are pushed around and White's pawns grab the whole center.}",kid:"Put your knight where pawns can't chase it."}
]
},
{
id:"winawer", name:"French: Winawer", eco:"C15–C19", side:"b", fam:"e4", lvl:"Advanced",
tag:"3...Bb4: pin the knight, then hit d4 with ...c5.",
summary:"After 1.e4 e6 2.d4 d5 3.Nc3, Black pins the knight with 3...Bb4. After 4.e5 c5 5.a3 Bxc3+ 6.bxc3, Black has damaged White's queenside pawns and gets play with ...Ne7, ...Qc7, ...Nbc6 and ...c4 or ...cxd4. White has the bishop pair and an attack on g7. It's sharp, and Botvinnik and Korchnoi loved it.",
ideas:["...Bb4 pins Nc3 and increases the pressure on e4.","After Bxc3+ bxc3, White's c-pawns are doubled: ...Qa5/...Qc7 target them.","...c4 locks the queenside; ...f6 or ...Nf5 fight White's center."],
remember:["Against Qg4, defend g7 with ...Qc7 (poisoned pawn) or ...Kf8, not by castling into the attack.","Don't let White's dark bishop become a monster: keep pieces on the dark squares.","Take on d4 only when it's safe: ...cxd4 at the wrong moment drops material."],
risks:["Qg4 attacks g7 at once.","White's bishop pair in an open position."],
mates:["Qxg7 + Qxh7 in the poisoned pawn line: you get the center and the open g-file in return."],
lines:[
["Main line: Poisoned Pawn 7.Qg4 Qc7","e4 e6 d4 d5 Nc3 Bb4 {The Winawer: pin the knight.} e5 c5 {Hit the base of the chain at once.} a3 Bxc3+ bxc3 Ne7 {Develop and cover g6 and f5.} Qg4 Qc7 {Let the g-pawn go: you take the center in return.} Qxg7 Rg8 Qxh7 cxd4 Ne2 Nbc6 f4 Bd7 Qd3 dxc3 {Your pieces swarm the center and the g-file is open.}"],
["vs 7.Nf3: positional","e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Nf3 {Calm development.} Nbc6 a4 Bd7 Bd3 Qc7 O-O c4 {Lock the queenside: the Bd3 has to retreat.} Be2 f6 {Hit the head of the chain.}"],
["vs 4.exd5","e4 e6 d4 d5 Nc3 Bb4 exd5 exd5 {A symmetrical structure, but your bishop is active.} Bd3 Nc6 Ne2 Nf6 a3 Be7 {Solid and equal.} Bg5 h6 Bh4 O-O"],
["vs 4.Ne2","e4 e6 d4 d5 Nc3 Bb4 Ne2 {Avoid doubled pawns.} dxe4 a3 Be7 Nxe4 Nf6 {Trade a pair of knights and develop easily.} Qd3 Nxe4 Qxe4 Nd7 {Next ...Nf6 and ...O-O: comfortable.}"]
],
traps:[],
mistakes:[
{n:"...cxd4? 6.axb4",p:"e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 cxd4?",bad:"cxd4",good:["Ba5","Bxc3"],why:"Your bishop is attacked. Taking on d4 lets White capture it with axb4, and your pawn grab doesn't make up for the lost piece time.",bite:"axb4 dxc3 Qg4 cxb2 Bxb2 {White has the bishop pair, an open a-file and an attack on g7.}",kid:"Save your piece first, then grab."},
{n:"...Qxe5? drops the queen's spot",p:"e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 Qc7 Qxg7 Rg8 Qxh7 cxd4 Ne2 Qxe5?",bad:"Qxe5",good:["dxc3","Nbc6"],why:"After cxd4 your queen is attacked and has to trade or retreat. White's h-pawn is then a monster passed pawn.",bite:"cxd4 Qf5 Qxf5 Nxf5 h4 {The queens are off and White's h-pawn runs to h8.}",kid:"Watch out! A pawn can attack your queen."}
]
},
{
id:"rubinsteinfr", name:"French: Rubinstein", eco:"C10", side:"b", fam:"e4", lvl:"Beginner",
tag:"3...dxe4: trade a pair of knights and equalize calmly.",
summary:"Black gives up the d5-pawn's central post with 3...dxe4, then plays ...Nd7 and ...Ngf6 to trade a pair of knights. After ...c5 Black frees the position and has no weaknesses. It avoids all the sharp French lines and is easy to learn: develop, castle, free the game with ...c5.",
ideas:["...Nd7 + ...Ngf6 trades White's active e4-knight.","...c5 frees the position and challenges d4.","...b6 + ...Bb7 gives your light bishop a great diagonal."],
remember:["Recapture on f6 with the knight (Nxf6), not the g-pawn.","Free your game with ...c5 before White gets a bind.","Don't grab b2 with your queen while your king is unsafe."],
risks:["White gets a little more space.","Passive play leads to a slow squeeze."],
mates:["Watch the Bd3 + Qe2 battery against h7."],
lines:[
["Main line: 7.Bd3 c5","e4 e6 d4 d5 Nc3 dxe4 {The Rubinstein: release the center tension.} Nxe4 Nd7 {Prepare ...Ngf6 so a pair of knights gets traded.} Nf3 Ngf6 Nxf6+ Nxf6 {Recapture with the knight: your pawns stay healthy.} Bd3 c5 {Free your game at once.} dxc5 Bxc5 O-O O-O {Fully developed and equal.}"],
["vs 7.Bg5","e4 e6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Nf3 Ngf6 Nxf6+ Nxf6 Bg5 h6 {Ask the bishop.} Bxf6 Qxf6 {You have the bishop pair.} Bb5+ c6 Bd3 Bd6 O-O Bd7 {Next ...O-O-O or ...O-O; the bishops are a long-term asset.}"],
["vs 7.c3","e4 e6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Nf3 Ngf6 Nxf6+ Nxf6 c3 c5 {Same idea: hit d4.} Be3 Qc7 Ne5 a6 {Solid: ...Bd6 and ...O-O next.}"],
["vs 6.Bd3","e4 e6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Nf3 Ngf6 Bd3 Nxe4 {Trade first.} Bxe4 Nf6 Bd3 c5 {Free the position.} dxc5 Bxc5 Qe2 Qc7 {Next ...O-O and ...b6: easy development.}"],
["vs 4...Bd7: Fort Knox","e4 e6 d4 d5 Nc3 dxe4 Nxe4 Bd7 {Fort Knox: trade the bad bishop with ...Bc6.} Nf3 Bc6 Bd3 Nd7 O-O Ngf6 Ng3 Be7 {Rock solid: ...Bxf3 and ...c6 or ...O-O next.}"]
],
traps:[],
mistakes:[
{n:"...gxf6? breaks your kingside",p:"e4 e6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Nf3 Ngf6 Nxf6+ gxf6?",bad:"gxf6",good:["Nxf6"],why:"Taking with the pawn opens your king and splits your pawns, and d5 or Bd3 + Qe2 can hit you before you've castled.",bite:"Bd3 c5 d5 exd5 O-O {White's pieces are ready and your king has no safe home.}",kid:"Take back with a piece. Keep your pawns together."},
{n:"...Qb6? greedy queen",p:"e4 e6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Nf3 Ngf6 Nxf6+ Nxf6 Bd3 c5 dxc5 Bxc5 O-O O-O Bg5 Qb6?",bad:"Qb6",good:["b6","h6","Be7"],why:"Eyeing b2 and f2 leaves your kingside defender on f6 alone. Bxf6 breaks your pawns and Qd2-h6 comes in.",bite:"Bxf6 gxf6 Qd2 e5 Qh6 {White's queen sits next to your king.}",kid:"King under attack? Keep your queen close."}
]
},
{
id:"cambridge", name:"QGD: Cambridge Springs", eco:"D52", side:"b", fam:"d4", lvl:"Intermediate",
tag:"...Nbd7, ...c6 and ...Qa5: pin and counterattack the g5-bishop.",
summary:"After 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 5.e3 c6 6.Nf3, Black plays 6...Qa5. The queen pins the c3-knight and eyes the g5-bishop along the fifth rank, ready for ...Ne4 and ...dxc4. White must play exactly, and many players fall into tactics in the first ten moves. It also includes the famous Elephant Trap.",
ideas:["...Qa5 pins Nc3 and attacks g5 indirectly along the 5th rank.","...Ne4 and ...dxc4 open that 5th rank so the bishop falls.","...Bb4 doubles the pressure on c3."],
remember:["Watch for White playing Bd3: ...Ne4 then wins the g5-bishop.","Elephant Trap: if White takes on d5 with the knight, ...Nxd5! Bxd8 Bb4+ wins.","Against 7.Nd2, play ...Bb4 and ...O-O."],
risks:["Your queen on a5 can be hit by Nb3.","If you misplay it, White's Nd2-b3 and a3 push you back."],
mates:["Elephant Trap: ...Nxd5 Bxd8 Bb4+ Qd2 Bxd2+ Kxd2 Kxd8."],
lines:[
["Main line: 7.Nd2 Bb4","d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 {Sets the Elephant Trap: d5 looks loose but isn't.} e3 c6 Nf3 Qa5 {The Cambridge Springs: pin c3 and eye g5.} Nd2 {White unpins and hits c4.} Bb4 Qc2 O-O Be2 e5 {Strike the center while White's king is still in the middle.} O-O exd4 Nb3 Qc7 Nxd4 {Open, active play for both sides.}"],
["vs 7.cxd5","d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5 cxd5 Nxd5 {Recapture with the knight: c3 is hit twice.} Qd2 h6 Bh4 e5 {Free your game with the central break.}"],
["vs 7.Bxf6","d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5 Bxf6 Nxf6 {You get the bishop pair.} Bd3 Bb4 Rc1 Bxc3+ bxc3 dxc4 Bxc4 c5 {Hit the center: your pieces are active.}"],
["vs 7.Nd2 dxc4","d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5 Nd2 dxc4 {Take the pawn at once.} Bxf6 Nxf6 Nxc4 Qc7 {Next ...Be7 and ...O-O, then ...c5 or ...b6.}"]
],
traps:[
{n:"Elephant Trap: Nxd5?? loses a piece",t:"win",d:"If White grabs the d5-pawn with the knight, the f6-knight isn't really pinned.",p:"d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5? *Nxd5 {Give up the queen!} Bxd8 *Bb4+ {Now the check wins White's queen back.} Qd2 Bxd2+ Kxd2 Kxd8 {You end up a piece ahead.}"},
{n:"Bd3? and ...Ne4 wins the bishop",t:"win",d:"With your queen on a5, the g5-bishop is only defended by the f3-knight. Ne4 and ...dxc4 open the fifth rank.",p:"d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5 Bd3? *Ne4 {Attack the bishop with the knight and hit c3 again.} O-O Nxg5 Nxg5 *dxc4 {Now the queen on a5 sees g5 along the fifth rank.} Bxc4 Qxg5 {You win a piece.}"}
],
mistakes:[
{n:"...Ne4? too early",p:"d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5 Nd2 Ne4?",bad:"Ne4",good:["dxc4","Bb4"],why:"After Nd2 the g5-bishop isn't loose any more. The knight jump just trades your best defender and leaves e4 as a target.",bite:"Ncxe4 dxe4 Bh4 Bb4 a3 {White wins the e4-pawn soon; your queen and bishop have nothing to hit.}",kid:"A trick only works on an unguarded piece."},
{n:"...Ne4 after castling gives White a free attack",p:"d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5 Nd2 Bb4 Qc2 O-O Be2 Ne4?",bad:"Ne4",good:["dxc4","c5","e5"],why:"The trade on e4 leaves you with a weak pawn on e4 and an open d-file for White. The g5-bishop retreats to h4 with tempo on nothing.",bite:"Ndxe4 dxe4 Bh4 e5 O-O {Your e4-pawn is weak and White's pieces are better.}",kid:"Don't trade your knights just because you can."}
]
},
{
id:"mexican", name:"Black Knights' Tango (Mexican Defense)", eco:"A50", side:"b", fam:"d4", lvl:"Intermediate",
tag:"1.d4 Nf6 2.c4 Nc6: knights first, then ...e5 or ...e6 + ...Bb4.",
summary:"Black develops the queen's knight early to hit d4 and prepare ...e5. Against 3.Nc3 Black plays ...e5 at once; against 3.Nf3 Black goes ...e6 and ...Bb4 like a Nimzo-Indian. It's rare, flexible, and it takes most opponents out of their preparation on move two.",
ideas:["...Nc6 + ...e5 claims the center directly.","...e6 + ...Bb4 pins the c3-knight like a Nimzo-Indian.","After d5, the knight goes to e5 or e7-g6."],
remember:["Against 3.d5, play ...Ne5 and ...e6; never ...Nxe4 if Qd4 forks.","After ...Bb4 and Qc2, keep the bishop: don't put it on a5 where b4 + c5 traps it.","Your knight can be chased by d5: always know its next square."],
risks:["d5 gains space with tempo on the c6-knight.","Your c-pawn is blocked behind the knight."],
mates:["Bb4 + ...Ne4 attacking c3 and f2."],
lines:[
["Main line: 3.Nc3 e5 4.d5","d4 Nf6 c4 Nc6 {The Black Knights' Tango: pressure d4 and prepare ...e5.} Nc3 e5 {Claim the center at once.} d5 Ne7 {The knight reroutes to g6.} e4 Ng6 {From g6 the knight eyes f4 and supports ...Bc5.} h4 h5 {Stop h5 kicking your knight.} Bg5 Bc5 {Active development: ...d6 and ...a5 next.}"],
["vs 4.dxe5","d4 Nf6 c4 Nc6 Nc3 e5 dxe5 Nxe5 {Recapture: the knight is centralized.} e4 Bb4 {Pin the knight and hit e4.} f4 Ng6 Bd3 Qe7 {Pressure e4 with everything.}"],
["vs 3.Nf3: Nimzo style","d4 Nf6 c4 Nc6 Nf3 e6 Nc3 Bb4 {A Nimzo-Indian with the knight on c6.} Qc2 d6 a3 Bxc3+ Qxc3 a5 {Stop b4 and keep the queenside fixed. Next ...O-O and ...e5.}"],
["vs 3.d5","d4 Nf6 c4 Nc6 d5 {Kick the knight at once.} Ne5 e4 e6 {Hit d5 and open the f8-bishop.} f4 Ng6 Nc3 Bb4 {Pin and pressure e4.}"]
],
traps:[],
mistakes:[
{n:"...Nxe4? runs into Qd4",p:"d4 Nf6 c4 Nc6 d5 Ne5 e4 Nxe4?",bad:"Nxe4",good:["e6"],why:"Both of your knights are in the center. Qd4 attacks them both at once and you can't save them.",bite:"Qd4 Nxf2 Qxf2 e6 Nc3 {White is a knight for two pawns up.}",kid:"A queen can fork two pieces in a row."},
{n:"...Ba5? and the bishop gets trapped",p:"d4 Nf6 c4 Nc6 Nf3 e6 Nc3 Bb4 Qc2 d6 a3 Ba5?",bad:"Ba5",good:["Bxc3"],why:"Retreating to a5 lets White's queenside pawns march: b4 drives it to b6, then c5 traps it.",bite:"b4 Bb6 c5 {The bishop has no squares left: White wins it.}",kid:"Don't let pawns build a cage around your bishop."}
]
},
{
id:"twoknights", name:"Two Knights Defense (Black)", eco:"C55–C59", side:"b", fam:"e4", lvl:"Intermediate",
tag:"3...Nf6 vs the Italian: counterattack e4 at once.",
summary:"Against 3.Bc4, Black plays 3...Nf6, attacking e4 instead of copying with ...Bc5. Against the sharp 4.Ng5 Black gives a pawn with ...d5 and ...Na5 for fast development; against 4.d3 Black gets a comfortable Ruy-like setup; against 4.d4 Black counterattacks with ...Nxe4 or ...d5. Active, principled and full of traps for both sides.",
ideas:["...Nf6 hits e4 and makes White decide at once.","Against Ng5: ...d5, ...Na5, ...h6 and ...e4. You give a pawn for a lead in development.","Against d3: ...Be7, ...O-O, ...d6 and ...Na5 to trade White's good bishop."],
remember:["After 4.Ng5 d5 5.exd5, play ...Na5. Never ...Nxd5? (Fried Liver).","Never play ...h6 on move 4: Nxf7 forks queen and rook.","In the Max Lange/Modern lines, ...Be6 and ...O-O-O get your pieces out with tempo."],
risks:["The Na5 gambit costs a pawn.","f7 is always a target while your king is on e8."],
mates:["Fried Liver: Nxf7 Kxf7 Qf3+ if you recapture with ...Nxd5.","Black's own tricks: ...Bxf2+ and ...Ng4 vs a careless White king."],
lines:[
["Main line: 4.Ng5 d5 5.exd5 Na5","e4 e5 Nf3 Nc6 Bc4 Nf6 {The Two Knights: counterattack e4.} Ng5 {White attacks f7 twice.} d5 {Block the bishop's diagonal.} exd5 Na5 {Hit the bishop. Never ...Nxd5 here.} Bb5+ c6 dxc6 bxc6 Be2 h6 {Kick the knight.} Nf3 e4 Ne5 Bd6 {A pawn down, but you're far ahead in development.} d4 exd3 Nxd3 Qc7 {Next ...O-O and ...Bf5: lots of play.}"],
["vs 4.d3","e4 e5 Nf3 Nc6 Bc4 Nf6 d3 {The calm Giuoco Pianissimo approach.} Be7 O-O O-O Re1 d6 c3 Na5 {Chase the c4-bishop.} Bb5 a6 Ba4 b5 Bc2 c5 {A comfortable Ruy-Lopez-style setup with queenside space.}"],
["vs 4.d4: Modern / Max Lange","e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Nxe4 {Take the pawn: the d-pawn is pinned to nothing.} Re1 d5 {Give back material to finish development.} Bxd5 Qxd5 Nc3 Qa5 Nxe4 Be6 Neg5 O-O-O Nxe6 fxe6 Rxe6 Bd6 {All your pieces are active and the d4-pawn is strong.}"],
["vs 4.Nc3: fork trick","e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Nxe4 {The fork trick: take e4.} Nxe4 d5 {Fork the bishop and knight.} Bd3 dxe4 Bxe4 Bd6 {Equal material and a nice center for you.}"]
],
traps:[
],
mistakes:[
{n:"...Nxd5? allows the Fried Liver",p:"e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5?",bad:"Nxd5",good:["Na5","b5","Nd4"],why:"Taking back with the knight leaves f7 weak again. Nxf7 drags your king out and Qf3+ attacks the pinned d5-knight.",bite:"Nxf7 Kxf7 Qf3+ Ke6 Nc3 {Your king is in the middle of the board and the d5-knight is pinned.}",kid:"Watch f7! Don't let a second piece aim at it."},
{n:"...h6? lets Nxf7 fork",p:"e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 h6?",bad:"h6",good:["d5"],why:"The knight doesn't have to retreat: Nxf7 forks your queen and rook right away.",bite:"Nxf7 Qe7 Nxh8 {White wins the rook and a pawn.}",kid:"Don't chase a knight into a fork."}
]
}
];
