// @ts-check

/** @type {import('stylelint').Config} */
export default {
	extends: [
		'stylelint-config-sass-guidelines',
		'stylelint-config-recess-order',
	],
	plugins: [],
	rules: {
		// Formatting is handled by Prettier (.prettierrc), so
		// the Sass Guidelines' @stylistic rules are switched off.
		'@stylistic/block-opening-brace-space-before': null,
		'@stylistic/color-hex-case': null,
		'@stylistic/declaration-bang-space-after': null,
		'@stylistic/declaration-bang-space-before': null,
		'@stylistic/declaration-block-semicolon-newline-after': null,
		'@stylistic/declaration-block-semicolon-space-before': null,
		'@stylistic/declaration-block-trailing-semicolon': null,
		'@stylistic/declaration-colon-space-after': null,
		'@stylistic/declaration-colon-space-before': null,
		'@stylistic/function-comma-space-after': null,
		'@stylistic/function-parentheses-space-inside': null,
		'@stylistic/indentation': null,
		'@stylistic/media-feature-parentheses-space-inside': null,
		'@stylistic/no-missing-end-of-source-newline': null,
		'@stylistic/number-leading-zero': null,
		'@stylistic/number-no-trailing-zeros': null,
		'@stylistic/selector-list-comma-newline-after': null,
		'@stylistic/string-quotes': null,
	},
	overrides: [],
};
