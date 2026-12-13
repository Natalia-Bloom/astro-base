// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊
// 	Nav Primary
// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊

import { initDisclosure } from './utilities/disclosure';

document.querySelectorAll('[data-js-nav-primary]').forEach((navigation) => {
	const button = navigation.querySelector('[data-js-nav-primary-toggle]');
	const list = navigation.querySelector('[data-js-nav-primary-list]');

	if (
		!(navigation instanceof HTMLElement) ||
		!(button instanceof HTMLButtonElement) ||
		!(list instanceof HTMLElement)
	) {
		return;
	}

	if (button.nextElementSibling !== list) {
		console.error(
			'The Primary navigation button must be positioned directly before the list it expands.',
		);

		return;
	}

	initDisclosure({
		container: navigation,
		toggle: button,
		isOpen: () => button.getAttribute('aria-expanded') === 'true',
		close: () => button.setAttribute('aria-expanded', 'false'),
	});

	button.setAttribute('aria-expanded', 'false');

	button.addEventListener('click', () => {
		const expandedState =
			button.getAttribute('aria-expanded') === 'false' ? 'true' : 'false';
		button.setAttribute('aria-expanded', expandedState);
	});

	button.removeAttribute('hidden');
});
