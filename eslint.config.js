const typescriptParser = require('@typescript-eslint/parser');
const typescriptPlugin = require('@typescript-eslint/eslint-plugin');

module.exports = [
    {
        files: ['**/*.ts'],
        languageOptions: {
            parser: typescriptParser,
        },
        plugins: {
            '@typescript-eslint': typescriptPlugin,
        },
        rules: {
            ...typescriptPlugin.configs.recommended.rules,
            '@typescript-eslint/no-inferrable-types': 'off',
            '@typescript-eslint/no-unused-vars': ['error', {
                'args': 'all',
                'argsIgnorePattern': '^_',
                'varsIgnorePattern': '^_',
                'caughtErrors': 'all',
                'caughtErrorsIgnorePattern': '^_',
            }],
            'semi': ['error', 'never'],
        },
    },
    {
        files: ['common/**/*.ts'],
        rules: {
            'quotes': ['error', 'single'],
            'curly': ['error', 'all'],
            'prefer-const': 'error',
            'no-var': 'error',
            '@typescript-eslint/explicit-function-return-type': 'error',
        },
    },
];
