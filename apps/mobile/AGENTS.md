This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

Rules for the whole repository (Git, commits, hooks, CI and dependencies) are in `AGENTS.md` at the repository root. Read it too.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

This app is the `mobile` workspace of a Yarn Classic (1.x) monorepo. Use Yarn only — never npm or pnpm. Run these from the repository root:

```bash
yarn workspace mobile expo install <package>             # ALWAYS use instead of yarn add — resolves SDK-compatible versions
yarn workspace mobile expo install <package> "--" --dev  # same, as a devDependency (quote "--" in PowerShell)
yarn workspace mobile expo install --check               # check for incompatible package versions
yarn workspace mobile expo install --fix                 # fix incompatible package versions
yarn dev:mobile                                          # start the dev server
yarn lint                                                # lint — warnings fail too
yarn typecheck                                           # typecheck
yarn format                                              # format every supported file with Prettier
yarn format:check                                        # check formatting without writing
yarn test                                                # run every test once
yarn test:watch                                          # re-run the tests affected by your changes
yarn test:coverage                                       # run the tests and write reports to apps/mobile/coverage
yarn test:ci                                             # non-interactive run for automation
yarn contracts:check                                     # validate docs/contracts/openapi.yaml
yarn run check                                           # contracts:check + lint + typecheck + format:check + test, stops at the first failure
```

Always type `yarn run check`, never `yarn check`: the short form is a Yarn Classic built-in that only verifies the lockfile, so it reports success even when lint, types, formatting or tests are broken.

`npx` is only for one-off CLIs that are not project dependencies. Run `npx expo-doctor` from `apps/mobile` to diagnose dependency and config issues.

Run `yarn run check`, which includes the tests, before declaring any task done. It must exit with code 0.

## Repository structure

```text
apps/mobile/     this app (workspace `mobile`)
  app/           Expo Router routes
  src/features/  one folder per feature
  src/shared/    code used by more than one feature: `theme/` and `ui/` (Design System), hooks, types
  tests/         tests for the routes in `app/` and tests that cross modules
  assets/        images
  docs/          architecture of this app only: modules, navigation, Design System
packages/        shared workspaces (none yet)
docs/PROJECT_MASTER.md  global project specification
docs/product/    vision, glossary, business rules and roadmap
docs/architecture/ system overview, domain, session lifecycle and API integration
docs/adr/        architecture decision records
docs/contracts/  API contract (`openapi.yaml`) and its rules
docs/engineering/ environment, Git workflow, CI and definition of done
.github/         CI workflow, Dependabot and pull request template
.husky/          Git hooks
```

Documentation paths in this file start at the repository root.

Prettier, EditorConfig, Git attributes, lint-staged and Commitlint are configured once, at the repository root. ESLint, TypeScript and Jest are configured in `apps/mobile`. The backend will live in a separate repository, `datting-api`, in Java and Spring Boot. Do not add backend code here.

## Architecture

Read `apps/mobile/docs/architecture/mobile.md` before adding a feature, a layer or a top-level folder. The reasons are in `docs/adr/0002-mobile-architecture.md`.

- **Modules:** routes in `app/`, product code in `src/features/<name>/`, code that different features really share in `src/shared/`, composition and cross-cutting mechanisms in `src/core/`. Create a folder only when it has content. `core/` does not exist yet.
- **Routes stay thin:** read params, pick the screen, hand over dependencies. No business rules, persistence or HTTP.
- **Layers are optional:** a feature creates only the ones it needs among `domain`, `application`, `infrastructure` and `presentation`. A screen without its own rules needs only `presentation`.
- **Dependencies point to the domain:** `presentation` and `infrastructure` may import `application` and `domain`, `application` may import `domain`, `domain` imports none of them. `presentation` and `infrastructure` never import each other.
- `domain` and `application` are plain TypeScript: no React, React Native or Expo.
- `src/` never imports from `app/`, `shared` never imports a feature, and there are no import cycles.
- One feature uses another only through its public `index.ts`. Concrete implementations are chosen only in `src/core/` and passed as parameters or props.
- ESLint enforces the layer, route, `shared` and cycle rules. The others depend on review. If a rule blocks legitimate work, propose changing the rule and the ADR instead of disabling it.
- No abstraction without a concrete problem: no generic repositories, base classes, pass-through use cases or interfaces with a single trivial use.
- State library, HTTP client, runtime validation, type generation and token storage are **open decisions**. Do not pick one without authorization.

## API integration

Read `docs/architecture/api-integration.md` before writing anything that talks to the backend. Nothing is implemented yet.

- The contract is `docs/contracts/openapi.yaml`. Never invent a field, a status or an error code: change the contract first.
- `domain` never imports a DTO. `infrastructure` validates each response at runtime and maps it.
- Decide by the error `code`, then by `status`. Never show `title` or `detail` to the user.
- A missing answer arrives as `null`. It never means "no restriction".

## Domain

Read `docs/architecture/domain.md` before adding or changing a product rule. The vocabulary is in `docs/product/glossary.md` and the rules in `docs/product/business-rules.md`.

