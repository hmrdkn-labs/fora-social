# 16b · SIG CN launch: build the images from the new copy

Worktree `~/workspace/.worktrees/fora-social/16-sigcn-launch-creative`, branch
`16-sigcn-launch-creative`. Model: Sonnet 5.5, thinking medium.

## Goal

The person rejected the launch post ("copywriting nya jelek banget", and it should be more
creative: **image 1 a hook, images 2–3 what SIG CN is and the next agenda**). A writer
(Gemini 4 Neon) wrote the new copy in `docs/launch/sigcn-launch-copy.md`. Build the posts
from it **verbatim**: don't rewrite, shorten or "improve" its words. If a line truly doesn't
fit, report it instead of editing it.

## Change

1. **Contract:** add an optional `Sig.launch` to `src/types.ts`, with a doc comment:
   ```ts
   launch?: {
     slides: { kicker?: string; headline: string; body?: string[] }[]; // 2 to 5
     captions: { instagram: string; x: string; linkedin: string };
   };
   ```
   Add it to `src/schema.ts` and the README field list. Fill it in `sigs/sig-cn.yaml` from
   the copy file: images 1–4 and the three captions, exactly.
2. **Rendering.** When the session's SIG has `launch`, the **sig-intro** post becomes the
   launch post. SIGs without it keep today's sig-intro unchanged.
   - **ig-carousel and li-doc:** one slide per `launch.slides` item.
     - Slide 1 is the hook: a poster, not a text slide. Give the headline a very large size
       (it should fill about half the slide) and a bold treatment in the SIG CN brand. The
       `CrashLoopBackOff` word may be set in the mono font, or styled like a terminal or
       status pill. Use the brand's existing elements (waveform, ∫, lockups); keep it on
       brand, but this one slide may break the usual layout.
     - Slides 2–3 are clean and readable: headline plus body lines, with real type sizes,
       not the small facts grid.
     - Slide 4 is the join slide, with the Discord invite big.
   - **x:** render the same slides as separate 1600×900 images (`x/sig-intro-01.png` …), for
     one tweet with up to 4 images. Use the existing multi-image mechanism if one exists, or
     add one for this case.
   - **ig-feed, ig-story and li-link (single image):** the hook slide, adapted to the format,
     plus a small join line at the bottom.
   - **Captions:** use `launch.captions` verbatim for sig-intro on each platform. X is one
     tweet, not a thread.
3. **Style linter:** if `src/captions/style.ts` flags something in this copy, report the line
   and the rule instead of changing the words. You may allow-list the launch block if the rule
   is wrong for it, and say so in your report.
4. **Render and publish:** `pnpm render sessions/sigcn-cara-kerja-model-ai.yaml`, delete
   stale files in `out/sigcn-cara-kerja-model-ai/`, then `pnpm sheets out`. Look at the
   sig-intro sheet **and** at each slide's PNG at full size yourself. Then
   `pnpm posts sigcn-cara-kerja-model-ai`: the README must show X as 4 images in one post.
   Remove stale PNGs from `posts/`.
5. Run `pnpm examples`, and commit only real changes (revert PDF-only churn). Sample sessions
   use SIG CN, so their sig-intro becomes the launch post too. That's acceptable.

## Checks

- `pnpm check` passes.
- No overflow; every word from the copy file appears on the images.

## Report

Below: commits, check result, the paths of the 4 slides, and anything that didn't fit. At
most 10 lines in your reply.

### Result

Commits: see `git log` on branch `16-sigcn-launch-creative`. `pnpm check`: 234 pass, 0 fail.
Slides (X: `x/sig-intro-0N.png`, same set): `posts/sigcn-cara-kerja-model-ai/ig-carousel/sig-intro-01.png` … `-04.png`; li-doc has the same names plus `sig-intro.pdf`.
Single images: `ig-feed/sig-intro.png`, `ig-story/sig-intro.png`, `li-link/sig-intro.png` (hook plus join line).
Didn't fit: li-link drops the hook's body line ("Grup cloud native FORA baru mulai jalan di Discord."), no room beside the headline. Copy is otherwise verbatim; the style linter flagged nothing, no allow-list change.
The pill uses Montserrat ExtraBold, not a mono face: system mono fonts differ per machine and read O as 0.
Samples (dated sessions) now show the launch copy too ("minggu depan" in it is as written).
