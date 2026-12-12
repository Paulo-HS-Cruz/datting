// https://docs.expo.dev/develop/unit-testing/
const generatedDirs = ['.expo', 'android', 'coverage', 'dist', 'ios', 'web-build'];

/** @type {import('jest').Config} */
module.exports = {
  // Runs as iOS. The preset also maps the `@/*` alias, read from `paths` in tsconfig.json.
  preset: 'jest-expo',

  testMatch: ['**/*.test.{ts,tsx}'],
  testPathIgnorePatterns: ['/node_modules/', ...generatedDirs.map((dir) => `<rootDir>/${dir}/`)],

  // Do not use `resetMocks`: it wipes the implementations that the preset gives to its own mocks.
  clearMocks: true,
  restoreMocks: true,

  // Lists every source file, so files without tests show up as uncovered.
  collectCoverageFrom: ['{app,constants,src}/**/*.{ts,tsx}', '!**/*.d.ts', '!**/*.test.{ts,tsx}'],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcovonly', 'html'],
};
