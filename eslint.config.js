// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],
  },
  {
    // "@/..." kısayolunun (tsconfig.json > paths) .js dosyalarında da çözülmesi için
    settings: {
      'import/resolver': { typescript: { project: './tsconfig.json' }, node: true },
    },
  },
]);
