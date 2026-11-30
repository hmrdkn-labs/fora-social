# 27a · WhatsApp / Telegram broadcast copy (Agy, Gemini 4 Neon High)

Worktree `~/workspace/.worktrees/fora-social/27-broadcast`. You write one file,
`docs/broadcast.md`, and commit it. Another agent turns its rules into code afterwards.

## Context

FORA (Forum Rangkai) is an Indonesian tech community on Discord. Its posts are rendered by
this repo for X, Instagram and LinkedIn; see `posts/sigcn-launching/README.md` for the
current launch posts and captions. The person now also wants a **broadcast** for **WhatsApp
and Telegram** (group chats and channels), with **one image** attached. From now on every
post gets three outputs: X, LinkedIn, and a WhatsApp/Telegram broadcast.

**Tonight, Monday 30 November 2026, 19.00–20.30 WIB:** Launching SIG Cloud Native (SIG CN),
FORA's group for learning cloud native.

- **Topics:** Linux, Cloud, Kubernetes, Inference Engineering, Systems Engineering.
- **People:** Dika, Hamzah Chairil Salim, Mustafa Zaki Assegaf, Ammar Alfian.
- **Format:** open space, kenalan and ngobrol in the Discord voice channel `general`; listening
  only is fine.
- **After the launch** (dates TBA):
  - Kubestronaut Study Session with Dika and Hamzah, preparing for the Kubernetes certs;
  - Mustafa on inference prerequisites, starting with "How AI Model Works". This is for
    people who got curious about inference at IDSW but didn't follow it yet.
- **Discord:** https://discord.gg/rSepJu7Wb

The person's own X post, verbatim, shows his tone:

> Besok, bareng @Ahahaehehe5 @mustafasegf @kerupuk_sambel kami bakal luncurin SIG Cloud Native di FORA!
> SIG ini bertujuan untuk bahas soal 5 Hal yaitu Linux, Cloud, Kubernetes, Inference, dan Systems!
> Untuk yang kemarin di @idswdev tertarik dalemin inference tapoi belum ngerti, mustafa mau share juga topik-topik pre-requsite mengenai itu.
> Buat yang tertarik, boleh di cek ya. See you guys!
> Gabung di discord.gg/rSepJu7Wb

His feedback so far: avoid brochure labels like "free study club" or "wadah"; it shouldn't
sound like AI. Follow `docs/voice.md`.

## Write `docs/broadcast.md` with three sections

1. **Malam ini: launching SIG CN (announce).** A ready-to-paste broadcast in Indonesian,
   casual ("kita/aja/nggak"), the way someone forwards an invite into a WhatsApp group.
   - About 50–90 words.
   - First line: what and when ("Malam ini jam 19.00…").
   - Then what happens at the launch, the five topics in one line, the two sessions after,
     how to join, and the link on its own line.
   - **Formatting that survives both apps:** plain text plus line breaks. You may bold *one*
     line with WhatsApp's `*bold*`, but note that Telegram shows the asterisks when the text
     is pasted. Prefer no markup at all. At most 1 emoji. No hashtags.
   - The link must be the full `https://discord.gg/rSepJu7Wb`, so both apps make it tappable.
2. **Jam 19.00: sudah mulai (live).** A 1–2 line message for when it starts.
3. **Rules for broadcast copy**, for the code that will generate a broadcast for every post
   type (announce, reminder, live, recap, cover, speakers, sig-intro):
   - length per type;
   - structure: first line, body, join line, link;
   - what to leave out compared with X/LinkedIn (hashtags, @handles, "link di bio");
   - formatting limits;
   - which single image to attach. The options are the 4:5 Instagram feed image
     (`ig-feed/<type>.png`) or, for announce, the 7:8 X poster (`x-pair/announce-01.png`).
     Choose one per type and say why.

   At most 12 bullets.

Commit: `git add docs/broadcast.md && git commit -m "broadcast: copy and rules"`. Print
`DONE`.
