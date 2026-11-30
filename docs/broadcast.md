# WhatsApp / Telegram broadcast

Ready-to-paste broadcasts for tonight's SIG CN launch, followed by the copy and image rules for generating broadcasts across all post types.

## Malam ini: launching SIG CN (announce)

Attach `posts/sigcn-launching/x-pair/announce-01.png`.

```text
Malam ini jam 19.00–20.30 WIB kita launching SIG Cloud Native di Discord FORA.

Open space, kenalan dan ngobrol bareng Dika, Hamzah, Mustafa, dan Ammar.
Di grup ini kita belajar Linux, Cloud, Kubernetes, Inference Engineering, dan Systems Engineering.

Habis launching (tanggal menyusul), ada Kubestronaut Study Session bareng Dika dan Hamzah buat persiapan sertifikasi Kubernetes. Mustafa juga mau share prerequisite inference mulai dari "How AI Model Works", buat yang kemarin penasaran di IDSW tapi belum ngikutin.

Mampir ke voice channel general. Dengerin aja nggak apa-apa, nyalain mic juga boleh.

https://discord.gg/rSepJu7Wb
```

## Jam 19.00: sudah mulai (live)

Attach `posts/sigcn-launching/ig-feed/live.png`.

```text
Launching SIG Cloud Native sudah mulai di voice channel general Discord FORA. Dengerin aja boleh, nyalain mic juga boleh.
https://discord.gg/rSepJu7Wb
```

## Rules for broadcast copy

- **Length per type:** `announce` 50–90 words; `reminder` 25–45 words; `live` 15–30 words (1–2 lines); `recap` 60–110 words; `cover` 30–50 words; `speakers` 40–80 words; `sig-intro` 50–90 words. Stay under 1,024 characters total (Telegram's hard limit for image captions; aim under 700 so chat apps don't collapse the message early).
- **First line (notification preview):** put the core news in line 1 so it reads clearly in a phone notification: what and when (`announce`, `reminder`, `cover`), already started (`live`), recap title (`recap`), session title and time (`speakers`), or what the SIG is (`sig-intro`).
- **Body:** one or two short paragraphs separated by a blank line, doing only that post type's job (`docs/voice.md` rule 5): host `note` or topics in `announce`, one practical detail or problem line in `reminder`, 2–3 short takeaway lines plus optional question/links in `recap`, one line per person's `about` in `speakers`, topics and nearest session in `sig-intro`; omit the body on `live`.
- **Join line:** state the Discord voice channel and one plain open-door sentence ("Dengerin aja boleh, nyalain mic juga boleh"), once; on `recap`, replace it with one line saying the next session is announced on Discord.
- **Link:** always place the full `https://...` URL on its own final line (never bare `discord.gg/...`) so both WhatsApp and Telegram render it as a tappable link.
- **Leave out social-feed artefacts:** zero hashtags (`HASHTAGS.broadcast = { min: 0, max: 0 }` in `src/captions/style.ts`), no `@handles` (X/IG handles don't resolve in WhatsApp or Telegram; use plain names instead), no "link di bio", no "simpan postingan", and no thread splits (`1/3`).
- **Voice and ban list:** casual organiser register ("kita", "aja", "nggak", "mampir", "bareng") following `docs/voice.md` and `src/captions/style.ts`; avoid brochure labels ("free study club", "wadah"), label colons ("Topik:", "Formatnya:"), and stacked reassurances.
- **Plain text only:** rely on line breaks and blank lines for structure; omit inline markup (`*bold*`, `_italic_`, `` `code` ``) because WhatsApp and Telegram use incompatible syntax and paste literal asterisks or underscores across apps.
- **Punctuation and emoji:** at most 1 emoji (prefer 0), never starting a line; no em dash (`—`) or curly quotes (`“”‘’`); en dash (`–`) in time ranges (`19.00–20.30 WIB`) is fine.
- **Image for `announce`:** attach `x-pair/announce-01.png` (7:8, 1400×1600) only. Its near-square proportion and ~5% safe margin fit WhatsApp/Telegram chat bubbles without cropping logos or pushing the caption below the fold, its 1400 px width survives chat compression, and sending one image keeps poster and caption together while the text carries the topics.
- **Image for all other types (`reminder`, `live`, `recap`, `cover`, `speakers`, `sig-intro`):** attach `ig-feed/<type>.png` (4:5, 1080×1350). `x-pair` is generated for `announce` only, and 4:5 portrait cards stay legible inside mobile chat bubbles without tapping to zoom (unlike 16:9 `x`/`li-link`) and without vertical preview cropping (unlike 9:16 `ig-story`).
