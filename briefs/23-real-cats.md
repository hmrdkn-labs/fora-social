# 23 · Pixel cats: transparent background, everyday cat colours

Worktree `~/workspace/.worktrees/fora-social/23-real-cats`, branch `23-real-cats`.
Model: Claude Fable 5.2 (visual design).

## The person's message (verbatim)

"transparent background, warnanya umum saja gray tabby, calico, orange tabby, white cat,
black cat variance."

## Change

1. **Transparent background.** The cats in `brand/people/cat-*.svg` get no background tile;
   the avatar in `templates/parts.ts` draws no light grey tile and no square accent frame
   behind a cat. The cat stands directly on the poster, dark or light. Real photos
   (`photo`) keep their frame.
2. **Everyday cat colours only.** Replace the brand-coloured cats (blue, coral, mint, violet,
   etc.) with five real coat types, drawn as recognisable pixel art:
   - **orange tabby:** orange with darker stripes;
   - **gray tabby:** grey with darker stripes;
   - **calico:** white with orange and black patches;
   - **black cat:** black, with eyes that pop (e.g. yellow-green);
   - **white cat:** white, maybe one detail like pink ears.

   The line said "variance", so make **two variants of each** (10 total), varying a detail such
   as stripe pattern, patch placement, eye colour or ear tip. Keep all of them in one style.
3. **Contrast on both backgrounds without a tile:**
   - The black cat must read on the dark posters (`#0B0C10`-ish).
   - The white cat must read on the white posters.

   Solve it with an outline, for example a 1-pixel outline in a mid tone that works on both,
   or the poster's opposite neutral. Check it on every surface: dark, white, SIG blue and
   amber (live/reminder posters use blue or amber backgrounds).
4. **Order:** people in one post get different cats. Order: orange tabby, gray tabby, calico,
   black, white, then the second variants. The launching post then shows Azzam orange,
   Hamzah gray, Mustafa calico, Ammar black.
5. **Render and publish** everything again:
   - For each of `sigcn-launching`, `sigcn-cara-kerja-model-ai` and `kacabenggala-editions`:
     `rm -rf out/<id>`, `pnpm render sessions/<id>.yaml`, copy `out/<id>/*` into
     `posts/<id>/` (replacing all but `README.md`), then `pnpm posts <id>`.
   - Run `pnpm sheets out`, then `pnpm examples`, and commit (revert PDF-only churn).
   - Look at the speakers and announce sheets at full size, and at the live/reminder posters
     where faces appear on the blue or amber background.
6. Update the README and doc comments that describe the avatars.

## Checks

- `pnpm check` passes; update tests that pin the old colours or the tile.

## Report

Below: commits, check result, the 10 cats, anything that didn't fit. At most 8 lines in your
reply.

### Result

- **Commits:** `be9b33e` pixel cats in five everyday coats, no tile or ring · `2dab7e0` posts, examples: re-render (218 files; 12 PDF-only changes reverted).
- **Check:** `pnpm check` passes, 249/249. No test pinned the old colours or the tile, so none changed.
- **The 10 cats** (`brand/people/cat-<coat>-<n>.svg`, built by `brand/tools/build_cats.py`, in the order people get them):
  1. `orange-tabby-1`: ginger `#DD6F26`, three forehead stripes.
  2. `gray-tabby-1`: grey `#9BA2AE`, three forehead stripes.
  3. `calico-1`: white, orange over the left ear, black over the right, amber eyes.
  4. `black-1`: `#23252D`, yellow-green eyes.
  5. `white-1`: pink ears, blue eyes.
  6. `orange-tabby-2`: "M" forehead, dark ear tips, white muzzle, green eyes.
  7. `gray-tabby-2`: "M" forehead, dark ear tips, white from the nose down, yellow-green eyes.
  8. `calico-2`: black over the left eye and ear, orange over the right ear, green eyes.
  9. `black-2`: amber eyes, white locket on the chin.
  10. `white-2`: odd eyes (blue and amber), grey smudge between the ears.
- **Outline:** ink on every coat but black; the black cats get mid grey `#8A92A3` (6.3:1 on ink, 3.1:1 on white). Looked at on ink, white, SIG blue and amber: speakers and announce sheets of the launch, the blue live posters and the amber kacabenggala reminder.
- **Launch order** as asked: Azzam orange, Hamzah gray, Mustafa calico, Ammar black.
- **Didn't fit / to look at:**
  - On ink posters the ink outline of the other four coats disappears, so the black cat (grey outline) looks one pixel larger on each side than its neighbours.
  - On amber posters the orange tabby is the weakest pairing (about 1.5:1 fur to background); the ink outline and stripes carry it. The ginger was deepened from a first, lighter orange for this.
  - The cat's viewBox is cropped to its 14 × 14 pixels, so a cat fills the box a framed photo would.
