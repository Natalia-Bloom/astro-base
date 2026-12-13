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

	container.addEventListener('keydown', (e) => {
		if (isOpen() && e.key === 'Escape') {
			close();
			toggle.focus();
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
