// https://docs.expo.dev/guides/using-eslint/
const { defineConfig, globalIgnores } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  // Generated files, caches and build output. ESLint does not read .gitignore.
  globalIgnores([
    '.expo/',
    '.kotlin/',
    'coverage/',
    'dist/',
    'web-build/',
    'android/',
    'ios/',
    'expo-env.d.ts',
  ]),
  expoConfig,
]);
