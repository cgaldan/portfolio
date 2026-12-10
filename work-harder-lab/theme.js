// Apply the saved preference before the first paint; dark remains the default.
(() => {
  let theme = 'dark';
  try {
    if (localStorage.getItem('pulse.theme.v1') === 'day') theme = 'day';
  } catch {
    // Storage may be unavailable; switching still works for this page.
  }
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content =
    theme === 'day' ? '#e9e5de' : '#111316';
})();
