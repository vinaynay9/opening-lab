// "Club favorite" lines for openings 76–100 (d6.js): frequent, slightly sub-optimal opponent replies
// and the recommended answer. Same shape as club.js; merged into each opening's tree with a club flag.
export default {
torre: [
["Club favorite: 2...b6 (Queen's Indian setup)","d4 Nf6 Nf3 b6 {Black plans ...Bb7 to control e4 from far away.} Bg5 {Same setup as always: pressure the f6-knight, which also guards e4.} Bb7 Nbd2 {The knight supports e4, the square Black's bishop is fighting for.} e6 e3 Be7 Bd3 {The bishop contests e4 head-on and aims at h7.} c5 c3 {Keep d4 rock solid so ...cxd4 never opens lines for Black.} O-O O-O {Plan: Qe2 and e4. Once the e4-pawn stands, Black's b7-bishop bites on granite.}"],
["Club favorite: 3...Ne4 vs 2...d5 (chasing the bishop)","d4 Nf6 Nf3 d5 Bg5 Ne4 {Very common: the knight jumps forward and hits your bishop at once.} Bf4 {Keep the bishop! On f4 it can't be traded off and still controls e5.} c5 e3 {d4 is supported and the f1-bishop is free.} Nc6 Bd3 {Challenge the e4-knight. If it stays, Nbd2 and Bxe4 or Nxe4 remove it; you are comfortable either way.}"],
["Club favorite: 4...Qb6 (grabbing at b2)","d4 Nf6 Nf3 e6 Bg5 c5 e3 Qb6 {Black's queen hits b2. Club players love grabbing that pawn.} Nbd2 {Let it go! Nbd2 develops and keeps your knight from being hit later.} Qxb2 {Greedy: the queen goes far from home.} Bd3 {Develop fast. Rb1 comes next and Black's queen must run.} d5 Rb1 {Kick the queen.} Qa3 Bb5+ {Check! Black has to block.} Bd7 Bxf6 gxf6 {Black's kingside pawns are wrecked and White has every piece in play: full value for the pawn.}"]
],
veresov: [
["Club favorite: 3...Ne4 (hitting the bishop)","d4 d5 Nc3 Nf6 Bg5 Ne4 {Black jumps forward to attack the bishop and trade a pair of knights.} Nxe4 {Take: Black's pawn comes to e4 where it can be attacked.} dxe4 c3 {Make room for the queen to come to b3 or a4, hitting b7 and e4.} f6 {Black kicks your bishop.} Bf4 {The bishop stays active on the h2-b8 diagonal.} Nc6 Qb3 {Your queen hits b7 and eyes e6. Black's pawns on e4 and f6 are loose and his kingside is weakened.}"],
["Club favorite: 3...h6 (asking the bishop)","d4 d5 Nc3 Nf6 Bg5 h6 {A very common reflex: kick the bishop at once.} Bxf6 {Trade and give Black doubled pawns.} exf6 e3 {Solid: develop the f1-bishop next.} c6 Bd3 {Plan: Qf3 or Nge2, then e4 to open the center while Black's extra bishop is still blocked by his own pawns.}"]
],
bdg: [
["Club favorite: 4...e5 (counter-attack)","d4 d5 e4 dxe4 Nc3 Nf6 f3 e5 {Black gives the pawn back to free his game and hit d4.} dxe5 {Take and attack the f6-knight.} Qxd1+ {Black trades queens, hoping your king gets stuck.} Kxd1 {Your king is fine in the center with the queens gone.} Nfd7 Nxe4 {You've won back the gambit pawn, and the e5-pawn cramps Black's pieces. White is better.}"],
["Club favorite: 4...e3 (give it back)","d4 d5 e4 dxe4 Nc3 Nf6 f3 e3 {Black returns the pawn at once so your f-pawn is not useful.} Bxe3 {Take with a developing move.} e6 Qd2 {Plan O-O-O, then Bd3, Nge2 and a kingside pawn storm with g4. You have a free lead in development and no pawn deficit.}"],
["Club favorite: 4...c6 (Ziegler)","d4 d5 e4 dxe4 Nc3 Nf6 f3 c6 {Black protects d5 and b5 before deciding.} Nxe4 {No need to gambit: just win the pawn back.} Nbd7 Nxf6+ Nxf6 c3 {Material is level and White has the freer game with a solid d4-pawn. Next Bd3 and Ne2.}"]
],
stonewall: [
["Club favorite: 3...Bg4 (hitting your queen)","d4 d5 e3 Nf6 Bd3 Bg4 {With your e-pawn on e3, the bishop attacks your queen on d1 directly!} f3 {Block the attack and hit the bishop with a pawn at the same time.} Bd7 e4 {The bishop has been chased away, so take the center at once.} dxe4 fxe4 {Two big center pawns. Plan Nf3, O-O and a kingside attack down the open f-file.}"],
["Club favorite: 3...Nc6 (heading for b4)","d4 d5 e3 Nf6 Bd3 Nc6 {Black eyes b4 to trade off your attacking bishop.} f4 {Build the wall anyway.} Bg4 {Again the bishop hits d1.} Nf3 {Block with the knight. From now on, don't move it while the bishop pins it!} Nb4 Bd2 {Meet the knight. If ...Nxd3, recapture and your center stays.} e6 Bxb4 Bxb4+ Nbd2 {Balanced: you gave up a bishop, but kept your strong center and your plan of Ne5 and Qe2.}"]
],
tarrasch: [
["Club favorite: 4.dxc5 (grabbing a pawn)","d4 d5 c4 e6 Nc3 c5 dxc5 {White takes the c5-pawn, hoping to keep it.} Bxc5 {Simply recapture: you've developed a piece for free.} cxd5 exd5 {You get the typical Tarrasch isolated pawn, but with your bishop already out.} Nf3 Nf6 {Next ...O-O, ...Nc6 and ...Be6. Your pieces are freer than White's.}"],
["Club favorite: 5.dxc5 (and ...d4!)","d4 d5 c4 e6 Nc3 c5 cxd5 exd5 dxc5 {White grabs c5. Do not lazily recapture: ...Bxc5? drops d5.} d4 {Kick the knight! The d-pawn gains space with tempo.} Ne4 Nf6 {Challenge the knight and develop.} Nxf6+ Qxf6 {Your queen is active and ...Bxc5 next wins the pawn back with a lead in development.}"],
["Club favorite: 6.e3 (quiet)","d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 e3 {Calm and common: White avoids sharp lines but locks in his c1-bishop.} Nf6 Be2 Bd6 {Aim at h2 and keep ...cxd4 in reserve.} O-O O-O {Your pieces are freer than White's: plan ...Re8, ...a6 and ...Bc7 + ...Qd6 toward the kingside.}"]
],
chigorin: [
["Club favorite: 4.e3 (quiet)","d4 d5 c4 Nc6 Nf3 Bg4 e3 {Very common: White protects d4 calmly but shuts in his c1-bishop.} e5 {Strike at once! Your pieces are out faster than White's.} dxe5 dxc4 {Open the position: the c4-pawn is yours for now, and your bishop on g4 still pins the knight.} Qa4 Bxf3 {Trade first so the queen can't take on c4 with tempo.} gxf3 Qd5 {Centralize: the queen hits e5, f3 and c4. Black is very active.}"],
["Club favorite: 4.Nc3 (develop)","d4 d5 c4 Nc6 Nf3 Bg4 Nc3 {Natural development, but it doesn't challenge your pin.} e6 {Solid: support d5 and open the f8-bishop.} cxd5 exd5 {Now your c8-bishop is outside the pawn chain, and the e-file is half-open.} Bf4 Bd6 {Offer to trade White's best minor piece. Then ...Nge7, ...O-O and ...Re8.}"]
],
englund: [
["Club favorite: 3.e4 (giving it back)","d4 e5 dxe5 Nc6 e4 {White builds a center instead of holding the extra pawn.} Nxe5 {Win the pawn back. Material is level and your knight sits in the center. Next ...Bc5 or ...Nf6, and if f4, the knight retreats to c6 or g6.}"],
["Club favorite: 3.Bf4 (holding e5)","d4 e5 dxe5 Nc6 Bf4 {White defends e5 with the bishop.} d6 {Hit e5 again and open your c8-bishop.} Nf3 Bg4 {Pin the knight that defends e5.} Nc3 Bxf3 {Remove the defender.} exf3 dxe5 {You've won the pawn back. White has the bishop pair but doubled f-pawns.}"]
],
bogo: [
["Club favorite: 4.Nc3 (into a Nimzo)","d4 Nf6 c4 e6 Nf3 Bb4+ Nc3 {White blocks with the knight: now you have a Nimzo-Indian.} O-O {Castle; the pin on c3 is annoying for White.} e3 d5 {Claim the center.} Bd3 c5 {Hit d4 from the side.} O-O Nc6 {Balanced: pressure on d4 and c4, and ...dxc4 with ...Bxc3 ideas.}"],
["Club favorite: 5.Bxb4 (trade at once)","d4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Qe7 Bxb4 {White trades bishops right away.} Qxb4+ {Recapture with check.} Qd2 Qxd2+ {Trade queens: the endgame is very comfortable.} Nbxd2 d6 {Next ...Nbd7, ...e5 and ...Ke7. Black has no weaknesses.}"],
["Club favorite: 5.e3 (and the ...d6?? trap)","d4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Qe7 e3 {Solid but slow.} O-O {Castle. Careful: ...d6?? would block your queen's guard of the b4-bishop and drop it to Bxb4.} Bd3 d5 {Claim the center. If Bxb4, Qxb4+ and the queens come off.}"]
],
oldindian: [
["Club favorite: 4.Bg5 (pin)","d4 Nf6 c4 d6 Nc3 e5 Bg5 {White pins the knight.} Be7 {Unpin calmly.} Nf3 Nbd7 {Support e5.} e3 O-O {Solid. Plan ...c6, ...Re8 and ...Bf8, or ...exd4 to free your pieces.}"],
["Club favorite: 4.e4 (big center)","d4 Nf6 c4 d6 Nc3 e5 e4 {White grabs the center, but leaves d4 to be taken.} exd4 {Take: White's queen has to come out.} Qxd4 Nc6 {Hit the queen with a developing move.} Qd2 g6 {Fianchetto: the g7-bishop will rake the long diagonal. Black is fine.}"],
["Club favorite: 5.Nf3 (keeping queens)","d4 Nf6 c4 d6 Nc3 e5 dxe5 dxe5 Nf3 {White develops instead of trading queens.} Qxd1+ {You trade instead: White's king loses the right to castle.} Kxd1 Nc6 {Develop and guard e5. Equal, and it's White's king that is awkward.}"]
],
leningrad: [
["Club favorite: 7.b3 (double fianchetto)","d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O b3 {White prepares Bb2 to fight your g7-bishop.} d6 {Prepare ...e5.} Bb2 a5 {Grab queenside space: ...a4 can bother the b3-pawn.} c4 Qe8 {Prepare ...e5 with the queen. White has a small edge in space, as usual in the Leningrad, but Black's plan is clear.}"],
["Club favorite: 7.c3 (quiet)","d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c3 {Solid, but it gives up the fight for e4 and d5.} d6 {Prepare ...e5.} Nbd2 a5 {Space on the queenside. Next ...Qe8 and ...e5, or ...Ne4 when it can't be traded off easily.}"]
],
dutchstonewall: [
["Club favorite: 5.Nc3 (developing)","d4 f5 c4 Nf6 g3 e6 Bg2 d5 Nc3 {White develops naturally.} c6 {Complete the wall.} Nf3 Bd6 {The good bishop eyes h2.} O-O O-O {Same plans as always: ...Ne4, ...Nd7 and ...Qe8-h5.}"],
["Club favorite: 5.Nh3 (heading for f4)","d4 f5 c4 Nf6 g3 e6 Bg2 d5 Nh3 {White's knight heads for f4 to hit e6 and d5.} c6 {Complete the wall.} O-O Bd6 {Your bishop eyes the knight's landing square on f4.} Nc3 O-O {Solid: if Nf4, ...Bxf4 trades it off.}"],
["Club favorite: 7.Qc2 (aiming at e4)","d4 f5 c4 Nf6 g3 e6 Bg2 d5 Nf3 c6 O-O Bd6 Qc2 {White prepares Bf4 and Nbd2 to control e4.} O-O {Castle; the queen on c2 doesn't threaten anything yet.} Bf4 Bxf4 gxf4 {Trade: White's pawns are damaged.} Nbd7 {Next ...Ne4 and ...Qe7.}"]
],
staunton: [
["Club favorite: 4...c6 (supporting d5)","d4 f5 e4 fxe4 Nc3 Nf6 Bg5 c6 {Black wants ...d5 and ...Qa5 or ...Qb6.} f3 {Open lines: offer a second pawn.} d5 fxe4 {Recapture and open the f-file.} dxe4 Bc4 {Aim at g8 and f7. Then Nge2-g3 wins back e4 with a big lead.}"],
["Club favorite: 4...b6 (fianchetto)","d4 f5 e4 fxe4 Nc3 Nf6 Bg5 b6 {Black wants ...Bb7 to protect e4.} f3 {Break the support at once.} exf3 Nxf3 {Develop with a recapture.} Bb7 Bd3 {Aim at h7.} e6 O-O {Every White piece is aimed at Black's king. Plan Ne5 and Qg4 or Rxf6 sacrifices.}"],
["Club favorite: 4...e5?? (counter-punch)","d4 f5 e4 fxe4 Nc3 Nf6 Bg5 e5 {Black hits d4, but forgets the f6-knight.} dxe5 {Attack the knight.} Bb4 exf6 {Take the knight: Black's pin on c3 is too slow. White is a piece up.}"]
],
fourpawns: [
["Club favorite: 6...e5 (immediate)","d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 e5 {Black strikes at once.} fxe5 dxe5 d5 {Close the center: your d5-pawn cramps Black, and the e5-pawn blocks his g7-bishop.} Nbd7 Bd3 {Develop and protect e4. Plan O-O, Qe1-h4 and an attack.}"],
["Club favorite: 6...Bg4 (pin)","d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 Bg4 {Black pins the knight that supports e5.} Be2 {Unpin.} Nbd7 {Natural, but too slow.} e5 {Push now: the f6-knight is kicked and Black's pieces are tangled.} Ne8 Ng5 {Offer a bishop trade on your terms, then h4-h5 can follow.}"],
["Club favorite: 6...Nc6 (hitting d4)","d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 Nc6 {Black eyes d4 and ...e5.} d5 {Kick the knight with a space-gaining move.} Nb4 Be2 {Simple development; the knight on b4 will be chased by a3.} c6 a3 Na6 {White keeps a big center and a space edge.}"]
],
ragozin: [
["Club favorite: 5.Bg5 (pin)","d4 d5 c4 e6 Nc3 Nf6 Nf3 Bb4 Bg5 {White pins your knight.} h6 {Ask the bishop.} Bxf6 Qxf6 {Black gets the bishop pair.} e3 O-O Rc1 dxc4 Bxc4 c5 {Hit d4: Black's pieces are active and the bishop pair helps in the long run.}"],
["Club favorite: 5.Qb3 (hitting b4)","d4 d5 c4 e6 Nc3 Nf6 Nf3 Bb4 Qb3 {The queen attacks your bishop.} c5 {Counter-attack: hit d4. Don't take on c4: ...dxc4?? Qxb4.} dxc5 Nc6 {Develop and defend b4. Black's lead in development compensates for c5.}"],
["Club favorite: 5.a3 (asking the bishop)","d4 d5 c4 e6 Nc3 Nf6 Nf3 Bb4 a3 {White kicks the bishop.} Bxc3+ {Take: White gets the bishop pair but doubled c-pawns.} bxc3 dxc4 {Hit the weak c-pawns. Black aims at c4 and c3 with ...Nc6-a5 and ...Qd5.}"]
],
exchslav: [
["Club favorite: 6...Bg4 (pinning)","d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Bf4 Nc6 e3 Bg4 {Black develops the bishop actively, but leaves b7 weak.} Qb3 {Hit b7.} Na5 {Black hits your queen.} Qa4+ {Check with tempo.} Bd7 Bb5 {Pin the bishop to the king. White keeps the initiative.}"],
["Club favorite: 5...a6 (stopping Nb5)","d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Bf4 a6 {Black stops Nb5 and Bb5 ideas, but spends a tempo.} e3 Nc6 Be2 {Develop calmly.} e6 Nf3 Bd6 Bxd6 Qxd6 O-O {White is a bit ahead in development: plan Rc1 and Na4-c5.}"],
["Club favorite: 3...e6 (passive)","d4 d5 c4 c6 cxd5 cxd5 Nc3 e6 {Solid, but the c8-bishop is locked in.} Bf4 {Develop actively.} Nc6 e3 Nf6 Nf3 {Plan Bd3, O-O and Rc1. Black's c8-bishop has no good square.}"]
],
larsen: [
["Club favorite: 1...c5","b3 c5 {Black takes space on the queenside.} Bb2 {Long diagonal first.} Nc6 e3 {Open the f1-bishop.} e5 {Black builds a Botvinnik-style center.} Nf3 {Hit e5 at once.} d6 Bb5 {Pin the c6-knight, the defender of e5. Plan Bxc6 and d4 or Nc4.}"],
["Club favorite: 1...f5 (Dutch setup)","b3 f5 {Black plays a Dutch.} Bb2 {Your bishop aims at g7 and e5.} Nf6 e3 e6 Nf3 Be7 Be2 O-O O-O {Calm: plan c4, Nc3 and d3 or d4. The b2-bishop is great against ...f5 setups.}"],
["Club favorite: 2...d6 (protecting e5)","b3 e5 Bb2 d6 {Black protects e5 with a pawn.} e3 {Calm development.} Nf6 c4 {Grab space.} g6 Nf3 {Develop and hit e5.} Bg7 d4 {Strike the center: White is comfortable.}"]
],
polish: [
["Club favorite: 1...c6 + ...Qb6","b4 c6 {Black eyes b4 with ...Qb6.} Bb2 Qb6 {Attack b4.} a3 {Defend it with a pawn.} a5 c4 {Grab space: if ...axb4, axb4 and your rook owns the a-file.}"],
["Club favorite: 2...f6 (holding e5)","b4 e5 Bb2 f6 {Black defends e5 with a pawn, weakening his king.} a3 {Protect b4 first.} d5 d4 {Strike the center.} exd4 Bxd4 {The bishop lands in the middle.} Nc6 Bb2 {Balanced: Black's ...f6 weakened the a2-g8 diagonal.}"],
["Club favorite: 1...a5 (attacking b4)","b4 a5 {Black hits b4 at once.} b5 {Push past: the pawn is safe on b5 and cramps Black.} d5 Bb2 {Long diagonal.} Nf6 e3 {Calm: plan c4, Nf3 and Be2.}"]
],
hippo: [
["Club favorite: 4.Bc4 (aiming at f7)","e4 g6 d4 Bg7 Nc3 d6 Bc4 {White's bishop eyes f7.} e6 {Blunt it: the bishop now bites on e6.} Nf3 Ne7 O-O h6 {Prepare ...g5 or ...Nd7 and keep Bg5 out.}"],
["Club favorite: 5.h4 (rushing the h-pawn)","e4 g6 d4 Bg7 Nc3 d6 Be3 e6 h4 {White wants h5 to open the h-file.} h5 {Stop it cold. Now Bg5 can be met by ...f6 or ...Bf6.} Qd2 a6 {Flexible: plan ...b5, ...Bb7 and ...Nd7.}"],
["Club favorite: 4.Nf3 + Be2 (classical)","e4 g6 d4 Bg7 Nc3 d6 Nf3 e6 Be2 Ne7 O-O {White plays normal developing moves.} Nd7 {Keep the Hippo structure.} Be3 b6 {Double fianchetto: ...Bb7, then ...h6 and ...g5 or ...c5.}"]
],
symenglish: [
["Club favorite: 5...e6 (aiming at d5)","c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 e6 {Black prepares ...Nge7 and ...d5.} O-O {Castle first.} Nge7 d4 {Strike now, before ...d5.} Nxd4 Nxd4 cxd4 Nb5 {Hit d4 and d6. White regains the pawn with the better structure.}"],
["Club favorite: 5...d6 (slow)","c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 d6 {Solid but slow. Careful: d4?? here drops a pawn after ...cxd4.} O-O {Castle first.} Nh6 d4 {Now d4 works: your pieces are ready.} O-O d5 {Gain space with tempo on the c6-knight.}"]
],
revsicilian: [
["Club favorite: 2.Nf3?! (inviting ...e4)","c4 e5 Nf3 {Natural, but it lets you gain space with tempo.} e4 {Kick the knight.} Nd4 Nc6 {Challenge it.} Nxc6 dxc6 {Your pieces come out easily: Black is comfortable.}"],
["Club favorite: 2.e3 (quiet)","c4 e5 e3 {A quiet English.} Nf6 Nc3 d5 {Take the center.} cxd5 Nxd5 {Like an Open Sicilian with colors reversed. Next ...Nc6, ...Be7 and ...O-O.}"],
["Club favorite: 3.e4 (Botvinnik)","c4 e5 Nc3 Nf6 e4 {White clamps d5.} Bc5 {Aim at f2.} Nf3 Ng4 {Hit f2 twice!} d4 exd4 {Take: White must give something back.} Na4 Bb4+ {Develop with check.}"]
],
neogrunfeld: [
["Club favorite: 4.cxd5 + e4 (early center)","d4 Nf6 c4 g6 g3 d5 cxd5 Nxd5 e4 {White kicks the knight early.} Nb6 {The safe square: on b4 the knight gets chased by d5 and a3.} Ne2 Bg7 Nbc3 O-O {Plan ...c5 or ...Nc6 + ...Bg4 to hit d4.}"],
["Club favorite: 4.Qa4+ (early check)","d4 Nf6 c4 g6 g3 d5 Qa4+ {An early check.} Bd7 {Block with tempo: the bishop attacks the queen.} Qd1 dxc4 {Grab the pawn: White's queen wasted time.} Bg2 Bc6 {Trade off White's best bishop. Black is better.}"],
["Club favorite: 3.Nc3 d5 (real Grünfeld)","d4 Nf6 c4 g6 Nc3 d5 {Now it's a true Grünfeld.} cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 {The Exchange Grünfeld: plan ...c5, ...Nc6 and ...Qa5 against d4.}"]
],
zukertort: [
["Club favorite: 3...Bg4 (pin)","Nf3 d5 d4 Nf6 e3 Bg4 {Black pins the knight.} c4 {Hit d5: now ...e6 is needed, and b7 becomes weak.} e6 Qb3 {Hit b7.} Qc8 Ne5 {Hit the bishop on g4. White has the initiative.}"],
["Club favorite: 3...c5 (early hit)","Nf3 d5 d4 Nf6 e3 c5 {Black hits d4 at once.} c3 {Keep d4 solid: the Colle structure.} e6 Bd3 Nc6 Nbd2 Bd6 O-O O-O {Plan dxc5 and e4, or Ne5 and f4.}"]
],
baltic: [
["Club favorite: 3.Qb3 (hitting b7 at once)","d4 d5 c4 Bf5 Qb3 {White attacks b7 and d5 right away. ...Nc6? fails here to cxd5.} e5 {The Baltic counter-gambit: hit d4 and open lines.} dxe5 Nc6 {Develop and hit e5. Black has active pieces for the pawn.} cxd5 Nb4 {Threat: ...Nc2+! White must be careful.}"],
["Club favorite: 3.e3 (solid)","d4 d5 c4 Bf5 e3 {Solid, but it locks in White's c1-bishop.} e6 Nc3 c6 {Slav-style: your bishop is already outside the chain.} Bd3 Bxd3 Qxd3 Nf6 {Comfortable for Black: no bad bishop.}"],
["Club favorite: 3.Nf3 (developing)","d4 d5 c4 Bf5 Nf3 e6 Nc3 c6 {Same solid setup.} Qb3 Qb6 {Offer the queen trade.} c5 Qxb3 {Trade: the endgame is fine.} axb3 Nd7 {Next ...a6, ...Ngf6 and ...Be7.}"]
],
rat: [
["Club favorite: 3.f3 (big center)","d4 d6 e4 Nf6 f3 {White supports e4 with a pawn.} e5 {Hit the center.} dxe5 dxe5 Qxd8+ Kxd8 {The queens are off: your king is safe in the center.} Bc4 Ke8 {Equal: White's f3-pawn blocks his knight.}"],
["Club favorite: 3.Bd3 (protecting e4)","d4 d6 e4 Nf6 Bd3 {White protects e4 with the bishop.} e5 {Strike.} Nf3 exd4 {Take: White's bishop on d3 blocks his own queen.} Nxd4 g6 {Fianchetto: the g7-bishop will hit d4 and b2.}"],
["Club favorite: 2.g3 (fianchetto)","d4 d6 g3 {White fianchettoes.} e5 {Take the center.} dxe5 dxe5 Qxd8+ Kxd8 {Your king is fine without queens.} Nc3 Nd7 {Protect e5. Black is comfortable.}"]
],
london_c5: [
["Club favorite: 3...Nh5?? (hitting the bishop)","d4 Nf6 Bf4 c5 e3 Nh5 {Black attacks your bishop, a very common reflex.} Qxh5 {With e3 played, your queen sees h5! Free knight.}"],
["Club favorite: 3...d5 (Queen's pawn setup)","d4 Nf6 Bf4 c5 e3 d5 {Black supports the center.} c3 {Support d4.} Nc6 Nd2 {Develop. If ...Qb6, Qb3.} e6 Ngf3 Bd6 Bg3 {Keep the bishop: trading it frees Black's game.}"],
["Club favorite: 3...Qa5+ (early check)","d4 Nf6 Bf4 c5 e3 Qa5+ {Black checks to disrupt your setup.} c3 {Block with a pawn: d4 gets extra support.} d6 Nf3 Nh5 Bg5 {Keep the bishop away from the knight. White is comfortable.}"]
]
};
