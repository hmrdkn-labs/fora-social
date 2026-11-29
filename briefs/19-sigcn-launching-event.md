# 19 · SIG CN launching event: a session poster set like Andre's (writer: Agy, Gemini 4 Neon High)

Worktree `~/workspace/.worktrees/fora-social/19-sigcn-launching-event`, branch
`19-sigcn-launching-event`. You write one session file and render it. Don't touch code,
templates or `sigs/`.

## The person's message (verbatim)

"oh poster launching eventnya juga kayak yang andre tapi SIG"

They want the posts for the **launch event itself** (announce, reminder, live, cover,
speakers), made the same way as Andre's Kacabenggala session
(`sessions/kacabenggala-editions.yaml`, rendered in `posts/kacabenggala-editions/`), but for
SIG CN.

## Facts (only these)

- **Event:** Launching SIG CN, FORA's Special Interest Group: Cloud Native, a study club for
  learning cloud native. **Senin, 30 November 2026, 19.00 WIB**, on Discord, voice channel
  `general`. Default duration (90).
- **What happens at the launch:**
  - SIG CN gets introduced.
  - The topics: Linux, Cloud, Kubernetes, Inference Engineering, Systems Engineering.
  - The next sessions: "Kubestronaut Study Session" with Dika and Hamzah, and "How AI Model
    Works" with Mustafa, part 1 of a series on inference engineering. Both dates are still to
    be set.
  - Open discussion: anyone can come, listen, take part and ask.
- **Host:** Dika (Azzam Muhammadi Rizqun Karima). No role, no photo, no handle. `speakers: []`.
- `format`: an open-space line in the style of Andre's ("Open space, ngobrol di general"),
  fitted to a launch.

## Write `sessions/sigcn-launching.yaml`

Use the fields of `src/types.ts` (`Session`): `sig: sig-cn`, `theme`, `title`, `subtitle`,
`problem`, `date: "2026-11-30"`, `time: "19:00"`, `voiceChannel: general`, `host` with
`name` and `about`, `speakers: []`, `format`, `description` (at most 280 characters),
`topics` (at most 5), `hashtags` (at most 1 extra). No `note`: we don't have Dika's own words
for it. No `image`.

- **Theme and title:** short, on the poster, e.g. theme "Launching", title "Launching SIG CN"
  or better. The cover shows the theme huge.
- **problem:** one plain line for short posts (X, live, cover): why a newcomer would come.
  This is not a rhetorical question.
- **topics:** what happens at the launch (see above), not a copy of the five subjects.
- **Voice:** Indonesian, casual ("kita/aja/nggak", not "gue/lo"), how an organiser types in
  Discord. Not too AI: no "yuk", "seru", "wadah", "tongkrongan", "bukan sekadar", no
  rhetorical Q&A, no emoji, at most one "!". Follow `docs/voice.md`. Write the date, not
  "besok".

## Render and check

1. Run `pnpm check`. The style linter also runs over `sessions/*.yaml`; fix the words, not the
   rule.
2. Run `pnpm render sessions/sigcn-launching.yaml` and then `pnpm sheets out`.
3. Look at the announce, reminder, live, cover and speakers sheets in
   `out/sheets/sigcn-launching--*.png`. If text overflows or reads badly, shorten it and render
   again.
4. Run `pnpm posts sigcn-launching`, which writes `posts/sigcn-launching/`.
5. Commit: `git add -A sessions posts && git commit -m "session: SIG CN launching event"`.
   Don't push. Print `DONE`.
