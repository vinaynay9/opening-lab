import { Chess } from "chess.js";
import * as MIS from "./mistakes.js";
// Kids curriculum: worlds → levels → steps. Short sentences by default; `more` holds the "tell me more" text.
// Lite positions use parseSpec format ("Rd4 pc7 *h8": uppercase = white, lowercase = black, * = star).
// Step types: say | stars | watch | drill (mastery: 3 in a row). World bosses mix items from the whole world.
// Item kinds inside drills/bosses: tap (tap a square), pick (big-button choice), move (play a real move; a: SAN list or goal: "mate"|"check").

// Used when public/chars/manifest.json can't be fetched. Only characters whose sprites load are shown.
export const FALLBACK_CHARS = [
  { id: "zuri", name: "Zuri", kind: "kid", blurb: "Loves knights and clever jumps." },
  { id: "kai", name: "Kai", kind: "kid", blurb: "Pawn power! Never gives up." },
  { id: "rosa", name: "Professor Rosa", kind: "grownup", blurb: "Kind teacher with a pencil in her bun." },
  { id: "ollie", name: "Ollie", kind: "animal", blurb: "A playful otter who loves castling." },
  { id: "moss", name: "Moss", kind: "animal", blurb: "A calm capybara. Protect the king!" },
  { id: "dash", name: "Dash", kind: "animal", blurb: "A speedy cheetah cub. Fast thinking!" },
  { id: "peel", name: "Sir Peel", kind: "plant", blurb: "A silly banana with a hero cape." },
  { id: "spike", name: "Spike", kind: "plant", blurb: "A tiny cactus with a big rook." },
  { id: "sunny", name: "Sunny", kind: "plant", blurb: "A sunflower who always looks on the bright side." },
];

export const POSES = ["happy", "cheer", "think", "sad", "grumpy", "surprised", "point", "wave", "thumbs", "knight", "oops", "trophy"];

const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

