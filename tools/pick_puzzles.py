"""Pick a tiered, concept-tagged subset of the Lichess puzzle DB (CC0, https://database.lichess.org/#puzzles).

usage: python3 -I tools/pick_puzzles.py <lichess_db_puzzle.csv.zst> <out_dir> [combined.json]

Levels are built on TWO axes so a concept goes from "very simple" to "extremely complex":
  board complexity (piece count) and difficulty (Lichess rating).
  L1 Spot it   : few pieces (<=12), easy           L2 Use it   : 10-17 pieces, 900-1300
  L3 Find it   : 16-22 pieces, real game positions  L4 Combine : 20-27 pieces, 1500-1950, longer lines
  L5 Master it : crowded boards (24+), 1900+
Each puzzle sits in a (pieceBucket, ratingBucket) cell; level L takes cell (L, L) first and then the
nearest cells (rating-closeness breaks ties), so concepts that never have crowded boards
(pawn endgames, zugzwang) still progress by difficulty.

Output per concept: out_dir/<concept>.json = [[id, fen, moves, rating, pieces, level0-4], ...] sorted by level,
plus out_dir/index.json = {concept: [count per level]}. Optional combined file with {concept: rows}.
In Lichess format the FIRST move of `moves` is the opponent's move; the student replies from there.
"""
import sys, io, os, csv, json, random, collections
import zstandard

SRC, OUTDIR = sys.argv[1], sys.argv[2]
COMBINED = sys.argv[3] if len(sys.argv) > 3 else None
CONCEPTS = [
    "mateIn1", "hangingPiece", "fork", "pin", "skewer", "discoveredAttack", "doubleCheck",
    "backRankMate", "mateIn2", "smotheredMate", "deflection", "attraction", "capturingDefender",
    "trappedPiece", "promotion", "sacrifice", "interference", "clearance", "xRayAttack",
    "intermezzo", "quietMove", "zugzwang", "enPassant", "defensiveMove", "exposedKing",
    "attackingF2F7", "pawnEndgame", "rookEndgame", "mateIn3", "underPromotion", "castling",
    "arabianMate", "anastasiaMate", "hookMate", "bodenMate", "doubleBishopMate", "dovetailMate",
]
CSET = set(CONCEPTS)
PIECE_B = [(0, 12), (13, 17), (18, 22), (23, 26), (27, 33)]
RATE_B = [(0, 900), (900, 1300), (1300, 1650), (1650, 1950), (1950, 4000)]
PER_LEVEL = 64
CELL_CAP = 220          # reservoir per (concept, pieceBucket, ratingBucket)
random.seed(11)


def bucket(v, bands):
    for i, (lo, hi) in enumerate(bands):
        if lo <= v <= hi if bands is PIECE_B else lo <= v < hi:
            return i
    return len(bands) - 1


cells = collections.defaultdict(list)
seen = collections.Counter()
d = zstandard.ZstdDecompressor()
with open(SRC, "rb") as f:
    rd = csv.reader(io.TextIOWrapper(d.stream_reader(f), encoding="utf-8"))
    next(rd)
    for row in rd:
        pid, fen, moves, rating, rdev, pop, plays, themes = row[:8]
        th = set(themes.split()) & CSET
        if not th:
            continue
        rating, rdev, pop, plays = int(rating), int(rdev), int(pop), int(plays)
        if rdev > 100 or pop < 80 or plays < 150:
            continue
        mv = moves.split()
        if len(mv) > 9:
            continue
        pieces = sum(ch.isalpha() for ch in fen.split()[0])
        pb, rb = bucket(pieces, PIECE_B), bucket(rating, RATE_B)
        item = [pid, fen, moves, rating, pieces, len(mv), pop]
        for c in th:
            key = (c, pb, rb)
            seen[key] += 1
            b = cells[key]
            if len(b) < CELL_CAP:
                b.append(item)
            else:
                j = random.randrange(seen[key])
                if j < CELL_CAP:
                    b[j] = item

os.makedirs(OUTDIR, exist_ok=True)
index, combined = {}, {}
for c in CONCEPTS:
    used, rows, counts = set(), [], []
    for lvl in range(5):
        order = sorted(((pb, rb) for pb in range(5) for rb in range(5)),
                       key=lambda x: (abs(x[0] - lvl) + abs(x[1] - lvl), abs(x[1] - lvl)))
        pick = []
        for (pb, rb) in order:
            cand = [x for x in cells.get((c, pb, rb), []) if x[0] not in used]
            if lvl == 0:
                cand.sort(key=lambda x: (x[4], x[3]))          # emptiest boards first
            elif lvl == 3:
                cand.sort(key=lambda x: (-x[5], -x[6]))        # longer sequences first
            else:
                cand.sort(key=lambda x: -x[6])                 # most popular (well-liked) first
            for x in cand:
                if len(pick) >= PER_LEVEL:
                    break
                pick.append(x)
                used.add(x[0])
            if len(pick) >= PER_LEVEL:
                break
        pick.sort(key=lambda x: (x[4] + x[3] / 100.0))
        counts.append(len(pick))
        rows += [[x[0], x[1], x[2], x[3], x[4], lvl] for x in pick]
    if rows:
        index[c] = counts
        combined[c] = rows
        with open(os.path.join(OUTDIR, c + ".json"), "w") as fo:
            json.dump(rows, fo, separators=(",", ":"))
with open(os.path.join(OUTDIR, "index.json"), "w") as fo:
    json.dump(index, fo, separators=(",", ":"))
if COMBINED:
    with open(COMBINED, "w") as fo:
        json.dump(combined, fo, separators=(",", ":"))
print(index)
print(sum(sum(v) for v in index.values()))
