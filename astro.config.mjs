// @ts-check
import { defineConfig } from 'astro/config';

import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
	site: 'http://localhost:4321',
	base: '/',
	trailingSlash: 'always',
	compressHTML: true,

	security: {
		csp: {
			directives: [
				"default-src 'self'",
				"object-src 'none'",
				"base-uri 'self'",
				"form-action 'self'",
			],
		},
	},

	build: {
		inlineStylesheets: 'never',
	},

	vite: {
		css: {
			preprocessorOptions: {
				scss: {
					loadPaths: ['src/styles'],
				},
			},
		},
	},

	integrations: [mdx()],

	markdown: {
		syntaxHighlight: 'prism',
	},
});
