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
