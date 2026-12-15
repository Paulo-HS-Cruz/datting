// https://docs.expo.dev/guides/using-eslint/
const { defineConfig, globalIgnores } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

const layer = (name) => `./src/features/*/${name}/**/*`;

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
  {
    // These files run in Node.js.
    files: ['*.config.js'],
    languageOptions: { globals: { __dirname: 'readonly' } },
  },

  {
    // Resolve the `@/*` alias even when ESLint runs from the monorepo root, as editors do.
    settings: { 'import/resolver': { typescript: { project: `${__dirname}/tsconfig.json` } } },
  },

  // Architecture boundaries, explained in apps/mobile/docs/architecture/mobile.md.
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      'import/no-cycle': ['error', { ignoreExternal: true }],
      'import/no-restricted-paths': [
        'error',
        {
          basePath: __dirname,
          zones: [
            {
              target: './src',
              from: './app',
              message: 'Routes import modules, never the other way around.',
            },
            {
              target: './src/shared',
              from: './src/features',
              message: 'Shared code must not know about any feature.',
            },
            {
              target: layer('domain'),
              from: ['application', 'infrastructure', 'presentation'].map(layer),
              message: 'Domain does not depend on any other layer.',
            },
            {
              target: layer('application'),
              from: ['infrastructure', 'presentation'].map(layer),
              message: 'Application depends only on domain. Declare a port instead.',
            },
            {
              target: ['domain', 'application'].map(layer),
              from: './src/shared/{components,hooks,theme,ui}/**/*',
              message:
                'Domain and application do not depend on the interface, not even a shared one.',
            },
            {
              target: layer('infrastructure'),
              from: layer('presentation'),
              message: 'Infrastructure must not depend on the interface.',
            },
            {
              target: ['./app/**/*', layer('presentation')],
              from: layer('infrastructure'),
              message: 'Depend on application. Implementations are wired in src/core.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/features/*/{domain,application}/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^(react|expo)([-/]|$)|^@(react|expo)[^/]*/',
              message: 'Domain and application are plain TypeScript, without React, RN or Expo.',
            },
          ],
        },
      ],
    },
  },
]);
