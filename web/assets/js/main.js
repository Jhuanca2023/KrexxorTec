/* KREXXOR TECH — núcleo compartido: idioma, navegación, footer, movimiento.
   Sin dependencias. Respeta prefers-reduced-motion. */
(() => {
const KX = window.KX;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const L = (es, en) => ({ es, en });
KX.L = L;

/* ---------- Idioma ---------- */
const qsLang = new URLSearchParams(location.search).get('lang');
KX.lang = qsLang || localStorage.getItem('kx-lang') || 'es';
KX.t = o => (o && typeof o === 'object' && !Array.isArray(o)) ? (o[KX.lang] ?? o.es) : o;
const langCbs = [];
KX.onLang = fn => { langCbs.push(fn); fn(); };

/* ---------- Utilidades de marca / medios ---------- */
KX.kmark = (m = 'currentColor', a = '#FF2E54') => `<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="16" y="6" width="34" height="108" rx="13" fill="${m}"/><path d="M44 60H62C77 60 87 68 93 80L104 102C107 108 103 114 96 114H77C72 114 69 112 67 108L57 87C55 82 51 80 46 80H44Z" fill="${m}"/><circle cx="84" cy="40" r="19" fill="${a}"/></svg>`;
const MG_FULL = ['equipo-plan','emprendedora-paquetes','tienda-pedidos','ecommerce-tablet','podcast','soporte','dev-mujer','uiux','contrato','latino-equipo','c-agro-hd','c-salud-hd','c-retail-hd'];
KX.img = (id, w = 1400) => id.startsWith('mg:') ? `assets/img/mg/${id.slice(3)}${MG_FULL.includes(id.slice(3)) && w <= 800 ? '-sm' : ''}.jpg` : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72`;
KX.arr = '<i class="arr" aria-hidden="true"></i>';
KX.svc = slug => KX.services.find(s => s.slug === slug);
KX.company = [['sobre-nosotros', L('Sobre nosotros', 'About us')], ['mision', L('Nuestra misión', 'Our mission')], ['vision', L('Nuestra visión', 'Our vision')], ['valores', L('Nuestros valores', 'Our values')], ['metodologia', L('Nuestra metodología', 'Our methodology')], ['equipo', L('Nuestro equipo', 'Our team')]];
KX.socials = [['Facebook', 'https://facebook.com/'], ['Instagram', 'https://instagram.com/'], ['LinkedIn', 'https://linkedin.com/'], ['TikTok', 'https://tiktok.com/']];

/* ---------- Header ---------- */
function headerHTML() {
  const t = KX.t, cur = document.body.dataset.page;
  const svc = KX.services, half = Math.ceil(svc.length / 2);
  const sItem = s => `<a href="servicio.html?s=${s.slug}">${t(s.name)}</a>`;
  const solItem = s => `<a href="soluciones.html#${s.slug}">${t(s.name)}</a>`;
  return `<a class="skip" href="#main">${t(L('Saltar al contenido', 'Skip to content'))}</a>
  <div class="wrap hdr-in">
    <a class="logo" href="index.html" aria-label="KREXXOR TECH — ${t(L('Inicio', 'Home'))}">${KX.kmark('currentColor')}<span>krexxor<small>TECH SOLUTIONS</small></span></a>
    <nav aria-label="${t(L('Principal', 'Main'))}" style="margin-left:auto"><ul class="nav">
      <li><a class="nav-a ${cur === 'home' ? 'current' : ''}" href="index.html" ${cur === 'home' ? 'aria-current="page"' : ''}>${t(L('Inicio', 'Home'))}</a></li>
      <li class="has-drop"><button class="nav-a ${cur === 'services' ? 'current' : ''}" aria-expanded="false" aria-controls="d-svc">${t(L('Servicios', 'Services'))}<i class="chev"></i></button>
        <div class="drop" id="d-svc">
          <div class="drop-col"><h6>${t(L('Construimos', 'We build'))}</h6>${svc.slice(0, half).map(sItem).join('')}</div>
          <div class="drop-col"><h6>${t(L('Diseñamos y operamos', 'We design & run'))}</h6>${svc.slice(half).map(sItem).join('')}<a href="servicios.html" style="color:var(--coral)">${t(L('Todos los servicios', 'All services'))} ${KX.arr}</a></div>
          <a class="drop-feat" href="servicios.html"><img src="${KX.img('mg:p-postits', 800)}" alt="" loading="lazy"><span class="label" style="color:#fff">${t(L('Un solo equipo', 'One team'))}</span><b>${t(L('Del diseño a la nube, con soporte continuo desde Trujillo.', 'From design to cloud, with ongoing support from Trujillo.'))}</b><span class="ulink">${t(L('Conoce cómo trabajamos', 'See how we work'))} ${KX.arr}</span></a>
        </div></li>
      <li class="has-drop"><button class="nav-a ${cur === 'solutions' ? 'current' : ''}" aria-expanded="false" aria-controls="d-sol">${t(L('Soluciones', 'Solutions'))}<i class="chev"></i></button>
        <div class="drop" id="d-sol">
          <div class="drop-col"><h6>${t(L('Para tu operación', 'For your operation'))}</h6>${KX.solutions.slice(0, 3).map(solItem).join('')}</div>
          <div class="drop-col"><h6>${t(L('Para crecer', 'To grow'))}</h6>${KX.solutions.slice(3).map(solItem).join('')}<a href="soluciones.html" style="color:var(--coral)">${t(L('Ver soluciones', 'See solutions'))} ${KX.arr}</a></div>
          <a class="drop-feat" href="contacto.html?tipo=diagnostico"><img src="${KX.img('mg:soporte', 800)}" alt="" loading="lazy"><span class="label" style="color:#fff">${t(L('Sin costo', 'Free'))}</span><b>${t(L('Diagnóstico digital de 30 minutos con un especialista.', '30-minute digital assessment with a specialist.'))}</b><span class="ulink">${t(L('Agendar diagnóstico', 'Book assessment'))} ${KX.arr}</span></a>
        </div></li>
      <li><a class="nav-a ${cur === 'cases' ? 'current' : ''}" href="casos.html">${t(L('Casos de éxito', 'Case studies'))}</a></li>
      <li class="has-drop"><button class="nav-a ${cur === 'company' ? 'current' : ''}" aria-expanded="false" aria-controls="d-co">${t(L('Compañía', 'Company'))}<i class="chev"></i></button>
        <div class="drop" id="d-co">
          <div class="drop-col"><h6>${t(L('Quiénes somos', 'Who we are'))}</h6>${KX.company.slice(0, 3).map(([k, n]) => `<a href="compania.html#${k}">${t(n)}</a>`).join('')}</div>
          <div class="drop-col"><h6>${t(L('Cómo trabajamos', 'How we work'))}</h6>${KX.company.slice(3).map(([k, n]) => `<a href="compania.html#${k}">${t(n)}</a>`).join('')}<a href="compania.html" style="color:var(--coral)">${t(L('Conoce la compañía', 'Meet the company'))} ${KX.arr}</a></div>
          <a class="drop-feat" href="compania.html#equipo"><img src="${KX.img('mg:p-manos', 800)}" alt="" loading="lazy"><span class="label" style="color:#fff">${t(L('Desde Trujillo', 'From Trujillo'))}</span><b>${t(L('Un equipo joven que convierte ideas en software útil.', 'A young team turning ideas into useful software.'))}</b><span class="ulink">${t(L('Conoce al equipo', 'Meet the team'))} ${KX.arr}</span></a>
        </div></li>
    </ul></nav>
    <div class="hdr-end">
      <div class="lang" role="group" aria-label="${t(L('Idioma', 'Language'))}"><button data-lang="es" aria-pressed="${KX.lang === 'es'}">ES</button><span>/</span><button data-lang="en" aria-pressed="${KX.lang === 'en'}">EN</button></div>
      <a class="btn btn-sm" href="contacto.html">${t(L('Contacto', 'Contact'))} ${KX.arr}</a>
      <button class="burger" aria-label="${t(L('Menú', 'Menu'))}" aria-expanded="false" aria-controls="mnav"><i></i><i></i></button>
    </div>
  </div>`;
}
function mnavHTML() {
  const t = KX.t, c = KX.contact;
  const sub = (id, links) => `<div class="m-sub" id="${id}"><div>${links}</div></div>`;
  return `<a class="m-top" href="index.html">${t(L('Inicio', 'Home'))}</a>
  <button class="m-top" aria-expanded="false" aria-controls="ms-svc">${t(L('Servicios', 'Services'))}<i class="pm"></i></button>
  ${sub('ms-svc', KX.services.map(s => `<a href="servicio.html?s=${s.slug}">${t(s.name)}</a>`).join('') + `<a href="servicios.html" style="color:var(--coral)">${t(L('Todos los servicios', 'All services'))}</a>`)}
  <button class="m-top" aria-expanded="false" aria-controls="ms-sol">${t(L('Soluciones', 'Solutions'))}<i class="pm"></i></button>
  ${sub('ms-sol', KX.solutions.map(s => `<a href="soluciones.html#${s.slug}">${t(s.name)}</a>`).join(''))}
  <a class="m-top" href="casos.html">${t(L('Casos de éxito', 'Case studies'))}</a>
  <button class="m-top" aria-expanded="false" aria-controls="ms-co">${t(L('Compañía', 'Company'))}<i class="pm"></i></button>
  ${sub('ms-co', KX.company.map(([k, n]) => `<a href="compania.html#${k}">${t(n)}</a>`).join(''))}
  <div class="m-foot">
    <a class="btn" href="contacto.html">${t(L('Cotizar mi proyecto', 'Get a quote'))} ${KX.arr}</a>
    <div class="row"><div class="lang"><button data-lang="es" aria-pressed="${KX.lang === 'es'}">ES</button><span>/</span><button data-lang="en" aria-pressed="${KX.lang === 'en'}">EN</button></div><a href="https://wa.me/${c.wa}">WhatsApp ${c.phone}</a></div>
  </div>`;
}
function footerHTML() {
  const t = KX.t, c = KX.contact, li = (h, n) => `<li><a href="${h}">${n}</a></li>`;
  return `<div class="wrap">
    <div class="ftr-top">
      <p>${t(L('¿Tienes un proyecto en mente?', 'Have a project in mind?'))} <span>${t(L('Calcula un presupuesto referencial en minutos.', 'Get a reference budget in minutes.'))}</span></p>
      <div class="ftr-cta-row"><a class="btn btn-sm" href="cotizador.html">${t(L('Cotizador inteligente', 'Smart quote'))} ${KX.arr}</a><a class="btn btn-sm btn-line" href="contacto.html">${t(L('Hablemos', "Let's talk"))}</a></div>
    </div>
    <div class="ftr-g">
      <div class="ftr-brand"><a class="logo" href="index.html" aria-label="KREXXOR TECH">${KX.kmark('#FCEAD5')}<span>krexxor<small>TECH SOLUTIONS</small></span></a>
        <p class="about">${t(L('Agencia de desarrollo de software e innovación digital en Trujillo, Perú. Diseñamos, construimos y damos soporte a productos digitales para empresas.', 'Software development and digital innovation agency in Trujillo, Peru. We design, build and support digital products for companies.'))}</p>
        <ul class="ftr-soc">${KX.socials.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join('')}</ul></div>
      <div><h5>${t(L('Navegación', 'Navigation'))}</h5><ul>${li('index.html', t(L('Inicio', 'Home')))}${li('servicios.html', t(L('Servicios', 'Services')))}${li('soluciones.html', t(L('Soluciones', 'Solutions')))}${li('casos.html', t(L('Casos de éxito', 'Case studies')))}${li('contacto.html', t(L('Contacto', 'Contact')))}<li><a href="cotizador.html" class="ftr-hl">${t(L('Cotizador inteligente', 'Smart quote'))}</a></li></ul></div>
      <div><h5>${t(L('Servicios', 'Services'))}</h5><ul>${KX.services.slice(0, 6).map(s => li('servicio.html?s=' + s.slug, t(s.name))).join('')}</ul></div>
      <div><h5>${t(L('Compañía', 'Company'))}</h5><ul>${KX.company.map(([k, n]) => li('compania.html#' + k, t(n))).join('')}</ul></div>
      <div><h5>${t(L('Contacto', 'Contact'))}</h5><ul class="ftr-contact"><li><a href="https://wa.me/${c.wa}" target="_blank" rel="noopener">${c.phone}</a></li><li><a href="mailto:${c.email}">${c.email}</a></li><li><span>${c.city}</span></li><li><span>${t(L('Lun–Vie 9:00–18:00', 'Mon–Fri 9am–6pm'))}</span></li></ul></div>
    </div>
    <div class="ftr-bot"><span>© ${new Date().getFullYear()} KREXXOR TECH · ${t(L('Todos los derechos reservados', 'All rights reserved'))}</span>
      <nav class="ftr-legal" aria-label="Legal"><a href="terminos.html">${t(L('Términos y condiciones', 'Terms and conditions'))}</a><a href="privacidad.html">${t(L('Política de privacidad', 'Privacy policy'))}</a>
      <span class="lang" role="group" aria-label="${t(L('Idioma', 'Language'))}"><button data-lang="es" aria-pressed="${KX.lang === 'es'}">ES</button><span>/</span><button data-lang="en" aria-pressed="${KX.lang === 'en'}">EN</button></span></nav></div>
  </div>`;
}

/* ---------- Montaje ---------- */
const hdr = document.createElement('header');
hdr.className = 'hdr' + (document.body.dataset.hdr === 'over' ? ' over' : '');
const mnav = document.createElement('nav'); mnav.className = 'mnav'; mnav.id = 'mnav'; mnav.setAttribute('aria-label', 'Menu');
const ftr = document.createElement('footer'); ftr.className = 'ftr';
const scrim = document.createElement('div'); scrim.className = 'scrim';
const pt = document.createElement('div'); pt.className = 'pt'; pt.setAttribute('aria-hidden', 'true');
document.body.prepend(mnav); document.body.prepend(hdr); document.body.append(ftr, scrim, pt);

function closeDrops() { $$('.has-drop', hdr).forEach(li => { li.classList.remove('open'); $('button', li).setAttribute('aria-expanded', 'false'); }); scrim.classList.remove('on'); }
function bindChrome() {
  $$('.has-drop', hdr).forEach(li => {
    const btn = $('button', li); let tm;
    const open = v => { closeDrops(); if (v) { li.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); scrim.classList.add('on'); hdr.classList.add('solid'); } else onScroll(); };
    if (fine) { li.addEventListener('mouseenter', () => { clearTimeout(tm); open(true); }); li.addEventListener('mouseleave', () => { tm = setTimeout(() => open(false), 180); }); }
    btn.addEventListener('click', () => open(!li.classList.contains('open')));
    li.addEventListener('keydown', e => { if (e.key === 'Escape') { open(false); btn.focus(); } });
    li.addEventListener('focusout', e => { if (!li.contains(e.relatedTarget)) { li.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); if (!$('.has-drop.open', hdr)) scrim.classList.remove('on'); } });
  });
  const burger = $('.burger', hdr);
  burger.addEventListener('click', () => {
    const v = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', v); mnav.classList.toggle('open', v);
    document.documentElement.style.overflow = v ? 'hidden' : '';
    hdr.classList.toggle('menu-open', v); if (v) hdr.classList.add('solid'); else onScroll();
  });
  $$('.m-top[aria-controls]', mnav).forEach(b => b.addEventListener('click', () => { const v = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', v); $('#' + b.getAttribute('aria-controls')).classList.toggle('open', v); }));
  $$('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  const nl = $('.nl', ftr);
  nl?.addEventListener('submit', e => { e.preventDefault(); const i = $('input', nl); if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value)) { i.value = ''; i.placeholder = KX.t(L('¡Gracias! Te escribiremos pronto.', 'Thanks! We will write soon.')); } else i.focus(); });
}
scrim.addEventListener('click', closeDrops);
function renderChrome() { hdr.innerHTML = headerHTML(); mnav.innerHTML = mnavHTML(); ftr.innerHTML = footerHTML(); bindChrome(); }

/* ---------- Texto: líneas y palabras ---------- */
function splitLines(el) {
  if (el.innerHTML.includes('class="ln"')) return;
  el.innerHTML = el.innerHTML.split(/<br\s*\/?>/i).map(p => `<span class="ln"><span>${p.trim()}</span></span>`).join('');
  el.classList.add('lines');
}
KX.splitAll = (root = document) => $$('[data-lines]', root).forEach(splitLines);

function setLang(l) {
  KX.lang = l; localStorage.setItem('kx-lang', l); document.documentElement.lang = l;
  $$('[data-en]').forEach(el => { if (el.dataset.es === undefined) el.dataset.es = el.innerHTML; el.innerHTML = l === 'en' ? el.dataset.en : el.dataset.es; });
  $$('[data-en-ph]').forEach(el => { if (el.dataset.esPh === undefined) el.dataset.esPh = el.placeholder; el.placeholder = l === 'en' ? el.dataset.enPh : el.dataset.esPh; });
  const b = document.body; if (b.dataset.titleEn) { if (!b.dataset.titleEs) b.dataset.titleEs = document.title; document.title = l === 'en' ? b.dataset.titleEn : b.dataset.titleEs; }
  const wasOpen = mnav.classList.contains('open');
  renderChrome(); KX.splitAll(); langCbs.forEach(fn => fn());
  if (wasOpen) { mnav.classList.add('open'); $('.burger', hdr).setAttribute('aria-expanded', 'true'); hdr.classList.add('solid'); }
  $$('[data-lines]').forEach(el => el.classList.add('in'));
  refresh();
}
KX.setLang = setLang;

/* ---------- Scroll ---------- */
let lastY = 0, ticking = false;
function onScroll() {
  const y = scrollY, h = innerHeight;
  const menuOpen = mnav.classList.contains('open') || $('.has-drop.open', hdr);
  hdr.classList.toggle('solid', y > 30 || !!menuOpen || document.body.dataset.hdr === 'solid');
  const hide = y > lastY && y > 500 && !menuOpen;
  hdr.classList.toggle('hide', hide);
  document.body.classList.toggle('hdr-shown', !hide);
  lastY = y;
  revealCheck();
  if (!reduce) {
    $$('[data-px]').forEach(el => { const r = el.parentElement.getBoundingClientRect(); if (r.bottom < -200 || r.top > h + 200) return; const s = parseFloat(el.dataset.px) || .12; el.style.transform = `translate3d(0,${((r.top + r.height / 2) - h / 2) * -s}px,0)`; });
  }
  $$('.statement').forEach(st => { const ws = st._w || (st._w = $$('.w', st)); const r = st.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (h * .82 - r.top) / (r.height + h * .35))); const n = Math.round(p * ws.length); ws.forEach((w, i) => w.classList.toggle('on', i < n)); });
  $$('.hscroll').forEach(hs => { const tr = $('.hs-track', hs); if (!tr || innerWidth <= 760) return; const r = hs.getBoundingClientRect(); const max = tr.scrollWidth - innerWidth; hs.style.height = (max + innerHeight) + 'px'; const p = Math.min(1, Math.max(0, -r.top / (hs.offsetHeight - innerHeight))); tr.style.transform = `translate3d(${-p * max}px,0,0)`; });
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', () => { $$('.statement').forEach(s => s._w = null); onScroll(); });

/* ---------- Apariciones ---------- */
let io;
const REV = '.rv:not(.in),.mask:not(.in),[data-lines]:not(.in),[data-count]:not([data-done])';
function reveal(el) { if (el.dataset.count && !el.dataset.done) countUp(el); el.classList.add('in'); }
function revealCheck() { const h = innerHeight; $$(REV).forEach(el => { const r = el.getBoundingClientRect(); if (r.top < h * .9 && r.bottom > 0) reveal(el); }); }
function observe() {
  io?.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  $$(REV).forEach(el => io.observe(el));
}
function countUp(el) {
  el.dataset.done = 1; const end = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length;
  if (reduce) { el.textContent = end.toFixed(dec); return; }
  const t0 = performance.now(), dur = 1800;
  const step = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4); el.textContent = (end * e).toFixed(dec); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function refresh() { observe(); requestAnimationFrame(onScroll); setTimeout(onScroll, 150); }
KX.refresh = refresh;

/* ---------- Vista previa que sigue al cursor ---------- */
let prev;
KX.bindPreview = () => {
  if (!fine || reduce) return;
  if (!prev) { prev = document.createElement('div'); prev.className = 'idx-prev'; prev.innerHTML = '<img alt="">'; document.body.append(prev); }
  const img = $('img', prev); let x = 0, y = 0, cx = 0, cy = 0, raf;
  const loop = () => { cx += (x - cx) * .16; cy += (y - cy) * .16; prev.style.left = cx + 'px'; prev.style.top = cy + 'px'; raf = requestAnimationFrame(loop); };
  $$('[data-preview]').forEach(row => {
    row.addEventListener('mouseenter', e => { img.src = KX.img(row.dataset.preview, 600); x = cx = e.clientX; y = cy = e.clientY; prev.classList.add('on'); cancelAnimationFrame(raf); loop(); });
    row.addEventListener('mousemove', e => { x = e.clientX + 40; y = e.clientY; });
    row.addEventListener('mouseleave', () => { prev.classList.remove('on'); setTimeout(() => cancelAnimationFrame(raf), 400); });
  });
};

/* ---------- Transiciones de página ---------- */
if (!reduce) {
  if (sessionStorage.getItem('kx-pt')) { pt.classList.add('leave'); sessionStorage.removeItem('kx-pt'); }
  document.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || !/\.html$|\/$/.test(u.pathname) || (u.pathname === location.pathname && u.search === location.search)) return;
    e.preventDefault(); sessionStorage.setItem('kx-pt', 1); pt.classList.remove('leave'); pt.classList.add('go');
    setTimeout(() => { location.href = u.href; }, 480);
  });
  addEventListener('pageshow', e => { if (e.persisted) pt.classList.remove('go'); });
}

document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.lang = KX.lang;
  renderChrome();
  KX.splitAll();
  if (KX.lang === 'en') setLang('en');
  refresh();
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeDrops(); if (mnav.classList.contains('open')) $('.burger', hdr).click(); } });
});
})();
