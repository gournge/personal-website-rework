(() => {
  const root = document.documentElement;
  const preference = window.matchMedia('(prefers-color-scheme: dark)');
  let override = null;
  try { override = localStorage.getItem('theme'); } catch {}
  if (!['light', 'dark'].includes(override)) override = null;
  const apply = () => {
    const theme = override || (preference.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    const button = document.getElementById('theme-toggle');
    if (!button) return;
    button.querySelector('.theme-label').textContent = theme === 'dark' ? 'Dark' : 'Light';
    button.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    button.setAttribute('aria-pressed', String(theme === 'dark'));
  };
  apply();
  preference.addEventListener('change', apply);
  window.addEventListener('storage', (event) => {
    if (event.key === 'theme' || event.key === null) {
      override = ['light', 'dark'].includes(event.newValue) ? event.newValue : null;
      apply();
    }
  });
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
      override = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', override); } catch {}
      apply();
    });
  });
})();
