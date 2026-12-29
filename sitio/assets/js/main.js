/* VitaVerde: apariciones, planta que crece, enredadera y detalles vivos */
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  requestAnimationFrame(() => document.body.classList.add('ready'));

  /* Apariciones: una sola vez; al terminar se retiran los delays escalonados */
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add('in');
      if (el.classList.contains('stagger')) setTimeout(() => el.classList.add('done'), 1500);
      revealIO.unobserve(el);
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
  $$('.reveal, .stagger').forEach((el) => revealIO.observe(el));

  /* Elementos vivos: solo animan cuando su sección está en pantalla */
  const liveIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle('live', e.isIntersecting));
  });
  $$('.values, .scale, .grow, .works, .contact').forEach((el) => liveIO.observe(el));
  document.addEventListener('visibilitychange', () => document.body.classList.toggle('paused', document.hidden));

  /* Elementos manejados por el scroll */
  const nav = $('#nav');
  const wa = $('#wa-float');
  const hero = $('.hero');
  const contact = $('#contacto');
  const grow = $('#proceso');
  const steps = $$('.step', grow);
  const meter = $('.grow-meter', grow);
  const video = $('.proceso-video', grow);
  const vine = $('#vine-path');
  const services = $('#servicios');
  const scaleImg = $('.scale-bg img');
  const scaleSec = $('.scale');

  const vineLen = 1;
  vine.style.strokeDasharray = vineLen;

  /* Video de la planta: el tiempo sigue al scroll con suavizado */
  let target = 0, cur = 0, looping = false, ready = false;
  const onReady = () => { ready = true; kick(); };
  if (video.readyState >= 1) ready = true;
  video.addEventListener('loadedmetadata', onReady, { once: true });
  video.addEventListener('error', () => grow.classList.add('no-video'));
  function kick() { if (!looping && ready) { looping = true; requestAnimationFrame(tick); } }
  function tick() {
    cur += (target - cur) * 0.14;
    if (Math.abs(target - cur) < 0.0005) cur = target;
    const t = cur * (video.duration || 0);
    if (Math.abs(video.currentTime - t) > 0.01) video.currentTime = t;
    if (cur !== target) requestAnimationFrame(tick); else looping = false;
  }

  let pinned = false;
  let ticking = false;
  const last = { stage: -1, p: -1, v: -1, nav: null, wa: null, sy: null };

  function stageFor(p) {
    if (p < 0.04) return 0;
    if (p < 0.3) return 1;
    if (p < 0.55) return 2;
    if (p < 0.8) return 3;
    return 4;
  }

  function update() {
    ticking = false;
    const vh = innerHeight;
    const y = scrollY;

    // Barra de navegación y botón flotante
    const scrolled = y > 40;
    if (scrolled !== last.nav) { nav.classList.toggle('scrolled', scrolled); last.nav = scrolled; }
    const cRect = contact.getBoundingClientRect();
    const showWa = y > hero.offsetHeight * 0.7 && cRect.top > vh * 0.85;
    if (showWa !== last.wa) { wa.classList.toggle('show', showWa); last.wa = showWa; }

    if (pinned) return;

    // Proceso que crece
    const g = grow.getBoundingClientRect();
    const p = clamp(-g.top / (g.height - vh));
    const pr = Math.round(p * 1000) / 1000;
    if (pr !== last.p) {
      last.p = pr;
      target = clamp(pr / 0.85);
      kick();
      meter.style.setProperty('--p', pr);
      const st = stageFor(pr);
      if (st !== last.stage) {
        last.stage = st;
        grow.dataset.stage = st;
        steps.forEach((s, i) => s.classList.toggle('on', i + 1 === Math.max(1, st)));
      }
    }

    // Enredadera de servicios
    const s = services.getBoundingClientRect();
    const v = Math.round(clamp((vh * 0.75 - s.top) / s.height) * 1000) / 1000;
    if (v !== last.v) { last.v = v; vine.style.strokeDashoffset = vineLen * (1 - v); }

    // Profundidad suave en la foto de escala
    const sc = scaleSec.getBoundingClientRect();
    if (sc.bottom > 0 && sc.top < vh) {
      const sy = Math.round(((sc.top + sc.height / 2) - vh / 2) * -0.08);
      if (sy !== last.sy) { last.sy = sy; scaleImg.style.transform = `translate3d(0, ${sy}px, 0)`; }
    }
  }

  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });

  /* Movimiento reducido, en vivo y en ambas direcciones */
  function pinToFinalStates() {
    pinned = true;
    root.classList.add('pinned');
    grow.dataset.stage = 4;
    steps.forEach((s) => s.classList.add('on'));
    meter.style.setProperty('--p', 1);
    target = 1; cur = 1; kick(); if (video.duration) video.currentTime = video.duration;
    vine.style.strokeDashoffset = 0;
    scaleImg.style.transform = '';
    $$('.reveal, .stagger').forEach((el) => el.classList.add('in', 'done'));
  }
  function unpin() {
    pinned = false;
    root.classList.remove('pinned');
    steps.forEach((s) => s.classList.remove('on'));
    Object.assign(last, { stage: -1, p: -1, v: -1, sy: null });
    update();
  }
  reduce.addEventListener('change', (e) => (e.matches ? pinToFinalStates() : unpin()));
  if (reduce.matches) pinToFinalStates();
  /* Trabajos: galería a pantalla completa entre las fotos */
  const frames = $$('.works-grid .frame');
  const lb = $('#lightbox');
  if (frames.length && lb && lb.showModal) {
    const lbImg = $('.lb-img', lb), lbCap = $('.lb-cap', lb), lbCount = $('.lb-count', lb);
    const big = (img) => img.getAttribute('src').replace('-800', '-1400');
    let idx = 0, startX = null;
    const show = (i, first) => {
      idx = (i + frames.length) % frames.length;
      const img = $('img', frames[idx]);
      const apply = () => {
        lbImg.src = big(img); lbImg.alt = img.alt; lbCap.textContent = img.alt;
        lbCount.textContent = (idx + 1) + ' / ' + frames.length;
        lbImg.classList.remove('swap');
        [1, -1].forEach((d) => { new Image().src = big($('img', frames[(idx + d + frames.length) % frames.length])); });
      };
      if (first || reduce.matches) apply(); else { lbImg.classList.add('swap'); setTimeout(apply, 200); }
    };
    const open = (i) => { show(i, true); lb.showModal(); root.classList.add('lb-open'); };
    frames.forEach((f, i) => {
      const img = $('img', f);
      f.tabIndex = 0; f.setAttribute('role', 'button'); f.setAttribute('aria-label', 'Ampliar foto: ' + img.alt);
      f.addEventListener('click', () => open(i));
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); } });
    });
    $('.lb-prev', lb).addEventListener('click', () => show(idx - 1));
    $('.lb-next', lb).addEventListener('click', () => show(idx + 1));
    $('.lb-close', lb).addEventListener('click', () => lb.close());
    lb.addEventListener('close', () => root.classList.remove('lb-open'));
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
    lb.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
    lb.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX; startX = null;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
    });
  }

  /* Contacto: la luz del fondo sigue al mouse, con suavizado */
  const card = $('.contact-card');
  if (card && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let tx = 0, ty = 0, cx = 0, cy = 0, running = false;
    const step = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      card.style.setProperty('--gx', cx.toFixed(1) + 'px');
      card.style.setProperty('--gy', cy.toFixed(1) + 'px');
      if (Math.abs(tx - cx) > 0.3 || Math.abs(ty - cy) > 0.3) requestAnimationFrame(step); else running = false;
    };
    const go = () => { if (!running && !reduce.matches) { running = true; requestAnimationFrame(step); } };
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      // La luz nace arriba a la derecha (85% del ancho, 0% del alto) y se acerca al mouse
      tx = (e.clientX - r.left - r.width * 0.85) * 0.8;
      ty = (e.clientY - r.top) * 0.8;
      go();
    });
    card.addEventListener('pointerleave', () => { tx = 0; ty = 0; go(); });
  }

  update();
})();
