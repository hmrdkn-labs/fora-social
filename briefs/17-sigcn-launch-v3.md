# 17 · SIG CN launch, version 3: the person's own outline (writer and reviewer: Agy, Gemini 4 Neon High)

Worktree `~/workspace/.worktrees/fora-social/17-sigcn-launch-v3`, branch
`17-sigcn-launch-v3`. You write and review the words. You only edit
`docs/launch/sigcn-launch-copy.md` and the `launch:` block in `sigs/sig-cn.yaml`, then run
the render commands below. Don't touch code or templates.

## The person's message (verbatim)

"pakai Agy untuk review UX dan comms nya buat Neon, jangan terlalu AI, pesan urutannya coba
dipikirin.

1. Study Club untuk belajar Cloud Native! Forum Rangkai Special Interest Group - Cloud Native
2. Topik bahasan : Linux, Cloud, Kubernetes, Inference Engineering, Systems Engineering
3. Agenda Terdekat: Launching, Senin 19.00 , dan setelah itu akan ada sesi "Kubestronaut
   Study Session - Dika, Hamzah", "How AI Model Works", part 1 of many talking about Inference
   Engineering, Mustafa

akan ada undangan untuk ikut dan partisipasi dan diskusi"

## What this means

The person has given the **order** of the slides. Keep it, and make each step lead to the
next:

1. **Image 1: who we are, as the hook.** A study club for learning Cloud Native: **FORA
   (Forum Rangkai) Special Interest Group: Cloud Native**, i.e. SIG CN. The person's own
   headline idea is "Study Club untuk belajar Cloud Native!". Use it or sharpen it, but it must
   say "study club" plainly. The previous hook ("CrashLoopBackOff jam 2 pagi…") is gone.
2. **Image 2: topics.** Linux, Cloud, Kubernetes, Inference Engineering, Systems Engineering,
   these five in a scannable form. One short line may say what ties them together.
3. **Image 3: nearest agenda**, in time order:
   - **Launching: Senin, 30 November 2026, 19.00 WIB** (tomorrow, from the post's point of
     view), on Discord.
   - Then **Kubestronaut Study Session** with Dika and Hamzah.
   - Then **"How AI Model Works"**, part 1 of a series on inference engineering, with Mustafa.
   - The two later sessions have no date yet; say "menyusul" once, not per line.
4. **Image 4: the invitation.** Come to the launch, take part, discuss. Give the Discord invite
   `discord.gg/rSepJu7Wb` and the voice channel `general`. It must feel like a real invitation
   from people, not a CTA button.

Session names may stay in English as the person wrote them ("Kubestronaut Study Session",
"How AI Model Works"); the rest is Indonesian.

## Review pass (do this before you write the final copy)

Review the current copy in `docs/launch/sigcn-launch-copy.md` and your new draft as a **UX
writer and community comms person**:

- Does someone who has never heard of FORA understand, in about 3 seconds per slide, what this
  is, what they'll get and what to do?
- Does each slide answer the question the previous slide raised?
- Is anything there only to sound nice? Cut it.
- **"Jangan terlalu AI":** no rhetorical question + answer pairs, no rule-of-three padding, no
  "bukan sekadar…", no "mari", no "yuk", no "seru", no "wadah", no "tongkrongan" (it was used
  last time), no em-dash drama, no emoji, no exclamation stacks (one "!" in the headline is
  fine, the person wrote one). Read `docs/voice.md` for the rest.
- Short words over long ones. A line a real organiser would type in Discord.

Write the review as a short list (max 10 bullets) at the top of the copy file, under
`## Review`.

## Format limits (the images break if exceeded)

- headline: at most 8 words; kicker: 1–3 words; body: at most 4 lines, each at most 12 words.
- Captions:
  - **Instagram:** at most 120 words; its first line works alone; hashtags at the end, at
    most 4.
  - **X:** one tweet of at most 270 characters (a URL counts as 23), with the invite, at most
    1 hashtag.
  - **LinkedIn:** at most 150 words.
- Full names once in the captions: Dika (Azzam Muhammadi Rizqun Karima), Hamzah Chairil Salim,
  Mustafa Zaki Assegaf. Ammar is not in this version.
- Facts are only the ones above. No member counts, no claims about anyone's employer, no
  "pertama".

## Output

1. Replace `docs/launch/sigcn-launch-copy.md` with sections: `Review`, `Image 1` … `Image 4`
   (kicker / headline / body), `Instagram caption`, `X caption` (with its character count),
   `LinkedIn caption`.
2. Put the same words into the `launch:` block of `sigs/sig-cn.yaml`: slides and captions,
   same structure as now. Quote YAML strings that contain ":".
3. Run `pnpm check`, then `pnpm render sessions/sigcn-cara-kerja-model-ai.yaml`, then
   `pnpm posts sigcn-cara-kerja-model-ai`. If `pnpm check` fails because of a style rule, fix
   the words, not the rule.
4. Commit everything: `git add -A docs sigs posts && git commit -m "launch copy v3: SIG CN"`.
   Don't push. Print `DONE`.
