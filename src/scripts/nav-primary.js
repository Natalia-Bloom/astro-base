// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊
// 	Nav Primary
// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊

import { initDisclosure } from './utilities/disclosure';

document
	.querySelectorAll('[data-js-nav-primary-disclosure]')
	.forEach((details) => {
		if (!(details instanceof HTMLDetailsElement)) {
			return;
		}

		initDisclosure(details);
	});
