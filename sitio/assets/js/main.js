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
  $$('.hero, .values, .scale, .grow, .works, .contact').forEach((el) => liveIO.observe(el));
  document.addEventListener('visibilitychange', () => document.body.classList.toggle('paused', document.hidden));

  /* Elementos manejados por el scroll */
  const nav = $('#nav');
  const navToggle = $('.nav-toggle');
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', open);
    navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  };
  navToggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $$('.nav-links a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', (e) => { if (!nav.contains(e.target)) setMenu(false); });
  matchMedia('(min-width: 860px)').addEventListener('change', () => setMenu(false));
  const topbar = $('.topbar');
  const wa = $('#wa-float');
  const hero = $('.hero');
  const contact = $('#contacto');
  const grow = $('#proceso');
  const steps = $$('.step', grow);
  const meter = $('.grow-meter', grow);
  const growVideo = $('.proceso-video', grow);
  const scaleImg = $('.scale-bg img');
  const scaleSec = $('.scale');

  /* Enredadera de servicios: tallo ondulado con hojas que brotan a medida que crece */
  const services = $('#servicios');
  const vineBox = $('.vine', services);
  const NS = 'http://www.w3.org/2000/svg';
  let vinePath = null, vineNodes = [], vineLeaves = [], vineH = 0;
  function buildVine() {
    const H = Math.round(vineBox.clientHeight), W = Math.round(vineBox.clientWidth);
    if (!H || Math.abs(H - vineH) < 3 && vinePath) return;
    vineH = H;
    const cx = W / 2, amp = Math.min(10, W / 4), seg = 150;
    let d = `M${cx} 0`, y = 0, dir = 1, lf = '';
    vineLeaves = [];
    while (y < H) {
      const y2 = Math.min(H, y + seg), m = (y + y2) / 2;
      d += ` C${cx + amp * dir} ${y + (y2 - y) * 0.3} ${cx - amp * dir} ${y + (y2 - y) * 0.7} ${cx} ${y2}`;
      // dos hojas por tramo, una a cada lado
      [[y + (y2 - y) * 0.28, 1], [y + (y2 - y) * 0.72, -1]].forEach(([ly, side], k) => {
        const x = cx + amp * dir * (k ? -0.45 : 0.45);
        const rot = (side > 0 ? -38 : 218) + (((Math.round(ly) * 11) % 9) - 4) * 2; // hacia la derecha o hacia la izquierda, apuntando arriba
        const sz = 0.75 + ((Math.round(ly) * 7) % 5) / 14;
        lf += `<g class="lf" data-t="${(ly / H).toFixed(4)}" transform="translate(${x.toFixed(1)} ${ly.toFixed(1)}) rotate(${rot}) scale(${sz.toFixed(2)})"><path d="M0 0C4-6 14-9 25-1C15 5 6 5 0 0Z"/><path class="vn" d="M1 0C8-1 16-1 23-1M8 -1.2L12 -4.6M8 -.6L12 3M15 -1.1L18 -3.4M15 -.8L18 1.6"/></g>`;
      });
      y = y2; dir = -dir;
    }
    vineBox.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path class="stem-v" pathLength="1" d="${d}" style="stroke-dasharray:1"/>${lf}</svg>`;
    vinePath = $('.stem-v', vineBox);
    // un nodo en el tallo por cada servicio: marca dónde vas
    const top0 = vineBox.getBoundingClientRect().top, tot = vinePath.getTotalLength();
    vineNodes = $$('.service .num', services).map((n) => {
      const ny = n.getBoundingClientRect().top - top0 + 6;
      let best = 0, bd = 1e9;
      for (let i = 0; i <= 300; i++) { const q = vinePath.getPointAtLength(tot * i / 300); const dd = Math.abs(q.y - ny); if (dd < bd) { bd = dd; best = q; } }
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('class', 'node'); c.setAttribute('r', 5); c.setAttribute('cx', best.x); c.setAttribute('cy', best.y);
      vineBox.firstChild.appendChild(c);
      return { el: c, t: ny / H };
    });
    vineLeaves = $$('.lf', vineBox).map((el) => ({ el, t: +el.dataset.t }));
    last.v = -1;
  }
  function setVine(v) {
    if (!vinePath) return;
    vinePath.style.strokeDashoffset = 1 - v;
    vineLeaves.forEach((l) => l.el.classList.toggle('on', l.t <= v));
    vineNodes.forEach((n) => n.el.classList.toggle('on', n.t <= v));
  }

  /* Video de la planta: el tiempo sigue al scroll con suavizado */
  let gTarget = 0, gCur = 0, gLooping = false, gReady = false;
  const gOnReady = () => { gReady = true; gKick(); };
  growVideo.addEventListener('error', () => grow.classList.add('no-video'));
  // iPhone: con solo los metadatos el video no muestra cuadros al moverlo. Se baja entero como blob (2 MB) al acercarse la sección y recién entonces se mueve.
  let gLoading = false;
  function gLoad() {
    if (gLoading) return;
    gLoading = true;
    const src = growVideo.getAttribute('src');
    const fail = () => grow.classList.add('no-video');
    fetch(src).then((r) => (r.ok ? r.blob() : Promise.reject())).then((blob) => {
      const b = new Blob([blob], { type: 'video/mp4' });
      growVideo.addEventListener('loadeddata', gOnReady, { once: true });
      growVideo.src = URL.createObjectURL(b);
      growVideo.load();
    }).catch(fail);
    setTimeout(() => { if (!gReady) fail(); }, 12000);
  }
  // iPhone: un salto a la vez; si se piden varios, solo cuenta el último (igual que el hero en escritorio)
  let gBusy = false, gPending = null, gBusyTimer = 0;
  function gSeek(t) {
    if (gBusy) { gPending = t; return; }
    gBusy = true;
    clearTimeout(gBusyTimer);
    gBusyTimer = setTimeout(gDone, 500);   // si el navegador no avisa, no se queda trabado
    growVideo.currentTime = t;
  }
  function gDone() {
    gBusy = false; clearTimeout(gBusyTimer);
    if (gPending !== null) { const t = gPending; gPending = null; gSeek(t); }
  }
  growVideo.addEventListener('seeked', gDone);
  function gKick() { if (!gLooping && gReady) { gLooping = true; requestAnimationFrame(gTick); } }
  function gTick() {
    gCur += (gTarget - gCur) * 0.14;
    if (Math.abs(gTarget - gCur) < 0.0005) gCur = gTarget;
    const t = gCur * (growVideo.duration || 0);
    if (Math.abs(growVideo.currentTime - t) > 0.01) gSeek(t);
    if (gCur !== gTarget) requestAnimationFrame(gTick); else gLooping = false;
  }

  let pinned = false;
  let ticking = false;
  const last = { stage: -1, p: -1, v: -1, w: -1, nav: null, bar: null, wa: null, sy: null };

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
    const scrolled = y > 28;
    if (scrolled !== last.nav) { nav.classList.toggle('scrolled', scrolled); last.nav = scrolled; }
    // Franja de horarios en PC: aparece cuando el hero ya pasó por completo
    const barOn = y >= hero.offsetHeight - 40;
    if (barOn !== last.bar) { topbar.classList.toggle('show', barOn); nav.classList.toggle('with-bar', barOn); last.bar = barOn; }
    const cRect = contact.getBoundingClientRect();
    const showWa = y > hero.offsetHeight * 0.7 && cRect.top > vh * 0.85;
    if (showWa !== last.wa) { wa.classList.toggle('show', showWa); last.wa = showWa; }

    // Hero en celular: la foto se revela sobre el boceto con el scroll
    if (root.classList.contains('wipe')) {
      const w = Math.round(clamp((heroProgress() - 0.06) / 0.9) * 1000) / 1000;
      if (w !== last.w) { last.w = w; stage.style.setProperty('--wipe', w); }
    }

    if (pinned) return;

    // Proceso que crece
    const g = grow.getBoundingClientRect();
    if (g.top < vh * 2.5) gLoad();
    const p = clamp(-g.top / (g.height - vh));
    const pr = Math.round(p * 1000) / 1000;
    if (pr !== last.p) {
      last.p = pr;
      gTarget = clamp(pr / 0.85);
      gKick();
      meter.style.setProperty('--p', pr);
      const st = stageFor(pr);
      if (st !== last.stage) {
        last.stage = st;
        grow.dataset.stage = st;
        steps.forEach((s, i) => s.classList.toggle('on', i + 1 === Math.max(1, st)));
      }
    }

    // Enredadera de servicios: empieza a crecer apenas la sección entra en pantalla
    buildVine();
    const s = services.getBoundingClientRect();
    const v = Math.round(clamp((vh * 0.95 - s.top) / (s.height + vh * 0.2)) * 400) / 400;
    if (v !== last.v) { last.v = v; setVine(v); }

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
    gTarget = 1; gCur = 1; gKick(); if (growVideo.duration) growVideo.currentTime = growVideo.duration;
    buildVine(); setVine(1);
    scaleImg.style.transform = '';
    $$('.reveal, .stagger').forEach((el) => el.classList.add('in', 'done'));
  }
  function unpin() {
    pinned = false;
    root.classList.remove('pinned');
    steps.forEach((s) => s.classList.remove('on'));
    Object.assign(last, { stage: -1, p: -1, v: -1, w: -1, sy: null });
    update();
  }
  reduce.addEventListener('change', (e) => (e.matches ? pinToFinalStates() : unpin()));
  /* ---------- HERO: el video avanza con el scroll ---------- */
  const VIDEO_URL = 'assets/hero-scrub.mp4';
  const VIDEO_BYTES = 7611663;        // peso real, por si el servidor no manda Content-Length
  const POSTER_URL = 'assets/hero-poster.jpg';
  const stage = $('.hero-stage');
  const video = $('#hero-video');
  const poster = $('#hero-poster');
  const ring = $('.ring');
  const GATES = window.HERO_GATES || [];   // las mismas 5 condiciones que el CSS
  const MQLS = GATES.map((q) => matchMedia(q));

  let scrubOn = false, inited = false, started = false;
  let target = 0, shown = 0, rafId = null, lastTick = 0, heroOnScreen = true;
  let seekBusy = false, pendingTime = null;

  function heroProgress() {
    const r = hero.getBoundingClientRect();
    const max = hero.offsetHeight - innerHeight;
    return max > 0 ? clamp(-r.top / max) : 0;
  }

  function requestSeek(t) {
    if (!video.duration) return;
    if (seekBusy) { pendingTime = t; return; }   // junta los saltos: solo el más nuevo
    seekBusy = true;
    video.currentTime = t;
  }
  video.addEventListener('seeked', () => {
    seekBusy = false;
    if (pendingTime !== null) { const t = pendingTime; pendingTime = null; requestSeek(t); }
  });
  video.addEventListener('error', () => { seekBusy = false; pendingTime = null; });

  function tick(now) {
    const dt = Math.min(100, now - (lastTick || now));
    lastTick = now;
    shown += (target - shown) * (1 - Math.pow(1 - 0.16, dt / 16.667));
    if (Math.abs(target - shown) < 0.0005) { shown = target; rafId = null; lastTick = 0; }
    else rafId = requestAnimationFrame(tick);
    requestSeek(shown * video.duration);
  }

  function heroOnScroll() {
    target = heroProgress();
    if (rafId === null && heroOnScreen) rafId = requestAnimationFrame(tick);
  }

  new IntersectionObserver((entries) => {
    heroOnScreen = entries[0].isIntersecting;
    if (heroOnScreen && scrubOn) heroOnScroll();
  }).observe(hero);

  function failVideo() { stage.classList.add('video-failed'); }

  async function loadHeroBlob() {
    const ctrl = new AbortController();
    let watchdog = setTimeout(() => ctrl.abort(), 20000);
    const res = await fetch(VIDEO_URL, { priority: 'low', signal: ctrl.signal });
    if (!res.ok) throw new Error('video ' + res.status);
    const total = Number(res.headers.get('Content-Length')) || VIDEO_BYTES;
    const reader = res.body.getReader();
    const chunks = [];
    let got = 0, lastRing = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      clearTimeout(watchdog);
      watchdog = setTimeout(() => ctrl.abort(), 20000);
      chunks.push(value);
      got += value.length;
      const frac = Math.min(1, got / total);
      const now = performance.now();
      if (now - lastRing > 100 || frac === 1) { lastRing = now; ring.style.setProperty('--ld', Math.round(126 * (1 - frac))); }
    }
    clearTimeout(watchdog);
    ring.style.setProperty('--ld', 0);
    video.src = URL.createObjectURL(new Blob(chunks, { type: 'video/mp4' }));
    video.load();
    video.addEventListener('canplay', () => {
      target = heroProgress(); shown = target;
      requestSeek(shown * video.duration);
      stage.classList.add('video-ready');
    }, { once: true });
  }

  function startBlobFetch() {
    if (started) return;
    started = true;
    loadHeroBlob().catch(failVideo);
  }

  function initHeroOnce() {
    if (inited) return;
    inited = true;
    // El póster va primero; el video solo se pide después (o si el póster falla).
    poster.onload = startBlobFetch;
    poster.onerror = startBlobFetch;
    poster.src = POSTER_URL;
    setTimeout(startBlobFetch, 4000);
  }

  function enableScrub() {
    if (scrubOn) return;
    scrubOn = true;
    initHeroOnce();
    addEventListener('scroll', heroOnScroll, { passive: true });
    addEventListener('resize', heroOnScroll, { passive: true });
    target = heroProgress(); shown = target;
    if (video.duration) requestSeek(shown * video.duration);
    heroOnScroll();
  }
  function disableScrub() {
    if (!scrubOn) return;
    scrubOn = false;
    removeEventListener('scroll', heroOnScroll);
    removeEventListener('resize', heroOnScroll);
    if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; lastTick = 0; }
  }
  function applyHeroMode() {
    const gated = MQLS.some((m) => m.matches);
    root.classList.toggle('scrub', !gated);      // el CSS se re-evalúa solo; esto cubre el JS
    root.classList.toggle('wipe', gated && !reduce.matches);   // celular: revelado boceto a foto con dos imágenes
    if (gated) disableScrub(); else enableScrub();
    update();
  }
  MQLS.forEach((m) => m.addEventListener('change', applyHeroMode));
  applyHeroMode();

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
  clearTimeout(window.__vvBoot); // main.js terminó bien: se cancela el respaldo
})();
