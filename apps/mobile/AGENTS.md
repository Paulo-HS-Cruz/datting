This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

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
yarn run check                                           # lint + typecheck + format:check, stops at the first failure
```

Always type `yarn run check`, never `yarn check`: the short form is a Yarn Classic built-in that only verifies the lockfile, so it reports success even when lint, types or formatting are broken.

`npx` is only for one-off CLIs that are not project dependencies. Run `npx expo-doctor` from `apps/mobile` to diagnose dependency and config issues.

Run `yarn run check` before declaring any task done. It must exit with code 0.

## Repository structure

```text
apps/mobile/     this app (workspace `mobile`)
  app/           Expo Router routes
  src/           non-route code: components, features, hooks, services, stores, theme, types
  constants/     shared constants
  assets/        fonts and images
  docs/          architecture, decisions, requirements
packages/        shared workspaces (none yet)
```

Prettier, EditorConfig and Git attributes are configured once, at the repository root. ESLint and TypeScript are configured in `apps/mobile`. The backend will live in a separate repository — do not add backend code here.

## Formatting & line endings

- Prettier owns formatting and ESLint owns code quality. Do not add formatting rules to ESLint. Conventions live in `.prettierrc.json`; run `yarn format` instead of formatting by hand.
- Text files use LF on every OS, enforced by `.gitattributes`, `.editorconfig` and Prettier. Only `.bat` and `.cmd` use CRLF.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, services) in `src/`, outside `app/`.
- The `@/*` import alias resolves to `src/*` first, then to `apps/mobile/*` (`@/components/Themed` → `src/components/Themed`, `@/constants/Colors` → `constants/Colors`).
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI from `apps/mobile` as `npx eas-cli@latest <command>`; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `yarn workspace mobile expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
