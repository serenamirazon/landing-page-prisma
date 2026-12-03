(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const datos = window.PRISMA || { documentos: [] };

  /* Documentación y audiovisual */
  const lista = $('[data-documentos]');
  datos.documentos.forEach(d => {
    const li = document.createElement('li');
    if (d.url) {
      const a = Object.assign(document.createElement('a'), { href: d.url, textContent: d.nombre, target: '_blank', rel: 'noopener' });
      li.append(a);
    } else {
      li.append(d.nombre + ' ');
      li.append(Object.assign(document.createElement('span'), { className: 'pendiente', textContent: '(enlace pendiente)' }));
    }
    lista.append(li);
  });
  if (datos.audiovisual) {
    const marco = $('[data-audiovisual]');
    const poster = $('img', marco).currentSrc || $('img', marco).src;
    const v = Object.assign(document.createElement('video'), { src: datos.audiovisual, controls: true, preload: 'metadata', playsInline: true, poster });
    v.setAttribute('aria-label', 'Audiovisual de PRISMA');
    marco.replaceChildren(v);
    $('.av-texto p').hidden = true;
  }

  /* Ejes: una misma escena, seis recortes */
  const lente = $('[data-lente]');
  const tabs = $$('[role=tab]', lente);
  const nitida = $('.nitida', lente);
  const [tinte, borde] = [$('.tinte', lente), $('.borde', lente)];
  function elegir(tab, foco) {
    tabs.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    $$('.eje-panel', lente).forEach(p => p.classList.toggle('activo', p.id === 'eje-' + tab.dataset.eje));
    const pts = tab.dataset.zona.split(';').map(p => p.split(',').map(Number));
    nitida.style.clipPath = 'polygon(' + pts.map(([x, y]) => `${x}% ${y}%`).join(',') + ')';
    const svg = pts.map(([x, y]) => `${x},${y * .75}`).join(' ');
    tinte.setAttribute('points', svg); borde.setAttribute('points', svg);
    lente.style.setProperty('--c', `var(--${tab.dataset.eje})`);
    if (foco) tab.focus();
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => elegir(t));
    t.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') elegir(t); });
    t.addEventListener('keydown', e => {
      const paso = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!paso) return;
      e.preventDefault(); e.stopPropagation();
      elegir(tabs[(i + paso + tabs.length) % tabs.length], true);
    });
  });
  elegir(tabs[0]);

  /* Anatomía del tótem */
  $$('[data-anatomia] button').forEach(b => {
    const activar = () => {
      $$('[data-anatomia] button').forEach(o => o.setAttribute('aria-pressed', o === b));
      $$('[data-z]').forEach(z => z.classList.toggle('on', z.dataset.z === b.dataset.p));
    };
    b.addEventListener('click', activar);
    b.addEventListener('pointerenter', activar);
    b.addEventListener('focus', activar);
  });

  /* Recorrido: la escena acompaña al paso que se está leyendo */
  const pasos = $$('.rec-pasos li');
  const fotos = $$('.rec-foto');
  const obsPaso = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const i = pasos.indexOf(e.target);
    fotos.forEach((f, n) => { f.classList.toggle('activa', n === i); f.classList.toggle('vista', n < i); });
    pasos.forEach((p, n) => p.classList.toggle('actual', n === i));
  }), { rootMargin: '-48% 0px -48% 0px' });
  pasos.forEach(p => obsPaso.observe(p));
  pasos[0].classList.add('actual');

  /* Apertura: el triángulo parte del centro de la pantalla. No bloquea el desplazamiento */
  const hero = $('.hero');
  if (hero.classList.contains('intro')) {
    const marca = $('.marca', hero);
    const r = marca.getBoundingClientRect(); /* ya está corrida por --baja = 0 */
    hero.style.setProperty('--baja', (hero.offsetHeight / 2 - (r.top - hero.getBoundingClientRect().top + r.height / 2)) + 'px');
    const empezar = () => requestAnimationFrame(() => hero.classList.add('anima'));
    const img = $('.g-a', marca);
    Promise.all([img.decode().catch(() => {}), document.fonts.ready]).then(empezar);
    $('.hero-dato', hero).addEventListener('animationend', () => hero.classList.remove('intro', 'anima'), { once: true });
  }

  /* Oportunidad: la refracción se abre a medida que se lee */
  const giros = $$('.giros li');
  function refractar() {
    giros.forEach(li => {
      const r = li.getBoundingClientRect();
      const p = quieto.matches ? 1 : Math.min(1, Math.max(0, (innerHeight * .95 - r.top) / (innerHeight * .5)));
      li.style.setProperty('--p', p.toFixed(3));
    });
  }

  /* Dispersión ligada al desplazamiento, sin retenerlo */
  const disp = $('[data-dispersion]');
  const haces = $$('.haz', disp);
  function dispersar() {
    const r = disp.getBoundingClientRect();
    const p = quieto.matches ? 1 : Math.min(1, Math.max(0, (innerHeight * .92 - r.top) / (innerHeight * .62)));
    haces.forEach((h, i) => h.style.setProperty('--p', Math.min(1, Math.max(0, p * 1.7 - i * .13)).toFixed(3)));
  }

  /* En pantallas angostas el diagrama se encuadra desde el prisma */
  const angosta = matchMedia('(max-width: 860px)');
  const encuadrar = () => $('svg', disp).setAttribute('viewBox', angosta.matches ? '500 0 1340 620' : '0 0 1700 620');
  angosta.addEventListener('change', encuadrar);
  encuadrar();

  /* Navegación */
  const nav = $('.nav');
  const enlaces = $$('.nav ol a');
  const secciones = $$('.salto');
  const avance = $('.nav-avance');
  const paradas = $$('.salto, .parada');
  let pendiente = false;
  function alDesplazar() {
    pendiente = false;
    nav.classList.toggle('visible', scrollY > innerHeight * .6);
    let actual = secciones[0];
    secciones.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) actual = s; });
    enlaces.forEach(a => {
      const on = a.hash === '#' + actual.id;
      if (!on) return a.removeAttribute('aria-current');
      if (!a.hasAttribute('aria-current')) {
        const ol = a.closest('ol');
        ol.scrollLeft += a.getBoundingClientRect().left - ol.getBoundingClientRect().left - ol.clientWidth / 2 + a.offsetWidth / 2;
      }
      a.setAttribute('aria-current', 'true');
    });
    avance.style.transform = `scaleX(${scrollY / Math.max(1, document.body.scrollHeight - innerHeight)})`;
    dispersar();
    refractar();
  }
  addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(alDesplazar); } }, { passive: true });
  addEventListener('resize', alDesplazar);
  alDesplazar();

  /* Presentación oral: flechas izquierda y derecha saltan entre secciones */
  addEventListener('keydown', e => {
    if ((e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') || e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.target.closest('video, input, textarea, [role=tablist], .desliza')) return;
    const tops = paradas.map(s => s.getBoundingClientRect().top);
    let i;
    if (e.key === 'ArrowRight') i = tops.findIndex(t => t > 80);
    else i = tops.map(t => t < -80).lastIndexOf(true);
    if (i < 0) return;
    e.preventDefault();
    paradas[i].scrollIntoView({ behavior: quieto.matches ? 'auto' : 'smooth' });
  });
})();
