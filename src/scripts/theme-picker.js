// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊
// 	Theme Picker
// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊

document.querySelectorAll('[data-theme-picker]').forEach((details) => {
	let storedTheme = null;
	let checkedTheme = 'system';

	try {
		storedTheme = localStorage.getItem('bloom-theme');
	} catch {}

	if (storedTheme === 'light' || storedTheme === 'dark') {
		checkedTheme = storedTheme;
	}

	details.querySelectorAll('[data-theme-picker-option]').forEach((option) => {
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
