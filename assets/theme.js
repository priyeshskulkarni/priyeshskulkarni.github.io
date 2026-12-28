(() => {
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem('petrotech-theme'); } catch (_) {}
  root.dataset.theme = saved || root.dataset.theme || 'night';

  function updateButtons() {
    const isDay = root.dataset.theme === 'day';
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.textContent = isDay ? 'Dark' : 'Light';
      btn.setAttribute('aria-pressed', String(isDay));
    });
  }

  updateButtons();
  document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'night' ? 'day' : 'night';
      try { localStorage.setItem('petrotech-theme', root.dataset.theme); } catch (_) {}
      updateButtons();
    });
  });

  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      const dlg = btn.closest('dialog');
      if (dlg) dlg.close();
    });
  });
})();
