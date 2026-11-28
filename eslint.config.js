const { defineConfig, globalIgnores } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  globalIgnores([
    'android/**',
    'ios/**',
    'dist/**',
    'coverage/**',
    'modules/**/build/**',
  ]),
  expoConfig,
  {
    files: ['plugins/**/*.js', 'jest.config.js', 'scripts/**/*.sh'],
    languageOptions: {
      globals: {
        module: 'readonly',
        require: 'readonly',
        __dirname: 'readonly',
      },
    },
  },
]);
