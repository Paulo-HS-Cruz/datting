// Commit message rules, explained in docs/engineering/git-workflow.md.
// The preset already allows exactly the types listed there, so nothing is overridden.
/** @type {import('@commitlint/types').UserConfig} */
module.exports = {
  extends: ['@commitlint/config-conventional'],
};
