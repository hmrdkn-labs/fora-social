# 22 · Pixel cats instead of faces; no "Host" labels; Dika becomes Azzam MRK

Worktree `~/workspace/.worktrees/fora-social/22-pixel-cats`, branch `22-pixel-cats`.
Model: Claude Fable 5.2 (visual design).

## The person's message (verbatim)

"hilangkan muka orang nya, tambahkan karakter pixel saja misal kucing warna warni, dan
hilangkan host nya. Untuk dika jadikan Azzam MRK saja"

## Change

1. **Pixel cats instead of the person silhouette.**
   - Design a small **pixel-art cat** as SVG: a 16×16 or 24×24 grid, crisp `shape-rendering:
     crispEdges`, cute and readable at 40 px and at 400 px. Put it in `brand/people/`.
   - Make **colour variants** ("kucing warna warni"): at least 6 distinct fur colours that work
     on both the dark and light poster backgrounds. Use SIG CN blue, amber, and others that
     sit well with the brand palette in `brand/`. Optionally vary a detail (ear, spot, tail) so
     the cats don't look cloned.
   - `avatar()` in `templates/parts.ts` draws a cat wherever it drew the grey silhouette: every
     person without `photo`, in every template, for every session. It picks the variant
     deterministically and different for each person within one post (e.g. by the person's
     index in host + coHosts + speakers, so four people get four colours). The cat sits in the
     existing round avatar frame with the accent ring, or a square frame if that reads better
     for pixel art; choose one and use it everywhere.
   - Real photos (`photo`) still render as today (greyscale). Update the README and the doc
     comments that mention the grey silhouette.
2. **Remove the "Host" labels.** People are shown by name and cat only:
   - the HOST fact label on announce;
   - the italic "Host" tag on speakers cards and slides;
   - the small "Host" caption under names in grids.

   Speakers keep their "Pembicara" label when a session really has speakers (sample
   sessions). The "Ngobrol bareng …" line stays.
3. **Dika becomes "Azzam MRK"** everywhere real:
   - In `sessions/sigcn-launching.yaml` and `sigs/sig-cn.yaml` (people, launch slides,
     captions), set `name: Azzam MRK`, `short: Azzam`.
   - Replace "Dika" / "Dika (Azzam Muhammadi Rizqun Karima)" in the launch copy and captions
     with "Azzam" (short) or "Azzam MRK" (full); also `docs/launch/sigcn-launch-copy.md`.
   - Don't touch sample/fixture people in `src/captions/fixtures.ts`, `src/types.ts` comments
     or `examples/`.
4. **Render and publish**, for both `sigcn-launching` and `sigcn-cara-kerja-model-ai`:
   - `rm -rf out/<id>`, `pnpm render sessions/<id>.yaml`, `pnpm sheets out`.
   - Then **copy** `out/<id>/*` into `posts/<id>/`, replacing everything except `README.md`.
     `pnpm posts` doesn't copy images. Then run `pnpm posts <id>`.
   - Also re-render `sessions/kacabenggala-editions.yaml` and copy it the same way.
   - Run `pnpm examples` and commit the real changes; the avatars change in the samples too.
     Revert PDF-only churn.
   - Look at the speakers and announce sheets yourself, at full size, for all three sessions.

## Checks

- `pnpm check` passes. Update the tests that pinned "Host" labels or the silhouette.
- No overflow.

## Report

Below: commits, check result, the cat variants (colours), anything that didn't fit. At most 8
lines in your reply.

### Result
