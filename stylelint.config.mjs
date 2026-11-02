// @ts-check

/** @type {import('stylelint').Config} */
export default {
	reportDescriptionlessDisables: true,
	reportNeedlessDisables: true,
	extends: [
		'stylelint-config-sass-guidelines',
		'stylelint-config-recess-order',
	],
	plugins: ['stylelint-plugin-logical-css'],
	rules: {
		// Formatting is handled by Prettier (.prettierrc), so the
		// Sass Guidelines' @stylistic rules are switched off, except
		// string-quotes: Prettier leaves some Sass strings (like @error
		// messages) unchanged, and this rule agrees with Prettier.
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
		'@stylistic/string-quotes': 'single',

		// @import is deprecated (Dart Sass 1.80) and removed in 3.0.
		// Modules load with @use and @forward only.
		'at-rule-disallowed-list': ['debug', 'import'],
		'scss/at-import-partial-extension-disallowed-list': null,
		'scss/load-partial-extension': 'never',

		// No string concatenation for selectors so every class is searchable as
		// written in the HTML, and Stylelint 17’s standard nesting can read it.
		'scss/selector-no-union-class-name': true,

		// Sass Guidelines: don't tie classes to element types (ul.nav).
		// Attributes are allowed: many only mean something on one element
		// (a[target], input[type='email']).
		'selector-no-qualifying-type': [true, { ignore: ['attribute'] }],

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

		// Unitless line-height, em for letter and
		// word spacing so it scales with the type.
		'declaration-property-unit-allowed-list': {
			'line-height': [],
			'letter-spacing': ['em'],
			'word-spacing': ['em'],
		},

		// Font sizes are rem, or clamp() with a rem term.
		// Never px, never bare vw/vi, never em (it compounds).
		'declaration-property-value-allowed-list': {
			'font-size': ['/rem/', '/^var\\(--bloom-/', 'inherit', '100%'],
		},

		// Spacing and layout widths scale with the user's font size.
		// px stays allowed on borders, shadows, outlines and
		// min-inline-size/min-block-size (touch targets).
		'declaration-property-unit-disallowed-list': {
			'/^(margin|padding|inset|scroll-margin|scroll-padding)/': ['px'],
			'/^(gap|row-gap|column-gap)$/': ['px'],
			'/^(max-)?inline-size$/': ['px'],
		},

		'declaration-property-value-disallowed-list': {
			// Sass Guidelines: border: 0, not none. 100vi includes the
			// scrollbar, 100vb is too tall on mobile (use 100% / 100svb).
			'/^border(-(block|inline)(-(start|end))?)?$/': ['none'],
			'/^(min-|max-)?inline-size$/': ['/100vi/'],
			'/^(min-|max-)?block-size$/': ['/100vb/'],

			// Visual Presentation (Level AAA): Text is not justified
			// (aligned to both the left and the right margins).
			'text-align': ['justify'],
		},

		// Hand-written breakpoints use em.
		'media-feature-name-unit-allowed-list': {
			'/width$/': ['em'],
		},

		// Physical units are for print only.
		'unit-disallowed-list': ['pt', 'pc', 'cm', 'mm', 'in', 'Q'],
	},
	overrides: [
		{
			// All styles live in src/styles/. .astro files
			// get no <style> blocks and no style="" attributes.
			files: ['**/*.astro'],
			customSyntax: 'postcss-html',
			rules: {
				'property-disallowed-list': [
					['/.*/'],
					{ message: 'Styles belong in src/styles/, not in .astro files' },
				],
			},
		},
		{
			// Physical units (pt, cm…) are correct in print.
			files: ['src/styles/themes/_print.scss'],
			rules: {
				'unit-disallowed-list': null,
				'declaration-property-value-allowed-list': {
					'font-size': [
						'/rem/',
						'/pt$/',
						'/^var\\(--bloom-/',
						'inherit',
						'100%',
					],
				},
			},
		},
	],
};
