// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊
// 	rss.xml
// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊

import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../consts';
import { getPublishedArticles } from '../helpers/articles';
import { AstroError } from 'astro/errors';

export async function GET(context: APIContext): Promise<Response> {
	if (!context.site) {
		throw new AstroError(
			"The RSS feed needs the site's address, but `site` isn't set in astro.config.mjs.",
			"Feed readers need a full URL for every article, and the feed builds them from `site`. Add the address the site will be published at to astro.config.mjs, for example `site: 'https://example.com'`. Learn more: https://docs.astro.build/en/reference/configuration-reference/#site",
		);
	}

	const articles = await getPublishedArticles();
	const rssUrl = new URL('rss.xml', context.site);

	return rss({
		title: SITE.name,
		description: SITE.description,
		site: context.site,
		items: articles.map((article) => ({
			title: article.data.title,
			description: article.data.description,
			pubDate: article.data.pubDate,
			link: `/articles/${article.id}/`,
		})),
		xmlns: {
			atom: 'http://www.w3.org/2005/Atom',
		},
		customData: `<language>${SITE.lang}</language><atom:link href="${rssUrl}" rel="self" type="application/rss+xml" />`,
	});
}
