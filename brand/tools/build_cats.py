#!/usr/bin/env python3
"""Write brand/people/cat-<coat>-<n>.svg: the pixel cats that stand in for people without a photo.

One face, drawn below on a 16 x 16 grid of which the cat takes the middle 14 x 14, and one palette
plus a few changed pixels per cat: five everyday coats, two cats of each, so they are one family
and no two look cloned. The files have no background. The outline keeps a cat readable on any
poster: ink around every coat but the black one, which gets a mid grey that shows on ink and on
white. Each pixel run becomes a <rect>; crispEdges keeps the pixels hard at any size.

Usage: python3 brand/tools/build_cats.py
"""
from pathlib import Path

PEOPLE = Path(__file__).resolve().parents[1] / "people"

INK = "#0B0C10"
WHITE = "#FFFFFF"
PINK = "#FF9DB0"

ORANGE = "#DD6F26"
RUST = "#A2441A"
GREY = "#9BA2AE"
SLATE = "#59606E"
BLACK = "#23252D"
# Outline and mouth of the black cats: 6.3:1 on ink, 3.1:1 on white.
STEEL = "#8A92A3"

AMBER = "#F2B33D"
GREEN = "#8CC152"
LIME = "#C6E14B"
BLUE = "#4FA8F0"

# O outline, F fur, P inner ear and nose, L mouth, B cheek. Each eye is 2 x 2: G glint, E pupil.
# Cats add S (second fur colour), T (third), M (white markings) and I, J (left and right iris).
GRID = """
................
.OO..........OO.
.OFO........OFO.
.OFPO......OPFO.
.OFPFOOOOOOFPFO.
.OFFFFFFFFFFFFO.
.OFFFFFFFFFFFFO.
.OFFFFFFFFFFFFO.
.OFGEFFFFFFGEFO.
.OFEEFFFFFFEEFO.
.OFFFFFPPFFFFFO.
.OBBFFLFFLFFBBO.
.OFFFFFLLFFFFFO.
..OFFFFFFFFFFO..
...OOOOOOOOOO...
................
""".split()


def cells(code: str, *spans: tuple[int, int, int]) -> dict[tuple[int, int], str]:
    """`code` for every pixel of the spans (row, first column, last column)."""
    return {(x, y): code for y, first, last in spans for x in range(first, last + 1)}


# Coloured eyes: iris on three pixels, the pupil stays in the top right one.
IRISES = {**cells("I", (8, 3, 3), (9, 3, 4)), **cells("J", (8, 11, 11), (9, 11, 12))}
# Classic tabby: three stripes on the forehead, one under each cheek.
STRIPES_1 = cells("S", (5, 4, 4), (6, 4, 4), (5, 7, 8), (6, 7, 8), (7, 7, 8), (5, 11, 11), (6, 11, 11), (12, 2, 3), (12, 12, 13))
# An "M" on the forehead, dark ear tips, two whisker stripes on each cheek.
STRIPES_2 = cells("S", (2, 2, 2), (2, 13, 13), (5, 5, 5), (5, 10, 10), (6, 5, 6), (6, 9, 10), (7, 7, 8), (10, 2, 3), (10, 12, 13), (12, 2, 3), (12, 12, 13))
MUZZLE = cells("M", (10, 5, 6), (10, 9, 10), (11, 4, 5), (11, 7, 8), (11, 10, 11), (12, 4, 6), (12, 9, 11), (13, 5, 10))
BIB = cells("M", (9, 7, 8), (10, 5, 6), (10, 9, 10), (11, 4, 5), (11, 7, 8), (11, 10, 11), (12, 3, 6), (12, 9, 12), (13, 3, 12))

# name: (fur, second, third, cheek, line, left iris, right iris, changed pixels), in the order
# people get them: the five coats, then the second cat of each.
CATS = {
    "orange-tabby-1": (ORANGE, RUST, "", "#F9D2A8", INK, "", "", STRIPES_1),
    "gray-tabby-1": (GREY, SLATE, "", "#C3C8D1", INK, "", "", STRIPES_1),
    # Orange over one ear and the forehead, black over the other, orange on the far jaw.
    "calico-1": (WHITE, ORANGE, BLACK, "#FFD3DB", INK, AMBER, AMBER, {
        **IRISES,
        **cells("S", (2, 2, 2), (3, 2, 2), (4, 2, 2), (4, 4, 4), (5, 2, 6), (6, 2, 5), (7, 2, 3), (12, 10, 13), (13, 9, 12)),
        **cells("T", (2, 13, 13), (3, 13, 13), (4, 11, 11), (4, 13, 13), (5, 10, 13), (6, 12, 13)),
    }),
    "black-1": (BLACK, "", "", "#3A3D49", STEEL, LIME, LIME, IRISES),
    # Blue eyes.
    "white-1": (WHITE, "", "", "#FFD3DB", INK, BLUE, BLUE, IRISES),
    # White muzzle and chin.
    "orange-tabby-2": (ORANGE, RUST, "", "#F9D2A8", INK, GREEN, GREEN, {**IRISES, **STRIPES_2, **MUZZLE}),
    # White from the nose down.
    "gray-tabby-2": (GREY, SLATE, "", "#C3C8D1", INK, LIME, LIME, {**IRISES, **STRIPES_2, **BIB}),
    # Black over one eye and its ear, orange over the other ear and on the near jaw.
    "calico-2": (WHITE, ORANGE, BLACK, "#FFD3DB", INK, GREEN, GREEN, {
        **IRISES,
        **cells("T", (2, 2, 2), (3, 2, 2), (4, 2, 2), (4, 4, 4), (5, 2, 5), (6, 2, 5), (7, 2, 5), (8, 2, 2), (8, 5, 5), (9, 2, 2), (9, 5, 5), (10, 2, 4)),
        **cells("S", (2, 13, 13), (3, 13, 13), (4, 11, 11), (4, 13, 13), (5, 9, 13), (6, 11, 13), (7, 13, 13), (12, 2, 4), (13, 3, 6)),
    }),
    # Amber eyes and a white locket on the chin.
    "black-2": (BLACK, "", "", "#3A3D49", STEEL, AMBER, AMBER, {**IRISES, **cells("M", (13, 7, 8))}),
    # Odd eyes, one blue and one amber, and a grey smudge between the ears.
    "white-2": (WHITE, GREY, "", "#FFD3DB", INK, BLUE, AMBER, {**IRISES, **cells("S", (5, 7, 9), (6, 8, 8))}),
}


def svg(name: str) -> str:
    fur, second, third, cheek, line, left, right, changed = CATS[name]
    fill = {"O": line, "L": line, "F": fur, "S": second, "T": third, "M": WHITE, "P": PINK, "E": INK, "G": WHITE, "B": cheek, "I": left, "J": right}
    rects = []
    for y, row in enumerate(GRID):
        codes = [changed.get((x, y), code) for x, code in enumerate(row)]
        x = 0
        while x < 16:
            end = x
            while end < 16 and codes[end] == codes[x]:
                end += 1
            if codes[x] != ".":
                rects.append(f'  <rect x="{x}" y="{y}" width="{end - x}" height="1" fill="{fill[codes[x]]}"/>')
            x = end
    return "\n".join([
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="1 1 14 14" shape-rendering="crispEdges">',
        f"  <title>Pixel cat, {name[:-2].replace('-', ' ')} {name[-1]}</title>",
        *rects,
        "</svg>",
        "",
    ])


def main() -> None:
    for name in CATS:
        (PEOPLE / f"cat-{name}.svg").write_text(svg(name))
        print(f"wrote brand/people/cat-{name}.svg")


if __name__ == "__main__":
    main()
