# 16a · SIG CN launch: write the copy (writer: Antigravity, Gemini 4 Neon High)

Worktree `~/workspace/.worktrees/fora-social/16-sigcn-launch-creative`, branch
`16-sigcn-launch-creative`. You write words only: one Markdown file. Another agent builds the
images from it afterwards. Don't touch code, templates or YAML.

## The person's feedback on the current launch post (verbatim)

"Copywriting nya jelek banget setan! terus launching post harusnya lebih kreatif, di awal itu
hook, terus 2 foto berikutnya menjelaskan apa itu SIG-CN dan apa isinya agenda berikutnya"

The current copy is in `posts/sigcn-cara-kerja-model-ai/README.md` (sig-intro section) and
`sigs/sig-cn.yaml`. Read it to see what not to do. It reads like a form: stiff, generic, long
lists, the same "boleh dengerin" line everywhere, and no reason to stop scrolling.

## What to write

Write a launch post for **SIG CN** (FORA's Cloud Native group) as a **3-image set**, used on
Instagram (carousel), X (3 images in one tweet) and LinkedIn (document), plus a 4th image that
only says how to join.

1. **Image 1: the hook.** One short line, maximum about 8 words, that makes a dev/infra person
   in Indonesia stop scrolling. It can be a question, a confession, a challenge or an inside
   joke from the cloud native world. A small kicker line above or below is allowed. Write **5
   options** with a one-line rationale each, then pick one.
2. **Image 2: apa itu SIG CN.** What it is, in at most 3 short lines. It's FORA's group for the
   whole CNCF world, from Linux and containers to Kubernetes to running AI models. You talk by
   voice on Discord, it's free, and anyone can come, from students who've never touched a
   server to people already on call. Make it feel like a group of friends, not an institution.
3. **Image 3: agenda berikutnya.** What we're doing next, at most 4 lines:
   - Dika, Hamzah and Ammar are studying for Kubernetes certifications together, aiming for
     **Kubestronaut** (CNCF's title for holding all five Kubernetes certs: KCNA, KCSA, CKA,
     CKAD, CKS). Others can join the study group.
   - Learning Linux and systems engineering.
   - First session: **Mustafa Zaki Assegaf** on how an AI model works (inference
     engineering), continuing from IDSW. **Minggu depan, 19.30 WIB habis isya; harinya
     menyusul.**
4. **Image 4: cara gabung.** One line plus the Discord invite `discord.gg/rSepJu7Wb`, voice
   channel `general`.

For each image give:
- a **headline** (big text) of at most 8 words;
- **body** lines of at most 12 words each, maximum 4 lines;
- an optional **kicker** (tiny label above the headline), 1–3 words.

Then the **captions**:
- **Instagram:** at most 120 words. Its first line repeats or extends the hook (it shows
  before "lainnya"). Hashtags at the end, at most 4.
- **X:** one tweet of at most 270 characters going with the 3–4 images. It must work alone,
  no thread. Max 1 hashtag. It includes the invite link.
- **LinkedIn:** at most 150 words. Slightly more context for people who don't know FORA,
  still "kita".

## Voice

- Indonesian, casual: "kita", "aja", "nggak"; not "gue/lo". Write how a friend in a dev
  Discord talks, not a press release.
- Read `docs/voice.md` and follow its bans: no "Yuk!", no "Jangan lewatkan", no "Mari kita",
  no "seru", no emojis spam (max 1 per caption, optional), no "Hadir!", no exclamation stacks.
  English tech terms stay English (Kubernetes, inference, on call).
- Every line must be specific to SIG CN. If a line could be pasted into any other community's
  post, rewrite it.
- **Facts are only the ones above.** No numbers of members, no prizes, no claims about
  Mustafa's employer, no "pertama di Indonesia".
- Names: "Dika", "Hamzah", "Ammar", "Mustafa" are fine in short copy; full names
  (Dika = Azzam Muhammadi Rizqun Karima, Hamzah Chairil Salim, Ammar Alfian, Mustafa Zaki
  Assegaf) at least once, in the captions.

## Output

Write `docs/launch/sigcn-launch-copy.md` with sections: `Hook options`, `Image 1`, `Image 2`,
`Image 3`, `Image 4`, `Instagram caption`, `X caption`, `LinkedIn caption`. Then count the X
caption characters (URL counts as 23) and write the count under it.

Commit it: `git add docs/launch && git commit -m "launch copy: SIG CN"`. Don't push. When done,
print `DONE` and the chosen hook.
