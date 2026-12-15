# Datting

Yarn Classic (1.x) monorepo. The mobile app is the only workspace today: read `apps/mobile/AGENTS.md` before working on it. It has the commands, architecture, design system and testing rules.

This file covers what applies to the whole repository. The global specification is `docs/PROJECT_MASTER.md`, the engineering details are in `docs/engineering/`, and the product is described in `docs/product/`. Each document points to the others instead of repeating them.

| Document                                      | Read it before                                                          |
| --------------------------------------------- | ----------------------------------------------------------------------- |
| `docs/PROJECT_MASTER.md`                      | starting a stage, or deciding something the other documents do not say  |
| `docs/product/roadmap.md`                     | assuming which stage is done or comes next: it is the only record       |
| `docs/architecture/`                          | changing modules, the domain model or how the app talks to the backend  |
| `docs/adr/`                                   | reversing or contradicting a decision that is already approved          |
| `docs/engineering/development-environment.md` | changing Node.js, Yarn or anything related to installation              |
| `docs/engineering/git-workflow.md`            | committing, or changing hooks, lint-staged or Commitlint                |
| `docs/engineering/ci.md`                      | changing `.github/`, or investigating a failure in the CI               |
| `docs/engineering/definition-of-done.md`      | declaring a task done                                                   |
| `docs/contracts/`                             | changing the API contract, or anything the app and the backend exchange |
| `docs/product/`                               | implementing, changing or naming anything from the product              |

## Git

- Never commit, push, create or rename branches, or change remote settings without explicit authorization. An authorization covers only what was asked.
- Commit messages and pull request titles follow Conventional Commits: `type(scope): description`. Only `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore` and `revert` are allowed.
- Never bypass a hook to get past a failure: no `--no-verify`, no `HUSKY=0`, no edits to `.husky/` or to the tool configuration for that purpose. Fix the cause.
- The pre-commit hook reformats staged files, so the commit may differ from what was staged.

## API contract

- `docs/contracts/openapi.yaml` is the only contract with the backend, which will live in another repository. Change it before any code, following `docs/contracts/versioning.md`.
- **Approved rules only.** Every operation declares `x-contract-status`. An operation without an approved rule goes to `docs/contracts/proposals.md`, never to the contract.
- Update `docs/contracts/traceability.md` in the same change, and run `yarn contracts:check`. Never turn off a rule in `redocly.yaml` to get past a failure.
- Examples use fictitious data: no real names, e-mails, tokens or places.

## Continuous integration

- Never change a workflow to hide an error: no `continue-on-error` on a required check, no `|| true`, no removed or skipped step.
- Never reduce the security of the CI: keep `contents: read`, actions pinned to a full commit SHA, no `pull_request_target`, and no secrets without authorization.
- The job name `Quality` is the status check that protects `main`. Renaming it breaks the branch protection.
- Passing locally is not passing in the CI. Say which of the two was actually verified.

## Dependencies

- Use Yarn only, never npm or pnpm. Commit `yarn.lock` together with the `package.json` that changed.
- Repository tooling goes in the root: `yarn add --dev --exact -W <package>`. App dependencies go through `expo install`, as described in `apps/mobile/AGENTS.md`.

## Code and configuration

- Never loosen TypeScript `strict`, and never hide a problem with `any`, `@ts-ignore` or `@ts-nocheck`.
- Do not use a deprecated option or API without writing down why.
- Do not change configuration outside this repository, such as global Git, Node.js, Yarn or editor settings, without authorization.

## Before finishing

Run `yarn run check` and report the real result, including failures. Do not type `yarn check`: it is a Yarn Classic built-in that passes even when lint, types, formatting or tests are broken.
