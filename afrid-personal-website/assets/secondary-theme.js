(() => {
  const root = document.documentElement;
  const controls = [...document.querySelectorAll('.detail-theme-toggle')];
  const meta = document.querySelector('meta[name="theme-color"]');
  const read = () => {
    try { return localStorage.getItem('amj-v4-theme'); } catch (_) { return null; }
  };
  const write = (theme) => {
    try { localStorage.setItem('amj-v4-theme', theme); } catch (_) {}
  };
  const apply = (theme) => {
    const light = theme === 'light';
    root.dataset.theme = light ? 'light' : 'dark';
    controls.forEach((control) => {
      control.textContent = light ? 'DARK' : 'LIGHT';
      control.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
      control.setAttribute('aria-pressed', String(light));
    });
    if (meta) meta.content = light ? '#f4f6f3' : '#10191b';
  };
  apply(read() === 'light' ? 'light' : 'dark');
  controls.forEach((control) => control.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    write(next);
  }));
})();
