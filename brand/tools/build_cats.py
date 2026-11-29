#!/usr/bin/env python3
"""Write brand/people/cat-<colour>.svg: the pixel cats that stand in for people without a photo.

One 16 x 16 grid, drawn below, and one palette plus a few changed pixels per colour, so the cats
are one family and no two look cloned. Each pixel run becomes a <rect>; crispEdges keeps the
pixels hard at any size.

Usage: python3 brand/tools/build_cats.py
"""
from pathlib import Path

PEOPLE = Path(__file__).resolve().parents[1] / "people"

INK = "#0B0C10"
WHITE = "#FFFFFF"
PINK = "#FF9DB0"

# K outline, F fur, P inner ear and nose, E eye, G glint in the eye, B blush, . nothing.
# Variants add S (second fur colour), T (third) and M (white markings).
GRID = """
................
.KK..........KK.
.KFK........KFK.
.KFPK......KPFK.
.KFPFKKKKKKFPFK.
.KFFFFFFFFFFFFK.
.KFFFFFFFFFFFFK.
.KFFFFFFFFFFFFK.
.KFGEFFFFFFGEFK.
.KFEEFFFFFFEEFK.
.KFFFFFPPFFFFFK.
.KBBFFKFFKFFBBK.
.KFFFFFKKFFFFFK.
..KFFFFFFFFFFK..
...KKKKKKKKKK...
................
""".split()


def cells(code: str, *spans: tuple[int, int, int]) -> dict[tuple[int, int], str]:
    """`code` for every pixel of the spans (row, first column, last column)."""
    return {(x, y): code for y, first, last in spans for x in range(first, last + 1)}


# name: (fur, second, third, blush, eye, changed pixels). The order is the order people get them in.
CATS = {
    "blue": ("#0086FF", "", "", "#7CC0FF", INK, {}),
    # Tabby: three stripes on the forehead, one on each cheek.
    "amber": ("#F2A03D", "#B8651A", "", "#FFC98A", INK, cells("S", (5, 4, 4), (6, 4, 4), (5, 7, 8), (6, 7, 8), (7, 7, 8), (5, 11, 11), (6, 11, 11), (12, 2, 3), (12, 12, 13))),
    # White muzzle and chin.
    "coral": ("#FF6F7D", "", "", "#FFB3BB", INK, cells("M", (10, 5, 6), (10, 9, 10), (11, 4, 5), (11, 7, 8), (11, 10, 11), (12, 4, 6), (12, 9, 11), (13, 5, 10))),
    # A dark patch over one eye and its ear.
    "mint": ("#2FC6A0", "#178A6E", "", "#9BEBD5", INK, cells("S", (2, 2, 2), (3, 2, 2), (4, 2, 2), (4, 4, 4), (5, 2, 5), (6, 2, 5), (7, 2, 5), (8, 2, 2), (8, 5, 5), (9, 2, 2), (9, 5, 5), (10, 2, 4))),
    # White ear tips and a white blaze down the nose.
    "violet": ("#8F6BFF", "", "", "#C9B8FF", INK, cells("M", (2, 2, 2), (3, 2, 2), (2, 13, 13), (3, 13, 13), (5, 7, 8), (6, 7, 8), (7, 7, 8), (8, 7, 8), (9, 7, 8))),
    # Calico: an amber patch on one side, a grey one on the other.
    "cream": ("#FFF4DE", "#F2A03D", "#667085", PINK, INK, {
        **cells("S", (2, 2, 2), (3, 2, 2), (4, 2, 2), (4, 4, 4), (5, 2, 6), (6, 2, 5), (7, 2, 3), (12, 10, 13), (13, 9, 12)),
        **cells("T", (2, 13, 13), (3, 13, 13), (4, 11, 11), (4, 13, 13), (5, 10, 13), (6, 12, 13)),
    }),
    # Tuxedo: white from the nose down.
    "grey": ("#8E98A8", "", "", "#C5CBD6", INK, cells("M", (9, 7, 8), (10, 5, 6), (10, 9, 10), (11, 4, 5), (11, 7, 8), (11, 10, 11), (12, 2, 6), (12, 9, 13), (13, 3, 12))),
    # Black cat with amber eyes.
    "black": ("#394150", "", "", "#566074", "#F2A03D", cells("E", (8, 3, 3), (8, 11, 11))),
}


def svg(name: str) -> str:
    fur, second, third, blush, eye, changed = CATS[name]
    fill = {"K": INK, "F": fur, "S": second, "T": third, "M": WHITE, "P": PINK, "E": eye, "G": WHITE, "B": blush}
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
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">',
        f"  <title>Pixel cat, {name}</title>",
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
