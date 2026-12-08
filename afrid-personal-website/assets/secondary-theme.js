(() => {
  const root = document.documentElement;
  const controls = [...document.querySelectorAll('.detail-theme-toggle')];
  const meta = document.querySelector('meta[name="theme-color"]');
  const read = () => {
    try { return localStorage.getItem('amj-v5-theme'); } catch (_) { return null; }
  };
  const write = (theme) => {
    try { localStorage.setItem('amj-v5-theme', theme); } catch (_) {}
  };
  const apply = (theme) => {
    const light = theme === 'light';
    root.dataset.theme = light ? 'light' : 'dark';
    controls.forEach((control) => {
      control.textContent = light ? 'DARK' : 'LIGHT';
      control.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
      control.setAttribute('aria-pressed', String(light));
    });
    if (meta) meta.content = light ? '#f5f8f8' : '#071120';
  };
  apply(read() === 'dark' ? 'dark' : 'light');
  controls.forEach((control) => control.addEventListener('click', () => {
    const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    write(theme);
    apply(theme);
  }));

  // Reveal supporting-page sections as they enter view. Content stays visible
  // when motion is reduced or IntersectionObserver is unavailable.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealTargets = [
      ...document.querySelectorAll('.detail-page-content > .section-kicker, .detail-page-content > h1, .detail-page-content > .detail-page-intro, .detail-page-content > .award-highlights, .detail-page-content > .recognition-list, .detail-page-content > .detail-eca, .detail-page-content > .detail-page-note, .detail-page-content > .award-archive-card, .cv-page main > .section')
    ];
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    revealTargets.forEach((target) => {
      target.classList.add('reveal-section');
      revealObserver.observe(target);
    });
  }
})();
