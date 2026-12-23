// Night is set before the first page is painted, so that nothing flashes white
try {
  if (JSON.parse(localStorage.getItem('noor')).settings.night) {
    document.documentElement.dataset.theme = 'night';
    document.querySelector('meta[name=theme-color]').content = '#16181b';
  }
} catch { /* nothing is remembered yet */ }
