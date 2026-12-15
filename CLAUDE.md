# Datting

@AGENTS.md

## How to run a stage

Work happens in numbered stages, and each one starts with a prompt from the project owner.

1. Read `docs/PROJECT_MASTER.md`, the global specification (sections 37 to 43 describe the procedure), and the documents the stage touches. Do not assume which stage is next: `docs/product/roadmap.md` is the only record of what is done.
2. Diagnose before changing anything, then present a plan.
3. Implement only the authorized scope. Never start the next stage on your own.
4. Validate with `yarn run check` and whatever else `docs/engineering/definition-of-done.md` asks for. The commands are in `apps/mobile/AGENTS.md`. Report the real results, including failures.
5. Write the report in the format of section 41 of the master, unless the stage prompt asks for another one. Suggest a commit message.
6. Stop and wait for authorization.

## Never without explicit authorization

- `git commit`, `git push`, creating branches or changing remotes. An authorization covers only what was asked.
- `git reset --hard`, `git clean -fd`, a force push or anything else that discards someone's work.
- Changing an approved decision (an ADR, a `BR-` or a `DP-`), or picking an answer for a pending `DP-`.
- Adding a dependency or upgrading versions beyond what the stage needs.

## When sources disagree

Follow section 43 of the master: the owner's latest explicit instruction, then approved decisions and ADRs, product requirements, canonical contracts, engineering rules, the master itself and, last, proposals not yet approved. Point out the conflict instead of resolving it silently.
