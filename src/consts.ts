// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊
// 	Consts
// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊

// SiteConfig

interface SiteConfig {
	name: string;
	lang: string;
	description: string;
}

export const SITE: SiteConfig = {
	name: 'Astro Base',
	lang: 'en',
	description: 'A starter theme for blogs and wikis.',
};

// Navigations

interface NavItem {
	label: string;
	href: `/${string}/`;
}

export const NAV_PRIMARY: NavItem[] = [
	{
		label: 'Articles',
		href: '/articles/',
	},
	{
		label: 'Sample Articles',
		href: '/tags/sample/',
	},
	{
		label: 'Demo Articles',
		href: '/tags/demo/',
	},
	{
		label: 'Sample Page',
		href: '/sample/',
	},
];
