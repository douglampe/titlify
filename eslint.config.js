const { defineConfig } = require('eslint/config');
const js = require('@eslint/js');

module.exports = defineConfig(
  {
    ignores: ['coverage/**', 'node_modules/**'],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "commonjs",
    },
  },
  js.configs.recommended,
  {
    files: ['**/*.js'],
  },
);
