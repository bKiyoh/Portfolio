import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier';
import vue from 'eslint-plugin-vue';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import vueParser from 'vue-eslint-parser';

export default defineConfig([
  globalIgnores([
    '**/dist/**',
    '**/dist-ssr/**',
    '**/coverage/**',
    '**/.wrangler/**',
    '**/.vscode/**',
    '**/*.local',
    'cypress/videos/**',
    'cypress/screenshots/**'
  ]),
  js.configs.recommended,
  ...vue.configs['flat/essential'],
  {
    files: ['**/*.{js,jsx,cjs,mjs,ts,tsx,cts,mts,vue}'],
    languageOptions: {
      globals: globals.browser
    }
  },
  {
    files: ['**/*.{ts,tsx,cts,mts,vue}'],
    languageOptions: {
      parser: tseslint.parser
    },
    plugins: {
      '@typescript-eslint': tseslint.plugin
    },
    rules: {
      'no-undef': 'off',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'warn'
    }
  },
  {
    files: ['**/*.vue'],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tseslint.parser
      }
    }
  },
  {
    files: ['*.config.{js,cjs,mjs,ts,mts,cts}'],
    languageOptions: {
      globals: globals.node
    }
  },
  prettier
]);
