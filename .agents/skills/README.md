# Skills

These skills are vendored from
[github.com/mattpocock/skills](https://github.com/mattpocock/skills) into the
flat `.agents/skills/` layout so they travel with the repo.

- Any deviation from upstream lives at the end of the affected file, wrapped in
  `<!-- BEGIN local adjustments -->` / `<!-- END local adjustments -->` blocks, so upstream
  updates can be re-merged and the local tweaks re-applied.
- **One exception: `grilling/SKILL.md` is body-diverged.** Upstream asks the whole
  frontier in one round; this repo asks **one question at a time**. Re-base it onto
  the new upstream text when updating.
- This repo tracks issues on GitHub; agent-created tracker items carry the
  `ai-created` label; there is no AI-source body footer.
- Domain docs use `GLOSSARY.md` (+ `docs/adr/`).

## Updating from upstream

1. Check out the new release somewhere outside the repo, e.g.
   `git clone --depth 1 --branch vX.Y.Z https://github.com/mattpocock/skills.git "$TMPDIR/skills-upstream"`.
2. Replace the vendored skill directories in `.agents/skills/` from upstream's
   `skills/engineering/*` and `skills/productivity/*`, dropping the upstream
   `README.md` and any per-harness config files.
3. Re-append the `<!-- BEGIN local adjustments -->` blocks to:
   `setup-matt-pocock-skills/issue-tracker-github.md`, `to-spec/SKILL.md`,
   and `to-tickets/SKILL.md`.
4. Re-apply the `grilling/SKILL.md` body edit (one question at a time, per its
   block) and the one-line `/grilling` description in `ask-matt/SKILL.md`.
5. Verify every relative file reference in the skills resolves, then commit.
