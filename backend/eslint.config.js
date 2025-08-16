import { defineConfig } from 'eslint/config';
import globals from 'globals';
import js from '@eslint/js';
import vitest from 'eslint-plugin-vitest';

export default defineConfig([
	{
		files: ['**/*.js'],
		extends: [js.configs.recommended],
		languageOptions: {
			ecmaVersion: 2022,
			sourceType: 'module',
			globals: globals.node,
		},
	},
	{
		files: ['**/*.{test,spec}.{js,jsx}'],
		plugins: { vitest },
		extends: [js.configs.recommended],
		languageOptions: {
			ecmaVersion: 2022,
			sourceType: 'module',
			globals: { ...globals.node, ...globals.vitest },
		},
		rules: {
			...vitest.configs.recommended.rules,
		},
	},
	{
		rules: {
			'no-unused-vars': [
				'error',
				{ varsIgnorePattern: '^_', argsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' },
			],
			'sort-imports': ['warn', { allowSeparatedGroups: true }],
		},
	},
]);
