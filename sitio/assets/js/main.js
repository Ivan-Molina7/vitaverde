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
  const stem = $('#stem');
  const vine = $('#vine-path');
  const services = $('#servicios');
  const scaleImg = $('.scale-bg img');
  const scaleSec = $('.scale');

  const stemLen = 1; // pathLength="1" en el SVG
  const vineLen = 1;
  stem.style.strokeDasharray = stemLen;
  vine.style.strokeDasharray = vineLen;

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
      stem.style.strokeDashoffset = stemLen * (1 - clamp(pr / 0.82));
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
    stem.style.strokeDashoffset = 0;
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
  update();
})();
