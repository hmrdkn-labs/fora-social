# 15 · SIG CN launch: the first frame says what, what's next, and who's invited

Worktree `~/workspace/.worktrees/fora-social/15-sigcn-launch-first-frame`, branch
`15-sigcn-launch-first-frame`. Model: Sonnet 5.5, thinking medium.

## The person's feedback (verbatim)

"Untuk launching rasanya kita perlu jelasin di post awal apa itu SIG-CN di Fora dan apa agenda
berikutnya, dan kita mengundang siapa saja"

The launch post is the sig-intro of `sessions/sigcn-cara-kerja-model-ai.yaml` (see
`posts/sigcn-cara-kerja-model-ai/`). Today the first thing people see is:

- **ig-carousel / li-doc slide 01:** a big "Cloud Native" title, a tagline and the
  next-session box. It doesn't explain what SIG CN is or that anyone can join.
- **x / li-link:** a headline and four names. It has no agenda and no invitation.
- **ig-feed / ig-story:** everything at once, in very small text.

## Change

The **first frame people see** must answer three questions, in this order, readable on a phone:

1. **What is SIG CN in FORA:** one or two plain sentences. It's FORA's group for cloud native,
   the whole CNCF landscape, from Linux and Kubernetes to running AI models, and you talk by
   voice on Discord. The launch tone may say it's starting now ("SIG CN mulai jalan", or
   better wording).
2. **What's next:** the agenda as a short list (Kubernetes certification prep toward
   Kubestronaut; Linux and systems engineering; inference engineering with Mustafa) plus the
   nearest session (Cara Kerja Model AI, minggu depan, 19.30 WIB).
3. **Who's invited:** everyone, said plainly and warmly. Beginners and students as much as
   people already working in infra, whether they want to listen or study for certification
   together. One line, not a reassurance paragraph. It replaces the small "Untuk siapa" fact.

Per format:

- **x and li-link (single image):** these three only, plus the Discord route. The people
  names can go (the caption names them) or shrink to one line if they fit.
- **ig-carousel and li-doc:**
  - Slide 01: what plus who's invited, big enough to read in the grid.
  - Slide 02: agenda plus the next session.
  - Then the people slide (who's active now: Dika, Hamzah, Ammar, Mustafa), then the join
    slide. Cut slides that only repeat; aim for 4–5 total.
- **ig-feed and ig-story:** the same three questions; drop the people list, or keep it to
  names only, so the text is at least the size used on other feed posters.
- **Captions (Instagram, X, LinkedIn):** open with what SIG CN is plus the invitation; then
  the agenda; then who's active; then how to join. On X, the first tweet carries what plus
  who's invited (it has to work alone in the timeline); the agenda goes in tweet 2.

Fix these too:

- "Yang lagi dikerjakan." before a list reads as a dangling label; write a real sentence.
- Lowercase "minggu depan" mid-sentence (the `when` text is capitalised for poster use; the
  captions must handle that).
- The footer line breaking before "· 19.30 WIB".

## Scope

- **Where the logic goes:** in `templates/sig-intro.ts` and the sig-intro caption builders.
  When a SIG has `agenda`/`people` it is the launch-style layout; SIGs without them render as
  today. The sample `examples/` use SIG CN too, so their sig-intro changes; re-render and
  commit (revert PDF-only churn).
- **The invitation line:** put it in `sigs/sig-cn.yaml` as data if it's SIG-specific. If it
  needs a new field, add an optional `Sig.invite?: string` to `src/types.ts` with a doc
  comment, plus schema and README entries. That is the only contract change allowed.
- **Voice:** follow `docs/voice.md` and the four standards of
  https://github.com/content-designer/ux-writing-skill (purposeful, concise, conversational,
  clear).

## Publish and checks

- `pnpm render sessions/sigcn-cara-kerja-model-ai.yaml`, `pnpm sheets out`, and look at the
  sig-intro sheet yourself.
- `pnpm posts sigcn-cara-kerja-model-ai`, then commit.
- `pnpm check` passes, and nothing overflows.

## Report

Below: commits, check result, the new X tweet 1 and the slide 01 text. At most 12 lines in
your reply.

### Result

- Commit: see `git log -1` on branch `15-sigcn-launch-first-frame`.
- `pnpm check`: pass (231 tests, tsc clean). Sig-intro sheet viewed; no overflow.
- X tweet 1: "SIG CN di FORA mulai jalan. / Ngobrol soal cloud native, dari Linux sampai model AI. / Ngobrolnya lewat suara di voice channel Discord. / Siapa saja boleh gabung, pemula dan mahasiswa maupun yang sudah kerja di infra, buat dengerin atau belajar sertifikasi bareng."
- Slide 01: kicker "Kenalan dengan SIG CN"; title "SIG CN mulai jalan."; "SIG CN itu grup FORA untuk ngobrol soal cloud native, semua yang digarap CNCF, dari Linux dan Kubernetes sampai menjalankan model AI. Ngobrolnya lewat suara, di voice channel Discord."; invite line "Siapa saja boleh gabung, pemula dan mahasiswa maupun yang sudah kerja di infra, buat dengerin atau belajar sertifikasi bareng."
- Deck is 4 slides: what+invite, agenda+next session, people, join. Contract change: optional `Sig.invite`.
