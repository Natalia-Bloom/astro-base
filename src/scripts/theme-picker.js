// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊
// 	Theme Picker
// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊

import { initDisclosure } from './utilities/disclosure';

document.querySelectorAll('[data-js-theme-picker]').forEach((details) => {
	const summary = details.querySelector(':scope > summary');

	if (
		!(details instanceof HTMLDetailsElement) ||
		!(summary instanceof HTMLElement)
	) {
		return;
	}

	initDisclosure({
		container: details,
		toggle: summary,
		isOpen: () => details.hasAttribute('open'),
		close: () => details.removeAttribute('open'),
	});

	let storedTheme = null;
	let checkedTheme = 'system';

	try {
		storedTheme = localStorage.getItem('bloom-theme');
	} catch {}

	if (storedTheme === 'light' || storedTheme === 'dark') {
		checkedTheme = storedTheme;
	}

	details
		.querySelectorAll('[data-js-theme-picker-option]')
		.forEach((option) => {
			if (!(option instanceof HTMLInputElement)) {
				return;
			}

			if (option.value === checkedTheme) {
				option.setAttribute('checked', '');
			} else if (option.hasAttribute('checked')) {
				option.removeAttribute('checked');
			}

			option.addEventListener('change', () => {
				const theme = option.value;

				if (theme === 'light' || theme === 'dark') {
					try {
						localStorage.setItem('bloom-theme', theme);
					} catch {}

					document.documentElement.setAttribute('data-theme', theme);
				} else if (theme === 'system') {
					try {
						localStorage.removeItem('bloom-theme');
					} catch {}

					document.documentElement.removeAttribute('data-theme');
				}
			});
		});

	details.removeAttribute('hidden');
});
