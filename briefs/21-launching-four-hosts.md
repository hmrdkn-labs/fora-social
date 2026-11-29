# 21 · Launching SIG CN: four hosts

Worktree `~/workspace/.worktrees/fora-social/21-launching-four-hosts`, branch
`21-launching-four-hosts`. Model: Sonnet 5.5, thinking medium.

## The person's message (verbatim)

"Host : Dika, Hamzah, Mustafa, Ammar"

On the launching posters (`sessions/sigcn-launching.yaml`, rendered in
`posts/sigcn-launching/`), all four are **hosts**. Nobody is a "Pembicara". Today Hamzah and
Mustafa are `speakers`, so the posters show a PEMBICARA column and "Pembicara" labels.

## Change

1. **Contract (done by the orchestrator):** new optional `Session.coHosts?: Person[]` in
   `src/types.ts`, hosting together with `host` and shown under the same "Host" label. Add it
   to `src/schema.ts` and the README field list.
2. **Rendering and captions,** wherever the host is shown:
   - **announce:** the HOST fact lists host + coHosts. With no speakers the right column keeps
     FORMAT. Four people need room: the HOST block may span the full width, as a 2×2 grid of
     names with silhouettes. Nothing may overflow on any format (ig-feed, ig-story, x,
     li-link, carousel and doc).
   - **speakers post:** host and coHosts each get a card labelled "Host" (one slide each in
     carousel/doc). On x and li-link, four silhouettes with names.
   - **The "Ngobrol bareng …" / "dipandu …" line** (`src/format.ts` `speakerLine`, templates,
     X captions): with coHosts and no speakers, "ngobrol bareng Dika, Hamzah, Mustafa dan
     Ammar", using short display names (below). Sessions without coHosts render exactly as
     today.
   - **Tests:** a session with coHosts shows all names as Host, with no "Pembicara".
3. **Short names:** the posters get crowded with full names. Add optional
   `Person.short?: string` (display name for tight spots: lines, wide formats, X captions),
   and use `name` where there is room (person cards, announce HOST block). Document it in
   types (doc comment), schema and README. The orchestrator approves this one contract
   addition.
4. **Session file `sessions/sigcn-launching.yaml`:**
   - `host`: Dika, `name: Dika (Azzam Muhammadi Rizqun Karima)`, `short: Dika`, `about`
     unchanged.
   - `coHosts`:
     - Hamzah Chairil Salim (`short: Hamzah`), about "Bareng Dika pegang Kubestronaut Study
       Session."
     - Mustafa Zaki Assegaf (`short: Mustafa`), about "Bawain How AI Model Works, bagian 1
       seri Inference Engineering."
     - Ammar Alfian (`short: Ammar`), about "Lagi persiapan sertifikasi Kubernetes, targetnya
       Kubestronaut."
   - `speakers: []`.
5. **Render and publish:** `rm -rf out/sigcn-launching`,
   `pnpm render sessions/sigcn-launching.yaml`, `pnpm sheets out`, then look at the announce,
   speakers, reminder, live and cover sheets yourself. Then `pnpm posts sigcn-launching`.
   Run `pnpm examples` and commit only real changes (revert PDF-only churn).

## Checks

- `pnpm check` passes.
- No overflow.

## Report

Below: commits, check result, anything that didn't fit. At most 8 lines in your reply.

### Result
