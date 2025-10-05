// Theme handling with localStorage
const root = document.documentElement;
const btn = document.getElementById('themeToggle');
const yearEl = document.getElementById('year');

// Set current year
yearEl.textContent = new Date().getFullYear();

// Initialize theme from localStorage or system preference
(function initTheme() {
  const saved = localStorage.getItem('theme'); // 'light' | 'dark' | null
  if (saved) {
    root.classList.toggle('dark', saved === 'dark');
    root.classList.toggle('light', saved === 'light');
  } else {
    // Respect system preference on first visit
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.classList.toggle('dark', prefersDark);
  }
  updateAriaPressed();
})();

function updateAriaPressed() {
  const isDark = root.classList.contains('dark');
  btn.setAttribute('aria-pressed', String(isDark));
}

btn.addEventListener('click', () => {
  const isDark = root.classList.toggle('dark');
  if (isDark) {
    root.classList.remove('light');
    localStorage.setItem('theme', 'dark');
  } else {
    root.classList.add('light');
    localStorage.setItem('theme', 'light');
  }
  updateAriaPressed();
});
