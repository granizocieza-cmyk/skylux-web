/* SkyLux: header y pasada de inspección del hero */
(() => {
  // ---------- Header ----------
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('menu-toggle');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.querySelector('.sr-only').textContent = open ? 'Cerrar menú' : 'Abrir menú';
  });
  nav.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { toggle.click(); toggle.focus(); }
  });

  // ---------- Pasada de inspección ----------
  const view = document.getElementById('scan-view');
  if (!view) return;
  const marks = [...view.querySelectorAll('.mk')];
  const countEl = document.getElementById('count');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DUR = 4800;
  let raf = 0;

  const render = p => { // p: 0–100
    view.style.setProperty('--p', p + '%');
    let n = 0;
    marks.forEach(m => {
      const on = p >= +m.dataset.y;
      m.classList.toggle('on', on);
      if (on) n++;
    });
    countEl.textContent = n;
  };

  const run = () => {
    cancelAnimationFrame(raf);
    if (reduce) { render(100); return; }
    view.classList.add('scanning');
    const t0 = performance.now();
    const ease = t => -(Math.cos(Math.PI * t) - 1) / 2;
    const tick = now => {
      const t = Math.max(0, Math.min((now - t0) / DUR, 1));
      render(ease(t) * 100);
      if (t < 1) raf = requestAnimationFrame(tick);
      else view.classList.remove('scanning');
    };
    raf = requestAnimationFrame(tick);
  };

  render(0);
  document.getElementById('replay').addEventListener('click', run);

  const img = view.querySelector('.scan-thermal');
  const start = () => setTimeout(run, 700);
  if (img.complete) start(); else img.addEventListener('load', start, { once: true });
})();
