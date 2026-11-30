// Apply the saved/system theme before the page paints. Storage may be blocked.
(() => {
  let preference = null;
  try { preference = localStorage.getItem('yami-portfolio-theme'); } catch { /* Use system preference. */ }
  const theme = preference === 'light' || preference === 'dark'
    ? preference
    : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#1c1429' : '#4B267A');
})();
