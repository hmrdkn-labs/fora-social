# 24 · Each person picks their cat; Azzam MRK goes back to Dika

Worktree `~/workspace/.worktrees/fora-social/24-cat-picks`, branch `24-cat-picks`.
Model: Sonnet 5.5, thinking medium.

## The person's message (verbatim)

"ganti nama jadi Dika, yang kucing hitam Mustafa, aku kucing abu, calico si Hamzah."

## Change

1. **Contract (done by the orchestrator):** optional `Person.cat?: string` in `src/types.ts`.
   Add it to `src/schema.ts`, validated against the files in `brand/people/cat-*.svg` (an
   unknown name is an error that lists the valid ones), and to the README field list.
2. **`avatar()`** uses `cat` when it's set. People without it get the automatic pick, which
   skips cats already chosen by others in the same post, so nobody shares a cat.
3. **Names:** "Azzam MRK" / "Azzam" becomes **Dika** (`name: Dika`, no `short` needed)
   everywhere real:
   - `sessions/*.yaml`;
   - `sigs/sig-cn.yaml` (people, launch slides, launch captions);
   - `docs/launch/sigcn-launch-copy.md`.

   Afterwards `grep -rn "Azzam" sessions sigs docs/launch posts` must return nothing.
4. **Cats**, in `sessions/sigcn-launching.yaml` and `sigs/sig-cn.yaml` people:
   - **Dika:** gray tabby (`gray-tabby-1`).
   - **Hamzah:** calico (`calico-1`).
   - **Mustafa:** black (`black-1`), here and in `sessions/sigcn-cara-kerja-model-ai.yaml`.
   - **Ammar:** not specified, so give him `orange-tabby-1`, the one left of the first four.
5. **Render and publish** for `sigcn-launching`, `sigcn-cara-kerja-model-ai` and
   `kacabenggala-editions`:
   - `rm -rf out/<id>`, then `pnpm render sessions/<id>.yaml`;
   - copy `out/<id>/*` into `posts/<id>/` (replace all but `README.md`), then
     `pnpm posts <id>`;
   - `pnpm sheets out`;
   - `pnpm examples`, revert PDF-only churn.

   Look at the launching speakers and announce posters at full size.
6. **Test:** a person with `cat` gets that cat; two people never share one; an unknown cat
   name fails validation.

## Checks

- `pnpm check` passes.

## Report

Below: commits, check result. At most 6 lines in your reply.

### Result
