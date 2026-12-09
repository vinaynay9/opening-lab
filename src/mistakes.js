// Common mistakes for the original 50 openings (owned by the openings-ui agent).
// Openings 51–100 (d5.js, d6.js) carry the same shape in their own `mistakes` field; mistakesFor() reads both.
// Shape: { opId: [{ n, p, bad, why, bite, kid, good? }] }
//   p    = moves from the start up to and including the bad move
//   bad  = the bad move (SAN), always the last move of p, played by the side who makes the mistake
//   bite = how the opponent punishes it (2–9 plies, continuing from the end of p)
//   good = optional list of better moves at the position before `bad`
import { Chess } from "chess.js";
import { playLine, START } from "./tree.js";
import D1 from "./d1.js";
import D2 from "./d2.js";
import D3 from "./d3.js";
import D4 from "./d4.js";
import D5 from "./d5.js";
import D6 from "./d6.js";

const M = {
  italian: [
    { n: "Grabbing e5 when Black plays ...Nd4", p: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Nd4 4.Nxe5", bad: "Nxe5", good: ["Nxd4", "O-O", "c3"], why: "The e5 pawn looks free, but Black's queen jumps to g5 hitting both your knight and the g2 pawn. Your king gets hunted and the game can end in a few moves.", bite: "Qg5 5.Nxf7 Qxg2 6.Rf1 Qxe4+ 7.Be2 Nf3#", kid: "The pawn was bait! Black's queen jumps out and traps your king." },
    { n: "Sacrificing on f7 for no reason", p: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.Bxf7+", bad: "Bxf7+", good: ["c3", "O-O", "d3", "b4"], why: "Bxf7+ only works when there's a follow-up. Here Black takes, you win two pawns and a knight back, but you're still down a bishop for two pawns and Black's king is perfectly safe.", bite: "Kxf7 5.Nxe5+ Nxe5 6.Qh5+ g6 7.Qxe5 d6 8.Qg3", kid: "Giving away your bishop only works if you get something BIG back. Here you don't." },
    { n: "The fork trick backfires", p: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.Nxe5", bad: "Nxe5", good: ["c3", "O-O", "d3"], why: "You hope 5.d4 forks bishop and knight, but ...Bb4+ gets the bishop out with check, and then the knight takes your c4 bishop. You end up a piece down for one pawn.", bite: "Nxe5 5.d4 Bb4+ 6.c3 Nxc4 7.cxb4 d5", kid: "Your trick didn't work. Black just took your knight and kept everything safe." },
  ],
  ruy: [
    { n: "Grabbing e5 after Bxc6", p: "1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Bxc6 dxc6 5.Nxe5", bad: "Nxe5", good: ["O-O", "Nc3", "d3"], why: "After the trade on c6 the e5 pawn is defended by a trick: ...Qd4 forks your knight and the e4 pawn, and you get the pawn back with an easy game for Black.", bite: "Qd4 6.Nf3 Qxe4+ 7.Qe2 Qxe2+ 8.Kxe2", kid: "Black's queen jumps to the middle and hits two things at once." },
    { n: "Taking e5 against Bird's ...Nd4", p: "1.e4 e5 2.Nf3 Nc6 3.Bb5 Nd4 4.Nxe5", bad: "Nxe5", good: ["Nxd4", "Ba4", "O-O"], why: "Black's queen comes to g5, hitting your knight and g2 at once. Your kingside gets ripped open before you can castle.", bite: "Qg5 5.Nf3 Qxg2 6.Rg1 Qxf3", kid: "The queen attacks two things. Your king's house gets broken." },
    { n: "Noah's Ark trap", p: "1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 d6 5.d4 b5 6.Bb3 Nxd4 7.Nxd4 exd4 8.Qxd4", bad: "Qxd4", good: ["c3", "Bd5"], why: "Recapturing with the queen walks into ...c5 and ...c4. Your queen has to move with tempo, and then the c-pawn traps your bishop on b3 like an animal in a cage.", bite: "c5 9.Qd5 Be6 10.Qc6+ Bd7 11.Qd5 c4", kid: "Black's pawns march and trap your bishop. It has nowhere to run!" },
  ],
  scotch: [
    { n: "Ignoring the e4 pawn vs ...Qh4", p: "1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Nxd4 Qh4 5.Be2", bad: "Be2", good: ["Nc3", "Nb5"], why: "Black's queen is attacking e4, and Be2 doesn't defend it. You just drop a central pawn and Black gets checks on top.", bite: "Qxe4 6.Nb5 Bb4+ 7.c3", kid: "Black's queen was looking at your pawn and you didn't protect it." },
    { n: "Wandering knight leaves e3 weak", p: "1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Nxd4 Bc5 5.Be3 Qf6 6.Nb5", bad: "Nb5", good: ["c3", "Nxc6"], why: "Moving the d4 knight away removes the defender of e3. Black trades on e3, wrecks your pawns and the queen checks from h4 to win e4.", bite: "Bxe3 7.fxe3 Qh4+ 8.g3 Qxe4", kid: "Your knight ran off and left its friend unprotected." },
  ],
  vienna: [
    { n: "Taking back on e4 walks into a fork", p: "1.e4 e5 2.Nc3 Nf6 3.Bc4 Nxe4 4.Nxe4", bad: "Nxe4", good: ["Qh5", "Bxf7+"], why: "After 4.Nxe4 the pawn push ...d5 forks your bishop and knight. Black gets the piece back and grabs the center.", bite: "d5 5.Bd3 dxe4 6.Bxe4 Bd6", kid: "One little pawn attacks two of your pieces at once. That's a fork!" },
    { n: "Slow d3 in the Vienna Gambit", p: "1.e4 e5 2.Nc3 Nf6 3.f4 d5 4.fxe5 Nxe4 5.d3", bad: "d3", good: ["Nf3", "Qf3"], why: "With the f-pawn gone, the e1–h4 diagonal is open. ...Qh4+ comes with tempo, and if you grab the knight on g3 the queen eats your rook in the corner.", bite: "Qh4+ 6.g3 Nxg3 7.hxg3 Qxh1", kid: "Your king's side was open. Black's queen sneaks in and eats your rook." },
    { n: "...Nf6?? and Qxf7 is mate", p: "1.e4 e5 2.Nc3 Nf6 3.Bc4 Nxe4 4.Qh5 Nf6", bad: "Nf6", good: ["Nd6"], why: "White's queen and bishop both hit f7. The knight runs back to f6 but doesn't guard f7, so Qxf7 is checkmate.", bite: "5.Qxf7#", kid: "The knight ran home but forgot to guard f7. Queen takes f7: checkmate!" },
  ],
  kingsgambit: [
    { n: "Taking on e5 vs ...Bc5", p: "1.e4 e5 2.f4 Bc5 3.fxe5", bad: "fxe5", good: ["Nf3", "Nc3"], why: "After 2...Bc5 the queen check on h4 is deadly. 3.fxe5 opens the diagonal to your king: the queen checks, takes e4 with check and eats the rook on h1.", bite: "Qh4+ 4.g3 Qxe4+ 5.Qe2 Qxh1", kid: "Black's queen jumps in, checks your king and gobbles your rook." },
  ],
  evans: [
    { n: "Grabbing e5 instead of playing c3", p: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4 Bxb4 5.Nxe5", bad: "Nxe5", good: ["c3"], why: "You gave a pawn to gain time with c3 and d4. Grabbing e5 instead just loses a knight: the c6 knight takes back, and d4 can't chase it because the b4 bishop pins your d-pawn to the king.", bite: "Nxe5 6.Bb3 Nf6 7.O-O O-O", kid: "You forgot your plan. Black takes your knight for free." },
    { n: "...Nf6? walks into dxe5", p: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4 Bxb4 5.c3 Ba5 6.d4 Nf6", bad: "Nf6", good: ["exd4", "d6"], why: "Black ignores the attack on e5. After dxe5 the f6 knight is hit and has no good square, and if it grabs e4, Qd5 attacks the knight and threatens Qxf7# at the same time.", bite: "7.dxe5 Nxe4 8.Qd5 O-O 9.Qxe4", kid: "White's queen attacks the knight AND threatens checkmate. Black can't stop both." },
  ],
  friedliver: [
    { n: "Trading your Italian bishop on d5", p: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.Bxd5", bad: "Bxd5", good: ["exd5"], why: "Bxd5 gives up your best attacking piece. After the trades Black's queen sits in the middle, hits g2 and you've lost all your pressure on f7.", bite: "Nxd5 6.exd5 Qxd5 7.Nc3 Qxg2 8.Qf3 Qxf3 9.Nxf3", kid: "Your best attacker is gone, and Black's queen takes over the board." },
  ],
  fourknights: [
    { n: "Halloween Gambit against a calm defender", p: "1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.Nxe5", bad: "Nxe5", good: ["Bb5", "d4", "Bc4"], why: "Giving a knight for one pawn only works if Black panics. After ...Ng6 and ...Ng8 Black is simply a piece up, and your big center is all you have.", bite: "Nxe5 5.d4 Ng6 6.e5 Ng8 7.Bc4", kid: "You gave away a knight for a tiny pawn. That's a bad trade!" },
  ],
  danish: [
    { n: "...Bc5? opens the long diagonal", p: "1.e4 e5 2.d4 exd4 3.c3 dxc3 4.Bc4 cxb2 5.Bxb2 Bc5", bad: "Bc5", good: ["d5", "Nf6", "Bb4+"], why: "Black grabbed two pawns and now develops like in the Italian, but forgets the b2 bishop. Bxg7 wins a pawn and then the h8 rook.", bite: "6.Bxg7 d5 7.Bxd5 Qh4 8.Qf3 Nh6 9.Bxh8", kid: "White's bishop zooms down the long diagonal and eats the rook in the corner." },
    { n: "...b6? and Qd5 hits two things", p: "1.e4 e5 2.d4 exd4 3.c3 dxc3 4.Bc4 cxb2 5.Bxb2 b6", bad: "b6", good: ["d5", "Nf6", "Bb4+"], why: "...b6 wants to fight the long diagonal, but it leaves the a8 rook loose. Qd5 attacks the rook and threatens Qxf7# at the same time.", bite: "6.Qd5 Nh6 7.Qxa8", kid: "The queen attacks two things at once. Black can only save one." },
  ],
  bishops: [
    { n: "Queen wandering in the opening", p: "1.e4 e5 2.Bc4 Nc6 3.Qh5 g6 4.Qf3 Nf6 5.g4", bad: "g4", good: ["Ne2", "Nc3", "d3"], why: "Your queen keeps moving while Black develops. g4 weakens your own king and ignores ...Nd4, which hits the queen and c2.", bite: "Nd4 6.Qd1 d5 7.exd5 Bxg4", kid: "Your queen moved again and again while Black got all their pieces out." },
    { n: "Trading two pieces for a rook too early", p: "1.e4 e5 2.Bc4 Nf6 3.d3 Bc5 4.Nf3 d6 5.Ng5 O-O 6.Nxf7", bad: "Nxf7", good: ["O-O", "c3", "Nc3"], why: "Two minor pieces for a rook and a pawn is usually bad early in the game, because the pieces are what attack. Black's king is safe and Black has more active pieces.", bite: "Rxf7 7.Bxf7+ Kxf7", kid: "Two pieces are worth more than one rook at the start. You traded down." },
  ],
  smithmorra: [
    { n: "Siberian Trap: h3??", p: "1.e4 c5 2.d4 cxd4 3.c3 dxc3 4.Nxc3 Nc6 5.Nf3 e6 6.Bc4 Qc7 7.O-O Nf6 8.Qe2 Ng4 9.h3", bad: "h3", good: ["Rd1"], why: "Kicking the knight looks natural, but ...Nd4 attacks your queen. If the queen moves or Nxd4, Black's queen lands on h2 with mate.", bite: "Nd4 10.Nxd4 Qh2#", kid: "Your pawn moved and left a hole. Black's queen jumps in for checkmate!" },
    { n: "...Nxe5? and Bxf7+ wins the queen", p: "1.e4 c5 2.d4 cxd4 3.c3 dxc3 4.Nxc3 Nc6 5.Nf3 d6 6.Bc4 Nf6 7.e5 Nxe5", bad: "Nxe5", good: ["dxe5", "Ng4"], why: "Taking with the knight loses it: Nxe5, and if ...dxe5, Bxf7+ drags the king away from the queen and Qxd8 takes it.", bite: "8.Nxe5 dxe5 9.Bxf7+ Kxf7 10.Qxd8", kid: "White checks the king with the bishop, and then the queen on d8 has no guard." },
  ],
  alapin: [
    { n: "...Ne4? and the knight gets trapped", p: "1.e4 c5 2.c3 Nf6 3.e5 Ne4", bad: "Ne4", good: ["Nd5"], why: "On e4 the knight has no way back. d3 kicks it and every square it can go to is covered, so Black has to give it up for a pawn.", bite: "4.d3 Nxf2 5.Kxf2", kid: "The knight jumped too far and got stuck. Now it's lost." },
  ],
  grandprix: [
    { n: "f5 too early", p: "1.e4 c5 2.Nc3 Nc6 3.f4 g6 4.Nf3 Bg7 5.Bc4 e6 6.f5", bad: "f5", good: ["O-O", "d3"], why: "Pushing f5 before you castle gives Black a pawn and the center. ...d5 hits your bishop, and the f-pawn you gave never comes back.", bite: "exf5 7.exf5 d5 8.Bb5 gxf5", kid: "Your pawn charged too early. Black takes it and grabs the middle." },
  ],
  najdorf: [
    { n: "...e5 before ...a6", p: "1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 e5", bad: "e5", good: ["a6", "g6", "Nc6"], why: "Without ...a6 first, Bb5+ trades off your light-squared bishop. That leaves holes on d5 and f5, and a knight lands on f5 for good.", bite: "6.Bb5+ Bd7 7.Bxd7+ Nbxd7 8.Nf5", kid: "You skipped a step, and White's knight gets a great home square." },
    { n: "Grabbing e4 with ...Nxe4", p: "1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 6.Be3 e5 7.Nb3 Nxe4", bad: "Nxe4", good: ["Be6", "Be7", "Ng4"], why: "The e4 pawn is defended by the knight on c3. After Nxe4 your fork try ...d5 fails because the knight just steps back to g3, and you're a piece down.", bite: "8.Nxe4 d5 9.Ng3 d4 10.Bd2", kid: "That pawn was guarded. You lost a whole knight for it." },
  ],
  dragon: [
    { n: "...Ng4 runs into Bb5+", p: "1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6 6.Be3 Ng4", bad: "Ng4", good: ["Bg7", "Nc6"], why: "Bb5+ is a check you must answer. After ...Bd7 the queen takes the g4 knight, because the queen's path through e2 and f3 is wide open.", bite: "7.Bb5+ Bd7 8.Qxg4", kid: "White checks you first, then gobbles your knight." },
    { n: "Slow ...a6 in the Yugoslav Attack", p: "1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6 6.Be3 Bg7 7.f3 O-O 8.Qd2 a6", bad: "a6", good: ["Nc6", "d5"], why: "This doesn't add value. White's plan is Bh6, trade the Dragon bishop and attack down the h-file. ...a6 does nothing to stop it, while ...Nc6 and ...d5 fight back.", bite: "9.Bh6 Bxh6 10.Qxh6 Nc6 11.O-O-O", kid: "That move didn't help. White trades your best bishop and attacks your king." },
  ],
  acceldragon: [
    { n: "...Nf6 before ...Bg7", p: "1.e4 c5 2.Nf3 Nc6 3.d4 cxd4 4.Nxd4 g6 5.Nc3 Nf6", bad: "Nf6", good: ["Bg7"], why: "Move order matters. With the bishop still home, Nxc6 and e5 kick your knight back to g8 and you lose lots of time.", bite: "6.Nxc6 bxc6 7.e5 Ng8 8.Bc4", kid: "Your knight gets kicked all the way home. You lost time." },
    { n: "...Nxe4 fork trick fails", p: "1.e4 c5 2.Nf3 Nc6 3.d4 cxd4 4.Nxd4 g6 5.Nc3 Bg7 6.Be3 Nf6 7.Bc4 O-O 8.Bb3 Nxe4", bad: "Nxe4", good: ["d6", "a5"], why: "You hope ...d5 forks something, but White trades on c6 first and the e4 knight escapes to c5. You're down a piece for a pawn.", bite: "9.Nxe4 d5 10.Nxc6 bxc6 11.Nc5", kid: "Your trick didn't work. White's knight escapes and you're a piece down." },
  ],
  sveshnikov: [
    { n: "...a6 too early", p: "1.e4 c5 2.Nf3 Nc6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 e5 6.Ndb5 a6", bad: "a6", good: ["d6"], why: "Without ...d6, the d6 square is a hole. Nd6+ is check, you have to give up your dark bishop, and White's queen sits on d6.", bite: "7.Nd6+ Bxd6 8.Qxd6", kid: "You left a hole, and White's knight jumped into it with check." },
    { n: "...h6 lets the knight fork", p: "1.e4 c5 2.Nf3 Nc6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 e5 6.Ndb5 d6 7.Bg5 h6", bad: "h6", good: ["a6"], why: "...a6 is the move that kicks the b5 knight. After ...h6, White takes on f6, and when the queen recaptures, Nc7+ forks your king and rook.", bite: "8.Bxf6 Qxf6 9.Nc7+ Kd8 10.Nxa8", kid: "You forgot to kick the knight. It jumps in and attacks your king and rook together." },
  ],
  french: [
    { n: "Grabbing d4: the queen gets lost", p: "1.e4 e6 2.d4 d5 3.e5 c5 4.c3 Nc6 5.Nf3 Qb6 6.Bd3 cxd4 7.cxd4 Nxd4", bad: "Nxd4", good: ["Bd7", "Nge7"], why: "The d4 pawn is bait. After Nxd4 Qxd4, Bb5+ is a discovered attack: the bishop checks your king while White's queen takes yours.", bite: "8.Nxd4 Qxd4 9.Bb5+", kid: "That pawn was a trap. The bishop checks your king, and your queen gets taken." },
  ],
  carokann: [
    { n: "...Ngf6?? walks into smothered mate", p: "1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nd7 5.Qe2 Ngf6", bad: "Ngf6", good: ["Ndf6", "e6"], why: "White's queen is on the e-file behind the knight. When the knight jumps to d6 it's checkmate, because your own pawn and knight block your king in.", bite: "6.Nd6#", kid: "Your own pieces boxed your king in, and one knight jump is checkmate!" },
    { n: "...Bg4?? hangs the bishop", p: "1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bf5 5.Ng3 Bg4", bad: "Bg4", good: ["Bg6"], why: "White's e-pawn is gone, so the d1 queen sees all the way to g4. The bishop belonged on g6 and on g4 it simply hangs.", bite: "6.Qxg4", kid: "White's queen can see all the way to g4. Your bishop gets eaten for free." },
    { n: "...Bg4?? in the Advance hangs the bishop", p: "1.e4 c6 2.d4 d5 3.e5 Bg4", bad: "Bg4", good: ["Bf5", "c5"], why: "After e5 the e2 square is empty, so the d1 queen looks straight at g4. The bishop belongs on f5, where nothing attacks it.", bite: "4.Qxg4", kid: "The road from White's queen to g4 is open. Your bishop is gone." },
  ],
  scandi: [
    { n: "...Nbd7?? and the queen gets hunted", p: "1.e4 d5 2.exd5 Qxd5 3.Nc3 Qa5 4.d4 Nf6 5.Nf3 Bf5 6.Ne5 c6 7.g4 Nbd7", bad: "Nbd7", good: ["Be6"], why: "g4 is hitting your bishop, and ...Nbd7 ignores it. Nc4 attacks the queen, and while she runs gxf5 wins the bishop, so Black's best is to give the queen for a bishop.", bite: "8.Nc4 Bxg4 9.Nxa5 Bxd1 10.Nxd1", kid: "Two things were attacked at once: your bishop and then your queen. You can't save both." },
  ],
  alekhine: [
    { n: "...Ne4 gets hunted", p: "1.e4 Nf6 2.e5 Ne4", bad: "Ne4", good: ["Nd5"], why: "The knight has no safe squares on e4. Pawn moves chase it from square to square, and each one gains White space and time.", bite: "3.d3 Nc5 4.d4 Ne6 5.d5 Nc5 6.b4 Nca6", kid: "Your knight gets chased by pawns all over the board." },
  ],
  pirc: [
    { n: "Knight gets chased in the Austrian", p: "1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.f4 Bg7 5.Nf3 Nc6 6.d5 Nb8 7.e5 Ng4", bad: "Ng4", good: ["dxe5", "Nfd7"], why: "The knight has no good squares. h3 kicks it again, and White's pawns gain huge space with tempo.", bite: "8.h3 Nh6", kid: "Your knight keeps getting chased. White's pawns take over." },
  ],
  modern: [
    { n: "...Nc6 gets kicked around", p: "1.e4 g6 2.d4 Bg7 3.Nc3 d6 4.Be3 Nc6 5.d5 Ne5 6.f4 Ng4", bad: "Ng4", good: ["Nd7", "Ned7"], why: "Knights in front of White's pawn chain become targets. Bd4 offers a trade, and Black has lost time for nothing.", bite: "7.Bd4 Bxd4 8.Qxd4 N4f6", kid: "Your knight keeps running away while White builds a big center." },
  ],
  petrov: [
    { n: "3...Nxe4 and 4...Nf6?? Nc6+", p: "1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nxe4 4.Qe2 Nf6", bad: "Nf6", good: ["Qe7"], why: "Copying White's moves fails here. The e-file is open, so Nc6+ is a discovered check from the queen, and the knight also attacks your queen.", bite: "5.Nc6+", kid: "The knight jumps with check AND attacks your queen. Ouch!" },
    { n: "...d5 leaves the knight pinned", p: "1.e4 e5 2.Nf3 Nf6 3.Nxe5 d6 4.Nf3 Nxe4 5.Qe2 d5", bad: "d5", good: ["Qe7"], why: "Your e4 knight is pinned to your king by the queen on e2. d3 attacks it and it can't move.", bite: "6.d3 Qe7 7.dxe4 dxe4 8.Nfd2", kid: "Your knight is stuck protecting the king, and a pawn takes it." },
  ],
  philidor: [
    { n: "Legal's Mate: ...Bxd1??", p: "1.e4 e5 2.Nf3 d6 3.Bc4 Bg4 4.Nc3 g6 5.Nxe5 Bxd1", bad: "Bxd1", good: ["dxe5", "Be6"], why: "Taking the queen looks huge, but White has a mating net: Bxf7+ drives your king to e7, and Nd5 is checkmate.", bite: "6.Bxf7+ Ke7 7.Nd5#", kid: "You took the queen, but White checkmates you in two moves!" },
    { n: "...Bg4 hands White a lead (Opera Game)", p: "1.e4 e5 2.Nf3 d6 3.d4 Bg4", bad: "Bg4", good: ["Nf6", "exd4", "Nd7"], why: "The pin doesn't hold. After dxe5 you trade your bishop for the knight, White's queen comes out with tempo and your queenside is undeveloped. This is how Morphy won the Opera Game.", bite: "4.dxe5 Bxf3 5.Qxf3 dxe5 6.Bc4 Nf6 7.Qb3", kid: "You traded your bishop and fell way behind. White's queen and bishop attack fast." },
  ],
  stafford: [
    { n: "dxe4?? and the queen falls", p: "1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6 4.Nxc6 dxc6 5.e5 Ne4 6.d3 Bc5 7.dxe4", bad: "dxe4", good: ["Be3", "Qe2"], why: "Taking the knight opens the d-file. ...Bxf2+ drags your king away from d1, and Black's queen takes yours.", bite: "Bxf2+ 8.Kxf2 Qxd1", kid: "The bishop checks the king, and then White's queen is left alone." },
    { n: "hxg4?? opens the h-file", p: "1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6 4.Nxc6 dxc6 5.Nc3 Bc5 6.Bc4 Ng4 7.O-O Qh4 8.h3 h5 9.hxg4", bad: "hxg4", good: ["d4"], why: "Taking the knight opens the h-file. Black's rook on h8 now backs up the queen, and ...Qh2 is checkmate unless White gives up a lot of material.", bite: "hxg4 10.d3 Qh2#", kid: "Taking the knight opened a road to your king. The queen and rook checkmate!" },
  ],
  berlin: [
    { n: "...exd4 opens the e-file on your king", p: "1.e4 e5 2.Nf3 Nc6 3.Bb5 Nf6 4.O-O Nxe4 5.d4 exd4", bad: "exd4", good: ["Nd6"], why: "With your king still on e8, opening the e-file is dangerous. Re1 pins the e4 knight, and White picks up material.", bite: "6.Re1 f5 7.Nxd4", kid: "The rook stares down the open road at your king. Your knight can't move." },
  ],
  qg: [
    { n: "Elephant Trap: Nxd5??", p: "1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 5.cxd5 exd5 6.Nxd5", bad: "Nxd5", good: ["e3", "Nf3"], why: "The d5 pawn looks pinned and free. But Black takes the knight, gives up the queen, then Bb4+ wins your queen back and Black ends up a piece ahead.", bite: "Nxd5 7.Bxd8 Bb4+ 8.Qd2 Bxd2+ 9.Kxd2 Kxd8", kid: "You thought you won a pawn, but Black wins a whole piece." },
    { n: "Cambridge Springs: castling drops the g5 bishop", p: "1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 5.e3 c6 6.Nf3 Qa5 7.Bd3 Ne4 8.O-O", bad: "O-O", good: ["Bxe4", "cxd5"], why: "Castling ignores the knight on e4. Black takes on g5, ...dxc4 clears the fifth rank, and the a5 queen takes back on g5: Black wins a piece.", bite: "Nxg5 9.Nxg5 dxc4 10.Bxc4 Qxg5", kid: "Black's queen was watching your bishop from far away along the row." },
  ],
  london: [
    { n: "...Qxb2? and Nxd5 hunts the queen", p: "1.d4 d5 2.Bf4 c5 3.e3 Qb6 4.Nc3 Qxb2", bad: "Qxb2", good: ["Nc6", "Nf6", "cxd4"], why: "Grabbing b2 takes the queen far from home and leaves d5 and c7 weak. Nxd5 threatens Nc7+, Rb1 chases the queen, and the knight forks king and rook.", bite: "5.Nxd5 Bf5 6.Rb1 Qxa2 7.Nc7+ Kd8 8.Nxa8", kid: "Black's queen went shopping, and White's knight forked the king and rook." },
  ],
  catalan: [
    { n: "e4 drops a pawn", p: "1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2 Be7 5.Nf3 O-O 6.O-O dxc4 7.e4", bad: "e4", good: ["Qc2", "Ne5", "Qa4"], why: "Your g2 bishop can't guard e4 because the f3 knight is in the way. ...Nxe4 wins a second pawn.", bite: "Nxe4 8.Qc2 Nd6", kid: "Your bishop's view was blocked. Black takes the pawn for free." },
  ],
  trompowsky: [
    { n: "Nd2 lets Black win d4", p: "1.d4 Nf6 2.Bg5 Ne4 3.Bf4 c5 4.f3 Qa5+ 5.Nd2", bad: "Nd2", good: ["c3"], why: "Blocking with the knight lets Black trade it off and trade queens, and then ...cxd4 wins your center pawn.", bite: "Nxd2 6.Qxd2 Qxd2+ 7.Kxd2 cxd4", kid: "You blocked with the wrong piece, and your middle pawn got taken." },
  ],
  jobava: [
    { n: "...c5? and Nc7+ forks", p: "1.d4 d5 2.Nc3 Nf6 3.Bf4 e6 4.Nb5 c5", bad: "c5", good: ["Na6", "Bd6", "Bb4+"], why: "The b5 knight and the f4 bishop both aim at c7. ...c5 ignores that, and Nc7+ forks your king and the a8 rook.", bite: "5.Nc7+ Kd7 6.Nxa8", kid: "The knight jumps in and attacks the king and the rook at the same time." },
    { n: "...Bd7? doesn't guard c7", p: "1.d4 d5 2.Nc3 Nf6 3.Bf4 e6 4.Nb5 Bd7", bad: "Bd7", good: ["Na6", "Bd6", "Bb4+"], why: "c7 is attacked twice and defended once. White takes on c7 with check, and when the queen takes back, the f4 bishop takes the queen.", bite: "5.Nxc7+ Qxc7 6.Bxc7", kid: "Two White pieces were aiming at c7. Black's queen gets taken." },
  ],
  english: [
    { n: "Trading away your fianchetto bishop", p: "1.c4 e5 2.Nc3 Nf6 3.g3 d5 4.cxd5 Nxd5 5.Bg2 Nb6 6.d3 Nc6 7.Bxc6+", bad: "Bxc6+", good: ["Nf3", "Be3", "a3"], why: "It doesn't add value. The g2 bishop is the heart of the English. Giving it up for a knight leaves the light squares around your king weak.", bite: "bxc6", kid: "That bishop was guarding your king's house. Don't give it away!" },
    { n: "The e5 pawn isn't free", p: "1.c4 e5 2.Nc3 Nf6 3.g3 d5 4.cxd5 Nxd5 5.Bg2 Nb6 6.Nf3 Nc6 7.O-O Be7 8.d3 O-O 9.Nxe5", bad: "Nxe5", good: ["a3", "Be3", "Rb1"], why: "The c6 knight guards e5. You lose a knight for a pawn.", bite: "Nxe5", kid: "That pawn had a guard. You lost a knight." },
  ],
  reti: [
    { n: "Nxe5 against a guarded pawn", p: "1.Nf3 d5 2.c4 dxc4 3.Qa4+ Nc6 4.Qxc4 e5 5.Nxe5", bad: "Nxe5", good: ["d3", "e3", "Nc3"], why: "The c6 knight guards e5. You lose the knight for one pawn, and Black's pieces come out with tempo.", bite: "Nxe5 6.Qe4 Bd6 7.d4 Nf6", kid: "That pawn was guarded. You lost your knight." },
    { n: "Knight sac that doesn't work", p: "1.Nf3 d5 2.c4 d4 3.e3 c5 4.exd4 cxd4 5.d3 Nc6 6.g3 e5 7.Bg2 Nf6 8.O-O Bd6 9.Nxe5", bad: "Nxe5", good: ["Re1", "Bg5", "a3"], why: "e5 is guarded by the bishop and the knight. You get one pawn for the knight, and f4 doesn't win it back because the knight just steps away.", bite: "Nxe5 10.f4 Nc6 11.f5 O-O", kid: "You gave a knight away and got only a pawn." },
  ],
  kia: [
    { n: "Nxe5? and the pawn was guarded", p: "1.Nf3 d5 2.g3 Bg4 3.Bg2 Nd7 4.O-O e5 5.d3 c6 6.Nxe5", bad: "Nxe5", good: ["Nbd2", "h3", "c4"], why: "The d7 knight guards e5. You lose a knight for one pawn, and pushing f4 only chases Black's knight for a move or two.", bite: "Nxe5 7.f4 Ng6 8.h3 Bc8 9.f5 Ne5", kid: "That pawn had a guard. You lost your knight." },
  ],
  bird: [
    { n: "From's Gambit: Nc3??", p: "1.f4 e5 2.fxe5 d6 3.exd6 Bxd6 4.Nc3", bad: "Nc3", good: ["Nf3"], why: "Only Nf3 guards h4. After 4.Nc3, ...Qh4+ forces g3, and the queen and bishop mate on g3.", bite: "Qh4+ 5.g3 Qxg3+ 6.hxg3 Bxg3#", kid: "You left a door open, and Black's queen and bishop checkmate you!" },
  ],
  colle: [
    { n: "Greek Gift with the f6 knight still home", p: "1.d4 d5 2.Nf3 Nf6 3.e3 e6 4.Bd3 c5 5.c3 Nc6 6.Nbd2 Bd6 7.O-O O-O 8.Bxh7+", bad: "Bxh7+", good: ["dxc5", "e4", "Qe2"], why: "The Greek Gift only works when the f6 knight is gone. Here it recaptures on h7 and then comes back to defend. You're just a bishop down.", bite: "Nxh7 9.Ng5 Nf6", kid: "Black's knight protected the king. You lost your bishop." },
  ],
  qgd: [
    { n: "...Nd5 leaves a piece loose", p: "1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Be7 5.e3 O-O 6.Nf3 dxc4 7.Bxc4 Nd5", bad: "Nd5", good: ["c5", "a6", "Nbd7"], why: "After the trades on e7 and d5, the d5 pawn falls to the bishop. You end up a pawn down.", bite: "8.Bxe7 Qxe7 9.Nxd5 exd5 10.Bxd5", kid: "Trading everything left a pawn without a friend." },
  ],
  qga: [
    { n: "Holding c4 with ...b5", p: "1.d4 d5 2.c4 dxc4 3.e3 b5", bad: "b5", good: ["Nf6", "e5"], why: "Defending the c4 pawn with ...b5 fails. a4 and axb5 open the long diagonal, and Qf3 wins the rook in the corner.", bite: "4.a4 c6 5.axb5 cxb5 6.Qf3", kid: "Holding on to the pawn opens a road to your rook." },
  ],
  slav: [
    { n: "...Bf5 too early: b7 is weak", p: "1.d4 d5 2.c4 c6 3.Nf3 Bf5", bad: "Bf5", good: ["Nf6"], why: "Your bishop left the queenside. After cxd5 and Qb3, the b7 pawn falls.", bite: "4.cxd5 cxd5 5.Qb3 Nc6 6.Qxb7 Bd7 7.Qb3", kid: "Your bishop left, and the queen grabs a pawn on b7." },
    { n: "...b5 to hold c4", p: "1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 dxc4 5.a4 b5", bad: "b5", good: ["Bf5", "Bg4", "e6"], why: "With a4 already played, ...b5 just loses a pawn. axb5 cxb5 Nxb5.", bite: "6.axb5 cxb5 7.Nxb5", kid: "Holding on with that pawn just gives it away." },
  ],
  semislav: [
    { n: "Bxb5?? the b5 pawn is guarded", p: "1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 e6 5.e3 Nbd7 6.Bd3 dxc4 7.Bxc4 b5 8.Bxb5", bad: "Bxb5", good: ["Bd3", "Be2", "Bb3"], why: "The b5 pawn looks loose, but the c6 pawn guards it. White gets two pawns for a whole bishop, and ...Qa5+ stops any follow-up.", bite: "cxb5 9.Nxb5 Qa5+ 10.Nc3", kid: "That pawn had a guard. White lost a bishop for two little pawns." },
  ],
  kid: [
    { n: "...Nxe4? the fork trick that isn't", p: "1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O exd4 8.Nxd4 Nxe4", bad: "Nxe4", good: ["Re8", "Nc6"], why: "Black hopes ...Bxd4 wins the piece back along the long diagonal, but White's queen guards d4. After Nxe4 Bxd4 Qxd4 Black is simply a knight down.", bite: "9.Nxe4 Bxd4 10.Qxd4", kid: "The trick needed the knight on d4 to be alone, but White's queen was guarding it." },
  ],
  nimzo: [
    { n: "...Be7: retreating the pin", p: "1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 4.a3 Be7", bad: "Be7", good: ["Bxc3+"], why: "It doesn't make sense. The Nimzo's idea is to trade on c3 and stop e4. Retreating loses two tempi and lets White take the whole center.", bite: "5.e4 d6 6.Nf3 O-O 7.Bd3", kid: "You moved back and forth. White builds a huge center." },
  ],
  qid: [
    { n: "Giving up the Bb7 for nothing", p: "1.d4 Nf6 2.c4 e6 3.Nf3 b6 4.g3 Bb7 5.Bg2 Bxf3", bad: "Bxf3", good: ["Be7", "Bb4+", "c5"], why: "It doesn't add value. Your fianchetto bishop is what controls e4 and d5. Trading it for a knight gives White the bishop pair and a strong grip on the light squares.", bite: "6.Bxf3 c6 7.Nc3 d5 8.O-O", kid: "That bishop was your best piece. Don't trade it for nothing." },
    { n: "...Bxc4?? drops a bishop", p: "1.d4 Nf6 2.c4 e6 3.Nf3 b6 4.g3 Ba6 5.b3 Bb4+ 6.Bd2 Bxd2+ 7.Qxd2 Bxc4", bad: "Bxc4", good: ["O-O", "d5", "c6"], why: "c4 is defended by the b3 pawn. You lose a bishop for a pawn.", bite: "8.bxc4", kid: "That pawn was guarded. You lost your bishop." },
  ],
  grunfeld: [
    { n: "...Nb4 gets chased", p: "1.d4 Nf6 2.c4 g6 3.Nc3 d5 4.cxd5 Nxd5 5.e4 Nb4", bad: "Nb4", good: ["Nxc3", "Nb6"], why: "The knight has no stable square. a3 and d5 kick it around while White's center grows.", bite: "6.a3 N4c6 7.d5 Ne5 8.f4 Ned7", kid: "Your knight keeps running while White's pawns march." },
  ],
  benoni: [
    { n: "...Nbd7?? in the Taimanov", p: "1.d4 Nf6 2.c4 c5 3.d5 e6 4.Nc3 exd5 5.cxd5 d6 6.e4 g6 7.f4 Bg7 8.Bb5+ Nbd7", bad: "Nbd7", good: ["Nfd7"], why: "Blocking with the b8 knight lets e5 hit the f6 knight, and the passed e-pawn crashes through to e6.", bite: "9.e5 dxe5 10.fxe5 Nh5 11.e6", kid: "White's pawns smash forward through your position." },
    { n: "Grabbing e4 isn't free", p: "1.d4 Nf6 2.c4 c5 3.d5 e6 4.Nc3 exd5 5.cxd5 d6 6.e4 g6 7.Nf3 Bg7 8.Be2 Nxe4", bad: "Nxe4", good: ["O-O"], why: "The c3 knight guards e4. You lose a knight for a pawn, and the e2 bishop stops any pin on the e-file.", bite: "9.Nxe4 Qe7 10.Nfd2", kid: "That pawn had a guard. Your knight got taken." },
  ],
  benko: [
    { n: "...e6 instead of the gambit", p: "1.d4 Nf6 2.c4 c5 3.d5 b5 4.cxb5 e6", bad: "e6", good: ["a6"], why: "The Benko works because of ...a6 and open files. After ...e6 you're just a pawn down, and Qxd5 even hits the a8 rook.", bite: "5.Nc3 exd5 6.Nxd5 Nxd5 7.Qxd5", kid: "You forgot your plan. Now you're down a pawn and your rook is in danger." },
    { n: "Greedy queen raid", p: "1.d4 Nf6 2.c4 c5 3.d5 b5 4.cxb5 a6 5.bxa6 Qa5+ 6.Bd2 Qb6 7.Nc3 Qxb2", bad: "Qxb2", good: ["Bxa6", "g6"], why: "Grabbing b2 lets your queen get chased. Nb5 then forks c7 and your rook.", bite: "8.Rb1 Qa3 9.Nb5 Qxa2 10.Nc7+ Kd8 11.Nxa8", kid: "Your queen went shopping and White's knight forked your king and rook." },
  ],
  dutch: [
    { n: "...Rh6?? and Bg6 is mate", p: "1.d4 f5 2.Bg5 h6 3.Bh4 g5 4.Bg3 f4 5.e3 h5 6.Bd3 Rh6", bad: "Rh6", good: ["fxg3", "e6"], why: "Your kingside pawns are all pushed, so the e8–h5 diagonal is wide open. Qxh5+ sacrifices the queen, and Bg6 is checkmate.", bite: "7.Qxh5+ Rxh5 8.Bg6#", kid: "Too many pawn moves opened a road to your king. White checkmates!" },
  ],
  budapest: [
    { n: "Kieninger Trap: axb4?? and Nd3 is mate", p: "1.d4 Nf6 2.c4 e5 3.dxe5 Ng4 4.Nf3 Nc6 5.Bf4 Bb4+ 6.Nbd2 Qe7 7.a3 Ngxe5 8.axb4", bad: "axb4", good: ["Nxe5", "e3"], why: "Taking the bishop opens the way for ...Nd3. Your own pawns and pieces box in the king, and the knight checks it with the queen on e7 behind: smothered mate.", bite: "Nd3#", kid: "White's own pieces trap the king, and one knight jump is checkmate!" },
  ],
  albin: [
    { n: "...Bg4 lets Qb3 hit b7", p: "1.d4 d5 2.c4 e5 3.dxe5 d4 4.Nf3 Bg4", bad: "Bg4", good: ["Nc6"], why: "Your bishop left b7 unguarded. Qb3 attacks it, and after the trades White is a pawn up with the safer king.", bite: "5.Qb3 Bxf3 6.Qxb7 Nd7 7.gxf3", kid: "Your bishop left, and White's queen gobbles a pawn." },
    { n: "Lasker Trap: Bxb4?? and the pawn becomes a knight", p: "1.d4 d5 2.c4 e5 3.dxe5 d4 4.e3 Bb4+ 5.Bd2 dxe3 6.Bxb4", bad: "Bxb4", good: ["fxe3"], why: "Taking the bishop lets the e3 pawn take on f2 with check. After Ke2 it captures on g1 and promotes to a knight with check, and Black wins lots of material.", bite: "exf2+ 7.Ke2 fxg1=N+ 8.Ke1 Qh4+", kid: "The little pawn marches all the way and turns into a knight with check!" },
  ],
};
export default M;

// ---------- helpers (used by app.js Mistakes tab and kids.js) ----------

let OPMAP = null;
function opMap() {
  if (!OPMAP) { OPMAP = {}; for (const op of [...D1, ...D2, ...D3, ...D4, ...D5, ...D6]) OPMAP[op.id] = op; }
  return OPMAP;
}
// Raw entries for an opening: this file first (original 50), else the opening's own `mistakes` field (d5/d6).
export function rawMistakes(opId) {
  if (M[opId] && M[opId].length) return M[opId];
  const op = opMap()[opId];
  return (op && op.mistakes) || [];
}
const clean = (s) => String(s || "").replace(/[!?]+$/, "").replace(/[+#]+$/, "");
// First sentence of a text (the one-sentence reason).
export function firstSentence(t) {
  const m = String(t || "").match(/^.*?[.!?](?=\s+[A-Z(…"]|$)/);
  return (m ? m[0] : String(t || "")).trim();
}
const CACHE = new Map();
/**
 * Playable, validated mistakes for an opening.
 * Each item: { i, id, n, why, reason (first sentence of why), kid, mover ('w'|'b'), punisher,
 *   pre: moves before the bad move, badMove, bite: punishment moves, good: [{san,from,to}],
 *   fenBefore, fenAfter, fenEnd, mate, endNote }
 * Move objects come from tree.playLine: { san, from, to, fen, cm, check, mate }.
 * Broken entries (illegal moves) are skipped, so callers never crash.
 */
export function mistakesFor(opId) {
  if (CACHE.has(opId)) return CACHE.get(opId);
  const out = [];
  rawMistakes(opId).forEach((x, i) => {
    try {
      const pm = playLine(x.p, opId + " mistake p").moves;
      const all = playLine(x.p + " " + (x.bite || ""), opId + " mistake bite").moves;
      if (!pm.length || all.length <= pm.length) return;
      const badMove = pm[pm.length - 1];
      if (x.bad && clean(badMove.san) !== clean(x.bad)) return;
      const pre = pm.slice(0, -1);
      const fenBefore = pre.length ? pre[pre.length - 1].fen : START;
      const mover = fenBefore.split(" ")[1];
      const bite = all.slice(pm.length);
      const good = [];
      for (const g of x.good || []) {
        try { const gm = new Chess(fenBefore).move(clean(g)); if (gm.san !== badMove.san) good.push({ san: gm.san, from: gm.from, to: gm.to }); } catch (e) { /* skip */ }
      }
      const lastBite = bite[bite.length - 1];
      out.push({
        i, id: opId + "-" + i, n: x.n, why: x.why || "", reason: firstSentence(x.why), kid: x.kid || firstSentence(x.why),
        mover, punisher: mover === "w" ? "b" : "w", pre, badMove, bite, good,
        fenBefore, fenAfter: badMove.fen, fenEnd: lastBite.fen, mate: !!lastBite.mate,
        endNote: lastBite.cm || "",
      });
    } catch (e) { /* skip invalid entry */ }
  });
  CACHE.set(opId, out);
  return out;
}
// Kid-simple list for the Kids tab: [{ id, n, kid, fenBefore, fenAfter, badMove, bite, mover }]
export function kidMistakesFor(opId) {
  return mistakesFor(opId).map((m) => ({ id: m.id, n: m.n, kid: m.kid, fenBefore: m.fenBefore, fenAfter: m.fenAfter, badMove: m.badMove, bite: m.bite, mover: m.mover, mate: m.mate }));
}