export const WORLDS = [
  {
    id: "w1", name: "Piece Park", icon: "🌳", color: "#3dd6b5",
    boss: { name: "Grumbo the Board Troll", piece: "bR", say: "Grumbo thinks you don't know your pieces. Show him!", hp: 5 },
    levels: [
      {
        id: "board", name: "The Board", sticker: "🗺️", time: 3,
        steps: [
          { t: "say", pose: "wave", say: "Hi! I'm {buddy}. Let's learn chess together!", more: "Chess is a game for two players. One plays White, one plays Black. White always moves first.", fen: START },
          { t: "say", pose: "point", say: "The board has 64 squares. Light, dark, light, dark!", more: "Rows that go across are called ranks (1 to 8). Columns that go up are called files (a to h).", pos: "" },
          { t: "say", pose: "point", say: "Every square has a name. Letter first, then number. This one is e4!", more: "Find the letter along the bottom, then the number on the side. Where they meet is the square.", pos: "", marks: { e4: "hlg" } },
          { t: "say", pose: "thumbs", say: "Light square in the bottom right corner. Say it: \"light on the right!\"", more: "When you set up a real board, check this corner first. If it's dark, turn the board.", pos: "", marks: { h1: "hlg" } },
          {
            t: "drill", say: "Your turn! Tap the square I say.", items: [
              { k: "tap", q: "Tap e4", pos: "", a: ["e4"], hint: "Find e at the bottom. Go up to 4." },
              { k: "tap", q: "Tap a1", pos: "", a: ["a1"], hint: "a is the first letter. 1 is the bottom row." },
              { k: "tap", q: "Tap h8", pos: "", a: ["h8"], hint: "h is the last letter. 8 is the top row." },
              { k: "tap", q: "Tap d5", pos: "", a: ["d5"], hint: "Letter first: d. Then up to 5." },
              { k: "tap", q: "Tap c3", pos: "", a: ["c3"], hint: "c is the third letter." },
              { k: "pick", q: "Which corner square is light?", o: ["Bottom left", "Bottom right"], a: 1, why: "Light on the right!" },
            ],
          },
        ],
      },
      {
        id: "rook", name: "The Rook", sticker: "🏰", time: 3,
        steps: [
          { t: "say", pose: "point", say: "This is the rook. It's a tower on wheels!", more: "The rook rolls in straight lines: up, down, left or right. As far as it likes, until something is in the way.", pos: "Rd4", arrows: [{ from: "d4", to: "d8" }, { from: "d4", to: "h4" }, { from: "d4", to: "d1" }, { from: "d4", to: "a4" }] },
          { t: "stars", say: "Roll the rook to grab every star!", more: "Try to use as few moves as you can. Three moves is perfect.", pos: "Rd4 *d8 *h8 *h1", par: 3 },
          {
            t: "drill", say: "Rook quiz time!", items: [
              { k: "tap", q: "Tap a square the rook can move to.", pos: "Rd4", reach: "d4" },
              { k: "tap", q: "Tap a black piece the rook can capture.", pos: "Rc2 pc7 pf2 pe5", a: ["c7", "f2"], hint: "Rooks only go straight. Look along its row and column.", why: "The e5 pawn is on a slant. Rooks can't go there." },
              { k: "pick", q: "Can the rook jump over its own pawn?", pos: "Rd4 Pd6", o: ["Yes", "No"], a: 1, why: "Only the knight can jump. The pawn blocks the rook." },
              { k: "tap", q: "Tap a square the rook can move to.", pos: "Rf6 Pf3 pc6", reach: "f6" },
              { k: "pick", q: "How does a rook move?", o: ["Straight lines", "Slanty lines", "L-shapes"], a: 0 },
            ],
          },
        ],
      },
      {
        id: "bishop", name: "The Bishop", sticker: "⛪", time: 3,
        steps: [
          { t: "say", pose: "point", say: "The bishop slides on slanty lines. Wheee!", more: "These slanty lines are called diagonals. A bishop can go as far as it likes along them.", pos: "Bd4", arrows: [{ from: "d4", to: "h8" }, { from: "d4", to: "a7" }, { from: "d4", to: "a1" }, { from: "d4", to: "g1" }] },
          { t: "say", pose: "thumbs", say: "A dark-square bishop stays on dark squares. Forever!", more: "That's why you get two bishops. One for light squares, one for dark squares.", pos: "Bc1 Bf1", marks: { c1: "hl", f1: "hlg" } },
          { t: "stars", say: "Slide the bishop to every star!", pos: "Bc1 *h6 *f8 *a3", par: 3 },
          {
            t: "drill", say: "Bishop quiz time!", items: [
              { k: "tap", q: "Tap a square the bishop can move to.", pos: "Be4", reach: "e4" },
              { k: "tap", q: "Tap a pawn the bishop can capture.", pos: "Bd4 pg7 pa7 pb2 pd7", a: ["g7", "a7", "b2"], hint: "Follow the slanty lines out from the bishop.", why: "The d7 pawn is straight up. Bishops never go straight." },
              { k: "pick", q: "This bishop is on c1. What color squares will it ALWAYS stay on?", pos: "Bc1", o: ["Light squares", "Dark squares"], a: 1 },
              { k: "tap", q: "Tap a square the bishop can move to.", pos: "Bf1 Pe2 pa6", reach: "f1" },
              { k: "pick", q: "How does a bishop move?", o: ["Straight lines", "Slanty lines", "One step"], a: 1 },
            ],
          },
        ],
      },
      {
        id: "queen", name: "The Queen", sticker: "👑", time: 3,
        steps: [
          { t: "say", pose: "point", say: "The queen is the STRONGEST piece. She moves like a rook AND a bishop!", more: "Straight lines and slanty lines, as far as she likes. Keep her safe. She is worth a lot!", pos: "Qd4", arrows: [{ from: "d4", to: "d8" }, { from: "d4", to: "h8" }, { from: "d4", to: "h4" }, { from: "d4", to: "g1" }, { from: "d4", to: "d1" }, { from: "d4", to: "a1" }, { from: "d4", to: "a4" }, { from: "d4", to: "a7" }] },
          { t: "stars", say: "Zoom the queen around for the stars!", pos: "Qd1 *d7 *h3 *c8", par: 3 },
          {
            t: "drill", say: "Queen quiz time!", items: [
              { k: "tap", q: "Tap ANY black piece the queen can capture.", pos: "Qd4 pd8 pa7 ph8 pg1 pb5", a: ["d8", "a7", "h8", "g1"], hint: "Check straight lines AND slanty lines.", why: "The b5 pawn is not on her lines." },
              { k: "pick", q: "The queen moves like which two pieces?", o: ["Rook + bishop", "Knight + king", "Pawn + rook"], a: 0 },
              { k: "tap", q: "Tap a square the queen can move to.", pos: "Qe5 Pe3 pb8", reach: "e5" },
              { k: "tap", q: "Tap a square the queen can move to.", pos: "Qb2", reach: "b2" },
            ],
          },
        ],
      },
      {
        id: "king", name: "The King", sticker: "🤴", time: 3,
        steps: [
          { t: "say", pose: "point", say: "The king is the most important piece. If he's trapped, you lose!", more: "The king moves just ONE step, in any direction.", pos: "Ke4", marks: { d3: "hlg", d4: "hlg", d5: "hlg", e3: "hlg", e5: "hlg", f3: "hlg", f4: "hlg", f5: "hlg" } },
          { t: "say", pose: "surprised", say: "The king can NEVER step into danger.", more: "Here the black rook watches the whole second row. The king can't step there.", pos: "Ke1 rh2", marks: { d2: "bad", e2: "bad", f2: "bad" } },
          { t: "stars", say: "Walk the king, one step at a time!", pos: "Ke1 *f2 *g3 *g4", par: 3 },
          {
            t: "drill", say: "King quiz time!", items: [
              { k: "tap", q: "Tap a square the king can move to.", pos: "Kd4", reach: "d4" },
              { k: "pick", q: "How far can the king move?", o: ["1", "2", "As many as he wants"], a: 0 },
              { k: "pick", q: "The rook guards the whole 2nd row. Can the king step to e2?", pos: "Ke1 rh2", o: ["Yes", "No"], a: 1, why: "The rook would capture him there. Not allowed!" },
              { k: "tap", q: "Tap a square the king can move to.", pos: "Kh1 Pg2", reach: "h1" },
            ],
          },
        ],
      },
      {
        id: "knight", name: "The Knight", sticker: "🐴", time: 4,
        steps: [
          { t: "say", pose: "knight", say: "The knight is a horse. It jumps in an L shape!", more: "Two steps one way, then one step to the side. It always lands on the other color.", pos: "Nd4", marks: { b3: "hlg", b5: "hlg", c2: "hlg", c6: "hlg", e2: "hlg", e6: "hlg", f3: "hlg", f5: "hlg" } },
          { t: "say", pose: "surprised", say: "The knight is the ONLY piece that jumps!", more: "Even with pawns all around it, the knight just hops over.", pos: "Ng1 Pf2 Pg2 Ph2", marks: { e2: "hlg", f3: "hlg", h3: "hlg" } },
          { t: "stars", say: "Hop, hop, hop! Get the stars.", pos: "Nb1 *c3 *d5 *f6", par: 3 },
          {
            t: "drill", say: "Knight quiz time!", items: [
              { k: "tap", q: "Tap a square the knight can jump to.", pos: "Nd4", reach: "d4" },
              { k: "tap", q: "Tap a pawn the knight can capture.", pos: "Ne4 pd6 pf2 pe6", a: ["d6", "f2"], hint: "Two steps, then one to the side.", why: "e6 is straight ahead. Knights never move straight." },
              { k: "tap", q: "Tap a square the knight can jump to.", pos: "Ng1 Pf2 Pg2 Ph2", reach: "g1" },
              { k: "pick", q: "Which piece can jump over other pieces?", o: ["Rook", "Knight", "Queen"], a: 1 },
              { k: "tap", q: "Tap a square the knight can jump to.", pos: "Na1", reach: "a1", why: "In the corner a knight only has two jumps. Knights love the center!" },
            ],
          },
        ],
      },
      {
        id: "pawn", name: "The Pawn", sticker: "🛡️", time: 4,
        steps: [
          { t: "say", pose: "point", say: "Pawns march forward, one step at a time.", more: "On its very first move a pawn may take TWO steps.", pos: "Pe2 Pd3", marks: { e3: "hlg", e4: "hlg", d4: "hlg" } },
          { t: "say", pose: "knight", say: "Pawns capture with a sneaky slanty poke!", more: "A pawn moves straight, but it captures one step diagonally forward. It can't capture straight ahead.", pos: "Pe4 pd5 pf5 pe5", marks: { d5: "good", f5: "good", e5: "bad" } },
          { t: "say", pose: "cheer", say: "A pawn that reaches the end becomes a queen. WOW!", more: "This is called promotion. You can choose a queen, rook, bishop or knight. Almost everyone picks a queen.", pos: "Pd7", arrows: [{ from: "d7", to: "d8", color: "y" }] },
          { t: "stars", say: "Capture, march, and become a queen!", pos: "Pc5 pd6 *d8", par: 3 },
          {
            t: "drill", say: "Pawn quiz time!", items: [
              { k: "tap", q: "Tap a square this pawn can move to.", pos: "Pd2", reach: "d2", why: "First move: one step or two!" },
              { k: "tap", q: "Tap a piece the pawn can capture.", pos: "Pe4 pd5 pf5 pe5", a: ["d5", "f5"], hint: "Pawns capture on the slant." },
              { k: "pick", q: "Can a pawn move backward?", o: ["Yes", "No"], a: 1, why: "Pawns only go forward. Think before you push!" },
              { k: "pick", q: "What happens when a pawn reaches the far side?", o: ["It disappears", "It becomes a new piece", "Nothing"], a: 1 },
              { k: "tap", q: "Tap a square this pawn can move to.", pos: "Pc3 pc4 pb4", reach: "c3", why: "It's blocked ahead. But it can capture on b4." },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "w2", name: "Battle Beach", icon: "🏖️", color: "#ffc94d",
    boss: { name: "Captain Check", piece: "bQ", say: "Captain Check is guarding the beach. Out-trick him!", hp: 5 },
    levels: [
      {
        id: "values", name: "Capture Points", sticker: "💰", time: 3,
        steps: [
          { t: "say", pose: "point", say: "Pieces are worth points. Pawn 1. Knight 3. Bishop 3. Rook 5. Queen 9.", more: "The king has no points. He's priceless! Try to trade small pieces for big ones.", pos: "Pa2 Nb2 Bc2 Rd2 Qe2" },
          {
            t: "drill", say: "Grab the biggest prize!", items: [
              { k: "move", q: "Your knight can capture two things. Take the bigger one!", fen: "4k3/8/4p3/3q4/5N2/8/8/4K3 w - - 0 1", a: ["Nxd5"], hint: "The queen is worth 9!", why: "A queen is worth 9. A pawn is worth 1." },
              { k: "pick", q: "Which is worth more?", o: ["Rook", "Knight"], a: 0, why: "Rook 5, knight 3." },
              { k: "move", q: "Pick the best capture!", fen: "4k3/8/8/1r6/4p3/2N5/8/4K3 w - - 0 1", a: ["Nxb5"], why: "The rook is worth 5. The pawn is only 1." },
              { k: "pick", q: "How many points is a queen worth?", o: ["3", "5", "9"], a: 2 },
              { k: "pick", q: "Should you trade your rook for a pawn?", o: ["Yes", "No"], a: 1, why: "That's giving 5 points to get 1!" },
            ],
          },
        ],
      },
      {
        id: "check", name: "Check!", sticker: "⚠️", time: 3,
        steps: [
          { t: "say", pose: "surprised", say: "When a piece attacks the king, that's called CHECK!", more: "The king must get safe right away. There are 3 ways: move the king, block the attack, or capture the attacker.", pos: "ke8 Re1", arrows: [{ from: "e1", to: "e8", color: "r" }], marks: { e8: "bad" } },
          {
            t: "drill", say: "Check practice!", items: [
              { k: "move", q: "Give check to the black king!", fen: "4k3/8/8/8/8/8/8/R3K3 w - - 0 1", goal: "check", hint: "Slide the rook to the king's row." },
              { k: "pick", q: "Is the black king in check?", pos: "ke8 Re1", o: ["Yes", "No"], a: 0 },
              { k: "pick", q: "Is the black king in check now?", pos: "ke8 Re1 pe5", o: ["Yes", "No"], a: 1, why: "The pawn blocks the rook." },
              { k: "pick", q: "Which is NOT a way to escape check?", o: ["Move the king", "Block it", "Capture the attacker", "Ignore it"], a: 3 },
              { k: "move", q: "Check the king with your bishop!", fen: "4k3/8/8/8/8/8/8/4KB2 w - - 0 1", goal: "check", hint: "Find a slanty line that points at the king." },
            ],
          },
        ],
      },
      {
        id: "mate", name: "Checkmate!", sticker: "🏆", time: 4,
        steps: [
          { t: "say", pose: "cheer", say: "Checkmate is check with NO escape. You win the game!", more: "The king can't move to safety, nothing can block, and nothing can capture the attacker.", fen: "R5k1/5ppp/8/8/8/8/8/6K1 b - - 0 1" },
          { t: "watch", pose: "point", say: "Watch the rook checkmate the king.", fen: "6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1", moves: ["Ra8#"], notes: ["The rook checks along the back row. The king's own pawns trap him. Checkmate!"] },
          {
            t: "drill", say: "Find checkmate!", items: [
              { k: "move", q: "Checkmate in one move!", fen: "6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1", goal: "mate" },
              { k: "move", q: "Checkmate in one move!", fen: "k7/8/1K6/8/8/8/8/7R w - - 0 1", goal: "mate", hint: "Your king guards the squares next to him." },
              { k: "move", q: "Checkmate in one move!", fen: "7k/8/6K1/8/8/8/1Q6/8 w - - 0 1", goal: "mate", hint: "Put the queen next to the king. Your king protects her." },
              { k: "move", q: "Checkmate in one move!", fen: "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4", goal: "mate", hint: "Look at the f7 pawn. Queen and bishop both aim at it." },
            ],
          },
        ],
      },
      {
        id: "castle", name: "Castling", sticker: "🏯", time: 3,
        steps: [
          { t: "say", pose: "point", say: "Castling is a special move. The king hides, and the rook comes out!", more: "The king slides 2 squares toward a rook. The rook hops over to the king's other side. It's the only time you move two pieces at once.", fen: "r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1" },
          { t: "watch", pose: "thumbs", say: "Watch White castle on the short side.", fen: "r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1", moves: ["O-O"], notes: ["King to g1, rook to f1. The king is tucked in safe!"] },
          { t: "say", pose: "think", say: "Castle only if the king and rook haven't moved. Nothing can be in between. And no check!", more: "The king also can't jump over or land on a square an enemy is attacking.", fen: "r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1" },
          {
            t: "drill", say: "Castling practice!", items: [
              { k: "move", q: "Castle on the short side (toward the h-rook). Move the king two squares!", fen: "r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1", a: ["O-O"], hint: "Drag the king to g1." },
              { k: "move", q: "Castle the long way (toward the a-rook)!", fen: "r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1", a: ["O-O-O"], hint: "Drag the king to c1." },
              { k: "pick", q: "White is in check. Can White castle right now?", fen: "4k3/4r3/8/8/8/8/8/R3K2R w KQ - 0 1", o: ["Yes", "No"], a: 1, why: "You can't castle out of check." },
              { k: "pick", q: "Can you castle if your king already moved?", o: ["Yes", "No"], a: 1 },
            ],
          },
        ],
      },
      {
        id: "enpassant", name: "En Passant", sticker: "🥷", time: 4,
        steps: [
          { t: "say", pose: "point", say: "Here's a sneaky pawn trick: en passant!", more: "Say it: on pa-SAHN. It's French for \"in passing.\" It's the only capture where you don't land on the piece you take.", fen: "4k3/3p4/8/4P3/8/8/8/4K3 b - - 0 1" },
          { t: "watch", pose: "surprised", say: "Watch the black pawn jump two squares...", fen: "4k3/3p4/8/4P3/8/8/8/4K3 b - - 0 1", moves: ["d5", "exd6"], notes: ["Black jumps two and lands beside White's pawn.", "White takes it like it moved ONE square! Now White's pawn is on d6."] },
          { t: "say", pose: "think", say: "Only right away! If you wait one move, the chance is gone.", more: "It only works on a pawn that just jumped two squares. It must land right beside your pawn.", fen: "4k3/8/3P4/8/8/8/8/4K3 b - - 0 1" },
          {
            t: "drill", say: "Your turn to be sneaky!", items: [
              { k: "move", q: "Black just jumped d7 to d5. Capture it en passant!", fen: "4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1", a: ["exd6"], hint: "Your pawn captures diagonally onto d6." },
              { k: "move", q: "White just jumped g2 to g4. Capture it en passant!", fen: "4k3/8/8/8/5pP1/8/8/4K3 b - g3 0 1", a: ["fxg3"], hint: "Your pawn goes to g3." },
              { k: "pick", q: "When can you capture en passant?", o: ["Any time later", "Only on the very next move"], a: 1 },
              { k: "move", q: "Black just jumped d7 to d5. Sneak-capture it!", fen: "4k3/8/8/2Pp4/8/8/8/4K3 w - d6 0 1", a: ["cxd6"] },
            ],
          },
        ],
      },
      {
        id: "stalemate", name: "Stalemate", sticker: "🤝", time: 3,
        steps: [
          { t: "say", pose: "oops", say: "Stalemate is a TIE. You're not in check, but you can't move!", more: "It feels unfair, but it's the rule. When you're winning, always leave the enemy king a square, until you checkmate.", fen: "7k/5Q2/6K1/8/8/8/8/8 b - - 0 1" },
          {
            t: "drill", say: "Win, don't tie!", items: [
              { k: "pick", q: "Black to move. Is this checkmate or stalemate?", fen: "7k/5Q2/6K1/8/8/8/8/8 b - - 0 1", o: ["Checkmate", "Stalemate"], a: 1, why: "No check, but no safe square. Tie!" },
              { k: "move", q: "Find CHECKMATE, not stalemate!", fen: "7k/8/5QK1/8/8/8/8/8 w - - 0 1", goal: "mate", hint: "Check the king along the back row." },
              { k: "pick", q: "Who wins a stalemate?", o: ["White", "Black", "Nobody, it's a tie"], a: 2 },
              { k: "move", q: "Checkmate! Careful, don't stalemate.", fen: "k7/8/1K6/8/8/8/8/2Q5 w - - 0 1", goal: "mate" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "w3", name: "Trick Town", icon: "🎪", color: "#ff8a5c",
    boss: { name: "Sly Snickers", piece: "bN", say: "Sly Snickers loves tricks. Beat him at his own game!", hp: 5 },
    levels: [
      {
        id: "protect", name: "Protect Your Pieces", sticker: "🛡️", time: 3,
        steps: [
          { t: "say", pose: "surprised", say: "A piece with no guard is \"hanging.\" It gets gobbled!", more: "Before every move, ask: is anything of mine attacked? Is it protected?", pos: "Ke1 Nc3 Pb2 Bf4 qd6", marks: { f4: "bad", c3: "good" } },
          {
            t: "drill", say: "Spot the danger!", items: [
              { k: "tap", q: "Tap the white piece that is hanging.", pos: "Ke1 Nc3 Pb2 Bf4 qd6", a: ["f4"], why: "The queen attacks the bishop and nothing protects it." },
              { k: "move", q: "Black's queen attacks your bishop. But look closer. What's the best move?", fen: "4k3/8/3q4/8/5B2/8/1P6/4K3 w - - 0 1", a: ["Bxd6"], why: "The queen was hanging too! Grab her." },
              { k: "tap", q: "Tap the black piece you can take for FREE.", pos: "Rd1 Bc4 nd6 pe7 bf7", a: ["f7"], hint: "Which black piece has no friend guarding it?", why: "The e7 pawn guards the knight. Nobody guards the f7 bishop." },
              { k: "move", q: "Your knight is attacked by a pawn. Save it!", fen: "4k3/8/8/2p5/3N4/8/8/4K3 w - - 0 1", a: ["Nb3", "Nb5", "Nc6", "Ne6", "Nf3", "Nf5", "Ne2", "Nc2"], why: "Any safe square works. Don't leave pieces where pawns can grab them!" },
            ],
          },
        ],
      },
      {
        id: "fork", name: "Forks", sticker: "🍴", time: 4,
        steps: [
          { t: "say", pose: "knight", say: "A fork attacks TWO things at once!", more: "The other player can only save one. You get the other! Knights are the best forkers.", fen: "r3k3/2N5/8/8/8/8/8/4K3 b - - 0 1", arrows: [{ from: "c7", to: "e8", color: "r" }, { from: "c7", to: "a8", color: "r" }] },
          { t: "watch", pose: "point", say: "Watch the knight fork the king and the rook.", fen: "r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1", moves: ["Nc7+", "Kd7", "Nxa8"], notes: ["Check! And the rook is attacked too.", "The king has to move away...", "...and the knight gobbles the rook!"] },
          {
            t: "drill", say: "Find the fork!", items: [
              { k: "move", q: "Fork the king and the rook!", fen: "r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1", a: ["Nc7+"], hint: "Find a jump that attacks both." },
              { k: "move", q: "Push a pawn to fork two black pieces!", fen: "4k3/8/8/2n1b3/8/3P4/8/4K3 w - - 0 1", a: ["d4"], hint: "Pawns attack diagonally forward." },
              { k: "move", q: "Queen fork! Check the king AND attack the bishop!", fen: "4k3/8/8/8/b7/8/8/4K2Q w - - 0 1", a: ["Qe4+"], hint: "Line up with the king and the bishop." },
              { k: "pick", q: "What is a fork?", o: ["One piece attacks two things", "Two pieces attack one thing", "A piece that can't move"], a: 0 },
            ],
          },
        ],
      },
      {
        id: "pin", name: "Pins", sticker: "📌", time: 4,
        steps: [
          { t: "say", pose: "point", say: "A pinned piece is stuck. Something bigger hides behind it!", more: "If the king is behind it, the pinned piece can't move at all. That's the rule!", fen: "4k3/3n4/8/1B6/8/8/8/4K3 b - - 0 1", arrows: [{ from: "b5", to: "e8", color: "r" }] },
          {
            t: "drill", say: "Pin practice!", items: [
              { k: "move", q: "Pin the knight to the king with your bishop!", fen: "4k3/3n4/8/8/8/8/8/4KB2 w - - 0 1", a: ["Bb5"], hint: "Line up your bishop, the knight and the king." },
              { k: "pick", q: "The knight is pinned to its king. Can it move?", fen: "4k3/3n4/8/1B6/8/8/8/4K3 b - - 0 1", o: ["Yes", "No"], a: 1, why: "Moving it would put its own king in check. Not allowed!" },
              { k: "move", q: "Pin the QUEEN to the king!", fen: "6k1/5q2/8/8/B7/8/2P5/4K3 w - - 0 1", a: ["Bb3"], hint: "Bishop, queen and king on one slanty line.", why: "The queen is stuck! If she takes your bishop, your pawn takes her." },
              { k: "move", q: "Pin the rook to the king!", fen: "4k3/8/8/4r3/8/8/8/R5K1 w - - 0 1", a: ["Re1"], hint: "Rook, rook, king on the same column." },
            ],
          },
        ],
      },
      {
        id: "skewer", name: "Skewers", sticker: "🍢", time: 3,
        steps: [
          { t: "say", pose: "point", say: "A skewer is a pin backwards. The BIG piece is in front!", more: "When the big piece moves out of the way, you capture the piece behind it.", fen: "8/8/8/R2k3q/8/8/8/6K1 b - - 0 1", arrows: [{ from: "a5", to: "h5", color: "r" }] },
          { t: "watch", pose: "knight", say: "Watch the rook skewer the king and queen.", fen: "8/8/8/3k3q/8/8/8/R5K1 w - - 0 1", moves: ["Ra5+", "Ke4", "Rxh5"], notes: ["Check! The king is in front of the queen.", "The king must move...", "...and the queen behind him is gone!"] },
          {
            t: "drill", say: "Skewer time!", items: [
              { k: "move", q: "Skewer the king and the queen!", fen: "8/8/8/3k3q/8/8/8/R5K1 w - - 0 1", a: ["Ra5+"], hint: "Check the king on the queen's row." },
              { k: "move", q: "Skewer with your bishop!", fen: "8/7r/8/8/4k3/8/8/1B4K1 w - - 0 1", a: ["Bc2+"], hint: "Check on a slanty line. The rook is behind the king.", why: "Bc2 is check. The rook hides behind the king." },
              { k: "pick", q: "In a skewer, which piece is in front?", o: ["The more valuable one", "The less valuable one"], a: 0 },
            ],
          },
        ],
      },
      {
        id: "fianchetto", name: "Fianchetto", sticker: "🔦", time: 3,
        steps: [
          { t: "say", pose: "think", say: "Fianchetto (say: fee-an-KET-oh) is a fancy Italian word!", more: "It means \"little flank.\" You push the pawn in front of your knight one step, then put your bishop where the pawn was.", fen: START },
          { t: "watch", pose: "point", say: "Watch White fianchetto the bishop.", fen: START, moves: ["g3", "d5", "Bg2"], notes: ["Push the g-pawn one square.", "Black plays in the center.", "The bishop hops to g2. It's a laser beam across the board!"] },
          {
            t: "drill", say: "Make your own laser beam!", items: [
              { k: "move", q: "Push the g-pawn ONE square.", fen: START, a: ["g3"] },
              { k: "move", q: "Now put the bishop on the long diagonal!", fen: "rnbqkb1r/pppppppp/5n2/8/8/6P1/PPPPPP1P/RNBQKBNR w KQkq - 1 2", a: ["Bg2"] },
              { k: "move", q: "Now the OTHER side. Push the b-pawn one square.", fen: START, a: ["b3"] },
              { k: "pick", q: "A bishop on g2 aims along which long diagonal?", o: ["h1 to a8", "g1 to g8", "a1 to h1"], a: 0 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "w4", name: "Opening Forest", icon: "🌲", color: "#6ea8ff",
    boss: { name: "Baron Blunder", piece: "bB", say: "Baron Blunder makes silly opening mistakes. Catch every one!", hp: 5 },
    levels: [
      {
        id: "rules", name: "3 Golden Rules", sticker: "✨", time: 4,
        steps: [
          { t: "say", pose: "point", say: "Every game starts with 3 golden rules.", more: "1. Grab the center with pawns. 2. Bring out your knights and bishops. 3. Castle to keep your king safe.", fen: START, marks: { d4: "hlg", e4: "hlg", d5: "hlg", e5: "hlg" } },
          { t: "watch", pose: "thumbs", say: "Watch a great start!", fen: START, moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "O-O"], notes: ["Rule 1: a pawn grabs the center.", "Black does the same.", "Rule 2: a knight comes out toward the center.", "Black copies.", "Another piece comes out!", "Black too.", "Rule 3: castle! The king is safe."] },
          {
            t: "drill", say: "Follow the rules!", items: [
              { k: "move", q: "Rule 1: grab the center with a pawn!", fen: START, a: ["e4", "d4"] },
              { k: "move", q: "Rule 2: bring a knight out toward the center!", fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2", a: ["Nf3", "Nc3"] },
              { k: "move", q: "Rule 3: keep your king safe!", fen: "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4", a: ["O-O"], hint: "Castle!" },
              { k: "pick", q: "Which is NOT a good first move?", o: ["e4", "Nf3", "h4", "d4"], a: 2, why: "Edge pawns don't help control the center." },
            ],
          },
        ],
      },
      {
        id: "queenearly", name: "Queen Out Too Early", sticker: "🏃", time: 4,
        steps: [
          { t: "say", pose: "grumpy", say: "Don't rush your queen out! Enemy pieces will chase her.", more: "Every time your queen has to run, you lose a move. Bring out your little pieces first.", fen: START },
          { t: "watch", pose: "point", say: "Watch Black's queen get chased around.", fen: START, moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qa5", "d4", "Nf6", "Nf3"], notes: ["White grabs the center.", "Black attacks it.", "White captures.", "Black's queen grabs the pawn back. Out early!", "The knight attacks the queen AND gets developed.", "The queen runs away.", "White grabs more center.", "Black develops.", "White is way ahead in development!"] },
          {
            t: "drill", say: "Make the queen pay!", items: [
              { k: "move", q: "Black's queen came out early. Attack her while you develop!", fen: "rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3", a: ["Nc3"], hint: "Bring out a knight that attacks d5." },
              { k: "move", q: "White's queen attacks your e5 pawn. Defend it AND develop a piece!", fen: "rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2", a: ["Nc6"] },
              { k: "move", q: "Danger! The queen AND bishop aim at f7. Stop the checkmate!", fen: "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3", a: ["g6", "Qe7", "Qf6"], hint: "Block the queen, or protect f7." },
              { k: "pick", q: "Why is bringing the queen out early risky?", o: ["She gets chased and you lose time", "She gets tired", "It's against the rules"], a: 0 },
            ],
          },
        ],
      },
      {
        id: "fools", name: "Oops! Fool's Mate", sticker: "🤡", time: 3,
        steps: [
          { t: "say", pose: "surprised", say: "This is the fastest checkmate ever. Just 2 moves!", more: "It only happens when someone moves the pawns in front of their own king. Never do this!", fen: START },
          { t: "watch", pose: "oops", say: "Watch White make two oops moves.", fen: START, moves: ["f3", "e5", "g4", "Qh4#"], notes: ["Oops #1: this opens a hole by the king.", "Black opens a path for the queen.", "Oops #2: an even bigger hole!", "Checkmate! The king is trapped by his own pieces."] },
          {
            t: "drill", say: "Spot the oops!", items: [
              { k: "move", q: "White made two oops moves. Find checkmate!", fen: "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq g3 0 2", goal: "mate", hint: "Your queen can reach h4." },
              { k: "pick", q: "What's the lesson of Fool's Mate?", o: ["Don't open up the pawns in front of your king", "Always move your queen first", "Push edge pawns"], a: 0 },
              { k: "move", q: "Now YOU play White. Make a safe first move that grabs the center!", fen: START, a: ["e4", "d4"] },
            ],
          },
        ],
      },
      {
        id: "scholars", name: "Oops! Scholar's Mate", sticker: "🎓", time: 4,
        steps: [
          { t: "say", pose: "think", say: "At the start, the f7 square is weak. Only the king protects it.", more: "Sneaky players aim the queen and bishop at f7 to checkmate fast. It's called Scholar's Mate.", fen: START, marks: { f7: "bad" } },
          { t: "watch", pose: "grumpy", say: "Watch Black fall for it.", fen: START, moves: ["e4", "e5", "Bc4", "Nc6", "Qh5", "Nf6", "Qxf7#"], notes: ["White grabs the center.", "Black too.", "The bishop aims at f7...", "Black develops.", "...and the queen aims at f7 too! Danger!", "Oops! Black attacks the queen but forgets f7.", "Checkmate!"] },
          {
            t: "drill", say: "Don't fall for it!", items: [
              { k: "move", q: "Stop the sneaky checkmate on f7!", fen: "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3", a: ["g6", "Qe7", "Qf6"], hint: "Block the queen's path, or protect f7." },
              { k: "move", q: "Black forgot about f7. Checkmate!", fen: "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4", goal: "mate" },
              { k: "tap", q: "Tap Black's weakest square at the start.", fen: START, a: ["f7"] },
              { k: "move", q: "White's queen came out early. Attack her with a knight!", fen: "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 4 4", a: ["Nd4"], hint: "A knight can attack her and threaten c2 too!", why: "Nd4 attacks the queen AND the c2 pawn. Now it's White who's in trouble!" },
            ],
          },
        ],
      },
      {
        id: "oops", name: "Oops Detective", sticker: "🕵️", time: 4,
        steps: [
          { t: "say", pose: "think", say: "Some moves LOOK good, but they are oops moves. They bite you later!", more: "Even grown-ups make these. The secret: before you move, ask \"What can the other player do next?\"", fen: START },
          { t: "oopswatch", pose: "oops", say: "Watch this oops move, and how it bites back." },
          { t: "say", pose: "point", say: "Your turn, detective! I'll show two arrows. One is safe. One is an oops.", more: "Look at what each move leaves unguarded. Is a piece left alone? Is the king open?", fen: START },
          { t: "drill", oops: true, say: "Tap the SAFE move!", items: [] },
        ],
      },
    ],
  },
  {
    id: "w5", name: "Checkmate Castle", icon: "🏰", color: "#c07cff",
    boss: { name: "King Grumbleton", piece: "bK", say: "King Grumbleton rules the castle. Checkmate him to win the crown!", hp: 6 },
    levels: [
      {
        id: "backrank", name: "Back-Row Mate", sticker: "🚪", time: 3,
        steps: [
          { t: "say", pose: "point", say: "Is the king stuck behind his pawns? Back-row checkmate!", more: "To stay safe, make a little escape door, like pushing the h-pawn one step.", fen: "6k1/5ppp/8/8/8/8/8/3R2K1 w - - 0 1", arrows: [{ from: "d1", to: "d8", color: "g" }] },
          {
            t: "drill", say: "Back-row checkmates!", items: [
              { k: "move", q: "Checkmate on the back row!", fen: "6k1/5ppp/8/8/8/8/8/3R2K1 w - - 0 1", goal: "mate" },
              { k: "move", q: "Checkmate with the queen!", fen: "6k1/5ppp/8/8/8/8/5PPP/4Q1K1 w - - 0 1", goal: "mate" },
              { k: "move", q: "You're Black. Checkmate White on his back row!", fen: "3r2k1/8/8/8/8/8/5PPP/6K1 b - - 0 1", goal: "mate" },
              { k: "pick", q: "How do you stop a back-row checkmate?", o: ["Make an escape square for the king", "Move the queen out early", "Never castle"], a: 0 },
            ],
          },
        ],
      },
      {
        id: "queenmate", name: "Queen + King Mate", sticker: "💪", time: 4,
        steps: [
          { t: "say", pose: "knight", say: "A queen and king can always checkmate a lonely king!", more: "Push the enemy king to the edge. Bring your king close to help. Then deliver checkmate, and watch out for stalemate.", fen: "k7/8/1K6/8/8/8/8/2Q5 w - - 0 1" },
          {
            t: "drill", say: "Team checkmate!", items: [
              { k: "move", q: "Checkmate!", fen: "k7/8/1K6/8/8/8/8/2Q5 w - - 0 1", goal: "mate" },
              { k: "move", q: "Checkmate!", fen: "7k/8/6K1/8/8/8/8/Q7 w - - 0 1", goal: "mate" },
              { k: "move", q: "Checkmate!", fen: "4k3/8/4K3/8/8/8/8/7Q w - - 0 1", goal: "mate" },
              { k: "move", q: "Checkmate! Don't stalemate!", fen: "7k/8/5QK1/8/8/8/8/8 w - - 0 1", goal: "mate" },
            ],
          },
        ],
      },
    ],
  },
];

// ---------- "Oops Detective": kid-sized lessons built from src/mistakes.js ----------
// Each item: the position before a known opening mistake, two arrows (the oops move and a safe move),
// then the "bite": the opponent's punishment, played on the board with the kid-simple explanation.
export const sanList = (s) => String(s || "").trim().split(/\s+/).map((t) => t.replace(/^\d+\.+/, "").replace(/[?!]+$/, "")).filter(Boolean);
// Reads the raw entries ({ p, bad, good, bite, kid }); uses rawMistakes(opId) when mistakes.js exports it.
function mistakeSource() {
  const src = MIS.default || {};
  if (typeof MIS.rawMistakes !== "function") return src;
  const out = {};
  for (const id of Object.keys(src)) { let l = null; try { l = MIS.rawMistakes(id); } catch (e) {} out[id] = Array.isArray(l) && l.length ? l : src[id]; }
  return out;
}
const KID_OPS = ["italian", "scotch", "fourknights", "ruy", "scandi", "vienna", "london", "qg", "petrov", "philidor", "bishops", "danish", "caro", "carokann", "french", "stafford", "evans", "friedliver"];
export function buildOops(src = mistakeSource(), max = 14) {
  const all = [];
  for (const [op, list] of Object.entries(src || {})) (list || []).forEach((m, i) => {
    if (!m || !m.kid || !m.good || !m.good.length || typeof m.p !== "string") return;
    const moves = sanList(m.p); if (moves.length < 3 || moves.length > 12) return;
    const c = new Chess();
    try { for (const mv of moves.slice(0, -1)) c.move(mv); } catch (e) { return; }
    const fen = c.fen();
    let bad; try { bad = new Chess(fen).move(moves[moves.length - 1]); } catch (e) { return; }
    let good = null;
    for (const g of m.good) { try { const gm = new Chess(fen).move(String((g && g.san) || g).replace(/[?!]+$/, "")); if (gm.san !== bad.san) { good = gm; break; } } catch (e) {} }
    if (!good) return;
    const after = new Chess(fen); after.move(bad.san);
    const bite = [];
    for (const b of sanList(m.bite).slice(0, 3)) { try { bite.push(after.move(b).san); } catch (e) { break; } }
    if (!bite.length) return;
    const pri = KID_OPS.indexOf(op);
    all.push({ k: "oops", id: op + ":" + i, op, fen, bad: bad.san, good: good.san, bite, why: m.kid, rank: (pri < 0 ? 40 : pri) + moves.length * 2 });
  });
  all.sort((a, b) => a.rank - b.rank);
  const per = {}, out = [];
  for (const it of all) { if (out.length >= max) break; if ((per[it.op] = (per[it.op] || 0) + 1) > 2) continue; out.push(it); }
  return out;
}
export const OOPS_ITEMS = buildOops();
for (const w of WORLDS) w.levels = w.levels.filter((l) => {
  if (l.id !== "oops") return true;
  if (OOPS_ITEMS.length < 4) return false; // not enough data: hide the level
  const ex = OOPS_ITEMS[0];
  for (const s of l.steps) {
    if (s.t === "oopswatch") Object.assign(s, { t: "watch", fen: ex.fen, moves: [ex.bad].concat(ex.bite), notes: [`This move looks okay... but it's an OOPS!`].concat(ex.bite.map((_, k) => (k === ex.bite.length - 1 ? ex.why : "Here comes the bite!"))) });
    if (s.oops) s.items = OOPS_ITEMS.slice(1);
  }
  return true;
});

// Extra boss items per world (mixed with one item from each level for retrieval practice).
export const BOSS_EXTRA = {
  w1: [
    { k: "tap", q: "Tap a square the knight can jump to.", pos: "Nf3", reach: "f3" },
    { k: "pick", q: "Which piece is the strongest?", o: ["Rook", "Queen", "King"], a: 1 },
  ],
  w2: [
    { k: "move", q: "Checkmate in one!", fen: "6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1", goal: "mate" },
    { k: "move", q: "Capture en passant!", fen: "4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1", a: ["exd6"] },
  ],
  w3: [
    { k: "move", q: "Fork the king and rook!", fen: "r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1", a: ["Nc7+"] },
    { k: "move", q: "Pin the queen to the king!", fen: "6k1/5q2/8/8/B7/8/2P5/4K3 w - - 0 1", a: ["Bb3"] },
  ],
  w4: [
    { k: "move", q: "Stop Scholar's Mate!", fen: "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3", a: ["g6", "Qe7", "Qf6"] },
    { k: "move", q: "Grab the center!", fen: START, a: ["e4", "d4"] },
  ].concat(OOPS_ITEMS.slice(-2)),
  w5: [
    { k: "move", q: "Checkmate!", fen: "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4", goal: "mate" },
    { k: "move", q: "Checkmate in one!", fen: "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq g3 0 2", goal: "mate" },
    { k: "move", q: "Skewer the king and queen!", fen: "8/8/8/3k3q/8/8/8/R5K1 w - - 0 1", a: ["Ra5+"] },
  ],
};

// Buddy accessories unlocked by total levels completed.
export const ACCESSORIES = [
  { at: 3, icon: "⭐", name: "Star badge" },
  { at: 7, icon: "🎒", name: "Adventure pack" },
  { at: 12, icon: "🎓", name: "Thinking cap" },
  { at: 17, icon: "🦸", name: "Hero cape" },
  { at: 22, icon: "👑", name: "Chess crown" },
];

export { START };
