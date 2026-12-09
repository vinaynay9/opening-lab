// Openings 76–100: queen's-pawn systems, Dutch lines, flank openings and offbeat defenses.
// Same schema as d1–d4, plus `mistakes`: [{ n, p, bad, good, why, bite, kid }] in the same shape as src/mistakes.js
// (p = moves from the start up to and including the bad move; bite = the punishment that follows).
// Every line, trap, mistake and bite is legality-checked, and evaluations were checked with Stockfish.
export default [
{
id:"torre", name:"Torre Attack", eco:"A46, A48", side:"w", fam:"d4", lvl:"Beginner",
tag:"d4, Nf3, Bg5: a London-style system with a pin.",
summary:"White plays d4, Nf3 and Bg5, pinning or pressuring the f6-knight, then builds with e3, Nbd2, c3 and Bd3. The plan is simple: castle, push e4, and use the bishop on g5 to weaken Black's kingside. Low theory, real attacking chances, and the same setup works against almost everything Black plays.",
ideas:["Bg5 pressures f6, the knight that defends Black's king and the e4 square. Once Black has played ...e6, that knight is pinned to the queen on d8.","e3 + Nbd2 + c3 builds a rock-solid center; then e4 grabs space and kicks the f6-knight.","If Black plays ...h6, decide: keep the bishop with Bh4, or trade with Bxf6 and use your big center."],
remember:["Nbd2 (not Nc3) so the c-pawn can support d4 with c3, and so the knight supports e4.","Watch b2 when Black plays ...c5 + ...Qb6: Nbd2 lets you answer ...Qxb2 with Rb1 or Bd3 and a lead in development.","If Black plays ...h6 and ...g5, your bishop must retreat to g3 right away, or it is lost."],
risks:["...c5 + ...Qb6 attacks b2 early.","...h6 + ...g5 chases the bishop, and then ...Nh5 can trade it off."],
mates:["Bd3 + e4-e5 kicks the f6-knight: then Qh5 or Bxh7+ ideas against a castled king.","If Black castles and plays ...h6, Bxf6 + Qh5 or Qd3 hits h7 and h6."],
lines:[
["Main line vs ...e6 + ...c5","d4 {Claim the center.} Nf6 Nf3 {Develop and control e5.} e6 Bg5 {Pin-style pressure: the bishop attacks f6, the knight that guards Black's king and the e4 square. With e7 empty, that knight is pinned to the queen.} c5 {Black hits d4 from the side.} e3 {Solid: supports d4 and opens the f1-bishop.} Be7 {Black breaks the pin.} Nbd2 {Knight to d2, not c3, so the c-pawn can come to c3 and so this knight supports e4.} b6 {Black prepares ...Bb7 to fight for e4.} c3 {Now d4 is rock solid.} Bb7 Bd3 {The bishop eyes h7 and supports e4.} O-O O-O {King safety first.} d6 Qe2 {The queen also supports e4.} Nbd7 e4 {The center push you prepared. White has more space and attacking chances on the kingside.}"],
["vs 2...g6 (King's Indian setup)","d4 Nf6 Nf3 g6 {Black wants to fianchetto and avoid the pin.} Bg5 {Still useful: the bishop pressures f6 and e7.} Bg7 Nbd2 {Heading for e4.} O-O e4 {With no ...d5, White simply takes the center.} d6 c3 {Supports d4 so it can't be won by ...e5 and ...exd4.} Nbd7 Bd3 e5 O-O h6 Bh4 {Keep the pin. White's center and the bishop on h4 make Black's ...e5 harder to support.}"],
["vs 2...d5","d4 Nf6 Nf3 d5 Bg5 {Same idea: pressure the knight that controls e4.} e6 e3 Be7 Nbd2 {Supports the e4 square.} O-O Bd3 {Aim at h7.} c5 c3 {Keep d4 safe.} Nbd7 O-O b6 Ne5 {Knight to the outpost. With Bd3 aiming at h7, White eyes f4, Rf3 and a kingside attack.}"],
["vs 3...h6: trade and take the center","d4 Nf6 Nf3 e6 Bg5 h6 {Black asks the bishop what it wants.} Bxf6 {Give up the bishop to gain time and the center.} Qxf6 {Black gets the bishop pair, but his queen is exposed on f6.} e4 {Now e4 comes with no knight on f6 to hit it.} d6 Nc3 {Develop and protect e4.} Nd7 Qd2 {Connect your rooks quickly.} a6 O-O-O {Opposite castling: White has a big center and can attack with g4-g5.}"]
],
traps:[
{n:"The pin is real: ...Ne4?? loses the queen",t:"win",d:"Once Black has played ...e6, the f6-knight is pinned to the queen. If it jumps away to attack your bishop, Bxd8 grabs the queen.",p:"d4 Nf6 Nf3 e6 Bg5 c5 e3 Ne4? {Black attacks your bishop, but forgets the pin.} *Bxd8 {The knight left f6, so the bishop sees all the way to d8. Free queen!} Kxd8 {Black only gets a bishop back. White is a queen for a bishop up.}"}
],
mistakes:[
{n:"Forgetting the bishop after ...g5",p:"d4 Nf6 Nf3 e6 Bg5 h6 Bh4 g5 e3?",bad:"e3",good:["Bg3"],why:"The g5-pawn attacks your bishop on h4. Any move other than Bg3 just leaves it to be taken.",bite:"gxh4 Nxh4 d5 {Black is a whole bishop up for one pawn.}",kid:"A pawn is attacking your bishop. Move the bishop first!"},
{n:"...Nxe4?? grabbing a guarded pawn",p:"d4 Nf6 Nf3 g6 Bg5 Bg7 Nbd2 O-O e4 d6 c3 Nxe4?",bad:"Nxe4",good:["h6","Nbd7","c5"],why:"This one is Black's mistake, and you punish it. The e4-pawn is defended by your d2-knight, so Black gives a knight for a pawn.",bite:"Nxe4 f5 Ng3 {White is a knight for a pawn up, and the bishop on g5 still pins down Black's position.}",kid:"Your knight on d2 was guarding that pawn. Take the knight and keep it!"}
]
},
{
id:"veresov", name:"Veresov Attack", eco:"D01", side:"w", fam:"d4", lvl:"Intermediate",
tag:"d4, Nc3, Bg5: fast development aimed at e4.",
summary:"White develops the queen's knight early and pins with Bg5, aiming for f3 and e4 to build a big center. It's aggressive, sidesteps most Queen's Gambit theory, and gives club players unfamiliar problems. The key point to learn: Bg5 only pins the f6-knight once Black's e7-pawn has moved.",
ideas:["Nc3 + Bg5 hits d5 and f6 at once: both pieces fight for e4.","f3 + e4 grabs the center; recapture on e4 with a pawn when possible.","Often castle queenside and attack with h4 and g4."],
remember:["Bg5 does NOT pin the f6-knight to the queen while Black's e7-pawn is still there.","Prepare e4 with f3 (or have it defended twice) before you push it.","If Black hits the bishop with ...Ne4, trading knights is fine."],
risks:["Your knight blocks the c-pawn, so you have less queenside control.","...c5 counterattacks d4 quickly, and ...Qb6 can hit b2."],
mates:["Queenside castling + h4-h5 vs a kingside-castled king.","Bxf6 + Qh5 when Black's king is short of defenders."],
lines:[
["Main line vs 3...e6","d4 d5 Nc3 {Develop and support e4.} Nf6 Bg5 {Pressure on f6, which guards d5 and e4.} e6 {Now the knight really is pinned to the queen.} e4 {A French-style position where White has developed quickly.} Be7 {Black breaks the pin.} e5 {Kick the knight and gain space.} Nfd7 Bxe7 {Trade so Black's queen has to recapture.} Qxe7 f4 {Support the e5-pawn: a big pawn chain.} O-O Nf3 {Develop and guard e5 again.} c5 {Black hits back at the base of the chain. White keeps the kingside space and plans Qd2, O-O-O or dxc5.}"],
["vs 3...Bf5","d4 d5 Nc3 Nf6 Bg5 Bf5 {Black develops the bishop before ...e6.} f3 {Prepare e4.} Nbd7 {Black protects f6 with a second piece.} e4 {Strike now.} dxe4 fxe4 {Recapture with the pawn: White gets two center pawns.} Bg6 Nf3 {Develop and protect d4.} e6 Bd3 {Support e4 and aim at Black's king.} Be7 O-O {Big center, and the f-file is open for your rook.}"],
["vs 3...Nbd7","d4 d5 Nc3 Nf6 Bg5 Nbd7 {Black guards f6 and prepares ...c5 or ...e5.} Nf3 {Calm development.} h6 Bh4 {Keep the bishop on the h4-d8 diagonal.} e6 e3 Be7 Bd3 c5 O-O {Calm development; White can play Ne5 and f4 later.}"],
["vs 3...c5: trade and strike","d4 d5 Nc3 Nf6 Bg5 c5 {The sharpest reply: hit d4 at once.} Bxf6 {Damage Black's pawns.} gxf6 e4 {Hit the center while Black's structure is loose.} dxe4 d5 {Gain space; the d5-pawn cramps Black.} f5 Bb5+ {Develop with check.} Bd7 Bxd7+ Qxd7 {White has the d5 wedge and easy play against Black's split pawns.}"]
],
traps:[
{n:"...e6? and the e4-e5 knight trap",t:"win",d:"After 3...Bf5 4.f3, the natural ...e6 is a mistake. e4 hits the bishop, e5 hits the knight, and the knight can't move because Bxd8 would take the queen.",p:"d4 d5 Nc3 Nf6 Bg5 Bf5 f3 e6? {Natural, but now the f6-knight is pinned to the queen.} *e4 {Hit the bishop on f5.} Bg6 *e5 {Now the pinned knight is attacked by a pawn. If it moves, Bxd8.} c5 exf6 gxf6 Bh4 {White has won a knight for a pawn.}"}
],
mistakes:[
{n:"Nxd5 grabbing a pawn",p:"d4 d5 Nc3 Nf6 Bg5 Nbd7 Nxd5?",bad:"Nxd5",good:["Nf3","e3","f3"],why:"The f6-knight is not pinned, because Black's e7-pawn sits between your bishop and the queen. So Black just recaptures.",bite:"Nxd5 e4 N5f6 {You gave a knight for one pawn.}",kid:"Check who guards a square before you jump in."},
{n:"Bd3 walks into ...Nxe4",p:"d4 d5 Nc3 Nf6 Bg5 e6 e4 Be7 Bd3?",bad:"Bd3",good:["e5","Bxf6"],why:"e4 looks defended twice, but Black takes it and then trades on g5. Your bishop on g5 has no defender, so the trades end with Black a pawn up.",bite:"Nxe4 Nxe4 Bxg5 Nxg5 Qxg5 {All the trades are done and Black has won the e4-pawn.}",kid:"Your bishop on g5 had no friend guarding it. Black traded it off and won a pawn."},
{n:"e4 before it's ready",p:"d4 d5 Nc3 Nf6 Bg5 c6 e4?",bad:"e4",good:["e3","f3"],why:"e4 is attacked by the d5-pawn and the f6-knight but only defended by the c3-knight. Black takes twice and keeps a pawn.",bite:"Nxe4 Nxe4 dxe4 {Black is a clean pawn up. Prepare e4 with f3 next time.}",kid:"Two attackers beat one defender. Count before you push!"}
]
},
{
id:"bdg", name:"Blackmar-Diemer Gambit", eco:"D00", side:"w", fam:"d4", lvl:"Intermediate",
tag:"Sac a pawn for a lightning attack: d4, e4, Nc3, f3.",
summary:"White gives the e-pawn (and sometimes the f-pawn too) for rapid development and an open f-file. The attack comes fast: Bd3 or Bc4, O-O, Qe1-h4, Rf1 and Ng5. Objectively risky, but very dangerous in fast club games where Black has to find exact moves.",
ideas:["Open the f-file and put a rook on f1 pointing at f7 and f6.","Bc4 or Bd3, Qe1-h4 or Qe1-g3, Ng5: every piece aims at Black's king.","Speed over material: every move should develop or attack."],
remember:["Recapture on f3 with the knight (Nxf3), not the queen, so d4 stays protected.","Vs ...Bg4, play h3 and take back on f3 with the queen: it eyes b7 and f7.","Watch d4: Black will try to win a second pawn there."],
risks:["If the attack fizzles, you're just a pawn down.","Queen sorties like Qxf3 too early lose time and the d4-pawn."],
mates:["Bxf7+ and Ng5 vs a king on e8 or g8.","Qh4 + Bd3 + Rxf6 ideas vs a castled king."],
lines:[
["Main line: Teichmann ...Bg4","d4 d5 e4 {The gambit: offer the e-pawn.} dxe4 Nc3 {Develop and attack e4.} Nf6 {Black guards the pawn.} f3 {Offer a second pawn to open the f-file.} exf3 Nxf3 {Recapture with a developing move. You're a pawn down but way ahead in development.} Bg4 {Pin the knight and get ready to trade it.} h3 {Ask the question right away.} Bxf3 Qxf3 {Now the queen recaptures and eyes b7 and f7.} c6 {Black covers b7 and d5.} Be3 {Protect d4 and develop.} e6 Bd3 {Aim at h7.} Nbd7 O-O {Every White piece is out and the f-file is open: full compensation for the pawn.}"],
["vs 5...e6: Euwe","d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 e6 {Solid: Black opens the bishop and keeps the pawn.} Bg5 {Pin the knight that defends h7.} Be7 Bd3 {Aim at h7.} Nbd7 O-O {The f1-rook joins in at once.} c5 Kh1 {Tuck the king away from ...cxd4 and ...Qb6+ ideas; then Qe1-h4.}"],
["vs 5...g6: Bogoljubov","d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 g6 {Black fianchettoes to defend his king.} Bc4 {Aim at f7.} Bg7 O-O O-O Qe1 {The classic queen route: Qe1-h4 and Bh6 to trade the g7-bishop.} Nc6 Qh4 {Next Bh6 and Ng5 aim at Black's king.}"],
["vs 3...e5: Lemberger","d4 d5 e4 dxe4 Nc3 e5 {Black gives the pawn back to free his game.} Nxe4 {Grab back the pawn.} exd4 Bc4 {Develop fast; d4 can be won back later.} Nc6 Nf3 Bb4+ c3 {Block and open lines.} dxc3 bxc3 Ba5 O-O {White is ahead in development and has open lines.}"]
],
traps:[
{n:"Teichmann: ...Qxd4? Qxb7",t:"win",d:"After 7.Qxf3, the d4-pawn looks free. But if Black's queen grabs it, your queen takes b7 and then the a8-rook.",p:"d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Bg4 h3 Bxf3 Qxf3 Qxd4? {Greedy: the queen leaves the queenside.} *Qxb7 {Attack the a8-rook and the b8-knight at the same time.} e6 Qxa8 {White wins a whole rook. Black's queen on d4 is too far away to help.}"}
],
mistakes:[
{n:"Qxf3 (Ryder Gambit) drops d4",p:"d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Qxf3?!",bad:"Qxf3",good:["Nxf3"],why:"Recapturing with the queen leaves d4 unprotected. Black's queen grabs it and then chases yours.",bite:"Qxd4 Be3 Qg4 Qf2 e5 {Black is two pawns up and develops while hitting your pieces.}",kid:"Take back with the knight, not your queen."},
{n:"gxf3 wrecks your king",p:"d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Bg4 h3 Bxf3 gxf3?!",bad:"gxf3",good:["Qxf3"],why:"The g-pawn recapture breaks your kingside shelter and blocks the f-file you gambited for.",bite:"e6 Be3 Nd5 {Black blockades the center and is a clean pawn up with the better pawns.}",kid:"Keep the pawns in front of your king."},
{n:"fxe4 vs 4...e5",p:"d4 d5 e4 dxe4 Nc3 Nf6 f3 e5 fxe4?",bad:"fxe4",good:["dxe5"],why:"Black's ...e5 attacks d4. Taking on e4 leaves d4 hanging, and then Black's queen trade lands on d1 with check and the e4-pawn falls too.",bite:"exd4 Nb5 a6 Nxd4 c5 Nb3 Qxd1+ Kxd1 Nxe4 {Black is a pawn up and your king has lost the right to castle.}",kid:"Your d4 pawn was under attack. Take the attacker, not another pawn."}
]
},
{
id:"stonewall", name:"Stonewall Attack", eco:"D00", side:"w", fam:"d4", lvl:"Beginner",
tag:"d4, e3, Bd3, f4: a pawn wall and a kingside attack.",
summary:"White builds pawns on c3, d4, e3 and f4, puts a knight on e5 and a bishop on d3, then attacks with Qf3-h3, Rf3-h3 or g4-g5. Very easy to learn and deadly against a careless kingside castle: once the f6-knight is pushed away, h7 is weak.",
ideas:["Knight to e5, supported by d4 and f4.","Bd3 aims at h7; Qf3-h3 or Rf3-h3 join the attack.","g4-g5 kicks the f6-knight, the only piece guarding h7."],
remember:["The e4 square is a hole: don't let a Black knight live there forever.","Black's best antidote is trading light bishops with ...Bf5 or ...Bg4. Watch for the pin on your f3-knight.","Only sacrifice on h7 when no knight can recapture there."],
risks:["Your c1-bishop is locked in behind e3.","The e4 hole and the dark squares."],
mates:["Qh3 + Bd3 battery: Qxh7# once the f6-knight is gone.","Bxh7+ Kxh7 Qh5+ Kg8 and Rf3-h3."],
lines:[
["Main line","d4 d5 e3 {Quiet start: e3 opens the bishop and supports d4.} Nf6 Bd3 {The bishop aims at h7, the target of the attack.} e6 f4 {The Stonewall: d4, e3, f4 make e5 a home for White's knight.} c5 c3 {Complete the wall: d4 can never be undermined.} Nc6 Nf3 Bd6 O-O O-O Ne5 {Knight to the outpost.} Qc7 Nd2 {Bring the other knight toward f3.} b6 Qf3 {The queen heads for h3.} Bb7 g4 {Pawn storm: g5 will kick the f6-knight, and then h7 is weak.}"],
["vs ...Bg4 (best antidote)","d4 d5 e3 Nf6 Bd3 c5 c3 Nc6 f4 Bg4 {Black develops the bishop before ...e6, to pin your knight and trade off attackers.} Nf3 e6 O-O {Castle; don't move the f3-knight while it shields your queen.} Bd6 Qe1 {Unpin the knight; the queen heads for h4. Balanced, but White still has the kingside plan.}"],
["vs ...Nf6 + ...g6 (King's Indian setup)","d4 Nf6 e3 g6 {Black avoids ...d5, so the e4 hole doesn't exist.} Bd3 Bg7 f4 d6 Nf3 O-O O-O c5 c3 {Vs the fianchetto the attack is slower; White plays Qe1-h4 and f5.}"]
],
traps:[
{n:"Qh3 and Qxh7#",t:"win",d:"When g4-g5 drives the f6-knight away, the queen on h3 and the bishop on d3 both hit h7. If Black doesn't defend it, it's mate.",p:"d4 d5 e3 Nf6 Bd3 e6 f4 c5 c3 Nc6 Nf3 Bd6 O-O O-O Ne5 Qc7 Nd2 b6 Qf3 Bb7 g4 Rad8 *g5 {Kick the knight off f6.} Ne8 *Qh3 {Queen and bishop both aim at h7. Black must play ...g6, ...h6 or ...f5.} Nxe5? {Black grabs your knight and misses the threat.} *Qxh7# {Checkmate! The rook on f8 blocks the king's escape.}"}
],
mistakes:[
{n:"Greek gift with the knight still on f6",p:"d4 d5 e3 Nf6 Bd3 e6 f4 Be7 Nf3 O-O O-O c5 Bxh7+?",bad:"Bxh7+",good:["c3","b3","Ne5"],why:"The f6-knight defends h7. You give a whole bishop for one pawn and there is no follow-up.",bite:"Nxh7 {The attack has nothing behind it, and you're simply a piece down.}",kid:"Look at who guards h7 before you sacrifice."},
{n:"Ne5?? when your knight is pinned",p:"d4 d5 e3 Nf6 Bd3 c5 c3 Nc6 f4 Bg4 Nf3 e6 Ne5?",bad:"Ne5",good:["O-O","Nbd2","Qb3"],why:"The f3-knight was blocking the bishop on g4 from your queen. Move it, and the bishop takes the queen.",bite:"Bxd1 Nxc6 bxc6 Kxd1 {Black has won your queen for a bishop.}",kid:"Your knight was a shield for the queen. If the shield moves, the queen gets taken."}
]
},
{
id:"tarrasch", name:"Tarrasch Defense", eco:"D32–D34", side:"b", fam:"d4", lvl:"Intermediate",
tag:"...e6 + ...c5: active pieces in exchange for an isolated pawn.",
summary:"Black meets the Queen's Gambit with an immediate ...c5, accepting an isolated d-pawn in return for free development and open lines. Tarrasch himself said the pawn is a strength because every Black piece comes out easily. Play actively and the pawn is a spearhead; play passively and it becomes a target.",
ideas:["Develop fast: ...Nc6, ...Nf6, ...Be7, ...O-O, then ...Be6 or ...Bg4.","The isolated d5-pawn gives Black space and the e4 and c4 squares.","Play actively: a passive isolani just becomes a target."],
remember:["Defend d5 with pieces (Nf6, Be6, Qd7) before White piles up on it.","Don't play ...c4 too early: it releases the pressure on d4 and lets White break with e4.","If White plays dxc5, answer ...d4! (or win c5 back later), not a lazy ...Bxc5 that drops d5."],
risks:["The isolated d-pawn can become weak in the endgame.","Fianchetto lines (g3 + Bg2) hit d5 hard."],
mates:["Rarely mated; watch Bg2 + Qb3 vs d5 and b7.","Black's own attack: ...Ne4 + ...Qh4 ideas, and rooks on the e-file."],
lines:[
["Main line: 6.g3","d4 d5 c4 e6 Nc3 c5 {The Tarrasch: hit d4 immediately.} cxd5 exd5 {Black accepts a possible isolated pawn for free development.} Nf3 Nc6 {Pressure d4.} g3 {White's best: the bishop will press d5 from g2.} Nf6 {Defend d5 and develop.} Bg2 Be7 O-O O-O {Both sides castle.} Bg5 cxd4 {Now the d-pawn is isolated, but every Black piece is free.} Nxd4 h6 {Ask the bishop before it takes on f6.} Be3 Re8 {Every Black piece is active; the d5-pawn is well defended.}"],
["vs 4.e3","d4 d5 c4 e6 Nc3 c5 e3 {Quiet: White avoids the isolated pawn lines.} Nf6 {Develop.} Nf3 Nc6 cxd5 exd5 Bb5 Bd6 {Develop and eye h2.} dxc5 Bxc5 {The bishop recaptures with tempo-free development.} O-O O-O {Black has an easy game with active pieces.}"],
["vs 3.Nf3","d4 d5 c4 e6 Nf3 c5 {Same idea in a different move order.} cxd5 exd5 g3 Nc6 Bg2 Nf6 O-O Be7 {Same plans: develop and castle; the d5-pawn controls e4 and c4.}"]
],
traps:[
{n:"Bg5?? and ...Qxg5",t:"win",d:"In the normal Queen's Gambit, Bg5 pins a knight. Here Black's e7-pawn has gone to d5, so your queen sees g5 directly.",p:"d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Bg5? {White plays the 'usual' Queen's Gambit move.} *Qxg5 {The e7-pawn is gone, so nothing blocks the queen. Free bishop.}"}
],
mistakes:[
{n:"...c4 too early",p:"d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 c4?!",bad:"c4",good:["Nc6","Nf6","cxd4"],why:"...c4 stops pressuring d4 and leaves d5 without support. White hits it at once with e4, and Black's center collapses.",bite:"e4 dxe4 Ng5 {White attacks e4 and f7 and will win back the pawn with a big lead.}",kid:"Keep your pawns together. A lonely pawn gets surrounded."},
{n:"...Bxc5? drops d5",p:"d4 d5 c4 e6 Nc3 c5 cxd5 exd5 dxc5 Bxc5?",bad:"Bxc5",good:["d4"],why:"Taking back on c5 looks natural, but the d5-pawn has no defender. White's queen takes it.",bite:"Qxd5 Qb6 e3 {White is a clean pawn up. The right move was 6...d4!, kicking the knight.}",kid:"Before you take back, check what you left unprotected."}
]
},
{
id:"chigorin", name:"Chigorin Defense", eco:"D07", side:"b", fam:"d4", lvl:"Intermediate",
tag:"...Nc6 vs the Queen's Gambit: pieces over pawns.",
summary:"Black ignores classical rules and plays ...Nc6 at once, blocking the c-pawn but piling pressure on d4. With ...Bg4 and often ...Bxf3, Black trades bishops for knights and fights with active pieces and open lines. Objectively White keeps a small edge, but the positions are unfamiliar and full of tactics.",
ideas:["Pressure d4 with ...Nc6, ...Bg4 (pinning the f3-knight) and ...e5.","Give up the bishop pair for quick development and a broken White pawn structure.","Open lines and play for activity, not structure."],
remember:["Vs 3.Nf3, ...Bg4; after cxd5, take on f3 at once (...Bxf3), then ...Qxd5.","Vs 3.cxd5 Qxd5 4.e3 e5 5.Nc3, your queen is attacked: ...Bb4! pins and saves it.","Don't try to hold the c4-pawn with ...b5: d5 kicks your knight and the pawns fall."],
risks:["Blocking the c-pawn means less central control.","If White's center rolls forward with e4 and d5, Black can get squeezed."],
mates:["Rare; watch Qa4+ forks along the a4-e8 diagonal.","Black's own ...Qh5 and ...Qh4 tricks after ...Bxf3 wrecks White's kingside."],
lines:[
["Main line: 3.Nf3 Bg4","d4 d5 c4 Nc6 {The Chigorin: the knight hits d4 immediately.} Nf3 Bg4 {Pin the knight that defends d4.} cxd5 {White hits your c6-knight with a pawn.} Bxf3 {Take first! This removes a defender of d4 and wrecks White's kingside pawns.} gxf3 Qxd5 {The queen recaptures centrally, hitting d4 and f3.} e3 e5 {Strike at d4 again.} Nc3 {White attacks your queen.} Bb4 {Pin the knight so your queen is safe.} Bd2 Bxc3 bxc3 Qd6 {Black has active pieces and targets White's broken pawns.}"],
["vs 3.Nc3","d4 d5 c4 Nc6 Nc3 dxc4 {Take and pressure d4.} Nf3 Nf6 {Develop and watch e4.} e4 Bg4 {Pin the knight that defends d4.} Be3 e6 {Open the f8-bishop.} Bxc4 Bb4 {Black pins and hits e4 and d4: a sharp, balanced fight.}"],
["vs 3.cxd5","d4 d5 c4 Nc6 cxd5 Qxd5 {Recapture with the queen; it hits d4.} e3 e5 {Strike the center right away.} Nc3 {White attacks your queen.} Bb4 {Pin! Now your queen is safe.} Bd2 Bxc3 Bxc3 exd4 exd4 Nf6 Nf3 O-O {Black is fully developed; White has an isolated d-pawn.}"]
],
traps:[
{n:"3.Nf3 Bg4 4.Qb3?! Bxf3 and ...Nxd4",t:"win",d:"White's Qb3 hits b7, but it takes a defender away from d4. Trade on f3 and grab the center pawn.",p:"d4 d5 c4 Nc6 Nf3 Bg4 Qb3? {Attacks b7, but the queen no longer protects d4.} *Bxf3 {Remove the knight that guards d4.} Qxf3 *Nxd4 {Free pawn, and the knight hits c2 too.} Qd3 dxc4 Qxc4 e6 {Black is a pawn up with easy development.}"}
],
mistakes:[
{n:"Holding c4 with ...b5",p:"d4 d5 c4 Nc6 Nc3 dxc4 Nf3 Nf6 e4 b5?",bad:"b5",good:["Bg4","e6"],why:"The b5-pawn isn't really defended, and d5 kicks the c6-knight off to the rim. White's pieces then swarm the queenside.",bite:"d5 b4 Bxc4 Na5 Qa4+ c6 {Black's knight is stranded on a5 and his queenside is falling apart.}",kid:"Don't hang on to a pawn you can't protect."},
{n:"...Bf5? vs 3.Nc3",p:"d4 d5 c4 Nc6 Nc3 Bf5?",bad:"Bf5",good:["dxc4","e6","Nf6"],why:"After cxd5 your c6-knight is attacked. If it jumps to b4, Qa4+ hits king and knight at the same time.",bite:"cxd5 Nb4 Qa4+ c6 Qxb4 {White wins a piece.}",kid:"A pawn hits your knight? Find a safe square."}
]
},
{
id:"englund", name:"Englund Gambit", eco:"A40", side:"b", fam:"d4", lvl:"Beginner",
tag:"1...e5!?: a cheeky gambit with a famous queen trap.",
summary:"Black offers the e-pawn on move one. Objectively dubious, but it sets a famous trap: if White plays natural developing moves with Bf4 and Bc3, ...Qb4+ and ...Qxb2 lead to a quick checkmate on c1. Great for fast games; learn it to win and to understand why it's risky.",
ideas:["...Nc6 + ...Qe7 to win back the e5-pawn.","...Qb4+ hits b2 when the bishop has left c1.","Fast development for the pawn; ...f6 opens lines if White holds on."],
remember:["Know the trap: Bf4? Qb4+ Bd2 Qxb2 Bc3? Bb4! and ...Qc1#.","If White answers ...Qxb2 with Nc3!, your queen is in danger: play ...Bb4, not ...Qb6 or ...Qa3.","Watch the c7-pawn: a white knight on d5 or b5 will fork it."],
risks:["Objectively bad: a solid player stays a pawn up.","Your queen comes out early and can be chased."],
mates:["Qc1# in the main trap.","Qb4+ forking king and b2."],
lines:[
["Main line: 4.Qd5","d4 e5 {The gambit.} dxe5 Nc6 {Hit e5.} Nf3 Qe7 {Pile on e5 and set up ...Qb4+ tricks.} Qd5 {White's best: defend e5 and hit f7 and b7.} f6 {Open lines for quick development.} exf6 Nxf6 {The knight develops while attacking the queen.} Qb3 d5 {Black has a big lead in development for the pawn.}"],
["The trap: 4.Bf4?","d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 {Looks natural, but now b2 is weak.} Qb4+ {Check and attack b2.} Bd2 Qxb2 {Grab the pawn; now the a1-rook is attacked.} Bc3 {White tries to trap your queen...} *Bb4 {...but this pins the c3-bishop.} Qd2 Bxc3 Qxc3 *Qc1# {Checkmate! Your queen checks along the first rank, White's own c2-pawn stops his queen from taking it, and the king has no free square.}"],
["vs 4.Nc3","d4 e5 dxe5 Nc6 Nf3 Qe7 Nc3 {Solid: White develops and covers b5 and d5.} Nxe5 {Win the pawn back.} e4 Nf6 {Develop with a hit on e4.} Nxe5 Qxe5 Bd3 Bc5 O-O O-O {Black has regained the pawn and is fine.}"]
],
traps:[
{n:"The Englund queen trap",t:"win",d:"If White develops automatically with Bf4 and Bc3, ...Qb4+, ...Qxb2 and ...Bb4 end in mate on c1.",p:"d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 {This bishop leaves b2 without a defender.} *Qb4+ {Check, and the queen also hits b2.} Bd2 Qxb2 Bc3 {White tries to trap your queen.} *Bb4 {Pin the c3-bishop to the king!} Qd2 Bxc3 Qxc3 *Qc1# {Mate.}"}
],
mistakes:[
{n:"...Qb6? after Nc3",p:"d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3 Qb6?",bad:"Qb6",good:["Bb4"],why:"White's Nc3 is the right defense, and now your queen leaves c7 unguarded. Nd5 hits the queen and forks c7.",bite:"Nd5 Qc5 Nxc7+ Kd8 Nxa8 {White wins a whole rook.}",kid:"Knight on d5? Watch the c7 square!"},
{n:"...f6? vs 4.Nc3",p:"d4 e5 dxe5 Nc6 Nf3 Qe7 Nc3 f6?",bad:"f6",good:["Nxe5"],why:"With White's knight already on c3, ...f6 is too slow. Nd5 chases your queen and White keeps the extra pawn with a great knight.",bite:"Nd5 Qd8 exf6 Nxf6 {White is a clean pawn up and the d5-knight dominates.}",kid:"Get your pawn back when you can. Don't give more!"}
]
},
{
id:"bogo", name:"Bogo-Indian Defense", eco:"E11", side:"b", fam:"d4", lvl:"Intermediate",
tag:"...Bb4+ check: a calm alternative to the Nimzo.",
summary:"When White avoids the Nimzo-Indian with 3.Nf3, Black gives a check with ...Bb4+. After 4.Bd2, Black chooses between ...Qe7 (keeping the bishop), ...a5 or trading on d2. A solid, low-theory system where Black aims for ...d6 and ...e5 or ...d5.",
ideas:["...Bb4+ develops with tempo and asks White how to block.","...Qe7 + ...Nc6 + ...e5 (or ...d6) to fight for the dark squares.","Trade bishops on d2 when it helps your development."],
remember:["After 4.Bd2 your b4-bishop is attacked! Protect it (...Qe7, ...a5), trade it (...Bxd2+), or retreat it before anything else.","Vs 4.Nbd2, castle and play ...d5 or ...b6; vs a3, the bishop must move.","After trades, aim for ...e5 or ...c5 breaks."],
risks:["Slightly passive if you don't break.","White gets the bishop pair in some lines."],
mates:["Rarely mated.","Watch the long diagonal if White fianchettoes."],
lines:[
["Main line: 4.Bd2 Qe7","d4 Nf6 c4 e6 Nf3 Bb4+ {Check: develop with tempo.} Bd2 {White blocks and attacks your bishop.} Qe7 {Keep the bishop: if Bxb4, the queen recaptures.} g3 Nc6 {Pressure d4 and prepare ...e5.} Nc3 Bxc3 {Trade before White gains space with a3.} Bxc3 Ne4 {Hit the c3-bishop.} Rc1 O-O Bg2 d6 d5 {White attacks your c6-knight.} Nxc3 {Trade first, then move the knight.} Rxc3 Nb8 {Black is solid and will play ...e5 next.}"],
["vs 4.Nbd2","d4 Nf6 c4 e6 Nf3 Bb4+ Nbd2 {Blocks with the knight, keeping the bishop pair option.} O-O {Castle; the bishop is safe for now.} a3 Be7 {Retreat: the bishop did its job by provoking Nbd2.} e4 d5 {Hit the center.} e5 Nfd7 Bd3 c5 {Black hits the center from the side, French-style.}"],
["vs 4.Bd2 Bxd2+","d4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Bxd2+ {Simplest: trade bishops.} Qxd2 O-O Nc3 d5 {Claim the center.} e3 Nbd7 Rc1 c6 {Solid QGD-style structure. Plan ...b6, ...Bb7 and ...c5.}"]
],
traps:[],
mistakes:[
{n:"Castling while the bishop hangs",p:"d4 Nf6 c4 e6 Nf3 Bb4+ Bd2 O-O?",bad:"O-O",good:["Qe7","a5","Bxd2+"],why:"White's Bd2 attacked your bishop on b4, and nothing protects it. Castling ignores the threat.",bite:"Bxb4 {White just wins a bishop.}",kid:"Your bishop was attacked. Save it before you castle!"},
{n:"...Ne4? hitting the queen with no support",p:"d4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Bxd2+ Qxd2 O-O Nc3 Ne4?",bad:"Ne4",good:["d5","d6","b6"],why:"The knight attacks the queen, but it has no defender. White's c3-knight simply takes it.",bite:"Nxe4 {White is a whole knight up.}",kid:"Attack the queen with a guarded piece."}
]
},
{
id:"oldindian", name:"Old Indian Defense", eco:"A53–A55", side:"b", fam:"d4", lvl:"Beginner",
tag:"...d6 + ...e5 with the bishop on e7.",
summary:"A solid, understandable setup: ...Nf6, ...d6, ...Nbd7, ...e5, ...Be7 and ...O-O. Like the King's Indian without the fianchetto. Black holds e5 and later plays ...c6, ...a6 and ...b5 or ...exd4. The key point: the e5-pawn needs support from ...Nbd7 before White can trade queens and win it.",
ideas:["Hold e5 with ...d6, ...Nbd7 and ...c6.","Castle and expand with ...a6 + ...b5.","...exd4 only when it frees your pieces."],
remember:["Vs dxe5 dxe5 Qxd8+, the endgame is fine: recapture with the king and keep e5 defended.","Play ...Nbd7 before ...Be7 or ...Bg4, so that e5 is protected after a queen trade.","Vs d5, play ...Nc5 and ...a5."],
risks:["Cramped if you don't break.","Less active than the King's Indian."],
mates:["Rarely mated.","Watch Bxf7+ ideas if Black neglects f7."],
lines:[
["Main line","d4 Nf6 c4 d6 {The Old Indian: prepare ...e5.} Nc3 e5 {Fight for the center.} Nf3 Nbd7 {Support e5 so it survives dxe5.} e4 Be7 {Develop modestly.} Be2 O-O O-O c6 {Support d5 and give the queen c7.} Re1 a6 Bf1 b5 {Black gains queenside space.}"],
["vs 4.dxe5","d4 Nf6 c4 d6 Nc3 e5 dxe5 dxe5 Qxd8+ {White trades queens, hoping your king is uncomfortable.} Kxd8 {Recapture with the king: it is safe without queens.} Nf3 Nbd7 {Protect e5.} g3 c6 Bg2 Ke7 {The king is safe in the queenless middlegame.}"],
["vs 4.d5","d4 Nf6 c4 d6 Nc3 e5 d5 {White closes the center.} Be7 e4 O-O Nf3 Nbd7 Be2 Nc5 {The knight hits e4.} Qc2 a5 {Fix the c5 outpost: the knight can never be chased by b4.}"],
["vs 3.Nf3 Bg4","d4 Nf6 c4 d6 Nf3 Bg4 {Pin the knight before playing ...e5.} Nc3 Nbd7 e4 e5 Be2 Be7 {Solid and flexible.}"]
],
traps:[],
mistakes:[
{n:"...Bg4? before ...Nbd7",p:"d4 Nf6 c4 d6 Nc3 e5 Nf3 Bg4?",bad:"Bg4",good:["Nbd7","exd4"],why:"Your e5-pawn is only protected by d6. After dxe5 dxe5 and the queen trade, nothing guards e5 and the f3-knight takes it.",bite:"dxe5 dxe5 Qxd8+ Kxd8 Nxe5 {White wins a pawn, and the e5-knight also hits your g4-bishop and f7.}",kid:"Count the guards on your center pawn first."},
{n:"...Nc6 runs into d5",p:"d4 Nf6 c4 d6 Nc3 e5 Nf3 Nc6?",bad:"Nc6",good:["Nbd7","exd4"],why:"The knight in front of the c-pawn gets kicked by d5 and has to go back home. White gains a lot of space with tempo.",bite:"d5 Ne7 e4 {The knight was kicked to e7 where it blocks your bishop, and White has a big center for free.}",kid:"A knight in front of a pawn gets chased."}
]
},
{
id:"leningrad", name:"Dutch Defense: Leningrad", eco:"A86–A89", side:"b", fam:"d4", lvl:"Advanced",
tag:"...f5 + ...g6: King's Indian ideas with an extra punch on e4.",
summary:"Black combines the Dutch ...f5 with a kingside fianchetto. The g7-bishop and the f5-pawn control e4 and e5, and Black often plays ...d6, ...Qe8, ...e5 or ...c6 + ...Qa5. Dynamic and unbalanced; the price is a slightly loose king.",
ideas:["...f5 + ...g6 + ...Bg7: control e4 and e5.","...d6 then ...Qe8 (or ...Nc6) to prepare ...e5.","Kingside attack with ...Qh5, ...Ng4 and ...f4."],
remember:["Prepare ...e5 with ...Nc6 or ...Qe8 so the pawn isn't lost after dxe5 dxe5 Qxd8.","Vs 2.Bg5, don't go pawn-crazy with ...h6, ...g5, ...h5: the e8-h5 diagonal opens.","Vs 2.e4 (Staunton Gambit), take the pawn and develop with ...Nf6 and ...Nc6."],
risks:["The e6 square and the a2-g8 diagonal are weak.","Early ...h6 + ...g5 can lead to mate."],
mates:["Qxh5+ and Bg6# in the Bg5 trap.","Watch Qb3 + c5 pressure on the a2-g8 diagonal."],
lines:[
["Main line: 7...Qe8","d4 f5 {The Dutch: grab e4.} g3 Nf6 Bg2 g6 {The Leningrad fianchetto.} Nf3 Bg7 {The bishop eyes the long diagonal.} O-O O-O c4 d6 {Support e5.} Nc3 Qe8 {Prepare ...e5 and ...Qh5.} d5 {White grabs space and stops ...e5 breaking freely.} a5 {Secure c5 for a knight (...Na6-c5).}"],
["vs 2.Bg5","d4 f5 Bg5 {White hits e7 and stops the easy ...Nf6 setup.} g6 {Calm: no weakening ...h6.} e3 Bg7 c3 Nf6 Nd2 O-O Ngf3 d6 {Calm development; avoid ...h6 + ...g5 weaknesses.}"],
["vs 2.Nc3","d4 f5 Nc3 Nf6 Bg5 {White plans e4.} e6 {Solid: hold d5 and free the bishop.} e4 fxe4 Nxe4 Be7 Bxf6 Bxf6 Nf3 O-O {Solid, and Black has the bishop pair.}"],
["vs 2.e4: Staunton Gambit","d4 f5 e4 {White gambits to open lines.} fxe4 {Take it.} Nc3 Nf6 Bg5 Nc6 {Develop and hit d4.} d5 Ne5 {Centralize the knight.} Qd4 Nf7 {Defend and protect the f6-knight indirectly.} Bxf6 exf6 Nxe4 {Material is level and Black has the bishop pair: equal.}"]
],
traps:[
{n:"Bg5 + Qxh5+ and Bg6#",t:"avoid",d:"After 2.Bg5, the greedy ...h6, ...g5, ...f4, ...h5 and ...Rh6 lose to a queen sac and mate.",p:"d4 f5 Bg5 h6 Bh4 g5 Bg3 f4 e3 h5 Bd3 Rh6? Qxh5+ Rxh5 Bg6# {Mate: the e8-h5 diagonal is wide open.}"}
],
mistakes:[
{n:"...Rh6 in the Bg5 lines",p:"d4 f5 Bg5 h6 Bh4 g5 Bg3 f4 e3 h5 Bd3 Rh6?",bad:"Rh6",good:["fxg3","d6","Nc6"],why:"Black's king is on an open diagonal. Qxh5+ drags the rook away and Bg6 is mate.",bite:"Qxh5+ Rxh5 Bg6# {Checkmate.}",kid:"Keep your king safe before chasing pieces."},
{n:"...e5 before it's prepared",p:"d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 e5?!",bad:"e5",good:["Qe8","Nc6","c6"],why:"The e5-pawn has only the d6-pawn behind it. After dxe5 dxe5 the queens come off and the f3-knight takes e5.",bite:"dxe5 dxe5 Qxd8 Rxd8 Nxe5 {White wins the e5-pawn.}",kid:"Prepare your pawn push with pieces first."}
]
},
{
id:"dutchstonewall", name:"Dutch Defense: Stonewall", eco:"A90–A95", side:"b", fam:"d4", lvl:"Intermediate",
tag:"...f5, ...e6, ...d5, ...c6: a pawn fortress with an e4 outpost.",
summary:"Black builds a pawn wall on c6, d5, e6 and f5, plants a knight on e4 and attacks on the kingside. The weaknesses are the e5 square and the light-squared bishop locked behind its own pawns, so Black often reroutes it via d7-e8-h5, or plays ...b6 and ...Ba6.",
ideas:["Knight to e4, supported by d5 and f5.","Kingside attack with ...Qe8-h5 and ...g5.","Bad bishop routes: ...Bd7-e8-h5, or ...b6 + ...Ba6 to trade it."],
remember:["Don't let White trade your good dark-squared bishop cheaply with Bf4 or Ba3.","Watch White's Ne5 and the e5 hole.","Keep the wall: avoid ...e5 or ...dxc4 unless you've calculated it."],
risks:["The e5 square and the c8-bishop.","Ba3 trades your good bishop."],
mates:["Black's attack: ...Qh5, ...g5-g4.","Watch Qb3 and Bxe6 hits on the a2-g8 diagonal."],
lines:[
["Main line","d4 f5 {The Dutch: grab e4.} c4 Nf6 g3 e6 Bg2 d5 {The Stonewall wall is built.} Nf3 c6 {Complete the wall; now d5 can't be undermined by c4xd5.} O-O Bd6 {The good bishop eyes h2.} b3 Qe7 {Stop Ba3, which would trade your good bishop.} Ne5 O-O {Black plans ...b6 and ...Bb7 or ...Nbd7, then ...Ne4 and a kingside attack.}"],
["vs Bf4 trade","d4 f5 c4 Nf6 g3 e6 Bg2 d5 Nf3 c6 O-O Bd6 Bf4 {White offers to trade your good bishop.} Bxf4 {Take: it damages White's pawns.} gxf4 O-O e3 Ne4 {The knight lands on e4; White's structure is damaged.}"],
["vs 2.Nf3 order","d4 f5 Nf3 Nf6 g3 e6 Bg2 d5 O-O Bd6 c4 c6 b3 Qe7 {Again: stop Ba3.} Bb2 O-O {Same Stonewall plans: ...b6, ...Bb7, ...Ne4.}"],
["vs 2.e4: Staunton Gambit","d4 f5 e4 {White gambits.} fxe4 Nc3 Nf6 Bg5 e6 {Solid: open the bishop and keep the pawn for now.} Nxe4 Be7 Bxf6 Bxf6 Nf3 O-O {Solid, and Black has the bishop pair.}"]
],
traps:[],
mistakes:[
{n:"...e5 breaking your own wall",p:"d4 f5 c4 Nf6 g3 e6 Bg2 d5 Nf3 c6 O-O Bd6 b3 e5?",bad:"e5",good:["Qe7","O-O","Nbd7"],why:"The e5-pawn is only defended by the d6-bishop. White takes, and when the bishop recaptures, the f3-knight takes it.",bite:"dxe5 Bxe5 Nxe5 {Black lost a bishop for a pawn.}",kid:"Don't break your own wall."},
{n:"...dxc4 gives up your strong points",p:"d4 f5 c4 Nf6 g3 e6 Bg2 d5 Nf3 c6 O-O Bd6 b3 Qe7 Ne5 O-O Bb2 dxc4?!",bad:"dxc4",good:["b6","Nbd7","Ne4"],why:"Without the d5-pawn, e4 is no longer a safe outpost. White's knight takes on c4 and trades off your good bishop.",bite:"Nxc4 Rd8 Nxd6 Qxd6 {Your good bishop is gone and White's b2-bishop now rules the dark squares and e5.}",kid:"Keep the pawn that guards your best square."}
]
},
{
id:"staunton", name:"Staunton Gambit", eco:"A82–A83", side:"w", fam:"d4", lvl:"Intermediate",
tag:"2.e4!? vs the Dutch: hit back immediately.",
summary:"Against 1...f5, White plays 2.e4, offering a pawn to open lines before Black's king is safe. White usually regains the pawn with Nc3, Bg5 and Nxe4 (or f3), getting active pieces and pressure on Black's weakened kingside, where the missing f-pawn leaves the e8-h5 diagonal open.",
ideas:["Nc3 + Bg5 pressure on the f6-knight, the defender of e4.","Regain e4 with Nxe4 or f3 + Nxf3.","Attack the weakened e8-h5 diagonal with Qh5+."],
remember:["Don't take back on e4 before the f6-knight is pinned or traded.","Vs ...g6, f3 is strong: White gets open lines.","Qh5+ ideas whenever the f7 square is empty and the h5-e8 diagonal is open."],
risks:["If you don't regain the pawn, you're just down a pawn.","Recapturing with gxf3 damages your king."],
mates:["Qh5+ when Black's f-pawn is gone.","Bxf6 + Qh5+ ideas."],
lines:[
["Main line: 4...Nc6","d4 f5 e4 {The gambit: hit f5 immediately.} fxe4 Nc3 {Attack e4.} Nf6 {Defend it.} Bg5 {Pressure the defender of e4.} Nc6 {Black develops and eyes d4.} d5 {Kick the knight.} Ne5 Qd4 {Attack e5 and e4 together.} Nf7 Bxf6 {Remove the defender of e4.} exf6 Nxe4 {White regains the pawn. Material is level and Black's kingside pawns are loose.}"],
["vs 4...g6","d4 f5 e4 fxe4 Nc3 Nf6 Bg5 g6 {Black fianchettoes to protect his king.} f3 {Open lines: give a second pawn if needed.} exf3 Nxf3 {Develop with a recapture.} Bg7 Bd3 {Aim at g6.} O-O O-O d6 Qe1 {The queen heads to h4; then Bh6 trades Black's best defender.}"],
["vs 4...e6","d4 f5 e4 fxe4 Nc3 Nf6 Bg5 e6 {Solid.} Nxe4 {Now taking is safe: since ...e6 the f6-knight is pinned to the queen, so ...Nxe4?? would allow Bxd8.} Be7 Bxf6 Bxf6 Nf3 O-O Bd3 {White has the pawn back and easy development.}"],
["vs 3...d5?!","d4 f5 e4 fxe4 Nc3 d5 {Black holds e4 with a pawn, but f7 is empty.} Qh5+ {Exploit the open diagonal.} g6 Qxd5 {Grab the d5-pawn.} Qxd5 Nxd5 {White regains the pawn and the knight already hits c7.}"]
],
traps:[
{n:"4...d5? Bxf6 and Qh5+",t:"win",d:"If Black supports e4 with ...d5, the d5-pawn loses its friend after the trade on f6, and Qh5+ forks king and pawn.",p:"d4 f5 e4 fxe4 Nc3 Nf6 Bg5 d5? {Looks solid.} *Bxf6 {Remove the knight.} exf6 *Qh5+ {Check down the open diagonal.} g6 Qxd5 {White wins the pawn back with a big lead: Black's pawns are a mess.}"}
],
mistakes:[
{n:"Nxe4 too soon",p:"d4 f5 e4 fxe4 Nc3 Nf6 Nxe4?",bad:"Nxe4",good:["Bg5","f3"],why:"The e4-pawn is defended by the f6-knight. Without Bg5 first, you just give a knight for a pawn.",bite:"Nxe4 Qh5+ g6 Qe5 Nf6 {White's attack is over and Black is a piece up.}",kid:"Pin or chase the defender before taking."},
{n:"gxf3 instead of Nxf3",p:"d4 f5 e4 fxe4 Nc3 Nf6 Bg5 g6 f3 exf3 gxf3?!",bad:"gxf3",good:["Nxf3","Qxf3"],why:"Recapturing with the g-pawn ruins your king's shelter and takes the f3 square from your knight.",bite:"Bg7 Qd2 d5 {Black is solid and a pawn up, and your king has no safe home.}",kid:"Take back with a piece. Keep your king's pawns home."}
]
},
{
id:"fourpawns", name:"King's Indian: Four Pawns Attack", eco:"E76–E79", side:"w", fam:"d4", lvl:"Advanced",
tag:"c4, d4, e4, f4: the biggest possible center.",
summary:"White builds a huge pawn center with c4, d4, e4 and f4, aiming to push e5 and cramp Black. Black hits back with ...c5 and ...e6 or ...e5. Very sharp: if the center holds, White is winning. If it collapses, Black is. Every move must keep an eye on e4.",
ideas:["Space and an e5 push to kick the f6-knight.","Nf3, Be2, O-O, then e5 at the right moment.","Vs ...c5, d5 grabs more space."],
remember:["Develop before pushing: the pawns need piece support.","Your e4-pawn is the most attacked pawn on the board. Before every move, check that it's still defended.","After ...exd5, recapture (cxd5 or exd5) before you castle."],
risks:["Overextension: the pawns can become targets.","Your king can get exposed on the a7-g1 diagonal."],
mates:["e5 + f5 attacks.","Watch ...Qb6 and ...Ng4 tricks on g1 and f2."],
lines:[
["Main line: 6...c5 7.d5","d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 {The Four Pawns Attack.} O-O Nf3 {Develop and support e5.} c5 {Black strikes at d4.} d5 {Grab space.} e6 Be2 exd5 cxd5 {Recapture first: keep the big center.} Bg4 O-O Nbd7 {Sharp: White's center vs Black's piece play.}"],
["vs 6...Na6","d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 Na6 {Black prepares ...e5 and ...Nc5.} Be2 e5 fxe5 dxe5 d5 {Grab space; the e5-pawn blocks Black's bishop.} Nc5 Qc2 {Protect e4.} a5 {Balanced: Black has a strong knight on c5.}"],
["vs 5...c5 early","d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 c5 {Black hits d4 before castling.} d5 {Gain space.} O-O Nf3 e6 Be2 exd5 exd5 {Benoni-style: White has space and a safe d5-pawn.}"]
],
traps:[],
mistakes:[
{n:"Castling while e4 hangs",p:"d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5 d5 e6 Be2 exd5 O-O?",bad:"O-O",good:["cxd5","exd5","e5"],why:"Black's d5-pawn attacks e4. Castling ignores it, and Black wins a clean central pawn.",bite:"dxe4 Ne1 Nc6 {Black is a pawn up and your big center is gone.}",kid:"Take back first. Castle after!"},
{n:"Nd5? abandons e4",p:"d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nd5?",bad:"Nd5",good:["f4","Nf3","Be2"],why:"The c3-knight was the only defender of e4. Jumping to d5 attacks nothing important and the e4-pawn falls.",bite:"Nxe4 Bd3 Nf6 Nxf6+ Bxf6 {Black is a clean pawn up.}",kid:"Your knight was guarding a pawn. When it leaves, the pawn is lost."}
]
},
{
id:"ragozin", name:"Ragozin Defense", eco:"D38–D39", side:"b", fam:"d4", lvl:"Advanced",
tag:"QGD with ...Bb4: Nimzo ideas vs the Queen's Gambit.",
summary:"Black combines the Queen's Gambit Declined with a Nimzo-style ...Bb4, pinning the c3-knight. Black gets active piece play and can choose between solid lines and sharp ones with ...dxc4. The bishop on b4 is often loose, so Qa4+ forks are the key tactic to watch.",
ideas:["...Bb4 pins Nc3 and pressures e4.","...h6 + ...Qxf6 to get the bishop pair.","...c5 break, or ...dxc4 and ...b5 in sharper lines."],
remember:["Watch Qa4+: it checks and attacks your b4-bishop. Block with ...Nc6, which also protects b4.","Once White plays Bg5, your f6-knight is pinned to the queen. Don't move it!","Castle early."],
risks:["The b4-bishop can become loose.","Theory-heavy."],
mates:["Rarely mated.","Watch Qa4+ tricks against the b4-bishop."],
lines:[
["Main line: 5.cxd5","d4 d5 c4 e6 Nc3 Nf6 Nf3 Bb4 {The Ragozin pin.} cxd5 exd5 {Recapture; the c8-bishop is free.} Bg5 h6 {Ask the bishop at once.} Bxf6 Qxf6 {Black gets the bishop pair.} Qa4+ {Check and attack b4.} Nc6 {Block AND defend the b4-bishop.} e3 O-O Be2 Be6 O-O a6 {Solid; Black has the bishop pair.}"],
["vs 5.Qa4+","d4 d5 c4 e6 Nc3 Nf6 Nf3 Bb4 Qa4+ {The early check.} Nc6 {Block and protect b4.} e3 O-O Bd2 a6 {Black is fine: ...dxc4 and ...b5 are coming with tempo on the queen.}"],
["vs 5.e3","d4 d5 c4 e6 Nc3 Nf6 Nf3 Bb4 e3 O-O Bd3 c5 {Hit d4.} O-O dxc4 Bxc4 Nbd7 {Nimzo-style position with free piece play.}"]
],
traps:[],
mistakes:[
{n:"...c6? vs Qa4+",p:"d4 d5 c4 e6 Nc3 Nf6 Nf3 Bb4 Qa4+ c6?",bad:"c6",good:["Nc6"],why:"The pawn blocks the check but doesn't protect your bishop on b4. The queen just takes it.",bite:"Qxb4 {White wins a whole bishop.}",kid:"Block the check. Then make sure nothing else hangs."},
{n:"...Ne4? breaks the pin",p:"d4 d5 c4 e6 Nc3 Nf6 Nf3 Bb4 cxd5 exd5 Bg5 Ne4?",bad:"Ne4",good:["h6","O-O","Nbd7"],why:"Your f6-knight was pinned: behind it, the bishop on g5 sees all the way to your queen on d8. When the knight jumps, the bishop takes the queen.",bite:"Bxd8 Nxc3 Qb3 {White has won the queen and his own pieces are safe.}",kid:"A pinned piece must stay put. Or the queen falls!"}
]
},
{
id:"exchslav", name:"Slav: Exchange Variation", eco:"D10–D14", side:"w", fam:"d4", lvl:"Beginner",
tag:"3.cxd5: symmetrical, safe, with a small White edge.",
summary:"White trades on d5 and develops with Nc3, Bf4, e3 and Nf3. The position is symmetrical, but White moves first and often gets pressure with Qb3 and Bb5 on b7 and c6, or Nb5 toward c7. Great for players who want a solid, low-risk game with chances against careless replies.",
ideas:["Bf4 + Rc1 on the open c-file.","Qb3 + Bb5 pressure b7 and c6.","Nb5 hits c7 when Black's queen or bishop leaves it."],
remember:["Watch ...Qb6 hitting b2: Qb3 is the usual answer.","Develop before attacking; don't push e4 until it's protected.","When the queens come off, Nb5 eyes c7 and d6."],
risks:["Drawish if you're passive.","Symmetry means Black can copy your plans."],
mates:["Rarely mated.","Watch Nc7+ forks and Qxb7 raids."],
lines:[
["Main line","d4 d5 c4 c6 cxd5 {The Exchange.} cxd5 Nc3 Nf6 Bf4 {Develop actively; the bishop eyes c7 and b8.} Nc6 e3 Bf5 Nf3 e6 Qb3 {Pressure on b7.} Bb4 {Black counterattacks c3.} Bb5 {Pin the c6-knight and add pressure.} O-O {Balanced, with a small White edge.}"],
["vs 5...Bf5","d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Bf4 Bf5 {Black copies you.} e3 e6 Qb3 {Hit b7.} Qb6 Qxb6 axb6 {Now b6 and b7 are doubled.} Nb5 {Hit c7 with the knight.} Na6 {Black has to cover c7.} Nf3 {Endgame edge: Black's pawns are doubled and his pieces passive.}"],
["vs 6...e6 (quiet)","d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Bf4 e6 {Solid, but the c8-bishop stays inside.} e3 Bd6 {Black offers a bishop trade.} Bxd6 Qxd6 Nf3 O-O Bd3 {Develop naturally. White has the easier game: the c-file and Black's passive c8-bishop.}"]
],
traps:[
{n:"...Nc6? and Nc7+",t:"win",d:"In the queenless line, the knight on b5 eyes c7. If Black develops naturally with ...Nc6, Nc7+ forks the king and the a8-rook.",p:"d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Bf4 Bf5 e3 e6 Qb3 Qb6 Qxb6 axb6 Nb5 Nc6? {Natural, but c7 is now defended by nobody.} *Nc7+ {Fork: king and rook.} Kd7 Nxa8 {White wins the exchange.}"}
],
mistakes:[
{n:"e4? before it's protected",p:"d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Bf4 Nc6 e3 Bf5 Nf3 e6 e4?",bad:"e4",good:["Qb3","Bb5","Be2"],why:"e4 is attacked by d5, the f6-knight and the f5-bishop, but only defended by the c3-knight. You just lose a pawn.",bite:"Nxe4 Bb5 Nxc3 Bxc6+ bxc6 bxc3 {Black is a clean pawn up.}",kid:"Count attackers and defenders before you push a pawn."},
{n:"...Bd6? leaves b7 for the queen",p:"d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Bf4 Nc6 e3 Bf5 Nf3 e6 Qb3 Bd6?",bad:"Bd6",good:["Bb4","Qd7","Rb8"],why:"This one is Black's mistake. Your queen on b3 already hits b7, and ...Bd6 does nothing to stop it. Grab the pawn and then the c6-knight.",bite:"Qxb7 O-O Qxc6 Bxf4 exf4 {White is a whole piece up.}",kid:"The b7 pawn was unguarded. Take it, then look for more!"}
]
},
{
id:"larsen", name:"Larsen's Opening (1.b3)", eco:"A01", side:"w", fam:"flank", lvl:"Beginner",
tag:"1.b3: fianchetto first, fight the center later.",
summary:"White fianchettoes the queen's bishop on b2 to control e5 and the long diagonal, then decides on e3, c4 or f4. Flexible and easy to learn, with few forcing lines. The bishop on b2 is the star: keep the long diagonal open and aim it at Black's king and the e5-pawn.",
ideas:["Bb2 controls e5 and the long a1-h8 diagonal.","e3 + Bb5 pressure the c6-knight, the defender of e5.","Flexible center: c4, e3, d3 or f4, chosen after Black commits."],
remember:["Watch ...e5-e4 cramping your knight on f3.","Don't weaken your king with f4 too early: ...exf4 and ...Qh4+ come fast.","If Black plays ...a6 against your Bb5, decide at once: take on c6 or retreat to e2, not a4, where ...b5 traps it."],
risks:["Black can grab the center.","Slow: you must use your development lead before Black catches up."],
mates:["Bxg7 tricks on the long diagonal.","Watch ...Qh4+ if you push f4."],
lines:[
["Main line vs ...e5","b3 {Larsen's: fianchetto first.} e5 {Black takes the center.} Bb2 {Hit e5 right away.} Nc6 {Defend e5.} e3 {Open the f1-bishop.} Nf6 Bb5 {Pressure the defender of e5.} Bd6 {Black defends e5 again.} Na3 {Heading for c4 to hit the d6-bishop.} a6 Bxc6 {Take now: the bishop has no good retreat square.} dxc6 Nc4 {Hit the d6-bishop and e5.}"],
["vs 1...d5","b3 d5 Bb2 Nf6 e3 {Solid: open the bishop and keep options.} e6 Nf3 Be7 c4 {Hit the center from the side.} O-O Be2 c5 O-O Nc6 cxd5 exd5 d4 {Balanced: Black's d5-pawn may become a target.}"],
["vs 1...Nf6","b3 Nf6 Bb2 g6 {Black fianchettoes too.} g3 {Double fianchetto: both bishops on the long diagonals.} Bg7 Bg2 O-O Nf3 d6 O-O e5 d3 {Double fianchetto: solid, and the b2-bishop eyes e5.}"]
],
traps:[],
mistakes:[
{n:"Ba4? and ...b5 traps it",p:"b3 e5 Bb2 Nc6 e3 Nf6 Bb5 Bd6 Na3 a6 Ba4?",bad:"Ba4",good:["Bxc6","Be2"],why:"On a4 the bishop has no way back. ...b5 attacks it, and taking on b5 with the knight just gives two pawns for a piece.",bite:"b5 Nxb5 axb5 Bxb5 {White has only two pawns for the bishop.}",kid:"Keep your bishop away from pawn traps."},
{n:"Nxe5? grabbing a guarded pawn",p:"b3 Nf6 Bb2 g6 g3 Bg7 Bg2 O-O Nf3 d6 O-O e5 Nxe5?",bad:"Nxe5",good:["d3","c4","d4"],why:"The e5-pawn is defended by the d6-pawn. You give a knight for one pawn.",bite:"dxe5 Bxe5 {Black is a knight for a pawn up.}",kid:"Check who guards a pawn before you take it."},
{n:"f4 too early",p:"b3 e5 Bb2 Nc6 f4?!",bad:"f4",good:["e3","c4","Nf3"],why:"f4 opens the e1-h4 diagonal next to your king. If you then grab on g7, ...Qh4+ wins.",bite:"exf4 Bxg7 Qh4+ g3 fxg3 {Your king is in big trouble.}",kid:"Don't open the door next to your king."}
]
},
{
id:"polish", name:"Polish Opening (1.b4)", eco:"A00", side:"w", fam:"flank", lvl:"Beginner",
tag:"1.b4: the Sokolsky, a quirky space grab.",
summary:"White pushes the b-pawn two squares and fianchettoes the queen's bishop. Often the b4-pawn is offered to deflect Black's bishop while White's b2-bishop takes e5. Unusual and surprising, but objectively less ambitious, so play it for fun and surprise value.",
ideas:["Bb2 + the long diagonal.","b5 gains queenside space and kicks a knight on c6.","Bxe5 if Black takes on b4."],
remember:["Watch the loose b4-pawn: keep a3 or the bishop ready to cover it.","Don't push e4 while Black's ...d5 pawn and pieces can take it.","Develop before pushing more pawns."],
risks:["The b4-pawn can be a target.","Black gets an easy center."],
mates:["Bxg7 tricks.","Watch ...Qh4 ideas."],
lines:[
["Main line vs ...e5","b4 {The Polish.} e5 {Black takes the center and attacks b4 with the bishop.} Bb2 {Hit e5.} Bxb4 {Black grabs the pawn.} Bxe5 {Trade b4 for e5: now you have a central pawn advantage.} Nf6 c4 {Grab space and stop ...d5.} O-O Nf3 d5 e3 {Balanced: White has two central pawns for one.}"],
["vs 1...d5","b4 d5 Bb2 {Long diagonal.} Nf6 e3 e6 a3 {Support b4.} c5 b5 {Gain space; the pawn is safe now.} Nbd7 Nf3 Bd6 c4 {Queenside space.}"],
["vs 1...e6","b4 e6 Bb2 Nf6 a3 {Protect b4 from ...Bxb4.} d5 e3 Be7 Nf3 O-O c4 {Flexible.}"]
],
traps:[],
mistakes:[
{n:"e4? into ...dxe4",p:"b4 d5 Bb2 Nf6 e3 e6 a3 c5 b5 Nbd7 Nf3 Bd6 e4?",bad:"e4",good:["c4","Be2","d3"],why:"e4 is attacked by the d5-pawn and nothing protects it. After ...dxe4 the pawn also hits your f3-knight.",bite:"dxe4 Ng5 h6 {The knight is kicked again and Black is a clean pawn up.}",kid:"Don't push a pawn where it gets taken."},
{n:"a4? leaves b4 hanging",p:"b4 e6 Bb2 Nf6 a3 d5 e3 Be7 a4?",bad:"a4",good:["Nf3","c4"],why:"Your a3-pawn was the only guard of b4. Pushing it on lets the e7-bishop take a free pawn.",bite:"Bxb4 {Black is a pawn up for nothing.}",kid:"Your a-pawn was guarding b4. When it moved, b4 was lost."}
]
},
{
id:"hippo", name:"Hippopotamus Defense", eco:"B00, A40", side:"b", fam:"e4", lvl:"Intermediate",
tag:"...g6, ...b6, ...d6, ...e6: a coiled spring.",
summary:"Black sets up small pawns on the sixth rank, fianchettoes both bishops and waits. The setup is solid, flexible and hard to break into, with breaks like ...c5, ...e5 or ...f5 later. It gives White a lot of space, so Black must time the break well and keep the king safe.",
ideas:["Double fianchetto with ...g6 and ...b6.","Small pawns on the sixth rank: e5, d5 and c5 are covered.","Break with ...c5, ...e5 or ...f5 once White commits."],
remember:["Watch Bh6 trading your g7-bishop: keep it or castle long.","Don't castle short into a pawn storm when White has castled queenside.","Don't open the center while White is better developed: a queen trade on d8 leaves your king stuck."],
risks:["Passive.","White gets a big center."],
mates:["Bh6 + h4-h5 attack.","Watch Bxe6 sacrifices."],
lines:[
["Main line vs 1.e4","e4 g6 {The Hippo starts with a fianchetto.} d4 Bg7 Nc3 d6 {Cover e5.} Be3 e6 {Cover d5 and f5.} Qd2 Ne7 {The knight goes to e7, not f6, so the g7-bishop stays open.} Nf3 Nd7 Bd3 b6 {The second fianchetto.} O-O Bb7 {Coiled spring: ...c5 or ...e5 next.}"],
["vs 1.d4","d4 g6 c4 Bg7 Nc3 d6 e4 e6 {Same setup against anything.} Nf3 Ne7 Be2 Nd7 O-O b6 {Coiled spring: ...Bb7, ...h6 and ...g5 or ...c5.}"],
["vs f4","e4 g6 d4 Bg7 Nc3 d6 f4 {White grabs more space.} e6 Nf3 Ne7 Bd3 {White aims for f5 or e5.} Nd7 O-O {Black keeps the setup: ...b6, ...Bb7 and ...c5 next.}"]
],
traps:[],
mistakes:[
{n:"Castling into the storm",p:"e4 g6 d4 Bg7 Nc3 d6 Be3 e6 Qd2 Ne7 O-O-O O-O?!",bad:"O-O",good:["h6","Nd7","a6"],why:"White castled the other way, so his pawns can rush at your king. h4-h5 opens the h-file and Bh6 trades your best defender.",bite:"h4 h5 g4 hxg4 h5 {The h-file opens and White's attack crashes through.}",kid:"Don't castle into a pawn storm."},
{n:"...e5? vs f4 opens lines",p:"e4 g6 d4 Bg7 Nc3 d6 f4 e6 Nf3 e5?",bad:"e5",good:["Ne7","Nd7","c5"],why:"After dxe5 dxe5 the queens come off and your king loses castling, while White's f3-knight grabs the e5-pawn.",bite:"dxe5 dxe5 Qxd8+ Kxd8 Nxe5 {White is a pawn up and your king is stuck in the center.}",kid:"More enemy pieces out? Don't open the board."},
{n:"...c5? before you're ready",p:"e4 g6 d4 Bg7 Nc3 d6 Be3 e6 Qd2 c5?",bad:"c5",good:["Ne7","Nd7","a6"],why:"After dxc5 dxc5 Qxd8+ Kxd8 your king has lost castling and O-O-O comes with check. Your c5-pawn is weak too.",bite:"dxc5 dxc5 Qxd8+ Kxd8 O-O-O+ {White develops with check and Black's king is a target.}",kid:"Don't let your king get stuck in the middle."}
]
},
{
id:"symenglish", name:"Symmetrical English", eco:"A30–A39", side:"w", fam:"flank", lvl:"Intermediate",
tag:"1.c4 c5: mirror image, with White moving first.",
summary:"Both sides fianchetto and fight for d4 and d5. White uses the extra tempo for d4 at the right moment, or a Botvinnik setup with e4. Positional and flexible; the long a1-h8 and h1-a8 diagonals decide most fights.",
ideas:["Fianchetto with g3 + Bg2: the bishop rakes the long diagonal to b7 and a8.","d4 break at the right moment, after castling.","Long-diagonal pressure on b7 once the c6-knight is traded."],
remember:["Don't play d4 before Nf3: ...cxd4 hits your c3-knight.","After d4 cxd4, recapture with the knight, not the queen: ...Nxd4 is waiting.","Use the long diagonal."],
risks:["Symmetry can be drawish.","Black can copy your plans."],
mates:["Rarely mated.","Watch Bxa8 tricks once b7 moves."],
lines:[
["Main line","c4 c5 {Symmetrical.} Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 Nf6 O-O O-O d4 {The break, now well prepared.} cxd4 Nxd4 {Recapture with the knight.} Nxd4 Qxd4 d6 Qd3 {Step back: the queen eyes b5 and the d-file.} a6 {Balanced.}"],
["vs 2...Nf6","c4 c5 Nc3 Nf6 Nf3 d5 {Black strikes at once.} cxd5 Nxd5 g3 Nc6 Bg2 Nc7 {Black guards b5 and e6.} O-O e5 d3 Be7 {A Maroczy-style setup for Black; White plays Nd2-c4 and f4.}"],
["vs Botvinnik ...e5","c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 e5 {The Botvinnik setup: Black clamps d4.} O-O Nge7 d3 O-O a3 d6 Rb1 {Prepare b4.} a5 {Queenside expansion with b4 next.}"]
],
traps:[
{n:"...b6? and Bxa8",t:"win",d:"After the knights are traded on d4, your g2-bishop sees all the way to b7. If Black pushes ...b6 to fianchetto, the a8-rook falls.",p:"c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 Nf6 O-O O-O d4 cxd4 Nxd4 Nxd4 Qxd4 b6? {Natural, but now the long diagonal is open.} *Bxa8 {The bishop takes the rook from the other side of the board.}"}
],
mistakes:[
{n:"d4 too early",p:"c4 c5 Nc3 Nc6 d4?!",bad:"d4",good:["g3","Nf3","e3"],why:"After ...cxd4 your c3-knight is attacked and must move, so you can't recapture well. Black keeps the extra pawn.",bite:"cxd4 Nd5 e6 Nf4 Nf6 {Black is a pawn up.}",kid:"Prepare your pawn push."},
{n:"Qxd4?? recapturing with the queen",p:"c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 Nf6 O-O O-O d4 cxd4 Qxd4?",bad:"Qxd4",good:["Nxd4"],why:"The c6-knight attacks d4. Recapturing with the queen just puts her where the knight can take.",bite:"Nxd4 Nxd4 {Black has won your queen for a knight.}",kid:"Keep your queen away from enemy knights."}
]
},
{
id:"revsicilian", name:"English: Reversed Sicilian", eco:"A20–A29", side:"b", fam:"flank", lvl:"Intermediate",
tag:"1.c4 e5: play a Sicilian with colors reversed.",
summary:"Black answers 1.c4 with ...e5, getting a Sicilian-style position with colors reversed. Black aims for ...d5, ...Nf6, ...Nc6 and quick development. After ...d5 and ...Nxd5, the knight is attacked by White's Nc3 and the g2-bishop, so ...Nb6 is the usual retreat.",
ideas:["...e5 + ...d5 center.","...Nb6 after ...Nxd5.","...Bb4 pin on c3."],
remember:["After ...Nxd5 and Bg2, your d5-knight is attacked twice: move it (...Nb6) before you develop anything else.","Don't play ...d5 in the Four Knights line while the e5-pawn is only defended by the c6-knight.","Develop fast."],
risks:["White has a Sicilian with an extra tempo.","b7 and the long diagonal."],
mates:["Rarely mated.","Watch Qb3 tricks."],
lines:[
["Main line","c4 e5 {Reversed Sicilian.} Nc3 Nf6 g3 d5 {The Open Sicilian break, with colors reversed.} cxd5 Nxd5 Bg2 Nb6 {Retreat at once: the d5-knight was attacked twice.} Nf3 Nc6 O-O Be7 d3 O-O a3 Be6 b4 {Balanced: White expands, Black has a solid center.}"],
["vs 2.g3","c4 e5 g3 Nf6 Bg2 c6 {Prepare ...d5.} d4 exd4 Qxd4 d5 Nf3 Be7 O-O O-O cxd5 cxd5 Nc3 Nc6 Qa4 {Balanced.}"],
["vs Four Knights","c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bb4 {Pin the c3-knight.} Bg2 O-O O-O e4 {Gain space and kick the knight.} Ng5 Bxc3 bxc3 Re8 {Black gains space; e4 is solid.}"]
],
traps:[],
mistakes:[
{n:"...Nc6? leaves the d5-knight short",p:"c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nc6?",bad:"Nc6",good:["Nb6","Be6","Nxc3"],why:"Your d5-knight is attacked by the c3-knight and the g2-bishop but defended only by the queen. White wins it.",bite:"Bxd5 Nd4 d3 {White is a piece up.}",kid:"Count attackers and defenders. Two beat one!"},
{n:"...d5? drops e5",p:"c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bb4 Bg2 O-O O-O d5?",bad:"d5",good:["e4","Re8"],why:"After cxd5 Nxd5, the c6-knight is the only defender of e5. White takes e5 and the trades leave him a pawn up.",bite:"cxd5 Nxd5 Nxe5 Nxc3 bxc3 Nxe5 cxb4 {White won the e5-pawn.}",kid:"Before a pawn push, check what it guarded."}
]
},
{
id:"neogrunfeld", name:"Neo-Grünfeld Defense", eco:"D70–D79", side:"b", fam:"d4", lvl:"Advanced",
tag:"...g6 + ...d5 vs g3 or f3 setups.",
summary:"Black plays Grünfeld ideas when White avoids Nc3: ...g6, ...d5, ...Bg7 and ...Nb6. Black gives up the center for a moment, then hits d4 with ...c5, ...Nc6 or ...e5, with the g7-bishop leading the attack.",
ideas:["...Nb6 after ...Nxd5: the knight is safe there and eyes c4.","...c5 or ...e5 breaks.","Long-diagonal pressure on d4 from the g7-bishop."],
remember:["Vs 3.f3 and e4, your d5-knight must go to b6. On b4 it gets checked away and trapped by Qa4+ and d5.","Count attackers on d4 before grabbing it: White often has three defenders.","Hit d4 with pieces first, then pawns."],
risks:["White can build a big center.","Theory-heavy."],
mates:["Rarely mated.","Watch Qb3 + Bg2 pressure on b7 and f7."],
lines:[
["Main line vs g3","d4 Nf6 c4 g6 g3 d5 {Neo-Grünfeld: hit the center at once.} Bg2 Bg7 cxd5 Nxd5 {The knight recaptures centrally.} Nf3 O-O O-O Nb6 {Step back: on b6 the knight is safe and eyes c4.} Nc3 Nc6 {Pressure on d4.} e3 e5 {Strike!} d5 Na5 {The knight heads for c4.} e4 c6 {Balanced: Black chips at White's center.}"],
["vs 3.f3","d4 Nf6 c4 g6 f3 d5 {Hit the center before e4 locks it.} cxd5 Nxd5 e4 Nb6 {The only good square: from b6 the knight is safe.} Nc3 Bg7 Be3 O-O f4 Nc6 {Pressure on d4.} d5 Na5 {Sharp: White's center vs Black's pieces.}"],
["vs 3.Nf3 + g3","d4 Nf6 c4 g6 Nf3 Bg7 g3 d5 {The same idea after ...Bg7.} cxd5 Nxd5 Bg2 O-O O-O c5 {Hit d4 at once.}"]
],
traps:[],
mistakes:[
{n:"...Nb4? and the knight gets trapped",p:"d4 Nf6 c4 g6 f3 d5 cxd5 Nxd5 e4 Nb4?",bad:"Nb4",good:["Nb6"],why:"On b4 the knight looks active, but Qa4+ forces ...N8c6 and then d5 attacks the knight on c6. Your pieces trip over each other and one of them falls.",bite:"Qa4+ N8c6 d5 {The c6-knight is attacked and has nowhere good to go: White wins material.}",kid:"Put your knight where it won't get chased."},
{n:"...Nxd4? counting wrong",p:"d4 Nf6 c4 g6 g3 d5 Bg2 Bg7 cxd5 Nxd5 Nf3 O-O O-O Nb6 Nc3 Nc6 e3 Nxd4?",bad:"Nxd4",good:["e5","a5","Bg4"],why:"d4 is defended by the e3-pawn, the f3-knight and the queen. Black only has three attackers too, so the last capture is White's, and Black ends up a piece down.",bite:"Nxd4 c5 Nf3 {White is a piece up for a pawn.}",kid:"Count the attackers and the defenders. If they're equal, don't start taking."}
]
},
{
id:"zukertort", name:"Zukertort Opening", eco:"A04–A06", side:"w", fam:"flank", lvl:"Beginner",
tag:"Nf3, d4, e3, Bd3, b3: Colle-Zukertort setup.",
summary:"White builds with Nf3, d4, e3, Bd3, b3 and Bb2, then plays Ne5 and f4 for a kingside attack. Simple, solid and dangerous: the two bishops on d3 and b2 point straight at Black's castled king.",
ideas:["Ne5 + f4: a Stonewall-style clamp with the bishop on b2.","Bd3 + Bb2 aim at Black's king.","Greek gift ideas (Bxh7+) once the f6-knight is gone."],
remember:["Don't play e4 while your bishop on d3 and knight on f3 sit side by side: ...dxe4 forks them.","Watch ...Bf5 trading your Bd3.","Greek gift only when no knight can recapture on h7."],
risks:["Slow.","Black can equalize with ...Bf5."],
mates:["Bxh7+ ideas.","Rf3-h3 attacks."],
lines:[
["Main line","Nf3 {Flexible start.} d5 d4 Nf6 e3 {Zukertort setup.} e6 Bd3 {The bishop aims at h7.} c5 b3 {The second bishop will go to b2.} Nc6 O-O Bd6 Bb2 O-O Nbd2 {Support Ne5 and e4.} b6 Ne5 {The outpost.} Bb7 a3 Rc8 f4 {Kingside attack: Rf3-h3 and Qf3 next.}"],
["vs 3...Bf5","Nf3 d5 d4 Nf6 e3 Bf5 {Black develops the bishop before ...e6 to trade off yours.} Bd3 {Offer the trade.} e6 Bxf5 exf5 {Black's pawns are doubled.} Qd3 {Hit f5 and b5.} g6 b3 Nbd7 O-O c6 c4 {Pressure on the queenside and the weak light squares.}"],
["vs 3...g6","Nf3 d5 d4 Nf6 e3 g6 {Black fianchettoes, so the Bd3 attack is less useful.} b3 Bg7 Bb2 O-O Be2 {The bishop is better on e2 vs ...g6.} c5 O-O Nc6 c4 {Balanced.}"]
],
traps:[],
mistakes:[
{n:"e4? walks into a pawn fork",p:"Nf3 d5 d4 Nf6 e3 e6 Bd3 c5 e4?",bad:"e4",good:["b3","c3","O-O"],why:"After ...dxe4 the pawn attacks your d3-bishop and f3-knight at the same time. You lose a piece or a pawn.",bite:"dxe4 Bb5+ Bd7 Bxd7+ Qxd7 {The fork cost White a pawn and his good bishop.}",kid:"One pawn can fork two pieces side by side."},
{n:"Bxh7+ with the knight on f6",p:"Nf3 d5 d4 Nf6 e3 e6 Bd3 c5 b3 Nc6 O-O Bd6 Bb2 O-O Bxh7+?",bad:"Bxh7+",good:["Nbd2","c4","Ne5"],why:"The f6-knight recaptures on h7. There is no follow-up, so you are simply a bishop down.",bite:"Nxh7 Ng5 Nxg5 {You lose a bishop.}",kid:"Check who guards h7."}
]
},
{
id:"baltic", name:"Baltic Defense", eco:"D06", side:"b", fam:"d4", lvl:"Intermediate",
tag:"2...Bf5: develop the bishop before ...e6.",
summary:"Black meets the Queen's Gambit with ...Bf5, developing the light-squared bishop before ...e6 locks it in. The downside is b7, so Black must know the Qb3 lines and the cxd5 + Qa4+ trick.",
ideas:["...Bf5 before ...e6.","Quick development and active pieces.","...Nc6! defends b7 tactically against Qb3: Qxb7?? Nb4 threatens ...Nc2+."],
remember:["Vs Qb3, ...Nc6 (trap) or ...Qb6 to offer a queen trade.","Vs 3.cxd5 Bxb1 4.Qa4+, block with ...c6, not ...b5.","After Qb6 c5, trade queens on b3."],
risks:["b7 can be weak.","Less solid than the Slav."],
mates:["Rarely mated.","Watch Qa4+ tricks."],
lines:[
["Main line","d4 d5 c4 Bf5 {Baltic: the bishop gets out before ...e6.} Nc3 e6 Nf3 c6 {Solid: d5 is supported.} Qb3 {Hitting b7.} Qb6 {Offer a queen trade.} c5 {White kicks the queen.} Qxb3 {Trade: your structure is fine.} axb3 Nd7 b4 a6 Bf4 {Balanced: White has queenside space, Black is solid.}"],
["vs 3.cxd5","d4 d5 c4 Bf5 cxd5 {White grabs the pawn.} Bxb1 {Take the knight before Qa4+ comes.} Qa4+ c6 {Block with the pawn.} dxc6 Nxc6 {Recapture with the knight.} Rxb1 e5 {Black has activity for the pawn.}"],
["vs 4.Qb3: trap","d4 d5 c4 Bf5 Nc3 e6 Qb3 Nc6 {Defend b7 tactically.} Qxb7 *Nb4 {Threat ...Nc2+, forking king and rook.} cxd5 Rb8 {Black's pieces are very active and the queen is short of squares.}"]
],
traps:[
{n:"Qxb7? Nb4 and ...Nc2+",t:"win",d:"If White grabs b7, ...Nb4 threatens ...Nc2+ forking king and rook. If White runs with Qb5+, ...c6 kicks the queen and the knight check still lands.",p:"d4 d5 c4 Bf5 Nc3 e6 Qb3 Nc6 Qxb7? {Greedy.} *Nb4 {Threat: ...Nc2+.} Qb5+? {The queen escapes with check...} c6 {...but this blocks and hits the queen again.} Qa4 *Nc2+ {Fork! The king must move.} Kd1 Nxd4 {Black wins back the pawn with a huge attack: White's king is stuck in the center and his queen is offside.}"}
],
mistakes:[
{n:"...c6? leaves b7 to the queen",p:"d4 d5 c4 Bf5 Nc3 e6 Qb3 c6?",bad:"c6",good:["Nc6","Qc8"],why:"Your b7-pawn is attacked and ...c6 doesn't defend it. White's queen simply takes it.",bite:"Qxb7 Nd7 Nf3 {White is a clean pawn up.}",kid:"Queen on b3? Watch your b7 pawn!"},
{n:"...b5? vs Qa4+",p:"d4 d5 c4 Bf5 cxd5 Bxb1 Qa4+ b5?",bad:"b5",good:["c6"],why:"The b5-pawn is not defended. The queen takes it with check, forces a queen trade, and then the rook takes your bishop on b1.",bite:"Qxb5+ Qd7 Qxd7+ Nxd7 Rxb1 {White is two pawns up.}",kid:"Block check with a protected piece or pawn."}
]
},
{
id:"rat", name:"Rat Defense (1...d6)", eco:"A41–A42", side:"b", fam:"d4", lvl:"Beginner",
tag:"1...d6: flexible, heading for ...e5.",
summary:"Black plays ...d6 and decides later between ...e5, ...Nf6 or ...g6. Flexible and low on theory. Against e4 it becomes a Philidor-style setup where Black must castle before White's Bc4 and Ng5 hit f7.",
ideas:["...e5 center, supported by ...d6 and ...Nbd7.","...Bg4 pins the f3-knight.","Flexible setup: ...g6 and ...Bg7 are always possible."],
remember:["With White's bishop on c4, castle before anything else: Bxf7+ and Ng5+ then Ne6 trap your queen.","Vs 2.c4, play ...e5 with ...Nc6 or ...e4, not slow moves that let dxe5 win the pawn.","Develop fast."],
risks:["White gets the center.","Passive if you never break."],
mates:["Bxf7+ and Ng5-e6 tricks.","Watch Qb3 vs b7."],
lines:[
["vs 2.c4","d4 d6 c4 e5 {Hit the center.} Nf3 e4 {Gain space and kick the knight.} Nfd2 f5 {Support e4.} Nc3 Nf6 e3 g6 {English Rat: Black has kingside space.}"],
["vs 2.Nf3","d4 d6 Nf3 Bg4 {Pin the knight.} c4 Nd7 {Prepare ...e5.} Nc3 e5 e3 Ngf6 Be2 Be7 {Solid.}"],
["vs 2.e4","d4 d6 e4 Nf6 Nc3 e5 {Philidor-style.} Nf3 Nbd7 Bc4 Be7 O-O O-O {Castle! Now f7 is safe.} Re1 c6 a4 Qc7 {Solid Philidor setup.}"]
],
traps:[
{n:"Bxf7+, Ng5+ and Ne6",t:"avoid",d:"With White's bishop on c4, if Black makes a slow move instead of castling, Bxf7+ Kxf7 Ng5+ and Ne6 traps the queen. The same trick works if f7 is left with only the king defending.",p:"d4 d6 e4 Nf6 Nc3 e5 Nf3 Nbd7 Bc4 Be7 O-O a6? {Slow: Black should castle.} Bxf7+ Kxf7 Ng5+ Kg8 Ne6 {The queen on d8 is trapped.}"}
],
mistakes:[
{n:"...a6? before castling",p:"d4 d6 e4 Nf6 Nc3 e5 Nf3 Nbd7 Bc4 Be7 O-O a6?",bad:"a6",good:["O-O","c6","exd4"],why:"f7 is only defended by the king. Bxf7+ drags the king out, Ng5+ checks, and Ne6 traps your queen.",bite:"Bxf7+ Kxf7 Ng5+ Kg8 Ne6 {Black loses the queen.}",kid:"Castle early when a bishop is looking at f7."},
{n:"...Re8? weakening f7",p:"d4 d6 e4 Nf6 Nc3 e5 Nf3 Nbd7 Bc4 Be7 O-O O-O Re1 Re8?",bad:"Re8",good:["c6","exd4","h6"],why:"The rook leaves f8, so f7 has only the king to protect it, and e8 is no longer free for your queen. The same Bxf7+ trick wins.",bite:"Bxf7+ Kxf7 Ng5+ Kg8 Ne6 {Black's queen is trapped.}",kid:"Same trick, different disguise: watch f7!"},
{n:"...c6? vs 2.c4 drops e5",p:"d4 d6 c4 e5 Nf3 c6?",bad:"c6",good:["e4","Nc6","exd4"],why:"e5 is only defended by d6. After dxe5 dxe5 and the queen trade, the f3-knight takes it.",bite:"dxe5 dxe5 Qxd8+ Kxd8 Nxe5 {White wins a pawn and your king can't castle.}",kid:"Count the guards on your center pawn."}
]
},
{
id:"london_c5", name:"London System vs ...c5", eco:"A45, D02", side:"w", fam:"d4", lvl:"Beginner",
tag:"London vs the early ...c5 and ...Qb6.",
summary:"White plays the London setup but must know how to handle ...c5 and ...Qb6, which hit d4 and b2. The key ideas are c3, Qb3 to offer a queen trade, and the Nc3 gambit with Nb5 against a queen that grabs b2.",
ideas:["c3 supports d4.","Qb3 meets ...Qb6: trade queens or keep b2 safe.","Nc3 + Nb5 vs ...Qxb2: the knight hits c7."],
remember:["After ...Qxb2 in the Nc3 gambit, the c3-knight is attacked: deal with it at once with Nb5 or Nge2.","If Black hits your queen with ...c4, retreat to c2. Don't grab c4: ...Qxb2 wins the a1-rook.","Don't play dxc5 too early."],
risks:["b2 is the main target.","Passive if you don't follow up."],
mates:["Rarely mated.","Watch Nb5-c7 forks."],
lines:[
["Main line","d4 Nf6 Bf4 c5 {Black hits d4 at once.} e3 Nc6 c3 {Support d4.} Qb6 {Hit b2.} Qb3 {Offer a trade and guard b2.} d5 {Black supports the c4 square first.} Nd2 {Develop and keep the queen on b3.} c4 {Now Black kicks the queen.} Qc2 {The right retreat: b2 stays guarded.} Bg4 Ngf3 e6 {Balanced: a typical London structure.}"],
["vs ...cxd4","d4 Nf6 Bf4 c5 e3 cxd4 exd4 {Recapture with the pawn: the e-file opens and d4 stays strong.} d5 Nf3 Nc6 c3 Bg4 Nbd2 e6 Bd3 Bd6 Bxd6 Qxd6 O-O O-O {Balanced.}"],
["vs ...Qb6: the Nc3 gambit","d4 Nf6 Bf4 c5 e3 Qb6 Nc3 {Offer b2.} Qxb2 Nb5 {Hit c7: Nc7+ is the threat.} Na6 {Black guards c7.} Rb1 Qxa2 Ra1 {Chase the queen back.} Qb2 Nf3 {White has huge development for the pawns.}"],
["vs ...g6","d4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2 d6 h3 {Keep the bishop: ...Nh5 can't trade it now.} c5 c3 {Balanced.}"]
],
traps:[
{n:"...c4? too early: Bxc4!",t:"win",d:"If Black kicks your queen with ...c4 before supporting it with ...d5, the pawn is simply loose. Your bishop takes it, and the queen trade leaves you a clean pawn up.",p:"d4 Nf6 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4? {Black kicks the queen, but nothing protects c4.} *Bxc4 {Free pawn. If ...Qxb3, axb3 and the a-file opens for your rook.} Qxb3 axb3 {White is a clean pawn up.}"},
{n:"Nc3 gambit: ...Nc6? and Nc7+",t:"win",d:"After ...Qxb2 and Nb5, Black must guard c7. If Black develops with ...Nc6, Rb1 kicks the queen and Nc7+ forks king and rook.",p:"d4 Nf6 Bf4 c5 e3 Qb6 Nc3 Qxb2 Nb5 Nc6? {Natural, but c7 is not covered.} Rb1 {Kick the queen first.} Qxa2 *Nc7+ {Fork: king and rook.} Kd8 Nxa8 {White wins the exchange.}"}
],
mistakes:[
{n:"Qxc4?? grabbing with the queen",p:"d4 Nf6 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qxc4?",bad:"Qxc4",good:["Bxc4","Qc2"],why:"Black's ...c4 was a mistake, but take it with the bishop! Your queen was the only defender of b2: grab c4 with her and Black's queen takes b2 and then the a1-rook.",bite:"Qxb2 Qb3 Qxa1 {Black has won a rook.}",kid:"Your queen had a job: guarding b2. Don't leave your post!"},
{n:"Nf3?? after ...Qxb2",p:"d4 Nf6 Bf4 c5 e3 Qb6 Nc3 Qxb2 Nf3?",bad:"Nf3",good:["Nb5","Nge2"],why:"Black's queen on b2 attacks your c3-knight, and it has no defender. Nb5 or Nge2 had to come at once.",bite:"Qxc3+ Nd2 cxd4 {Black is a knight and two pawns up.}",kid:"Your knight was attacked. Move it or protect it!"}
]
}
];