- **Only confirmed rules become code.** `BR-` is a rule, `HY-` a hypothesis and `DP-` a product decision, approved or pending. If the work depends on a pending `DP-`, stop and ask. Never pick an answer, not even the suggested one.
- **Cite the `BR-` identifier** in the test that covers the rule, and update its status in `business-rules.md` in the same change. Never reuse an identifier.
- **One name per concept**, taken from the glossary. Add new terms there first.
- **Plain data and pure functions:** no classes, clock, random values, network or storage. Receive dates and identifiers as parameters.
- **Refusals are a `Result`** with a code declared by the function. No text for the user and no HTTP status. Exceptions mean a bug.
- **Create validated values with their function** (`createMoney`, `createGeoPoint`). Only that function casts to the branded type.
- **The app is not a security boundary.** The backend enforces every rule again.
- **Preferences are private and the session is shared:** never put what someone answered inside `DatingSession`. Never read missing information as "no restriction".

## Design System

Read `apps/mobile/docs/architecture/design-system.md` before building or changing any interface. The reasons are in `docs/adr/0003-design-system.md`.

- **Reuse first:** build screens with `Screen`, `AppText`, `Button`, `TextField` and the other components in `src/shared/ui/`. Do not use `Text`, `TextInput` or `ActivityIndicator` from React Native directly in a screen.
- **Colors** come from `useTheme().colors`, by role. Never write a color value in a component, and never import `palette` outside `src/shared/theme/`.
- **Spacing, font sizes, radii and sizes** come from `src/shared/theme/tokens/`. If no token fits, use the nearest step. Comment any value that must stay local.
- **`style` is for layout.** To change how a component looks, add a variant to it.
- **New shared components** need two real uses. Add their states to the catalog (`src/features/design-system/`) and test their behavior.
- **New colors** need a value in both themes and an entry in `themes.test.ts`, which checks contrast.
- **Accessibility:** use `aria-*` props, because the web ignores `accessibilityState`. Never show a state by color alone, never disable font scaling, and never fix the height of something that contains text.
- No UI, styling or animation library without authorization.
- Interface text is in Brazilian Portuguese.

## Formatting & line endings

- Prettier owns formatting and ESLint owns code quality. Do not add formatting rules to ESLint. Conventions live in `.prettierrc.json`; run `yarn format` instead of formatting by hand.
- Text files use LF on every OS, enforced by `.gitattributes`, `.editorconfig` and Prettier. Only `.bat` and `.cmd` use CRLF.

## Testing

Jest 30 with the `jest-expo` preset, plus React Native Testing Library 14 and its built-in matchers. Tests run as iOS, but write them to hold on Android too: some roles differ (a tab is a `button` on iOS and a `tab` on Android).

- **Location:** next to the file under test. Never put tests in `app/`, because Expo Router treats its files as routes — tests for screens and navigation go in `tests/`.
- **Naming:** `*.test.ts` for functions and modules, `*.test.tsx` for components, `*.integration.test.ts(x)` when several modules are tested together. Jest ignores any other name.
- **Strategy:** test observable behavior — what the user sees and what happens when they interact — not internal state or implementation details. Query by role, accessible name or text before anything else. Do not use snapshots as the main strategy.
- **Async API:** `render`, `renderHook`, `renderRouter` and user events return promises. Always `await` them.
- **Mocks:** mock only the boundary the test cannot cross (native UI, network, device settings), inside the test file that needs it. Do not add global mocks or mock the code under test. Mocks are cleared and spies restored before each test.
- **Coverage:** counts every source file, tested or not. There is no minimum; do not exclude relevant code to raise the number. Baseline on 2026-12-12: 95.04% statements, 95.94% branches, 88.88% functions, 95.55% lines.
- Never commit `.only`, `.skip` or a test disabled to make the suite pass.
- When upgrading the SDK, set `@react-native/jest-preset` to the installed `react-native` version and `test-renderer` to the version `jest-expo` depends on. `expo install` picks the latest of both, which can be incompatible.

## Navigation & Routing

Read `apps/mobile/docs/architecture/navigation.md` before adding a route or an area. It also lists known traps, such as two routes that share the URL `/`.

- Use **Expo Router** for all navigation. Routes live in `app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code in `src/`, outside `app/`.
- `@/*` is the only import alias and resolves to `src/*` (`@/shared/ui/Button` → `src/shared/ui/Button`). Use relative paths inside the same folder or feature. It is defined once, in `tsconfig.json`; Metro, Jest and ESLint read it from there.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- `href` is type-checked against the real routes. After adding, moving or deleting a route without the dev server running, refresh the types with `yarn workspace mobile expo customize tsconfig.json`. Never cast an `href`.
- `/design-system` is development only. Keep it inside `Stack.Protected` and never put secrets in it.
- Do not create simulated sessions, placeholder guards or empty screens for future areas.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI from `apps/mobile` as `npx eas-cli@latest <command>`; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `yarn workspace mobile expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
