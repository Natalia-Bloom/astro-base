// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊
// 	Nav Primary
// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊

document.querySelectorAll('[data-nav-primary]').forEach((nav) => {
	const details = nav.querySelector('[data-nav-primary-disclosure]');
	const summary = nav.querySelector('[data-nav-primary-toggle]');

	if (
		!(nav instanceof HTMLElement) ||
		!(details instanceof HTMLDetailsElement) ||
		!(summary instanceof HTMLElement)
	) {
		return;
	}

	nav.addEventListener('focusout', (e) => {
		const target = e.relatedTarget;

		if (!(target instanceof Node)) {
			return;
		}

		if (!nav.contains(target)) {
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

		if (details.hasAttribute('open') && !nav.contains(target)) {
			details.removeAttribute('open');
		}
	});
});
