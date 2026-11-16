// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊
// 	Global Helpers
// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊

import { SITE } from '../consts';

export function convertDate(date: Date): {
	humanReadable: string;
	machineReadable: string;
} {
	const humanReadable = new Intl.DateTimeFormat(SITE.lang, {
		dateStyle: 'long',
		timeZone: 'UTC',
	}).format(date);

	const machineReadable = date.toISOString().split('T')[0];

	return {
		humanReadable,
		machineReadable,
	};
}
