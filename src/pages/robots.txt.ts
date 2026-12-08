// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊
// 	robots.txt
// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊

import type { APIContext } from 'astro';

function getRobotsTxt(sitemapUrl: URL) {
	return `\
User-agent: *
Allow: /

Sitemap: ${sitemapUrl.href}
`;
}

export function GET({ site }: APIContext): Response {
	const sitemapUrl = new URL('sitemap-index.xml', site);
	return new Response(getRobotsTxt(sitemapUrl));
}
