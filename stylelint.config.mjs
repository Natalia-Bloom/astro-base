// @ts-check

/** @type {import('stylelint').Config} */
export default {
	extends: [
		'stylelint-config-sass-guidelines',
		'stylelint-config-recess-order',
	],
	plugins: ['stylelint-plugin-logical-css'],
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

		// @import is deprecated (Dart Sass 1.80) and removed in 3.0.
		// Modules load with @use and @forward only.
		'at-rule-disallowed-list': ['debug', 'import'],
		'scss/at-import-partial-extension-disallowed-list': null,
		'scss/load-partial-extension': 'never',

		// No string concatenation for selectors so every class is searchable as
		// written in the HTML, and Stylelint 17’s standard nesting can read it.
		'scss/selector-no-union-class-name': true,

		// Enforce lowercase BEM.
		'selector-class-pattern': [
			'^[a-z][a-z0-9]*(-[a-z0-9]+)*(__[a-z0-9]+(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$',
			{ message: 'Use lowercase BEM: block__element--modifier' },
		],

		// The theme's namespace is `bloom`.
		'scss/at-use-no-unnamespaced': true,

		// All custom properties are namespaced to the theme: --bloom-*
		'custom-property-pattern': [
			'^bloom-',
			{ message: 'Custom properties must start with --bloom-' },
		],

		// Logical properties, keywords and units only. No physical
		// fallbacks (e.g. max-width before max-inline-size, vh before dvh):
		// all have been supported in every major engine since 2022, and
		// physical fallbacks are wrong for right-to-left text anyway.
		'logical-css/require-logical-properties': true,
		'logical-css/require-logical-keywords': true,
		'logical-css/require-logical-units': true,

		// Ruleset contents follow the Sass Guidelines order.
		'order/order': [
			'dollar-variables',
			'custom-properties',
			{ type: 'at-rule', name: 'include', hasBlock: false },
			'declarations',
			'rules',
			{ type: 'at-rule', name: 'include', hasBlock: true },
		],

		// Mobile-first: media queries only ever add styles upwards.
		'media-feature-range-notation': 'prefix',
		'media-feature-name-disallowed-list': ['max-width'],
	},
	overrides: [],
};
