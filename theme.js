(function () {
  // The palette (ronin-tokens.css) reads data-theme, as the office does: it follows the device.
  var device = window.matchMedia('(prefers-color-scheme: light)');
  function apply() {
    document.documentElement.setAttribute('data-theme', device.matches ? 'light' : 'dark');
  }
  device.addEventListener('change', apply);
  apply();
})();
