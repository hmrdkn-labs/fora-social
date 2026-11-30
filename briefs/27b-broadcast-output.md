# 27b · Broadcast output: WhatsApp / Telegram as the third output of every post

Worktree `~/workspace/.worktrees/fora-social/27-broadcast`, branch `27-broadcast`.
Model: Sonnet 5.5, thinking medium.

## Goal

From now on the person posts three outputs for every post: **X**, **LinkedIn** and a
**WhatsApp/Telegram broadcast** (text plus **one image**). Instagram stays in the kit. The
broadcast copy and its rules are in `docs/broadcast.md`, written by the copywriter (Agy). Follow
those rules exactly; the two ready-made texts there are the reference output for the launch
session.

## Change

1. **Contract:** add `broadcast: string` to `Captions` in `src/types.ts`, with a doc comment
   pointing to `docs/broadcast.md`. The orchestrator approves this change. Update every place
   that builds or reads `Captions`.
2. **Builder:** `src/captions/broadcast.ts` builds the broadcast for every post type, per the
   rules in `docs/broadcast.md`:
   - lengths per type; line 1 is the notification preview; plain text, no markup;
   - no hashtags, no @handles, no "link di bio";
   - the full `https://discord.gg/...` URL on its own last line;
   - under 1,024 characters (aim for 700).

   Use names, not handles. Use `short` names where `docs/broadcast.md` lists people.
3. **Style linter:** `src/captions/style.ts` checks broadcast too, with
   `HASHTAGS.broadcast = { min: 0, max: 0 }`, a length limit, no `*` / `_` markup, and no
   `@handle`.
4. **Launch session:** the SIG CN launch copy (`sigs/sig-cn.yaml` `launch.captions`) gains a
   `broadcast` entry. Make the `Sig.launch.captions` type require it, and update the schema.
   Write it for the sig-intro launch post in the same voice as `docs/broadcast.md`. The
   sig-intro of `sigcn-launching` and `sigcn-cara-kerja-model-ai` uses it.
5. **Captions files:** `captions/<type>.md` gets a `## WhatsApp / Telegram` section.
6. **Posts README (`src/posts.ts`):** a third section after X and LinkedIn,
   **"WhatsApp / Telegram"**:
   - one image per post: `x-pair/announce-01.png` for announce, `ig-feed/<type>.png` for
     the rest;
   - then the broadcast text in a `text` code block;
   - the image's raw download URL
     (`https://raw.githubusercontent.com/hmrdkn-labs/fora-social/main/posts/<id>/<path>`)
     under it.

   Order the sections **X, LinkedIn, WhatsApp / Telegram, Instagram** (the person's
   priority).
7. **Check:** the generated announce broadcast for `sigcn-launching` should come out close to
   the ready-made text in `docs/broadcast.md`. If the builder can't reach it, explain why in
   the report rather than hard-coding the text.
8. **Render and publish** for `sigcn-launching`, `sigcn-cara-kerja-model-ai` and
   `kacabenggala-editions`:
   - `rm -rf out/<id>`, `pnpm render sessions/<id>.yaml`;
   - copy `out/<id>/*` into `posts/<id>/` (replace all but `README.md`), then
     `pnpm posts <id>`;
   - `pnpm examples` (revert PDF-only churn).
9. **Tests:** a broadcast for every post type passes the linter, has no hashtag or `@`, and
   ends with the full URL.

## Checks

- `pnpm check` passes.

## Report

Below: commits, check result, the generated broadcast for the sigcn-launching announce and
live. At most 10 lines in your reply.

### Result
