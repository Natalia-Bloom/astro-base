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

// Archives

interface ArchiveConfig {
	perPage: number;
}

export const ARCHIVE: ArchiveConfig = {
	perPage: 12,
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
		label: 'Tags',
		href: '/tags/',
	},
	{
		label: 'Sample Page',
		href: '/sample/',
	},
];
