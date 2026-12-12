// Checks for staged files, run by the pre-commit hook. Explained in docs/engineering/git-workflow.md.
// Globs run at the same time, so a file must never match two of them.
/** @type {import('lint-staged').Configuration} */
module.exports = {
  // ESLint runs inside the workspace because its configuration lives there.
  // It only reports: Prettier is the only tool that rewrites files.
  'apps/mobile/**/*.{js,jsx,ts,tsx}': [
    'yarn --silent workspace mobile eslint --max-warnings 0',
    'prettier --write',
  ],
  '{*,packages/**/*}.{js,jsx,ts,tsx}': 'prettier --write',
  '*.{json,md,yaml,yml}': 'prettier --write',
};
