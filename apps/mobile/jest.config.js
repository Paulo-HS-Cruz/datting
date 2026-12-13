// https://docs.expo.dev/develop/unit-testing/
const fs = require('node:fs');

// A Windows terminal can open the project as `c:\` while Jest resolves modules as `C:\`. The navigation
// tests would then load two copies of React and fail. This makes both use the real path.
process.chdir(fs.realpathSync.native(process.cwd()));

const generatedDirs = ['.expo', 'android', 'coverage', 'dist', 'ios', 'web-build'];

/** @type {import('jest').Config} */
module.exports = {
  // Runs as iOS. The preset also maps the `@/*` alias, read from `paths` in tsconfig.json.
  preset: 'jest-expo',

  testMatch: ['**/*.test.{ts,tsx}'],
  testPathIgnorePatterns: ['/node_modules/', ...generatedDirs.map((dir) => `<rootDir>/${dir}/`)],

  // The default of 5 s is too short for the first render on a busy machine or without cache.
  testTimeout: 15_000,

  // Do not use `resetMocks`: it wipes the implementations that the preset gives to its own mocks.
  clearMocks: true,
  restoreMocks: true,

  // Lists every source file, so files without tests show up as uncovered.
  collectCoverageFrom: ['{app,src}/**/*.{ts,tsx}', '!**/*.d.ts', '!**/*.test.{ts,tsx}'],
  coverageDirectory: 'coverage',
  // CI shows `summary.txt` on the page of each run.
  coverageReporters: ['text', 'lcovonly', 'html', ['text-summary', { file: 'summary.txt' }]],
};
