import js from '@eslint/js';
import nextPlugin from '@next/eslint-plugin-next';
import prettier from 'eslint-config-prettier';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import { flatConfigs as importXConfigs } from 'eslint-plugin-import-x';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import { configs as storybookConfigs } from 'eslint-plugin-storybook';
import tseslint, { configs as tsConfigs } from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: [
      '**/dist',
      '**/storybook-static',
      '**/node_modules',
      '**/.next',
      '**/next-env.d.ts',
      '!**/.storybook',
    ],
  },
  js.configs.recommended,
  tsConfigs.strictTypeChecked,
  tsConfigs.stylisticTypeChecked,
  {
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
  },
  react.configs.flat.recommended,
  react.configs.flat['jsx-runtime'],
  { settings: { react: { version: 'detect' } } },
  reactHooks.configs.flat.recommended,
  jsxA11y.flatConfigs.strict,
  importXConfigs.recommended,
  importXConfigs.typescript,
  {
    settings: {
      'import-x/resolver-next': [createTypeScriptImportResolver({ alwaysTryTypes: true })],
    },
  },
  storybookConfigs['flat/recommended'],
  {
    files: ['**/*.{js,mjs,cjs}'],
    extends: [tsConfigs.disableTypeChecked],
  },
  {
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      'import-x/no-default-export': 'error',
      'import-x/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc' },
        },
      ],
      'import-x/no-cycle': 'error',
      'react/function-component-definition': ['error', { namedComponents: 'function-declaration' }],
      'react/self-closing-comp': 'error',
      'react/jsx-no-useless-fragment': 'error',
      'react/jsx-boolean-value': 'error',
      'react/jsx-curly-brace-presence': 'error',
      'react/prop-types': 'off',
      'no-console': ['error', { allow: ['warn', 'error'] }],
      eqeqeq: 'error',
      'prefer-template': 'error',
      'object-shorthand': 'error',
      'no-nested-ternary': 'error',
    },
  },
  {
    files: ['**/*.stories.tsx', '**/.storybook/**', '**/*.config.{ts,js,mjs}'],
    rules: { 'import-x/no-default-export': 'off' },
  },
  {
    files: [
      'apps/*/app/**/{page,layout,not-found,error,global-error,loading,template,default}.tsx',
      'apps/*/app/**/{manifest,icon,apple-icon,opengraph-image,robots,sitemap}.{ts,tsx}',
      'apps/*/i18n/request.ts',
    ],
    rules: { 'import-x/no-default-export': 'off' },
  },
  {
    files: ['apps/**/*.{ts,tsx}'],
    plugins: { '@next/next': nextPlugin },
    settings: { next: { rootDir: `${import.meta.dirname}/apps/*/` } },
    // The plugin is CJS, so `configs` is not available as a named ESM import.
    // eslint-disable-next-line import-x/no-named-as-default-member
    rules: { ...nextPlugin.configs['core-web-vitals'].rules },
  },
  prettier,
);
