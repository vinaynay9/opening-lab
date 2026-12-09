// "Club favorite" lines for openings 51–75 (d5.js): moves opponents often play at club level that
// aren't the best, with the recommended answer. Same shape as club.js: { opId: [[name, pgn], ...] }.
export default {
ponziani: [
["Club favorite: 3...Bc5?! (Italian reflex)","e4 e5 Nf3 Nc6 c3 Bc5 {Natural, but against c3 the bishop on c5 just gets hit by d4.} d4 {Exactly what c3 prepared: strike with gain of time.} exd4 cxd4 {Two center pawns, and the bishop must move again.} Bb4+ Bd2 Bxd2+ Nbxd2 {Recapture with the knight so it supports e4.} d5 exd5 Qxd5 Bc4 {Hit the queen and develop. Next O-O and Re1+: Black's king is stuck in the center.}"],
["Club favorite: 5...Nb8?! (knight goes home)","e4 e5 Nf3 Nc6 c3 Nf6 d4 Nxe4 d5 Nb8 {Back home: safe, but Black has spent three moves on this knight.} Bd3 {Hit the e4-knight and develop.} Nc5 Nxe5 {Win the pawn back; your knight is beautifully centralized.} Nxd3+ Nxd3 Be7 O-O O-O {Your d5-pawn cramps Black, and Re1, Bf4 and c4 follow.}"],
["Club favorite: 3...Be7?! (too passive)","e4 e5 Nf3 Nc6 c3 Be7 {Solid but slow: nothing pressures your center.} d4 d6 d5 {Gain space with tempo.} Nb8 Bd3 Nf6 c4 {A huge queenside bind. Next Nc3, h3 and Be3.}"]
],
centergame: [
["Club favorite: 4...Bc5?? hangs a bishop","e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Bc5 {It looks like the bishop hits your queen... but it's unprotected.} Qxc5 {Free bishop. Always check whether an 'attacking' piece is defended.}"],
["Club favorite: 3...d6 (no tempo on the queen)","e4 e5 d4 exd4 Qxd4 d6 {Solid, but your queen isn't attacked: stay on d4 and develop.} Nc3 Nf6 Bg5 Be7 O-O-O {Queenside castling with the queen and rook on the d-file.} O-O e5 {The e5 push will open lines toward d6 and Black's king.}"],
["Club favorite: 4...d6 5.Nc3 Nf6","e4 e5 d4 exd4 Qxd4 Nc6 Qe3 d6 {Black plays it safe.} Nc3 Nf6 Bd2 Be7 O-O-O O-O f3 {Support e4, then g4-g5 against Black's king.}"]
],
scotchgambit: [
["Club favorite: 4...d6?! (passive)","e4 e5 Nf3 Nc6 d4 exd4 Bc4 d6 {Black keeps the pawn but blocks the f8-bishop.} Nxd4 Nf6 Nc3 Be7 O-O O-O h3 {Stop ...Ng4 and ...Bg4. You have more space and freer pieces.}"],
["Club favorite: 5...dxc3? and Bxf7+","e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5 c3 dxc3 {Greedy: the c5-bishop is left alone.} Bxf7+ {Drag the king out first.} Kxf7 Qd5+ {Check, and the queen hits the c5-bishop.} Kf8 Qxc5+ d6 Qxc3 {You win the pawns back and Black has lost the right to castle.}"],
["Club favorite: 5...Ng4?! knight sortie","e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 e5 Ng4 {The knight jumps forward instead of hitting the bishop with ...d5.} Qe2 {Defend e5 and threaten Bf4 or h3.} Bb4+ c3 dxc3 Nxc3 O-O O-O {Your pieces are all out; the g4-knight will be kicked by h3.}"]
],
rossolimo: [
["Club favorite: 3...Nd4?! early jump","e4 c5 Nf3 Nc6 Bb5 Nd4 {Black moves the knight again to trade.} Nxd4 cxd4 O-O {Castle; the d4-pawn will become a target.} e6 d3 a6 Bc4 {Keep the bishop. Next c3 to open the c-file or Nd2-f3.}"],
["Club favorite: 3...a6 4.Bxc6","e4 c5 Nf3 Nc6 Bb5 a6 {Black asks the bishop at once.} Bxc6 {Give it up on your terms.} dxc6 d3 Nf6 h3 {Stop ...Bg4.} e5 Nc3 Bd6 Be3 {Plan: Nd2-c4 and f4. Black's doubled pawns limit his queenside.}"],
["Club favorite: Moscow 4...Nxd7?!","e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 {Recapturing with the knight blocks the d-file and the queen.} O-O Ngf6 Re1 e6 c3 Be7 d4 {Classic center with a space edge.}"]
],
closedsic: [
["Club favorite: 3...Nf6?! (no ...g6 plan)","e4 c5 Nc3 Nc6 g3 Nf6 {The knight on f6 can be hit by e5 later.} Bg2 d6 d3 g6 f4 {Grab space; e5 is in the air.} Bg7 Nf3 O-O O-O {Next h3, g4 and f5.}"],
["Club favorite: 3...e5 (early Botvinnik)","e4 c5 Nc3 Nc6 g3 e5 {Black takes d4 but leaves d5 and f5 weak.} Bg2 d6 d3 Nge7 f4 {Hit e5 at once: the f-file opens for your rook.} exf4 Bxf4 Ng6 Be3 {Your bishop pair and Nd5 ideas give a nice edge.}"],
["Club favorite: 2...d6 + ...g6","e4 c5 Nc3 d6 g3 Nf6 Bg2 g6 d3 Bg7 f4 O-O Nf3 {Same plan: O-O, h3, g4 and f5.}"]
],
barry: [
["Club favorite: 5...Nh5?! (bishop hunt)","d4 Nf6 Nf3 g6 Nc3 d5 Bf4 Bg7 e3 Nh5 {Black chases the bishop.} Be5 {Keep it, and trade off Black's g7-bishop.} f6 Bg3 Nxg3 hxg3 {Now the h-file is half-open for your rook: h4-h5 ideas get stronger.}"],
["Club favorite: 6...Bf5?! (bishop to f5)","d4 Nf6 Nf3 g6 Nc3 d5 Bf4 Bg7 e3 O-O Be2 Bf5 {Natural, but the bishop can be hit.} Nh4 {Trade it off before it bothers c2.} Be6 h3 c5 O-O {Black has lost time and your pieces are well placed.}"],
["Club favorite: 6...Nbd7 7.Ne5 Nxe5?!","d4 Nf6 Nf3 g6 Nc3 d5 Bf4 Bg7 e3 O-O Be2 Nbd7 Ne5 Nxe5 {Trading straight away.} Bxe5 {Your bishop is a monster on e5, aiming at g7.} c6 h4 {Start the h-pawn attack.}"]
],
ruyexchange: [
["Club favorite: 5...Qf6?! (early queen)","e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Qf6 {The queen defends e5 but is exposed.} d4 {Open the center.} exd4 Bg5 {Hit the queen with tempo.} Qd6 e5 Qd5 Nxd4 {You're ahead in development and Black's queen is a target.}"],
["Club favorite: 5...Ne7?! and Nxe5","e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Ne7 {This knight doesn't defend e5.} Nxe5 {Now taking is fine: your king is castled, so there is no ...Qd4 fork with check later.} Qd4 Qh5 {Defend the knight.} g6 Qg5 Bg7 Nd3 {You keep the extra pawn; next Nc3 and d3 consolidate.}"],
["Club favorite: 6...Bxf3?! (gives the bishop)","e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Bg4 h3 Bxf3 {Black gives up the bishop pair, the main compensation for his structure.} Qxf3 Qf6 Qg3 {Avoid the queen trade for now and develop.} Bd6 d3 {Next Nd2-c4 and f4: the structure favors you.}"]
],
frenchadvance: [
["Club favorite: 4...cxd4?! early release","e4 e6 d4 d5 e5 c5 c3 cxd4 {Black releases the tension too soon.} cxd4 Bb4+ Nc3 Nc6 Nf3 Nge7 Bd3 {Your center is stable and Black's pressure on d4 is gone.}"],
["Club favorite: 3...Nc6?! (blocks the c-pawn)","e4 e6 d4 d5 e5 Nc6 {Without ...c5, Black has no way to hit d4.} Nf3 Nge7 c3 b6 Bd3 {Calm development. Next O-O, Re1 and h4: your space is permanent.}"],
["Club favorite: 3...f6?! (hits the head first)","e4 e6 d4 d5 e5 f6 {This weakens e6 and g6.} Nf3 c5 Bd3 {Point at g6 and h7.} Nc6 O-O {If ...fxe5, Nxe5 lands on a great square.}"]
],
ckadvance: [
["Club favorite: 3...Bg4?! (wrong square)","e4 c6 d4 d5 e5 Bg4 {The bishop can be chased.} f3 Bf5 g4 Bg6 h4 h6 h5 Bh7 f4 {The bishop is buried on h7 and you've grabbed the whole kingside.}"],
["Club favorite: 3...e6?! (locks in the bishop)","e4 c6 d4 d5 e5 e6 {Now the c8-bishop is stuck behind the pawns.} Nf3 c5 c3 Nc6 Be2 {A French Advance where Black has spent an extra move on the c-pawn.}"],
["Club favorite: 5...Qb6 6.O-O Qxb2??","e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 Qb6 {The queen eyes b2.} O-O {Simply castle: b2 is guarded by the c1-bishop.} Qxb2 Bxb2 {Black forgot the bishop: you win the queen.}"]
],
qgdexch: [
["Club favorite: 6...h6 7.Bh4 O-O","d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 h6 {Ask the bishop before castling.} Bh4 {Keep the pin; the bishop stays on the h4-d8 diagonal.} O-O Bd3 {Same setup as always: Qc2, Nge2 or Nf3, then the minority attack or f3 + e4.}"],
["Club favorite: 5...h6 6.Bh4 g5?!","d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 h6 Bh4 g5 {Chasing the bishop weakens Black's king.} Bg3 Ne4 e3 Nxg3 hxg3 {Your rook uses the h-file and Black's kingside is full of holes.}"],
["Club favorite: 4...Nxd5?! 5.e4","d4 d5 c4 e6 Nc3 Nf6 cxd5 Nxd5 {Gives you the center for free.} e4 Nxc3 bxc3 c5 Nf3 cxd4 cxd4 Bb4+ Bd2 {A big center and the bishop pair.}"]
],
latvian: [
["Club favorite: 4.Qh5+?! g6","e4 e5 Nf3 f5 Nxe5 Qf6 Qh5+ {Looks deadly, but your answer refutes it.} g6 Qd1 {The knight on e5 can't be saved without losing more: Nxg6 runs into ...hxg6 and ...Qxf3.} Qxe5 d4 Qxe4+ Be2 d5 {You're a pawn up with a strong center.}"],
["Club favorite: 3.d4 fxe4","e4 e5 Nf3 f5 d4 {Opening the center with your king on e8.} fxe4 Nxe5 Nf6 Be2 d6 Ng4 d5 Nxf6+ Qxf6 {Your center pawns and active queen give you a fine game.}"],
["Club favorite: 3.Nc3 fxe4 4.Nxe4 d5 5.Nxe5?!","e4 e5 Nf3 f5 Nc3 fxe4 Nxe4 d5 Nxe5 {Greedy knight jumps.} dxe4 Qh5+ g6 Nxg6 hxg6 Qxh8 Be6 {White grabbed the rook, but the queen is trapped in the corner and your pieces flood out.}"]
],
elephant: [
["Club favorite: 4.Nd4 Qxd5","e4 e5 Nf3 d5 exd5 e4 Nd4 {The knight goes to the center.} Qxd5 {Win the pawn back.} Nb5 Qe5 {The knight is a little offside; develop with ...Nc6 and ...Nf6.} Qe2 Nc6 N1c3 Nf6 {Level material and easy development.}"],
["Club favorite: 3.Nc3 d4","e4 e5 Nf3 d5 Nc3 {Defending instead of taking.} d4 {Gain space and kick the knight.} Ne2 f6 Ng3 Be6 {A King's-Indian-like space edge for you.}"],
["Club favorite: 4.Ng1?! Qxd5","e4 e5 Nf3 d5 exd5 e4 Ng1 {The knight goes home to avoid ...e4 hits.} Qxd5 {Win the pawn back at once.} d4 Nc6 Ne2 Nf6 Nbc3 Qa5 {Level material, a space edge and easy development for you.}"]
],
owen: [
["Club favorite: 3.Nf3? Bxe4","e4 b6 d4 Bb7 Nf3 {Develops, but forgets e4.} Bxe4 {A free center pawn.} Nc3 Bb7 d5 Nf6 Bc4 {White has some development for it, but you're a clean pawn up: develop with ...e6 and ...Be7.}"],
["Club favorite: 3.e5","e4 b6 d4 Bb7 e5 {Grabs space.} e6 Nf3 d6 {Hit the e5-pawn at once.} Bd3 Nd7 exd6 Bxd6 {Free development.}"],
["Club favorite: 3.Bd3 e6 4.Nf3 c5 5.c3 Nf6 6.e5","e4 b6 d4 Bb7 Bd3 e6 Nf3 c5 c3 Nf6 e5 {Kicking the knight.} Nd5 dxc5 bxc5 O-O {Your knight sits on d5, and ...Nc6 + ...Qc7 hit e5.}"]
],
nimzodef: [
["Club favorite: 4.Bd3?! trades the good bishop","e4 Nc6 d4 d5 e5 Bf5 Bd3 {White offers to trade his good bishop.} Bxd3 Qxd3 e6 Nf3 Qd7 O-O f6 {Your bad bishop is gone; now hit the e5-pawn.}"],
["Club favorite: 4.Nc3?! Qxd4","e4 Nc6 d4 d5 exd5 Qxd5 Nc3 {Hits the queen, but leaves d4.} Qxd4 Qxd4 Nxd4 Nb5 Nxb5 Bxb5+ c6 {Queens are off and you're a clean pawn up.}"],
["Club favorite: 4.g4?! Bg6","e4 Nc6 d4 d5 e5 Bf5 g4 {Chasing the bishop.} Bg6 h4 h5 {Stop h5 and leave White's pawns overextended.} g5 e6 {Next ...Nge7-f5 targets the weak dark squares.}"]
],
taimanov: [
["Club favorite: 6.Nxc6?! bxc6","e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Nxc6 {The trade helps your center.} bxc6 Bd3 d5 O-O Nf6 {Your c6, d5, e6 pawns control everything; ...Bd6 and ...O-O next.}"],
["Club favorite: 7.Bd3?! Ne5","e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be3 a6 Bd3 {The bishop becomes a target on d3.} Nf6 O-O Ne5 {Hit the bishop: ...Nxd3 grabs the bishop pair.} h3 b5 {Gain queenside space; ...Nxd3 and ...Bb7 come next, with easy play.}"],
["Club favorite: 5.Nxc6 bxc6","e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nxc6 bxc6 {Same gift: a pawn center.} Bd3 d5 O-O Nf6 {Next ...Be7 and ...O-O; the b-file is yours.}"]
],
kan: [
["Club favorite: 8.Qg4?! Qf6","e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Bd3 Bc5 Nb3 Ba7 O-O Nc6 Qg4 {White goes after g7.} Qf6 {Cover g7 and f2 at the same time.} Nc3 Nge7 Qh3 Ne5 {Your knight hits d3, and ...O-O follows with an easy game.}"],
["Club favorite: 5.c3?! Nf6","e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 c3 {Too slow: e4 needs a defender.} Nf6 Bd3 d5 exd5 Qxd5 {Free development and a centralized queen.}"],
["Club favorite: 5.Bc4 b5","e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Bc4 b5 {Gain space with tempo.} Bb3 Bb7 O-O Nf6 Re1 Bc5 {Hit the d4-knight; your bishops are excellent.}"]
],
scheveningen: [
["Club favorite: 6.Bd3?! Nc6","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 Bd3 {The bishop blocks the d-file.} Nc6 Nxc6 bxc6 O-O e5 {Take space; ...Be7 and ...O-O next.}"],
["Club favorite: 6.Bg5?! h6","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 Bg5 h6 {Ask the bishop.} Bxf6 Qxf6 {You have the bishop pair and an active queen.} Ndb5 Qd8 Qd2 a6 Na3 Be7 {Solid: next ...O-O and ...b5.}"],
["Club favorite: 6.f4 a6 7.Be2 Qc7","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 f4 a6 Be2 Qc7 O-O Nbd7 {Flexible: ...b5, ...Bb7 hit e4.}"]
],
classicalsic: [
["Club favorite: 6.Nxc6?! bxc6","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Nxc6 bxc6 {The trade strengthens your center.} e5 dxe5 Qxd8+ Kxd8 {Queens off, but your center pawns and active pieces are fine.}"],
["Club favorite: 6.f3 e5","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 f3 e5 {Kick the knight.} Nb3 Be7 Be3 O-O Qd2 a5 {Queenside play with ...a4.}"],
["Club favorite: 6.g3 g6","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 g3 g6 Bg2 Nxd4 Qxd4 Bg7 {Develop with tempo against the queen.}"]
],
czechbenoni: [
["Club favorite: 4.e4? Nxe4","d4 Nf6 c4 c5 d5 e5 e4 {Without Nc3 first, this pawn hangs.} Nxe4 Bd3 Nf6 {Your extra pawn is solid.}"],
["Club favorite: 5.g3 Be7","d4 Nf6 c4 c5 d5 e5 Nc3 d6 g3 Be7 Bg2 O-O Nf3 Ne8 {Same plan: ...g6, ...Ng7 and ...f5.}"],
["Club favorite: 4.Nf3?! e4","d4 Nf6 c4 c5 d5 e5 Nf3 {Develops, but the knight can be kicked.} e4 {Gain space with tempo.} Nfd2 d6 Nc3 e3 {A pawn sac that wrecks White's kingside structure.} fxe3 g6 {Next ...Bg7 and ...O-O: your pieces get the long diagonal and the e5 square.}"]
],
scandimodern: [
["Club favorite: 5.c5?! Nd5","e4 d5 exd5 Nf6 d4 Nxd5 c4 Nb6 c5 {Overextending: the knight gets the d5 square.} Nd5 Bc4 e6 Nc3 Be7 Nf3 b6 {Undermine c5: your pieces get great squares.}"],
["Club favorite: 3.Bc4 Nxd5 4.Bxd5?! Qxd5","e4 d5 exd5 Nf6 Bc4 Nxd5 Bxd5 {Gives up the good bishop.} Qxd5 Nc3 Qa5 {Bishop pair and easy development for you.}"],
["Club favorite: 4.Bc4?! Nb6 5.Bb3 Bf5","e4 d5 exd5 Nf6 d4 Nxd5 Bc4 {The bishop gets kicked.} Nb6 Bb3 Bf5 {Develop outside the pawn chain; ...Bg4 is less safe here because of Bxf7+ tricks.} Nf3 e6 O-O Be7 {Solid and comfortable: ...O-O, ...Nc6 and ...a5 to chase the b3-bishop.}"]
],
winawer: [
["Club favorite: 5.Bd2?! Ne7","e4 e6 d4 d5 Nc3 Bb4 e5 c5 Bd2 {Unpins, but doesn't add pressure.} Ne7 {Develop: ...Nbc6 and ...cxd4 next.} Nb5 Bxd2+ Qxd2 O-O {Your king is safe and d4 is under fire; the b5-knight is a bit offside.}"],
["Club favorite: 4.Bd3?! dxe4","e4 e6 d4 d5 Nc3 Bb4 Bd3 {Defends e4 but blocks the d-pawn's support.} dxe4 Bxe4 Nf6 Bd3 c5 {Strike d4: a comfortable game.}"],
["Club favorite: 4.a3?! Bxc3+","e4 e6 d4 d5 Nc3 Bb4 a3 Bxc3+ bxc3 dxe4 Qg4 Nf6 Qxg7 Rg8 Qh6 Nbd7 {You're a pawn up in the center; ...c5 and ...Qc7 next.}"]
],
rubinsteinfr: [
["Club favorite: 5.Bd3 Ngf6","e4 e6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Bd3 Ngf6 Nxf6+ Nxf6 Nf3 c5 {Free your game.} dxc5 Bxc5 {Equal and comfortable.}"],
["Club favorite: 6.Ng3?! c5","e4 e6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Nf3 Ngf6 Ng3 {Avoids the trade but loses time.} c5 Bd3 cxd4 Nxd4 Bc5 {Hit the knight; ...O-O next.}"],
["Club favorite: 5.Qe2?! Ngf6","e4 e6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Qe2 Ngf6 {Not ...Ngf6?? in the Caro (Nd6#)! Here the c7-pawn guards d6.} Nxf6+ Nxf6 Nf3 c5 {Free your game.}"]
],
cambridge: [
["Club favorite: 7.a3?! Ne4","d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5 a3 {Slow: the g5-bishop is still loose.} Ne4 Qc2 Nxg5 Nxg5 dxc4 {The fifth rank opens: your queen hits g5.} Bxc4 Qxg5 {You win a piece.}"],
["Club favorite: 6.Bd3?! Qa5","d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Bd3 {Before Nf3, the g5-bishop has no defender.} Qa5 {Hit g5 along the fifth rank and pin c3.} Bxf6 Nxf6 {You have the bishop pair; ...dxc4 and ...Bb4 next.}"],
["Club favorite: 7.Qb3?! Ne4","d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5 Qb3 {Defends c3 but leaves g5 and d2.} Ne4 Bf4 Bb4 {More pressure on c3.}"]
],
mexican: [
["Club favorite: 4.Bg5?! h6","d4 Nf6 c4 Nc6 Nf3 e6 Bg5 h6 {Ask the bishop.} Bxf6 Qxf6 Nc3 Bb4 {Bishop pair and pressure on c3 and d4.}"],
["Club favorite: 3.e3 e5","d4 Nf6 c4 Nc6 e3 {Too modest.} e5 d5 Ne7 Nc3 Ng6 {Your knights reach great squares; ...Bb4 and ...d6 next.}"],
["Club favorite: 6.Be3?! Bb4","d4 Nf6 c4 Nc6 Nc3 e5 d5 Ne7 e4 Ng6 Be3 {Natural, but it leaves e4 short of defenders.} Bb4 {Pin the knight: e4 is now attacked twice.} Bd3 Bxc3+ bxc3 Nh4 {Your knight eyes g2 and White's pawns are doubled: an equal, comfortable game.}"]
],
twoknights: [
["Club favorite: 6.d3 h6","e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 d3 {Holding the pawn.} h6 Nf3 e4 Qe2 Nxc4 dxc4 Bc5 {Fast development for the pawn.}"],
["Club favorite: 4.O-O?! Nxe4","e4 e5 Nf3 Nc6 Bc4 Nf6 O-O {Castles and leaves e4.} Nxe4 Re1 d5 Bxd5 Qxd5 Nc3 Qa5 Nxe4 Be6 {You're a pawn up with a fine position.}"],
["Club favorite: 5.Bxf7+?! Kxf7 6.Nxe4 d5","e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Nxe4 Bxf7+ {White tries to win back material with a check.} Kxf7 Nxe4 d5 {Now your pawns hit the knight and take the center.} Neg5+ Kg8 d3 h6 Nh3 Bg4 {You have two bishops, a huge center and a safe king on g8: clearly better.}"]
]
};
