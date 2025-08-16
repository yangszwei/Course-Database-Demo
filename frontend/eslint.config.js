import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import jestDom from 'eslint-plugin-jest-dom';
import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import testingLibrary from 'eslint-plugin-testing-library';
import vitest from 'eslint-plugin-vitest';

export default defineConfig([
	globalIgnores(['dist']),
	{
		files: ['**/*.{js,jsx}'],
		extends: [js.configs.recommended, reactHooks.configs['recommended-latest'], reactRefresh.configs.vite],
		languageOptions: {
			ecmaVersion: 2022,
			sourceType: 'module',
			globals: globals.browser,
			parserOptions: {
				ecmaFeatures: { jsx: true },
			},
		},
		rules: {
			'no-unused-vars': [
				'error',
				{ varsIgnorePattern: '^[A-Z_]', argsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' },
			],
		},
	},
	{
		files: ['**/*.{test,spec}.{js,jsx}', 'src/setupTests.js'],
		plugins: {
			vitest,
			'testing-library': testingLibrary,
		},
		extends: [js.configs.recommended, testingLibrary.configs['flat/react'], jestDom.configs['flat/recommended']],
		languageOptions: {
			ecmaVersion: 2022,
			sourceType: 'module',
			globals: { ...globals.browser, ...globals.vitest },
			parserOptions: {
				ecmaFeatures: { jsx: true },
			},
		},
		rules: {
			...vitest.configs.recommended.rules,
			'no-console': 'off',
			'testing-library/no-debugging-utils': 'warn',
			'testing-library/no-node-access': 'off',
		},
	},
	{
		files: ['vite.config.js'],
		extends: [js.configs.recommended],
		languageOptions: {
			ecmaVersion: 2022,
			sourceType: 'module',
			globals: globals.node,
		},
	},
	{
		rules: {
			'no-console': 'warn',
			'sort-imports': ['warn', { allowSeparatedGroups: true }],
		},
	},
]);
