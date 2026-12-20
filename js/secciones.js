/* SkyLux: pasos, formulario y calculadora */
(() => {
  const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  // ---------- Cómo funciona: pestañas ----------
  const tabs = [...document.querySelectorAll('.step')];
  const select = tab => {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      panel.hidden = !on;
      panel.classList.toggle('is-on', on);
    });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (k === undefined) return;
      e.preventDefault();
      const next = tabs[(i + k + tabs.length) % tabs.length];
      select(next); next.focus();
    });
  });

  // ---------- Cómo funciona: cada paso se despliega al bajar ----------
  // Escritorio: el bloque se queda fijo y el scroll recorre los 3 pasos.
  // Móvil: se activa el paso que cruza la mitad de la pantalla.
  const track = document.getElementById('steps-track');
  const list = document.querySelector('.steps-list');
  if (track && list) {
    const items = [...list.children];
    const desktop = window.matchMedia('(min-width: 961px), (min-height: 760px)'); // mismo criterio que el CSS
    let current = 0, ticking = false;
    list.classList.add('scrolly');

    const progress = () => {
      const r = track.getBoundingClientRect();
      const body = track.querySelector('.steps-body');
      if (desktop.matches) {
        const stickyTop = parseFloat(getComputedStyle(body).top) || 0;
        const range = r.height - body.offsetHeight;
        return Math.max(0, Math.min((stickyTop - r.top) / range, 1));
      }
      const l = list.getBoundingClientRect();
      return Math.max(0, Math.min((innerHeight * 0.55 - l.top) / l.height, 1));
    };

    const update = () => {
      ticking = false;
      const p = progress();
      let idx;
      if (desktop.matches) idx = Math.min(items.length - 1, Math.floor(p * items.length));
      else {
        idx = 0;
        items.forEach((li, i) => { if (li.getBoundingClientRect().top < innerHeight * 0.55) idx = i; });
      }
      items.forEach((li, i) => li.classList.toggle('reached', i <= idx));
      if (idx !== current) { current = idx; select(tabs[idx]); }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    update();

    // Al pulsar un paso en escritorio, baja hasta su tramo para que el scroll no lo deshaga.
    tabs.forEach((t, i) => t.addEventListener('click', () => {
      if (!desktop.matches) return;
      const body = track.querySelector('.steps-body');
      const range = track.offsetHeight - body.offsetHeight;
      const stickyTop = parseFloat(getComputedStyle(body).top) || 0;
      const top = track.getBoundingClientRect().top + scrollY - stickyTop;
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      scrollTo({ top: top + range * (i + 0.5) / items.length, behavior: reduce ? 'auto' : 'smooth' });
    }));
  }

  // ---------- Formulario ----------
  // Web de demostración (proyecto académico, empresa ficticia): no envía datos a ningún sitio.
  // Para conectarlo a un servicio real (p. ej. Formspree), pon su URL en ENDPOINT.
  const ENDPOINT = '';
  const form = document.getElementById('lead-form');
  const status = document.getElementById('form-status');
  const say = (msg, kind) => { status.textContent = msg; status.className = 'form-status is-' + kind; };
  if (form) form.addEventListener('submit', async e => {
    e.preventDefault();
    form.classList.add('tried');
    const bad = form.querySelector(':invalid');
    if (bad) {
      say('Revisa los campos marcados: faltan datos o hay alguno mal escrito.', 'error');
      bad.focus();
      return;
    }
    if (!ENDPOINT) {
      say('Esta web es una demostración: SkyLux es una empresa ficticia de un proyecto académico. Tu solicitud no se ha enviado ni guardado.', 'info');
      form.reset();
      form.classList.remove('tried');
      return;
    }
    const btn = form.querySelector('[type="submit"]');
    btn.disabled = true;
    form.setAttribute('aria-busy', 'true');
    say('Enviando…', 'wait');
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (res.ok) {
        say('Solicitud enviada. Te responderemos por email.', 'ok');
        form.reset();
        form.classList.remove('tried');
      } else {
        say('No se ha podido enviar. Inténtalo de nuevo en unos minutos.', 'error');
      }
    } catch {
      say('No hay conexión. Comprueba tu red e inténtalo de nuevo.', 'error');
    } finally {
      btn.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });

  // ---------- Calculadora ----------
  const $ = id => document.getElementById(id);
  const inputs = ['c-mw', 'c-h', 'c-loss', 'c-price'].map($);
  if (!inputs[0]) return;
  const paint = el => {
    const p = (el.value - el.min) / (el.max - el.min) * 100;
    el.style.setProperty('--fill', p + '%');
  };
  const calc = () => {
    const [mw, h, loss, price] = inputs.map(i => +i.value);
    const prod = mw * h;                 // MWh/año
    const lost = prod * loss / 100;      // MWh/año
    const eur = lost * price;            // €/año
    $('o-mw').textContent = mw + ' MW';
    $('o-h').textContent = fmt(h) + ' h';
    $('o-loss').textContent = loss.toLocaleString('es-ES') + ' %';
    $('o-price').textContent = price + ' €/MWh';
    $('r-prod').textContent = fmt(prod) + ' MWh';
    $('r-lost').textContent = fmt(lost) + ' MWh';
    $('r-eur').textContent = fmt(eur);
    $('r-month').textContent = fmt(eur / 12) + ' €';
    inputs.forEach(paint);
  };
  inputs.forEach(i => i.addEventListener('input', calc));
  calc();
})();
