import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { unwrapImages } from './src/config/unwrap-images.plugin.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'http://localhost:4321',
	base: '/',
	trailingSlash: 'always',
	compressHTML: 'jsx',
	prerenderConflictBehavior: 'error',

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
		build: {
			assetsInlineLimit: 0,
		},
	},

	integrations: [mdx(), sitemap()],

	markdown: {
		syntaxHighlight: 'prism',
		processor: satteri({ hastPlugins: [unwrapImages] }),
	},

	image: {
		layout: 'constrained',
	},
});
