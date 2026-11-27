// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊
// 	Disclosure
// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊

/**
 * @param {HTMLDetailsElement} details
 */
export function initDisclosure(details) {
	const summary = details.querySelector(':scope > summary');

	if (!(summary instanceof HTMLElement)) {
		return;
	}

	details.addEventListener('focusout', (e) => {
		const target = e.relatedTarget;

		if (!(target instanceof Node)) {
			return;
		}

		if (!details.contains(target)) {
			details.removeAttribute('open');
		}
	});

	details.addEventListener('keydown', (e) => {
		if (details.hasAttribute('open') && e.key === 'Escape') {
			details.removeAttribute('open');
			summary.focus();
		}
	});

	document.addEventListener('click', (e) => {
		const target = e.target;

		if (!(target instanceof Node)) {
			return;
		}

		if (details.hasAttribute('open') && !details.contains(target)) {
			details.removeAttribute('open');
		}
	});
}
