// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊
// 	Disclosure
// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊

/**
 * @param {object} options
 * @param {HTMLElement} options.container
 * @param {HTMLElement} options.toggle
 * @param {() => boolean} options.isOpen
 * @param {() => void} options.close
 */
export function initDisclosure({ container, toggle, isOpen, close }) {
	container.addEventListener('focusout', (e) => {
		const target = e.relatedTarget;

		if (!(target instanceof Node)) {
			return;
		}

		if (!container.contains(target)) {
			close();
		}
	});

	document.addEventListener('keydown', (e) => {
		if (isOpen() && e.key === 'Escape') {
			// Safari doesn't focus buttons on click, so only move focus
			// back when it was inside the disclosure.
			if (container.contains(document.activeElement)) {
				toggle.focus();
			}

			close();
		}
	});

	document.addEventListener('click', (e) => {
		const target = e.target;

		if (!(target instanceof Node)) {
			return;
		}

		if (isOpen() && !container.contains(target)) {
			close();
		}
	});
}
