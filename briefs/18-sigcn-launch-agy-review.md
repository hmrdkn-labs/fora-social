# 18 · SIG CN launch: Agy reviews the rendered post and fixes the words (Gemini 4 Neon High)

Worktree `~/workspace/.worktrees/fora-social/18-sigcn-launch-agy-review`, branch
`18-sigcn-launch-agy-review`. You review and edit words only: `docs/launch/sigcn-launch-copy.md`
and the `launch:` block in `sigs/sig-cn.yaml`. Don't touch code or templates.

## Context

The person asked for a UX and comms review by Agy (you), "jangan terlalu AI", with the
message order thought through. The order they gave:

1. Study Club untuk belajar Cloud Native! Forum Rangkai Special Interest Group: Cloud Native.
2. Topik bahasan: Linux, Cloud, Kubernetes, Inference Engineering, Systems Engineering.
3. Agenda terdekat: Launching, Senin 30 November 2026, 19.00 WIB. After that, the
   "Kubestronaut Study Session" (Dika, Hamzah) and "How AI Model Works", part 1 of a series on
   inference engineering (Mustafa). Their dates are to be announced.
4. An invitation to come, take part and discuss.

Version 3 of the copy already follows this order. It is in `docs/launch/sigcn-launch-copy.md`
and rendered.

## Do

1. **Look at the rendered images**, not only the text:
   - `out/sheets/sigcn-cara-kerja-model-ai--sig-intro.png`, the overview;
   - `out/sigcn-cara-kerja-model-ai/ig-carousel/sig-intro-0{1..4}.png`;
   - `out/sigcn-cara-kerja-model-ai/x/sig-intro-0{1..4}.png`;
   - `out/sigcn-cara-kerja-model-ai/ig-feed/sig-intro.png`.

   Read the captions in `posts/sigcn-cara-kerja-model-ai/README.md`.
2. **Review as a UX writer and community comms person.** Write at most 10 bullets under
   `## Review (v4)` at the top of the copy file, each one a concrete problem and its fix. Check:
   - **3-second test per slide:** can someone who has never heard of FORA tell what it is, what
     they'll get and what to do?
   - **Order:** does each slide answer the question the previous one raised?
   - **"Terlalu AI":** rhetorical Q&A, padding, "bukan sekadar", "yuk", "seru", "wadah",
     "tongkrongan", stacked exclamation marks, emoji, too-tidy parallel lists.
   - **Time words:** "besok" and "besok malam" break if the post goes out on Monday. Use the
     date ("Senin, 30 November") or wording that works either day.
   - **Slide 2:** five topics. Body lines are limited to 4, so decide how to make the five
     scannable (e.g. one line "Linux · Cloud · Kubernetes" plus one line "Inference
     Engineering · Systems Engineering"), or say in the review that the layout needs a change.
   - Captions: first line strong; nothing repeated slide by slide; the X tweet must work alone.
3. **Apply the fixes** to the copy file and the `launch:` block. Limits:
   - headline: at most 8 words; kicker: 1–3 words; body: at most 4 lines of at most 12 words;
   - Instagram: at most 120 words; X: at most 270 characters with a URL counted as 23, the
     invite `https://discord.gg/rSepJu7Wb`, at most 1 hashtag; LinkedIn: at most 150 words.
   - Facts: only the ones above, plus the full names once in the captions: Dika (Azzam
     Muhammadi Rizqun Karima), Hamzah Chairil Salim, Mustafa Zaki Assegaf. Voice channel
     `general`.
   - If v3 is already right somewhere, keep it. Change only what the review justifies.
4. **Render and check:** `pnpm check`, `pnpm render sessions/sigcn-cara-kerja-model-ai.yaml`,
   `pnpm sheets out`, then look at the sheet again. If text overflows or reads badly, shorten
   it and re-render. Then `pnpm posts sigcn-cara-kerja-model-ai`.
5. Commit: `git add -A docs sigs posts && git commit -m "launch copy v4: Agy review"`. Don't
   push. Print `DONE` and the review bullets.
