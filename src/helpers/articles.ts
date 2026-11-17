// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊
// 	Article Helpers
// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊

import type { MarkdownHeading } from 'astro';
import { AstroError } from 'astro/errors';
import { getCollection } from 'astro:content';

export async function getPublishedArticles() {
	const articles = await getCollection('articles', ({ data }) => !data.draft);

	return articles.sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);
}

export function validateHeadingHierarchy(
	articleHeadings: MarkdownHeading[],
	articleID: string,
) {
	let previousHeadingLevel = 1;

	for (const heading of articleHeadings) {
		if (heading.depth === 1) {
			throw new AstroError(
				`"${heading.text}" in ${articleID}.mdx is an h1 heading.`,
				`The article title is already the page's h1, so headings in the content start at h2. Change \`# ${heading.text}\` to \`## ${heading.text}\`. Learn more: https://www.w3.org/WAI/tutorials/page-structure/headings/`,
			);
		}

		if (heading.depth >= previousHeadingLevel + 2) {
			throw new AstroError(
				`"${heading.text}" in ${articleID}.mdx is an h${heading.depth}, but the heading before it is an h${previousHeadingLevel}.`,
				`Each heading can be at most one level deeper than the heading before it, so use \`##\` for sections and \`###\` for subsections inside them. Change this heading to \`${'#'.repeat(previousHeadingLevel + 1)}\`, or add the missing level above it. Learn more: https://www.w3.org/WAI/tutorials/page-structure/headings/`,
			);
		}

		previousHeadingLevel = heading.depth;
	}
}
