# 25 · X: the announce post as two images made for X's two-up layout

Worktree `~/workspace/.worktrees/fora-social/25-x-announce-pair`, branch
`25-x-announce-pair`. Model: Claude Fable 5.2 (visual design).

## The person's message (verbatim)

"dua ini saja cukup untuk twitter carousell, perbaiki"

Screenshot: `briefs/25-x-compose-screenshot.png`. The person attached two Instagram images to
an X post:

1. `posts/sigcn-launching/ig-feed/announce.png`, the announce poster (1080×1350);
2. `ig-carousel/announce-02.png`, the "Yang kita bahas" slide.

X crops them: with two images, each tile is shown at about **7:8**, so the 4:5 posters lose
their top (logos and badge cut in half) and bottom (the Discord block). The second image
opens with a small, dense paragraph before the list. So the X post for the launch should be
**exactly these two images**, made for X.

## Change

1. **New format `x-pair`:** two images at **1400×1600 (7:8)**, made for a two-image X post.
   - Add it to `FORMATS` in `src/types.ts` (an orchestrator-approved contract change:
     `FormatId` gains `"x-pair"`, platform `x`, `multi: true`) and to the gallery/posts
     grouping under X.
   - Render it for **announce only**, for every session that has a date. Other post types
     keep the single `x` image.
   - The existing `x` (1600×900) announce stays, as the one-image option.
   - **Image 1 (poster):** kicker, big title, date and time, the people with their cats and
     names, the format line, and the Discord block. It is the ig-feed announce re-laid for 7:8.
     Nothing important may sit in the outer ~4% where X's rounded corners and crop bite. The
     logos and badge must be fully visible.
   - **Image 2 ("Yang kita bahas"):** the topics list as the hero, in **large, readable type**
     (at least as large as the list on the carousel slide, preferably larger), then the
     date / time / voice channel footer. Drop the long description paragraph. At most one
     short line above the list.
   - Both images: same header, and a "1/2" / "2/2" marker is optional.
2. **Posts README** (`src/posts.ts`): under X, the announce shows the `x-pair` two images as
   **"2 images in one post (recommended)"**, then the single `x` image as the alternative.
   The X caption stays the same.
3. **Render and publish** `sigcn-launching` (and `kacabenggala-editions` for consistency;
   `sigcn-cara-kerja-model-ai` has no date, so no announce):
   - `rm -rf out/<id>`, `pnpm render sessions/<id>.yaml`;
   - copy `out/<id>/*` into `posts/<id>/` (replace all but `README.md`), then
     `pnpm posts <id>`;
   - `pnpm sheets out`; `pnpm examples` (revert PDF-only churn).

   Look at both `x-pair` images at full size. Also check them as X shows them: scale each to
   about 450×514 and confirm the text is still legible.

## Checks

- `pnpm check` passes; add a test that `x-pair` renders 2 images for announce only.

## Report

Below: commits, check result, the two image paths. At most 6 lines in your reply.

### Result

- **Commits:** `2d96b41` (format, templates, posts README, test), then the render/publish commit
  that carries this report.
- **Check:** `pnpm check` passes, 253 tests, 0 failures. New `test/x-pair.test.ts`: `x-pair` is
  in `formatsFor` for announce only, and the announce renders two 1400×1600 PNGs through the
  overflow checks. `test/sigcn-launch.test.ts` now loops `formatsFor("sig-intro")`.
- **Images:** `posts/sigcn-launching/x-pair/announce-01.png` (poster) and `announce-02.png`
  (topics); the same two under `posts/kacabenggala-editions/x-pair/` and each `examples/<id>/x-pair/`.
- **Design:** canvas 1080 × 1234.6 units, 60-unit margin (4.9% of the height, 5.6% of the
  width). Poster keeps the title at 104 units; image 2 sets the list at 40 units (carousel
  slide: 32) and ends in an ink bar that mirrors the Discord block: day and time, channel in
  the chip. Looked at both at full size and side by side at 450×514: all text legible.
- **Not done as written:** the wave is not budgeted from string lengths like the rest. It
  takes the height the type really leaves and a container query hides it under 32 units, so
  the launch poster has a thin wave and its topics image has none. The two bars differ by 8
  units in height (176 and 168), so their top edges are 3 px apart at X's size.
