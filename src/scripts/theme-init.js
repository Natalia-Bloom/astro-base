let storedTheme = null;

try {
	storedTheme = localStorage.getItem('bloom-theme');
} catch {}

if (storedTheme === 'light' || storedTheme === 'dark') {
	document.documentElement.setAttribute('data-theme', storedTheme);
}
