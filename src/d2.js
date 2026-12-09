// Black vs 1.e4
export default [
{
id:"najdorf", name:"Sicilian Najdorf", eco:"B90–B99", side:"b", fam:"e4", lvl:"Advanced",
tag:"The king of fighting defenses: ...a6 and flexible play.",
summary:"The Najdorf (5...a6) is the most respected answer to 1.e4. Fischer and Kasparov played it. The quiet ...a6 controls b5 and prepares ...e5 or ...e6 and ...b5. It's sharp with lots of theory, but the ideas repeat.",
ideas:["...a6 stops Nb5/Bb5 and prepares ...b5 queenside expansion.","...e5 kicks the d4-knight and grabs space (vs Be3, Be2, h3).","...e6 setup vs Bg5 and Bc4; counterattack on the c-file."],
remember:["Vs English Attack (Be3/f3/Qd2/O-O-O): ...e5, ...Be6, then race with ...b5–b4.","Against Bg5, play ...e6. Don't let Bxf6 wreck your pawns for nothing.","The d5 square is your weak spot after ...e5: keep a piece (Be6, Nf6) controlling it."],
risks:["Sacrifices on e6, b5 and d5 (Nd5!, Bxe6!) are common. Calculate before castling.","Your king often stays in the center a long time."],
mates:["White's typical knockout: Nd5 or Bxe6 sacs + f5 opening lines toward your king.","Your counter-attack: ...b5–b4 hitting the c3-knight, then ...Qa5/...Rxc3 exchange sacs vs a queenside-castled king."],
lines:[
["Main line: vs 6.Be3 English Attack","e4 c5 {The Sicilian: fight for d4 asymmetrically.} Nf3 d6 {Prepares ...Nf6 without allowing e5.} d4 cxd4 {Trade a wing pawn for a center pawn.} Nxd4 Nf6 {Hit e4.} Nc3 a6 {The Najdorf! Controls b5 and keeps options.} Be3 {English Attack: Be3, f3, Qd2, O-O-O, g4.} e5 {Kick the knight and grab space.} Nb3 Be6 {Control d5.} f3 Be7 Qd2 O-O O-O-O Nbd7 g4 b5 {Opposite-side castling race. Attack fast!} g5 b4 {Hit the c3-knight first.}"],
["vs 6.Bg5: Main line","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 {The sharpest try.} e6 {Solid: covers d5 and f5.} f4 Be7 Qf3 Qc7 O-O-O Nbd7 {Classical setup: ...b5, ...Bb7, ...Rc8.}"],
["vs 6.Be2: Classical","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 {Quiet.} e5 Nb3 Be7 O-O O-O Be3 Be6 {Control d5; play ...Nbd7, ...Rc8, ...b5.}"],
["vs 6.Bc4: Fischer-Sozin","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4 {Aims at e6/f7.} e6 {Blunt the bishop.} Bb3 b5 {Expand and threaten ...b4.} O-O Be7 Qf3 Qc7 {Hit c3 and e4 indirectly; ...Bb7 next.}"],
["vs 6.h3","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 h3 {Preparing g4.} e5 Nde2 h5 {Stop g4.} g3 Be6"],
["vs 3.Bb5+: Moscow","e4 c5 Nf3 d6 Bb5+ {Avoiding theory.} Bd7 {Trade the bishops.} Bxd7+ Qxd7 c4 Nc6 Nc3 g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 f3 O-O {Comfortable Maroczy-type setup.}"],
["vs 2.c3: Alapin","e4 c5 c3 {Alapin.} Nf6 {Hit e4.} e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 {Undermine the e5 pawn.}"]
],
traps:[
{n:"Polugaevsky: 7...b5 razor edge",t:"avoid",d:"7...b5 is the Polugaevsky Variation. It's playable, but after e5! one slip loses on the spot. Club players should prefer 7...Be7.",p:"e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 b5?! {Too early.} e5 dxe5 fxe5 Qc7 exf6 Qe5+ Be2 Qxg5 {Total chaos: Black's king and queen are both exposed. Unless you've memorized this, play 7...Be7 and ...Qc7.}"}
]
},
{
id:"dragon", name:"Sicilian Dragon", eco:"B70–B79", side:"b", fam:"e4", lvl:"Advanced",
tag:"Fianchetto the 'dragon' bishop and race to attack.",
summary:"With ...g6 and ...Bg7, Black's bishop breathes fire down the long diagonal. Against the Yugoslav Attack it's a race of opposite-side attacks; Black uses the c-file, ...Rxc3 exchange sacs and ...b5 pawn storms.",
ideas:["Bishop on g7 aims at White's queenside king.","...Rc8, ...Ne5–c4, ...Rxc3! exchange sacrifice.","...d5 break in the 9.O-O-O line."],
remember:["Vs Yugoslav with 9.Bc4: ...Bd7, ...Rc8, ...Ne5, ...h5 (Soltis).","Vs 9.O-O-O: ...d5! immediately.","Keep the g7-bishop. White wants Bh6 to trade it."],
risks:["White's h4–h5 + Bh6 + Qh6 mates fast if you're slow.","If the long diagonal is blocked, your bishop is a 'big pawn'."],
mates:["Danger: Bh6xg7, h5xg6 and Qh6–h7# down the open h-file.","Your mates: ...Rxc3 bxc3 Qxa2 or ...Qa5/...Nc4 on b2."],
lines:[
["Main line: Yugoslav Attack 9.Bc4","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 {The Dragon.} Be3 Bg7 f3 {Yugoslav Attack.} O-O Qd2 Nc6 Bc4 {Stops ...d5, eyes f7.} Bd7 O-O-O Rc8 {c-file pressure.} Bb3 Ne5 h4 h5 {Soltis Variation: slow White's h-pawn.}"],
["vs 9.O-O-O: ...d5!","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O {Without Bc4.} d5! {Strike now.} exd5 Nxd5 Nxc6 bxc6 Bd4 {Black has open lines; play ...e5 or ...Bxd4.}"],
["vs 6.Be2: Classical","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be2 Bg7 O-O O-O Be3 Nc6 Nb3 Be6 f4 {Play ...Qc8, ...Rd8, ...d5 or ...Na5–c4.}"],
["vs 6.f4: Levenfish","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 f4 {Threatens e5.} Nc6 {Trade the knight first! (6...Bg7? 7.e5!)} Nxc6 bxc6 e5 Nd7 exd6 exd6 {Black's pawns look loose, but the c6–d6 chain is solid, the bishops are about to develop and the g7-bishop will rake the long diagonal: an easy game for Black.}"]
],
traps:[
{n:"Levenfish e5 punch",t:"avoid",d:"Against 6.f4, natural ...Bg7? allows e5 with a strong initiative.",p:"e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 f4 Bg7? e5 dxe5 fxe5 Nd5? Bb5+ {White wins material/attack. Play 6...Nc6 instead.}"}
]
},
{
id:"acceldragon", name:"Accelerated Dragon", eco:"B34–B39", side:"b", fam:"e4", lvl:"Intermediate",
tag:"Skip ...d6 so ...d5 comes in one move.",
summary:"By playing ...g6 before ...d6, Black avoids the Yugoslav Attack and can play ...d5 in one go. White's best try is the Maroczy Bind (c4). Simpler to learn than the Dragon, with clear plans.",
ideas:["...g6/...Bg7 before ...d6 to keep ...d5 in one move.","...Qa5 pins and hits c3/e5.","Vs Maroczy: ...Nxd4, ...Bc6, ...a5, ...Nd7–c5."],
remember:["Watch the Fischer–Reshevsky trap: after Bc4, Bb3, never play ...Na5? (e5! and Bxf7+).","Vs 5.Nc3, ...Bg7, ...Nf6, ...O-O, ...d6 or ...Qa5.","Against the Maroczy, be patient. Trade pieces and aim for ...b5 or ...f5."],
risks:["The Maroczy Bind can be suffocating if you lack a plan.","The Fischer–Reshevsky trap loses your queen."],
mates:["Bxf7+ and Ne6 tactics vs your king and queen.","Your mates: ...Qa5 + ...Ng4 hitting e3, ...Nxe4 tricks."],
lines:[
["Main line: 5.Nc3","e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 {Accelerated Dragon.} Nc3 Bg7 Be3 Nf6 Bc4 Qa5 {Pin c3, eye e5.} O-O O-O Bb3 d6 h3 Bd7 f4 Nxd4 Bxd4 Bc6 {Solid and active.}"],
["vs 5.c4: Maroczy Bind","e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 {Maroczy: clamp d5.} Bg7 Be3 Nf6 Nc3 O-O Be2 d6 O-O Bd7 Qd2 Nxd4 Bxd4 Bc6 f3 a5 {Classic plan: ...Nd7, ...Nc5, ...Qb6.}"],
["vs 3.Bb5: Rossolimo","e4 c5 Nf3 Nc6 Bb5 {Rossolimo.} g6 O-O Bg7 Re1 e5 c3 Nge7 {Solid setup.}"]
],
traps:[
{n:"Fischer–Reshevsky trap",t:"avoid",d:"After Bc4 and Bb3, ...Na5? allows e5, Bxf7+ and Ne6 winning the queen.",p:"e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Bc4 O-O Bb3 Na5? e5 Ne8 Bxf7+ Kxf7 Ne6 {Discovered attack on d8.} dxe6 Qxd8 {Queen lost.}"}
]
},
{
id:"sveshnikov", name:"Sicilian Sveshnikov", eco:"B33", side:"b", fam:"e4", lvl:"Advanced",
tag:"...e5 early: dynamic, accept a hole on d5.",
summary:"The Sveshnikov (5...e5) kicks the d4-knight immediately at the cost of a backward d6-pawn and a hole on d5. In return Black gets the bishop pair and dynamic play with ...f5. Carlsen's favorite in his 2018 title match.",
ideas:["...e5 gains tempo on d4 and controls d4/f4.","...b5 and ...f5 break; bishop pair.","Accept a weak d5 for activity."],
remember:["Vs 6.Ndb5 d6!, never ...a6? 7.Nd6+.","After Bxf6 gxf6, play ...f5 quickly.","Vs Nd5 lines, trade the d5 knight when possible."],
risks:["The d5 hole and d6 pawn are permanent targets.","Kingside pawns can become loose after Bxf6 gxf6."],
mates:["After ...gxf6 your king gets open. Watch for Qh5 and Nf6+.","Black's play: ...f5 + ...Bg7 + ...Qh4 against White's king."],
lines:[
["Main line: Chelyabinsk","e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 {Sveshnikov!} Ndb5 {Eyes d6.} d6 {Cover d6.} Bg5 a6 Na3 b5 {Gain space and keep the a3-knight out.} Bxf6 gxf6 Nd5 f5 {Free the bishop and attack e4.} c3 Bg7 exf5 Bxf5 Nc2 O-O {Dynamic equality.}"],
["vs 7.Nd5","e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Nd5 Nxd5 exd5 Nb8 {Regroup via d7.} c4 Be7 Be2 O-O O-O {...f5 and ...Nd7 next.}"],
["vs 6.Nb3","e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Nb3 Bb4 Bd3 d5 exd5 Nxd5 Bd2 Nxc3 bxc3 Be7 {Black is comfortable: the bishop pair, a healthy structure, and White's c-pawns are doubled.}"],
["vs 6.Nf5","e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Nf5 d5 exd5 Bxf5 dxc6 bxc6 Qf3 Qd7 Bd3 {Material is level. Black's c-pawns are weak, but Black has a strong center and quick development; castle and play ...Bc5 or ...Bd6.}"],
["vs 3.Bb5: Rossolimo","e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 Re1 a6 Bf1 d5 {...d5 claims the center now that the bishop has backed off. Solid and equal.}"]
],
traps:[
{n:"6...a6?? Nd6+",t:"avoid",d:"After 6.Ndb5, natural ...a6? lets the knight check on d6.",p:"e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 a6? Nd6+ Bxd6 Qxd6 {White owns the dark squares. 6...d6! is the move.}"}
]
},
{
id:"french", name:"French Defense", eco:"C00–C19", side:"b", fam:"e4", lvl:"Intermediate",
tag:"...e6 + ...d5: solid structure, counterattack the chain.",
summary:"The French builds a rock-solid pawn chain with ...e6 and ...d5 and then attacks White's chain at the base with ...c5 and ...f6. Strategic, resilient, great against attackers. Main worry: the 'bad' c8-bishop.",
ideas:["...c5 hits d4 (base of White's chain); ...f6 hits e5.","...Qb6 and ...Nc6 pressure d4.","Free the c8-bishop via ...b6/...Ba6 or ...Bd7–b5."],
remember:["Against the Advance: ...c5, ...Nc6, ...Qb6. Don't grab d4 if Bb5+ wins your queen.","Against the Classical: ...Nfd7, ...c5, ...Nc6, attacking d4.","Tarrasch: ...c5 early, accept an isolated pawn."],
risks:["Your c8-bishop can be stuck behind the e6 pawn.","Greek gift Bxh7+ sacs if you castle and have no f6 knight."],
mates:["Danger: Bxh7+ (Greek gift) + Ng5 + Qh5 when your king is castled and e5 cramps you.","Bb5+ discovered attacks in the Advance (see trap)."],
lines:[
["Main line: Classical/Steinitz","e4 e6 {French.} d4 d5 Nc3 Nf6 {The Classical French: the knight develops and hits e4, so White must decide right away whether to push e5 or pin with Bg5.} e5 {Steinitz.} Nfd7 f4 c5 {Attack the chain.} Nf3 Nc6 Be3 cxd4 Nxd4 Bc5 {Pressure d4.} Qd2 O-O O-O-O a6 {Race: ...b5, ...Qc7.}"],
["vs 4.Bg5","e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 Bxe7 Qxe7 f4 O-O Nf3 c5 Qd2 Nc6 O-O-O {...c4/...b5 or ...f6.}"],
["vs 3.e5: Advance","e4 e6 d4 d5 e5 {Advance.} c5 {Hit the base.} c3 Nc6 Nf3 Qb6 {Pressure d4 & b2.} a3 c4 Nbd2 Na5 {Clamp b3; queenside play.}"],
["vs 6.Bd3: Milner-Barry Gambit","e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Bd7 {Correct! Not ...Nxd4?? Bb5+.} O-O Nxd4 Nxd4 Qxd4 Nc3 a6 Qe2 Ne7 {Accept the gambit carefully.}"],
["vs 3.exd5: Exchange","e4 e6 d4 d5 exd5 exd5 Nf3 Bd6 Bd3 Ne7 O-O O-O Re1 Bg4 {Free play for your c8-bishop.}"],
["vs 3.Nd2: Tarrasch","e4 e6 d4 d5 Nd2 c5 Ngf3 cxd4 exd5 Qxd5 Bc4 Qd6 O-O Nf6 Nb3 Nc6 Nbxd4 Nxd4 Nxd4 a6 {...a6 keeps White's pieces off b5. Black has easy development (...Bd7, ...Qc7, ...Bd6) and no weaknesses.}"],
["vs 2.d3: King's Indian Attack","e4 e6 d3 d5 Nd2 Nf6 Ngf3 c5 g3 Nc6 Bg2 Be7 O-O O-O {Queenside expansion with ...b5.}"]
],
traps:[
{n:"Advance trap: ...Nxd4?? Bb5+",t:"avoid",d:"Grabbing d4 with the knight allows Bb5+ discovering the queen on d4.",p:"e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Nxd4?? Nxd4 Qxd4 Bb5+ {Discovered attack.} Ke7 Qxd4 {Queen lost.}"}
]
},
{
id:"carokann", name:"Caro-Kann Defense", eco:"B10–B19", side:"b", fam:"e4", lvl:"Beginner",
tag:"...c6 and ...d5: solid, and your light-squared bishop stays free.",
summary:"The Caro-Kann supports ...d5 with ...c6 so the c8-bishop can come out to f5 or g4 before ...e6. It's very solid, gives good endgames, and is popular with club players.",
ideas:["...Bf5 or ...Bg4 before ...e6.","Advance: ...Bf5, ...e6, ...c5 and ...Nc6.","Classical: ...Bf5, ...Bg6, ...Nd7, ...Ngf6, ...e6, ...O-O-O sometimes."],
remember:["Never play ...Ngf6?? in the 4...Nd7 Qe2 line (Nd6#).","In the Classical, answer h4 with ...h6 and h5 with ...Bh7.","Advance: develop the bishop BEFORE ...e6."],
risks:["A bit passive. Sooner or later you must strike back with ...c5 or ...e5.","Smothered mate trap in the 4...Nd7 line."],
mates:["Smothered mate Nd6# if you block your king with ...Ngf6 after Qe2.","White's Bxf7+/Ng5 tricks vs ...Nd7 setups."],
lines:[
["Main line: Classical","e4 c6 {Caro-Kann.} d4 d5 Nc3 dxe4 Nxe4 Bf5 {The Classical Caro-Kann: the bishop develops outside the pawn chain before ...e6, and it hits the e4-knight.} Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3 Qxd3 e6 Bd2 Ngf6 O-O-O Be7 {Solid; ...c5 or ...Qc7 and ...O-O-O.}"],
["vs 3.e5: Advance","e4 c6 d4 d5 e5 Bf5 {Bishop out first.} Nf3 e6 Be2 c5 {Hit d4.} Be3 Nd7 O-O Ne7 {...Nc6, ...Qb6.}"],
["vs 3.exd5: Exchange","e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4 Qb3 Qd7 {Minority attack ideas.}"],
["vs 4.c4: Panov","e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Be7 cxd5 Nxd5 Bd3 Nc6 O-O O-O {Vs isolated pawn: blockade d5.}"],
["vs 2.Nc3: Two Knights","e4 c6 Nc3 d5 Nf3 Bg4 h3 Bxf3 Qxf3 e6 d4 Nf6 Bd3 dxe4 Nxe4 Nxe4 Qxe4 Nd7 {...Nd7 prepares ...Ngf6 to challenge the queen. Black is slightly behind in development but has no weaknesses.}"],
["vs 3.f3: Fantasy","e4 c6 d4 d5 f3 e6 {Solid: hit d4 with ...c5 and ...Qb6 on the weakened g1–a7 diagonal.} Nc3 Bb4 {Pin; pressure e4.}"]
],
traps:[
{n:"Smothered mate Nd6#",t:"avoid",d:"After 4...Nd7 5.Qe2, ...Ngf6?? walks into a smothered mate.",p:"e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Qe2 Ngf6?? Nd6# {e7 pawn is pinned to the king.}"}
]
},
{
id:"scandi", name:"Scandinavian Defense", eco:"B01", side:"b", fam:"e4", lvl:"Beginner",
tag:"Hit e4 immediately with 1...d5.",
summary:"1...d5 challenges e4 at once. After exd5 Qxd5 Nc3 Qa5, Black develops fast with ...Nf6, ...c6 and ...Bf5, getting a solid Caro-Kann-like setup. Easy to learn, since you always know the first moves.",
ideas:["Queen to a5: pins c3, stays safe.","...c6, ...Bf5, ...e6 solid structure.","Quick development; rarely gets mated."],
remember:["After Qa5, watch Bd2 + Nd5/Nb5 discovered attacks on the queen.","Play ...c6 to give the queen a retreat to c7/b6 and stop Nb5.","Vs 3.d4, ...Nf6 + ...Bg4."],
risks:["You lose time with the queen.","White's Bd2 + Nd5 tricks."],
mates:["Bxf7+ + Qxf7 ideas if you castle long carelessly.","Nb5 forks on c7 if you skip ...c6."],
lines:[
["Main line: 3...Qa5","e4 d5 {Scandinavian.} exd5 Qxd5 Nc3 Qa5 {Safe square, pins c3.} d4 Nf6 Nf3 c6 {Retreat squares + stop Nb5.} Bc4 Bf5 Bd2 e6 Nd5 Qd8 Nxf6+ Qxf6 Qe2 Nd7 O-O-O {Equal; ...Bb4 or ...Be7.}"],
["vs 5.Bc4","e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Bc4 c6 Bd2 Bf5 Nf3 e6 Qe2 Bb4 {Develop and castle.}"],
["vs 3.d4","e4 d5 exd5 Qxd5 d4 Nf6 Nf3 Bg4 Be2 e6 O-O Nc6 c4 Qd7 {The queen steps away from c4's attack but keeps an eye on d4 and the g4-bishop; ...O-O-O and ...Rd8 pressure on d4 come next.}"],
["vs 3.Nf3","e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4 O-O-O {Pressure on d4. Sharp play.}"],
["vs 2.e5","e4 d5 e5 Bf5 d4 e6 Nf3 c5 c3 Nc6 {French Advance with a free bishop.}"],
["vs 2.Nc3","e4 d5 Nc3 d4 Nce2 e5 Ng3 Be6 {Space.}"]
],
traps:[]
},
{
id:"alekhine", name:"Alekhine's Defense", eco:"B02–B05", side:"b", fam:"e4", lvl:"Intermediate",
tag:"Provoke White's pawns forward, then attack them.",
summary:"1...Nf6 invites e5 and lets White build a big pawn center, then Black undermines it with ...d6, ...Bg4, ...Nb6 and ...dxe5. Hypermodern and provocative.",
ideas:["Lure pawns forward then attack them.","...d6 challenges e5 immediately.","...Bg4 pressure on d4 via f3."],
remember:["After 4.Nf3 dxe5 5.Nxe5, never ...Nd7?? (Nxf7!).","Vs Four Pawns, ...dxe5, ...Nc6, ...Bf5, ...e6.","Keep pieces flexible; avoid overextending knights."],
risks:["You can get cramped if White's center stays intact.","The Nxf7 trap in the 4...dxe5 line."],
mates:["Nxf7! Kxf7 Qh5+ drags your king out.","Your counterplay: ...c5 and ...Qb6 vs d4/b2."],
lines:[
["Main line: Modern 4.Nf3 Bg4","e4 Nf6 {Alekhine.} e5 Nd5 d4 d6 {Challenge e5.} Nf3 Bg4 {Pin, pressure d4.} Be2 e6 O-O Be7 c4 Nb6 h3 Bh5 Nc3 O-O Be3 d5 {...d5 locks the center and frees Black's game. White has more space, but Black has no weaknesses: aim for ...Nc6 and ...dxc4 when ready.}"],
["vs 4.c4 5.f4: Four Pawns","e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 dxe5 fxe5 Nc6 Be3 Bf5 Nc3 e6 Nf3 Be7 {Hit d4.}"],
["vs 5.exd6: Exchange","e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 exd6 cxd6 Nc3 g6 Be3 Bg7 Rc1 O-O {Black castles behind a solid fianchetto. Plan: ...Nc6 and ...e5 or ...Bf5 to hit White's center.}"],
["vs 3.Nc3","e4 Nf6 e5 Nd5 Nc3 Nxc3 dxc3 d6 Nf3 Nc6 Bb5 {White's bishop pins the knight, but Black's structure is healthy. Continue ...Bd7 and ...g6/...Bg7.}"],
["vs 2.Nc3","e4 Nf6 Nc3 d5 exd5 Nxd5 Bc4 Nb6 Bb3 Nc6 Nf3 e5 {...e5 grabs the central space Black was missing. With ...Be7 and castling, Black is fine.}"]
],
traps:[
{n:"5...Nd7?? Nxf7!",t:"avoid",d:"After 4.Nf3 dxe5 5.Nxe5, ...Nd7? allows a knight sac on f7.",p:"e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 Nd7? Nxf7 Kxf7 Qh5+ Ke6 c4 N5f6 d5+ Kd6 {Your king is lost in the center.}"}
]
},
{
id:"pirc", name:"Pirc Defense", eco:"B07–B09", side:"b", fam:"e4", lvl:"Intermediate",
tag:"...d6, ...Nf6, ...g6: let White build a center, then hit it.",
summary:"The Pirc lets White build a center and then strikes with ...e5 or ...c5. Flexible, fianchetto-based, and hard for unprepared opponents to break.",
ideas:["...g6/...Bg7 fianchetto + castle.","...e5 or ...c5 to hit the center.","...Bg4 trades a defender of d4."],
remember:["Vs Austrian (f4), ...c5! and ...Qa5.","Vs 150 Attack (Be3/Qd2), ...c6 + ...b5 queenside play.","Don't let White push e5 with tempo on f6 without a plan."],
risks:["Austrian Attack e5 push can be crushing.","Bh6 trades your key bishop."],
mates:["Danger: Bh6 + h4–h5 + Qh6.","...Qa5 and ...Bg4 tactics vs loose pieces."],
lines:[
["Main line: vs 4.Nf3 Classical","e4 d6 {Pirc.} d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O Bg4 Be3 Nc6 Qd2 e5 d5 Ne7 {...Nd7, ...f5.}"],
["vs 4.f4: Austrian","e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5 Qa5 Bd3 Qxc5 Qe2 O-O Be3 Qa5 O-O Bg4 {Counterplay.}"],
["vs 4.Be3: 150 Attack","e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2 c6 f3 b5 Bh6 Bxh6 Qxh6 Qa5 {Queenside counter.}"]
],
traps:[]
},
{
id:"modern", name:"Modern Defense", eco:"B06", side:"b", fam:"e4", lvl:"Intermediate",
tag:"1...g6: bishop to g7 first, decide later.",
summary:"The Modern starts with ...g6 and ...Bg7, delaying ...Nf6 to keep options for ...c6/...d6/...a6–b5. Flexible but requires understanding.",
ideas:["Bishop on g7 eyes d4.","...a6 + ...b5 (Tiger/Pterodactyl) queenside expansion.","...c5 or ...e5 breaks."],
remember:["Vs 150-style Be3/Qd2/f3, answer h4 with ...h5.","Keep ...Nf6 flexible.","Don't neglect development."],
risks:["White gets a big center for free.","Possible cramped positions."],
mates:["Bh6 + Qh6 + h-file attack.","Your queenside play: ...b5–b4, ...Qa5."],
lines:[
["Main line: Tiger setup","e4 g6 {Modern.} d4 Bg7 Nc3 d6 Be3 a6 Qd2 b5 f3 Nd7 h4 h5 {Stop h5.}"],
["vs 3.Nf3","e4 g6 d4 Bg7 Nf3 d6 c3 Nf6 Bd3 O-O O-O c5 {Hit d4.}"],
["vs 3.c4","e4 g6 d4 Bg7 c4 d6 Nc3 e5 {Vs big center, ...e5.}"]
],
traps:[]
},
{
id:"petrov", name:"Petrov's Defense", eco:"C42–C43", side:"b", fam:"e4", lvl:"Beginner",
tag:"Counterattack e4 with 2...Nf6. Very solid.",
summary:"The Petrov (Russian Game) answers 2.Nf3 with 2...Nf6, attacking e4 instead of defending e5. Top players use it because it's so solid. Just know the 3...d6 move order!",
ideas:["Symmetry, then active pieces.","After 3.Nxe5 d6! kick the knight first.","Fight for e4 with ...Nf6/...d5."],
remember:["Never 3...Nxe4?? (4.Qe2 wins material; 4...Nf6?? 5.Nc6+).","After 3.Nxe5 d6 4.Nf3 Nxe4.","Vs 5.Nc3, castle and develop calmly."],
risks:["Can be drawish.","Queen-file discovered checks."],
mates:["Discovered check on the e-file (Nc6+) wins your queen.","Bxh7+ ideas in Marshall-type lines."],
lines:[
["Main line: Classical","e4 e5 Nf3 Nf6 {Petrov.} Nxe5 d6 {Kick first!} Nf3 Nxe4 d4 d5 Bd3 Nc6 O-O Be7 c4 Nb4 Be2 O-O Nc3 Bf5 a3 Nxc3 bxc3 Nc6 {The knight returns to c6 to pressure d4. White has the bishop pair, Black has solid central pawns: balanced.}"],
["vs 5.Nc3","e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7 Be3 Nc6 Qd2 Be6 O-O-O Qd7 {Castle long too or short.}"],
["vs 3.d4","e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Nd7 Nxd7 Bxd7 O-O Bd6 c4 c6 {...c6 props up d5 against c4. Black's pieces are well placed and the center holds.}"],
["vs 3.Nc3","e4 e5 Nf3 Nf6 Nc3 Bb4 Nxe5 O-O Be2 Re8 Nd3 Bxc3 dxc3 Nxe4 O-O d5 {...d5 supports the strong e4-knight; Black's pieces are active and the position is level.}"],
["vs 3.Bc4","e4 e5 Nf3 Nf6 Bc4 Nxe4 Nc3 Nxc3 dxc3 f6 O-O Qe7 {...f6 and ...Qe7 hold e5 firmly. Black keeps the extra pawn against White's lead in development; finish with ...d6 and ...Be6.}"]
],
traps:[
{n:"3...Nxe4? 4.Qe2 Nf6?? 5.Nc6+",t:"avoid",d:"Copying with 3...Nxe4 is a mistake; after 4.Qe2, ...Nf6?? loses the queen.",p:"e4 e5 Nf3 Nf6 Nxe5 Nxe4? Qe2 Nf6?? Nc6+ {Discovered check. The queen falls.}"}
]
},
{
id:"philidor", name:"Philidor Defense", eco:"C41", side:"b", fam:"e4", lvl:"Intermediate",
tag:"...d6 solid center; Hanham/Lion setups.",
summary:"2...d6 defends e5 with a pawn. Modern Philidor (Lion/Hanham) holds e5 with ...Nf6, ...Nbd7, ...Be7 and ...c6. Solid but passive; know the traps.",
ideas:["Hold e5 with ...Nbd7, ...c6.","...b5/...a5 queenside expansion.","...Re8, ...Bf8 regroup."],
remember:["Don't play ...Bg4 then ...g6 (Legal's mate).","Hanham: ...c6 before ...Be7 vs Bc4.","Expect Bc4 aiming at f7."],
risks:["Passive; f7 is weak.","Legal's mate."],
mates:["Legal's mate Nxe5!, Bxf7+, Nd5#.","Qd5 hitting f7 in the Hanham."],
lines:[
["Main line: Lion/Hanham","e4 e5 Nf3 d6 {Philidor.} d4 Nf6 {Lion move order.} Nc3 Nbd7 Bc4 Be7 O-O O-O Re1 c6 a4 b6 {Solid; ...Bb7, ...Qc7.}"],
["vs 4.dxe5","e4 e5 Nf3 d6 d4 Nf6 dxe5 Nxe4 Qd5 Nc5 Bg5 Be7 exd6 Qxd6 {Queens can trade on d6. Black is well developed and the position is level.}"],
["vs 3.Bc4","e4 e5 Nf3 d6 Bc4 Be7 {Safe.} d4 exd4 Nxd4 Nf6 Nc3 O-O O-O {Both sides castle. Black is solid, with ...Re8, ...Bf8 and ...c6 to follow.}"]
],
traps:[
{n:"Legal's Mate",t:"avoid",d:"Pinning with ...Bg4 then wasting time with ...g6 allows Legal's mate.",p:"e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6? Nxe5! Bxd1?? Bxf7+ Ke7 Nd5#"},
{n:"Hanham ...Be7? trap",t:"avoid",d:"In the ...Nd7 move order, ...Be7? before ...c6 allows dxe5 and Qd5.",p:"e4 e5 Nf3 d6 d4 Nd7 Bc4 Be7? dxe5 dxe5 Qd5 {Threat Qxf7#.} Nh6 Bxh6 gxh6?? Qxf7#"}
]
},
{
id:"stafford", name:"Stafford Gambit", eco:"C42", side:"b", fam:"e4", lvl:"Beginner",
tag:"Trap-filled Petrov gambit made famous online.",
summary:"After 1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6!? 4.Nxc6 dxc6, Black gives a pawn for open lines and traps. Not quite sound, but deadly in fast games.",
ideas:["...Bc5 hits f2; ...Ng4, ...Qh4 ideas.","Traps everywhere: ...Nxe4!, ...Bxf2+, ...Bg4#.","Rapid development."],
remember:["Vs 5.d3 Bc5 6.Bg5?? Nxe4! wins.","Vs 5.e5 Ne4 6.d3 Bc5! 7.dxe4?? Bxf2+.","Against correct play (5.d3 Bc5 6.Be2 h5 7.c3) you're just a pawn down."],
risks:["Objectively bad.","Prepared opponents neutralize it."],
mates:["...Bxf2+ Ke2 Bg4#.","...Qd6–h2# down the h-file."],
lines:[
["Main line: 5.d3 Bc5 6.Bg5?? trap","e4 e5 Nf3 Nf6 Nxe5 Nc6 {Stafford!} Nxc6 dxc6 {Open lines.} d3 Bc5 {Eye f2.} Bg5?? {Pins the knight... or not.} *Nxe4! Bxd8 Bxf2+ Ke2 *Bg4# {Mate!}"],
["vs 5.e5","e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 e5 Ne4 d3 Bc5! {Trap.} dxe4?? *Bxf2+ Kxf2 Qxd1 {Queen won. (7.Be3 is better.)}"],
["vs 6.Be2 h5 7.O-O?","e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be2 h5 O-O? Ng4 h3 *Qd6 {Threat ...Qh2#.} hxg4 hxg4 Bxg4 Qh2# {10.g3 was necessary.}"],
["vs 7.c3: best defense","e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be2 h5 c3 Ng4 d4 Bd6 {White is better; keep pieces active.}"],
["vs 4.Nf3: declined","e4 e5 Nf3 Nf6 Nxe5 Nc6 Nf3 Nxe4 d4 d5 Bd3 Bd6 {Symmetrical and fine.}"]
],
traps:[]
},
{
id:"berlin", name:"Berlin Defense (vs Ruy Lopez)", eco:"C65–C67", side:"b", fam:"e4", lvl:"Intermediate",
tag:"The 'Berlin Wall', Kramnik's drawing fortress.",
summary:"3...Nf6 against the Ruy Lopez. After 4.O-O Nxe4 5.d4 Nd6 6.Bxc6 dxc6 7.dxe5 Nf5 8.Qxd8+ Kxd8, Black gets a queenless middlegame with the bishop pair. It's very hard to crack.",
ideas:["Counterattack e4 immediately.","Berlin endgame: king walks to e8/c7, bishop pair.","Vs Anti-Berlin d3, ...Bc5 and ...d6."],
remember:["Vs 4.Nc3 Nd4!? 5.Nxe5? Qe7 trap.","In the Berlin endgame, play ...h6, ...Ke8, ...Be6.","Vs 5.Re1, ...Nd6 and ...Be7."],
risks:["Passive endgame; few winning chances.","White's kingside majority."],
mates:["Fishing pole: ...Ng4 and ...h5. If hxg4, then ...Qh4 and ...Qh2#.","Your king is safe without queens."],
lines:[
["Main line: Berlin endgame","e4 e5 Nf3 Nc6 Bb5 Nf6 {Berlin.} O-O Nxe4 {Grab e4.} d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3 Ke8 h3 h5 {Fortress.}"],
["vs 5.Re1","e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O d4 Bf6 Re1 Re8 {Black has traded White's active knight and contests the e-file. Equal and very solid.}"],
["vs 4.d3: Anti-Berlin","e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 c3 O-O O-O d6 h3 a6 Ba4 Ba7 {...Ba7 keeps the bishop on the strong a7–g1 diagonal, safe from d4 or b4 ideas.}"],
["vs 5.Qe2","e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Qe2 Nd6 Bxc6 bxc6 Qxe5+ Qe7 Qxe7+ Bxe7 {Queens are off. Black's bishop pair makes up for the weakened queenside pawns. Equal.}"],
["vs 4.Nc3: Rubinstein","e4 e5 Nf3 Nc6 Bb5 Nf6 Nc3 Nd4 {Rubinstein!} Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Qe5+ Qe2 Qxe2+ Bxe2 {Queens are off and the structure is symmetrical: easy equality for Black.}"],
["4...Ng4!?: Fishing Pole","e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Ng4 {Trappy. Against 5.h3 h5 6.d4!, retreat. Don't be stubborn.} h3 h5 hxg4? hxg4 Ne1 Qh4 f3 g3 d4 *Qh2# {Fishing pole!}"]
],
traps:[
{n:"Rubinstein trap",t:"win",d:"In the Four Knights version, 5.Nxe5? Qe7! wins.",p:"e4 e5 Nf3 Nc6 Bb5 Nf6 Nc3 Nd4 Nxe5? *Qe7 f4 Nxb5 Nxb5 d6 Nf3 Qxe4+ Kf2 Ng4+ {Crushing attack.}"}
]
}
];
