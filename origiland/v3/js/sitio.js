(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const CFG = window.ORIGILAND, D = window.Dibujo, raiz = document.documentElement;
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches, movil = matchMedia('(max-width:899px)');
  const TAM = { m1: 'Menos de 450 m²', m2: '450 a 800 m²', m3: '800 a 1,200 m²', m4: 'Más de 1,200 m²' };
  const datos = { alcaldia: '', tamano: '', nombre: '', correo: '', tel: '', dia: '', hora: '', insiste: false };
  const rotulo = () => datos.alcaldia === 'otra' ? 'Otra zona' : datos.alcaldia;
  const fuera = () => datos.alcaldia === 'otra' || datos.tamano === 'm1';
  raiz.classList.add('js');

  /* ---------- cabecera ---------- */
  const muelle = $('.muelle'), hero = $('#hero'), campo = $('#pregunta') || hero;
  let pend = false;
  function alBajar() {
    pend = false;
    const b = campo.getBoundingClientRect().bottom, k = Math.max(0, Math.min(1, (136 - b) / 60));
    muelle.style.setProperty('--k', k); muelle.classList.toggle('ver', k > 0); muelle.inert = k < 1;
    document.body.classList.toggle('enhero', hero.getBoundingClientRect().bottom > innerHeight * .45);
  }
  const pide = () => { if (!pend) { pend = true; requestAnimationFrame(alBajar); } };
  addEventListener('scroll', pide, { passive: true }); addEventListener('resize', pide); alBajar();
  const sb = $('.sub>button'), verSub = v => sb.setAttribute('aria-expanded', v);
  sb.onclick = () => verSub(sb.getAttribute('aria-expanded') !== 'true');
  document.addEventListener('click', e => { if (!e.target.closest('.sub')) verSub(false); });
  $('.sub').addEventListener('focusout', e => { if (e.relatedTarget && !e.relatedTarget.closest('.sub')) verSub(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && sb.getAttribute('aria-expanded') === 'true') { verSub(false); sb.focus(); } });
  const mb = $('.menu-b'), menu = $('#menu');
  const verMenu = v => { menu.hidden = !v; mb.setAttribute('aria-expanded', v); mb.setAttribute('aria-label', v ? 'Cerrar menú' : 'Abrir menú'); };
  mb.onclick = () => verMenu(menu.hidden);
  menu.addEventListener('click', e => { if (e.target.closest('a,button')) verMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { verMenu(false); mb.focus(); } });

  /* ---------- una pregunta a la vez, y el predio responde ---------- */
  let hA = $('#h-a') || $('select[name=alcaldia]');
  const resp = $('#respuesta'), barra = $('#resp'), sub = $('#hero-p'), sub0 = sub && sub.innerHTML, atras = $('.c-at'), hT = $('#h-t');
  let reloj;
  function etapa(n, foco) {
    campo.classList.toggle('dos', n === 2); atras.hidden = n !== 2; campo.classList.remove('falta');
    sub.innerHTML = n === 2 ? (datos.alcaldia === 'otra' ? 'Tu propiedad está en otra zona.' : datos.alcaldia + '.') + ' <br>Ahora dinos su tamaño aproximado.' : sub0;
    if (foco) (n === 2 ? hT : hA).focus({ preventScroll: true });
  }
  function forma() {
    const m = innerWidth < 640, n = { m1: 2, m2: 3, m3: 4, m4: 4 }[datos.tamano] || 3;
    return { n, w: m ? { m1: 7.4, m2: 8, m3: 8.4, m4: 10.5 }[datos.tamano] : { m1: 10.5, m2: 12.5, m3: 14, m4: 17 }[datos.tamano] };
  }
  const quita = () => $$(':scope>.ed', resp).forEach(x => x.remove());
  /* al cargar, un edificio pequeño crece debajo de la pregunta; si no cabe sin tocarla, no sale */
  function muestra() {
    const a = hero.getBoundingClientRect(), k = Math.max(a.width / 1500, a.height / 843.75), m = innerWidth < 640;
    hero.style.setProperty('--esc', k);
    if (hero.classList.contains('responde')) return;
    const libre = (campo.offsetParent.offsetTop + campo.offsetTop + campo.offsetHeight + (movil.matches ? 14 : 22)) / k + (843.75 - a.height / k) / 2;
    let n = 0;
    for (const arboles of [true, false]) for (let i = 4; i > 1 && !n; i--) {
      quita(); resp.insertAdjacentHTML('beforeend', D.edificio({ n: i, w: m ? 8 : 13, p: m || !movil.matches ? 3 : 2.5, azotea: false, arboles }));
      if (resp.lastElementChild.getBBox().y >= libre) n = i;
    }
    if (!n) quita();
    hero.classList.toggle('vista', !!n);
  }
  function responde() {
    hero.classList.remove('vista'); quita(); const f = forma(), alto = hero.offsetHeight / Math.max(hero.offsetWidth / 1500, hero.offsetHeight / 843.75), tope = (843.75 - alto) / 2 + 10;
    do { quita(); resp.insertAdjacentHTML('beforeend', D.edificio(f)); } while (resp.lastElementChild.getBBox().y < tope && --f.n > 1);
    $('#resp-t').textContent = rotulo() + ' · ' + TAM[datos.tamano];
    barra.hidden = false; hero.classList.add('responde'); $('#continuar').focus({ preventScroll: true });
    const y = hero.getBoundingClientRect().top + scrollY - 72;
    if (scrollY > y) scrollTo({ top: y });
    clearTimeout(reloj); reloj = setTimeout(abrir, quieto ? 600 : 3400);
  }
  function deshace() { clearTimeout(reloj); hero.classList.remove('responde'); barra.hidden = true; quita(); muestra(); }
  function sigueCampo() {
    const dos = campo.classList.contains('dos'), s = dos ? hT : hA;
    if (!s.value) { campo.classList.add('falta'); s.setAttribute('aria-invalid', 'true'); sub.textContent = dos ? 'Elige un tamaño para seguir.' : 'Elige una alcaldía para seguir.'; return s.focus(); }
    s.removeAttribute('aria-invalid'); datos.alcaldia = hA.value; datos.tamano = hT.value; igualar();
    if (dos) responde(); else etapa(2, true);
  }
  if (resp) {
  muestra(); let ancho = innerWidth; addEventListener('resize', () => { if (innerWidth !== ancho) { ancho = innerWidth; muestra(); } });
  campo.addEventListener('submit', e => { e.preventDefault(); sigueCampo(); });
  hA.addEventListener('change', () => { campo.classList.remove('falta'); datos.alcaldia = hA.value; sub.innerHTML = sub0; });
  hT.addEventListener('change', () => { campo.classList.remove('falta'); });
  atras.onclick = () => etapa(1, true);
  $('#continuar').onclick = abrir;
  $('#cambiar').onclick = () => { deshace(); etapa(1, true); };
  }
  function igualar() { $$('select[name=alcaldia]').forEach(s => { if (datos.alcaldia) s.value = datos.alcaldia; }); $$('select[name=tamano]').forEach(s => { if (datos.tamano) s.value = datos.tamano; }); }
  $$('form[data-origen]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); if (f.alcaldia.value) datos.alcaldia = f.alcaldia.value; igualar(); abrir(); }));
  $$('[data-abrir]').forEach(b => b.addEventListener('click', abrir));

  window.Origiland = { abrir: d => { Object.assign(datos, d || {}); igualar(); abrir(); }, tam: m2 => m2 < 450 ? 'm1' : m2 < 800 ? 'm2' : m2 <= 1200 ? 'm3' : 'm4' };

  /* ---------- ventana ---------- */
  const pop = $('#pop'), v = $('#pop-v');
  let paso = 1;
  const seguro = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const corto = () => seguro(datos.nombre.trim().split(/\s+/)[0] || '');
  function abrir() { clearTimeout(reloj); if (pop.open) return; const w = innerWidth - raiz.clientWidth; pop.showModal(); raiz.style.overflow = 'hidden'; if (w) raiz.style.paddingRight = w + 'px'; pinta(paso); }
  pop.addEventListener('close', () => { raiz.style.overflow = raiz.style.paddingRight = ''; });
  pop.addEventListener('click', e => { if (e.target === pop) pop.close(); });
  $('#pop-x').onclick = () => pop.close();
  let ladoDe = null;
  function lado() {
    if (ladoDe !== datos.tamano) {
      ladoDe = datos.tamano; const m = { m1: [16, 24, 'escalonado'], m2: [18, 25, 'esquina'], m3: [20, 30, 'escalonado'], m4: [25, 36, 'patio'] }[datos.tamano] || [20, 30, 'escalonado'];
      $('#pop-dib').innerHTML = `<svg class="iso" viewBox="${D.marco(m[0], m[1], 14.5, 1)}" aria-hidden="true">${D.predio({ w: m[0], d: m[1], tipo: m[2] })}</svg>`;
    }
    const t = [rotulo(), TAM[datos.tamano]].filter(Boolean).join('<br>');
    $('#pop-res').innerHTML = (t || 'Primero, conoce el potencial') + '<small>Dibujo ilustrativo</small>';
  }
  function enlace() {
    const m = datos.tamano && TAM[datos.tamano].toLowerCase(), z = datos.alcaldia === 'otra' ? 'otra zona de la Ciudad de México' : datos.alcaldia;
    let s = `Hola Origiland${datos.nombre ? ', soy ' + datos.nombre.trim() : ''}. `;
    s += m && z ? `Quiero analizar mi propiedad de ${m} en ${z}.` : z ? `Quiero analizar mi propiedad en ${z}.` : 'Quiero analizar mi propiedad en la Ciudad de México.';
    if (datos.dia && datos.hora) s += ` Elegí el ${datos.dia} a las ${datos.hora}.`;
    return `https://wa.me/${CFG.WHATSAPP}?text=${encodeURIComponent(s)}`;
  }
  const dias = () => { const r = [], d = new Date(); while (r.length < 5) { if (d.getDay() % 6 && !/^(25\/12|1\/1)$/.test(d.getDate() + '/' + (d.getMonth() + 1)) && (r.length || d.toDateString() !== new Date().toDateString() || d.getHours() < 16)) r.push(new Date(d)); d.setDate(d.getDate() + 1); } return r; };
  const largo = d => d.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' }).replace(',', '');
  const entrada = (id, et, tipo, auto, val, tel) => `<label class="cam" for="${id}"><span class="et">${et}</span>${tel ? '<span class="tel52"><i>+52</i>' : ''}<input id="${id}" type="${tipo}" autocomplete="${auto}" ${tel ? 'inputmode="numeric" maxlength="14"' : ''} value="${seguro(val)}" aria-describedby="${id}-e">${tel ? '</span>' : ''}<span class="err" id="${id}-e"></span></label>`;

  function pinta(n) {
    paso = n; lado(); v.classList.remove('va'); void v.offsetWidth; v.classList.add('va'); v.scrollTop = 0;
    $('#pop-n').textContent = `Paso ${n} de 3`;
    if (fuera() && !datos.insiste) {
      $('#pop-n').textContent = 'Antes de seguir';
      v.innerHTML = `<h2 id="pop-t" tabindex="-1">MAAT te puede ayudar</h2><p class="baj">Hoy buscamos propiedades desde 450 m² en seis alcaldías. La tuya queda fuera por ahora, pero puedes conocer su potencial en MAAT, sin costo.</p><div class="acc"><a class="btn btn-p" href="${CFG.MAAT}" target="_blank" rel="noopener">Ir a MAAT</a><button type="button" class="lk" id="insiste">Escribir de todos modos</button></div>`;
      $('#insiste').onclick = () => { datos.insiste = true; pinta(n); };
    } else [uno, dos, tres][n - 1]();
    $('#pop-t').focus({ preventScroll: true });
  }
  function uno() {
    v.innerHTML = `<h2 id="pop-t" tabindex="-1">Empecemos por ti</h2><form novalidate style="display:contents">${entrada('f-n', 'Nombre', 'text', 'name', datos.nombre)}${entrada('f-c', 'Correo', 'email', 'email', datos.correo)}${entrada('f-t', 'Teléfono', 'tel', 'tel-national', datos.tel, 1)}<p class="leg">Al continuar aceptas el <a href="privacidad.html" target="_blank">aviso de privacidad</a>.</p><div class="acc"><button class="btn btn-p" type="submit">Elegir horario</button><button type="button" class="lk" id="pwa">Prefiero WhatsApp</button></div></form>`;
    const c = { n: $('#f-n'), c: $('#f-c'), t: $('#f-t') };
    const guarda = () => { datos.nombre = c.n.value; datos.correo = c.c.value; datos.tel = c.t.value; };
    const val = { n: x => x.trim().length > 1 ? '' : 'Escribe tu nombre.', c: x => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x.trim()) ? '' : 'Revisa tu correo.', t: x => x.replace(/\D/g, '').length === 10 ? '' : 'Escribe un teléfono de 10 dígitos.' };
    const rev = k => { const m = val[k](c[k].value); $('#' + c[k].id + '-e').textContent = m; c[k].setAttribute('aria-invalid', !!m); return !m; };
    Object.keys(c).forEach(k => c[k].addEventListener('input', () => { guarda(); if (c[k].getAttribute('aria-invalid') === 'true') rev(k); }));
    $('form', v).onsubmit = e => { e.preventDefault(); guarda(); const m = Object.keys(c).filter(k => !rev(k)); if (m.length) return c[m[0]].focus(); pinta(2); };
    $('#pwa').onclick = () => { guarda(); if (!rev('n')) return c.n.focus(); datos.dia = datos.hora = ''; pinta(3); };
  }
  function dos() {
    const cab = `<h2 id="pop-t" tabindex="-1">¿Cuándo hablamos, ${corto()}?</h2><p class="baj">Una llamada corta para conocer tu propiedad.</p>`;
    const pie = b => `<div class="acc">${b}<button type="button" class="lk" id="atras">Regresar</button><button type="button" class="lk" id="pwa">Prefiero WhatsApp</button></div>`;
    if (CFG.CALENDAR_URL) {
      const u = new URL(CFG.CALENDAR_URL); u.searchParams.set('name', datos.nombre); u.searchParams.set('email', datos.correo); u.searchParams.set('embed_domain', location.hostname); u.searchParams.set('embed_type', 'Inline');
      v.innerHTML = cab + `<iframe class="cal-if" title="Elegir horario" src="${seguro(u.href)}"></iframe>` + pie('');
    } else {
      const ds = dias(), hs = []; for (let h = 10; h < 18; h++) hs.push(h + ':00', h + ':30');
      let d = 0;
      v.innerHTML = cab + `<p class="cal-t">Calendario de ejemplo · Hora del centro de México</p><div class="dias" role="group" aria-label="Día">${ds.map((x, i) => `<button type="button" aria-pressed="${!i}" aria-label="${largo(x)}">${x.toLocaleDateString('es-MX', { weekday: 'short' }).replace('.', '')}<b>${x.getDate()}</b></button>`).join('')}</div><div class="horas" role="group" aria-label="Hora"></div><span class="err" id="h-e" role="alert"></span>` + pie('<button type="button" class="btn btn-p" id="conf">Confirmar horario</button>');
      datos.hora = ''; datos.dia = largo(ds[0]);
      const horas = $('.horas', v);
      const pone = () => { const ya = new Date(), hoy = ds[d].toDateString() === ya.toDateString(); horas.innerHTML = hs.filter(h => { const [a, b] = h.split(':'); return !hoy || +a * 60 + +b > ya.getHours() * 60 + ya.getMinutes() + 30; }).map(h => `<button type="button" aria-pressed="false">${h}</button>`).join(''); };
      pone();
      $$('.dias button', v).forEach((b, i) => { b.onclick = () => { d = i; datos.dia = largo(ds[i]); datos.hora = ''; $$('.dias button', v).forEach(x => x.setAttribute('aria-pressed', x === b)); pone(); }; });
      horas.onclick = e => { const b = e.target.closest('button'); if (!b) return; datos.hora = b.textContent; $('#h-e').textContent = ''; $$('button', horas).forEach(x => x.setAttribute('aria-pressed', x === b)); };
      $('#conf').onclick = () => { if (!datos.hora) { $('#h-e').textContent = 'Elige un horario para seguir.'; return $('button', horas).focus(); } pinta(3); };
    }
    $('#atras').onclick = () => pinta(1); $('#pwa').onclick = () => { datos.dia = datos.hora = ''; pinta(3); };
  }
  addEventListener('message', e => { if (/^https:\/\/([a-z0-9-]+\.)?calendly\.com$/.test(e.origin) && e.data && e.data.event === 'calendly.event_scheduled') pinta(3); });
  function tres() {
    const falta = !datos.alcaldia ? 'alcaldia' : !datos.tamano ? 'tamano' : '';
    const op = c => c === 'alcaldia' ? [...hA.options].slice(1).map(o => `<option value="${o.value}">${o.text}</option>`).join('') : Object.keys(TAM).map(k => `<option value="${k}">${TAM[k]}</option>`).join('');
    v.innerHTML = `<h2 id="pop-t" tabindex="-1">Listo, ${corto()}</h2><p class="baj">Tu mensaje ya va escrito. Ábrelo en WhatsApp y te respondemos por ahí.</p>${datos.hora ? `<div class="resu"><b>Tu horario: ${datos.dia}, ${datos.hora}.</b><span>${CFG.CALENDAR_URL ? 'Hora del centro de México' : 'Horario de ejemplo'}</span></div>` : ''}${falta ? `<label class="cam"><span class="et">${falta === 'alcaldia' ? '¿Dónde está?' : '¿Cuánto mide?'}</span><select id="t-f"><option value="">Elige una opción</option>${op(falta)}</select></label>` : ''}<div class="acc"><a class="btn btn-p" id="wa" target="_blank" rel="noopener" href="${enlace()}">Abrir WhatsApp</a><button type="button" class="lk" id="otro">${datos.hora ? 'Cambiar horario' : 'Elegir horario'}</button></div>`;
    if (falta) $('#t-f').onchange = e => { datos[falta] = e.target.value; igualar(); pinta(3); };
    $('#otro').onclick = () => pinta(datos.correo && datos.tel ? 2 : 1);
    $('#wa').onclick = () => { try { sessionStorage.setItem('origiland-nombre', datos.nombre.trim().split(/\s+/)[0]); sessionStorage.setItem('origiland-wa', $('#wa').href); sessionStorage.setItem('origiland-ej', datos.hora && !CFG.CALENDAR_URL ? '1' : '0'); } catch (e) { /* sin guardar */ } setTimeout(() => { location.href = 'gracias.html'; }, 400); };
  }

  /* ---------- reseñas ---------- */
  if ($('#carril')) {
  const car = $('#carril'), ant = $('#r-ant'), sig = $('#r-sig');
  const topes = () => { ant.disabled = car.scrollLeft < 4; sig.disabled = car.scrollLeft > car.scrollWidth - car.clientWidth - 4; };
  const mueve = s => car.scrollBy({ left: s * 358, behavior: quieto ? 'auto' : 'smooth' });
  ant.onclick = () => mueve(-1); sig.onclick = () => mueve(1); car.addEventListener('scroll', topes, { passive: true }); addEventListener('resize', topes); topes();
  }

  /* ---------- tres pasos ---------- */
  if ($('#p-media')) {
  const items = $$('.p-item'), media = $('#p-media'), casa = media.parentNode, tecla = $('#tecla'), sec = $('.pasos'), texto = tecla.textContent;
  let act = 0, tId, tT, sigue = !quieto, visto = false;
  function escribe() { clearInterval(tT); if (quieto) return; let i = 0; tecla.textContent = ''; tT = setInterval(() => { tecla.textContent = texto.slice(0, ++i); if (i >= texto.length) clearInterval(tT); }, 70); }
  function ve(i) {
    act = i; items.forEach((x, k) => { x.classList.toggle('act', k === i); $('button', x).setAttribute('aria-expanded', k === i); });
    media.dataset.paso = i; if (!i) escribe(); clearTimeout(tId); if (sigue && visto) tId = setTimeout(() => ve((i + 1) % 3), 9400);
  }
  items.forEach((x, i) => { $('button', x).onclick = () => { sigue = false; sec.classList.add('quieto'); ve(i); }; });
  media.dataset.paso = 0;
  new IntersectionObserver(e => { const x = e[0].isIntersecting; if (x === visto) return; visto = x; sec.classList.toggle('corre', x && sigue); if (x) { if (sigue) ve(act); } else clearTimeout(tId); }, { threshold: .3 }).observe(sec);
  }

  /* ---------- palabra que cambia ---------- */
  if ($('.gira')) {
  const PAL = [['los niveles', 'niveles', '4 niveles', 'Lo que permite la norma'], ['el uso', 'uso', 'Habitacional', 'Lo que se puede hacer ahí'], ['el área libre', 'libre', '30% libre', 'Lo que debe quedar abierto']];
  const gh = $('.gira h2'), lam = $('#lamina'); let g = 0, gi;
  function gira() { gh.classList.add('cambia'); lam.classList.add('cambia'); setTimeout(() => { g = (g + 1) % 3; const p = PAL[g]; $('#palabra').textContent = p[0]; lam.dataset.luz = p[1]; $('#lam-b').textContent = p[2]; $('#lam-s').textContent = p[3]; gh.classList.remove('cambia'); lam.classList.remove('cambia'); }, 320); }
  if (!quieto) new IntersectionObserver(e => { clearInterval(gi); if (e[0].isIntersecting) gi = setInterval(gira, 2700); }, { threshold: .25 }).observe($('.gira'));
  }

  /* ---------- zonas ---------- */
  if ($('#z-ir')) {
  let zAct = 'Benito Juárez';
  const elige = z => { zAct = z; $('#z-n').textContent = z; $$('.z-svg path').forEach(p => p.classList.toggle('act', p.dataset.z === z)); $$('.z-tira button').forEach(b => b.setAttribute('aria-pressed', b.dataset.z === z)); };
  $$('.z-svg path,.z-tira button').forEach(x => x.addEventListener('click', () => elige(x.dataset.z)));
  $('#z-ir').onclick = () => { datos.alcaldia = zAct; igualar(); abrir(); };
  }

  /* ---------- análisis de ejemplo ---------- */
  if ($('#abanico')) {
  const cartas = $$('.carta'); let ini = null;
  const oculta = () => cartas.forEach(c => c.setAttribute('aria-hidden', c.dataset.p !== '0'));
  const rota = s => { cartas.forEach(c => { c.dataset.p = (+c.dataset.p + s + 3) % 3; }); oculta(); }; oculta();
  $('#ab-s').onclick = () => rota(-1); $('#ab-a').onclick = () => rota(1);
  $('#abanico').addEventListener('dragstart', e => e.preventDefault());
  $('#abanico').addEventListener('pointerdown', e => { ini = e.clientX; });
  addEventListener('pointerup', e => { if (ini === null) return; const d = e.clientX - ini; ini = null; if (Math.abs(d) > 40) rota(d < 0 ? -1 : 1); });
  }

  /* ---------- preguntas ---------- */
  $$('.f-i h3 button').forEach(b => { b.onclick = () => { const x = b.closest('.f-i'), a = !x.classList.contains('ab'); x.classList.toggle('ab', a); b.setAttribute('aria-expanded', a); }; });

  /* ---------- entradas ---------- */
  if (!quieto) {
    const o = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('ya'); o.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.hist-h,.c-txt,.nues,.otro,.z-g,.rep-t,.dir-g,.f-g,.cierre,[data-ent]').forEach(x => { if (x.getBoundingClientRect().top > innerHeight) { x.classList.add('ent'); o.observe(x); } });
  }
})();
