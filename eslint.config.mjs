// @ts-check
import eslint from '@eslint/js';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import stylistic from '@stylistic/eslint-plugin';
import tseslint from 'typescript-eslint';

export default defineConfig(
  {
    ignores: ['eslint.config.mjs'],
  },
  eslint.configs.recommended,
  stylistic.configs.recommended,
  ...tseslint.configs.stylisticTypeChecked,
  ...tseslint.configs.strictTypeChecked,
  {
    languageOptions: {
      parser: tseslint.parser,
      globals: {
        ...globals.node,
        ...globals.jest,
      },
      sourceType: 'module',
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    rules: {
      '@typescript-eslint/only-throw-error': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-floating-promises': 'warn',
      '@typescript-eslint/no-unsafe-argument': 'warn',
      '@stylistic/member-delimiter-style': ["error", {
        "multiline": {
          "delimiter": "semi",
          "requireLast": true
        },
        "singleline": {
          "delimiter": "semi",
          "requireLast": false
        },
        "multilineDetection": "brackets"
      }],
      '@stylistic/semi': ["error", "always"],
      '@stylistic/no-extra-semi': 'error',
      '@stylistic/quotes': ['error', 'single'],
      '@stylistic/indent': ['error', 2],
      "@stylistic/brace-style": "error",
      '@stylistic/comma-dangle': ["error", "always-multiline"],
      '@stylistic/comma-spacing': "error",
      '@stylistic/key-spacing': "error",
      '@stylistic/keyword-spacing': "error",
      '@stylistic/space-before-blocks': "error",
      '@stylistic/object-curly-spacing': ["error", "always"],
      '@stylistic/no-multiple-empty-lines': ["error", { "max": 1, "maxEOF": 0 }],
      "@stylistic/eol-last": "error",
      "@stylistic/indent-binary-ops": ['error', 2],
      '@stylistic/object-curly-newline': ["error", {
        "ObjectExpression": { "multiline": true, "minProperties": 5 },
        "ImportDeclaration": { "multiline": true, "minProperties": 5 },
        "ObjectPattern": { "multiline": true, "minProperties": 5 },
        "ExportDeclaration": { "multiline": true, "minProperties": 5 },
      }],
      "@stylistic/object-property-newline": "error",
      '@stylistic/array-element-newline': ["error", { "multiline": true }],
      '@stylistic/array-bracket-newline': ["error", { "multiline": true }],
      'no-trailing-spaces': "error",
      'no-multi-spaces': "error",
      "@typescript-eslint/explicit-member-accessibility": "error",
      "@typescript-eslint/explicit-function-return-type": "error",
      '@typescript-eslint/naming-convention': [
        "error",
        {
          "selector": [
            "default"
          ],
          "format": [
            "camelCase"
          ],
          "leadingUnderscore": "forbid",
          "trailingUnderscore": "forbid"
        },
        {
          "selector": "typeLike",
          "format": [
            "PascalCase"
          ]
        }
      ],
      '@typescript-eslint/no-extraneous-class': 'off',
      '@typescript-eslint/unbound-method': 'off',
    },
  },
);
