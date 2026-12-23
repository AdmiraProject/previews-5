(() => {
/* Datos de contacto */
const AGENDA_URL = '', WHATSAPP_GENERAL = '', TEL = '(644) 464-0014', TEL_HREF = 'tel:+526444640014';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion:reduce)'), movil = matchMedia('(max-width:767px)');
const mxn = v => '$' + v.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const CAT = window.CATALOGO || [], por = Object.fromEntries(CAT.map(c => [c.id, c]));
const lee = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
const guarda = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} };

/* Avisos */
{ const a = $$('.av-t span'); let i = 0; const ve = d => { a[i].classList.remove('on'); i = (i + d + a.length) % a.length; a[i].classList.add('on') };
  $('.av-p').onclick = () => ve(-1); $('.av-n').onclick = () => ve(1); }

/* Videos: cargan al acercarse, se detienen fuera de vista */
const videos = $$('video.film');
const fuente = v => { const n = v.dataset.n; return n + (movil.matches ? '-movil' : innerWidth * devicePixelRatio > 1500 ? '-2560' : '-1280') + '.mp4' };
if (movil.matches) videos.forEach(v => v.poster = v.dataset.pm);
const paradas = new WeakSet();
if (!quieto.matches) { const o = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: s }) => {
    if (s && !paradas.has(v)) { if (!v.src) { v.src = fuente(v); v.load() } v.play().then(() => v.classList.add('va')).catch(() => {}) } else v.pause() }), { rootMargin: '200px' });
  videos.forEach(v => o.observe(v)) }
else videos.forEach(v => v.parentElement.querySelector('.pausa')?.classList.add('alto'));
$$('.pausa').forEach(b => b.onclick = () => { const v = $('video', b.parentElement); if (v.paused) { paradas.delete(v); if (!v.src) v.src = fuente(v); v.play(); v.classList.add('va') } else { paradas.add(v); v.pause() }
  b.classList.toggle('alto', paradas.has(v)); b.setAttribute('aria-label', paradas.has(v) ? 'Reproducir video' : 'Pausar video') });

/* Carruseles */
$$('.flechas').forEach(f => { const s = f.closest('section'), r = () => $('.tabp.on .riel', s) || $('.riel', s), [a, b] = $$('button', f);
  const est = () => { const e = r(); a.disabled = e.scrollLeft < 4; b.disabled = e.scrollLeft + e.clientWidth > e.scrollWidth - 4 };
  const ir = d => { const e = r(), p = e.children[1].offsetLeft - e.children[0].offsetLeft; e.scrollBy({ left: d * p * Math.max(1, Math.floor(e.clientWidth / p) - 1), behavior: quieto.matches ? 'auto' : 'smooth' }) };
  a.onclick = () => ir(-1); b.onclick = () => ir(1); $$('.riel', s).forEach(e => e.addEventListener('scroll', est, { passive: true })); addEventListener('resize', est); s.addEventListener('cambia', est); est() });
$$('[role=tablist]').forEach(l => { const t = $$('[role=tab]', l), ve = b => { t.forEach(x => { const s = x === b; x.setAttribute('aria-selected', s); x.tabIndex = s ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).classList.toggle('on', s) }); l.closest('section').dispatchEvent(new Event('cambia')) };
  t.forEach((b, i) => { b.onclick = () => ve(b); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = t[(i + d + t.length) % t.length]; ve(n); n.focus() } } }) });
{ const r = $('.riel6'), p = $$('.puntos i'); r?.addEventListener('scroll', () => { const i = Math.round(r.scrollLeft / r.clientWidth); p.forEach((x, j) => x.classList.toggle('on', i === j)) }, { passive: true }) }

/* Familias */
{ const l = $$('.familias li a'), im = $$('.fi img'); l.forEach((a, i) => ['mouseenter', 'focus'].forEach(e => a.addEventListener(e, () => { l.forEach((x, j) => x.classList.toggle('on', j === i)); im.forEach((x, j) => x.classList.toggle('on', j === i)) }))) }

/* Escenas */
{ const cs = $$('.mk,.fm.azul'); cs.forEach(c => c.classList.add('anima'));
  if (quieto.matches || !('IntersectionObserver' in window)) cs.forEach(c => c.classList.add('ve'));
  else { const o = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; o.unobserve(e.target); e.target.classList.add('ve');
      const n = $('[data-cuenta]', e.target); if (n) { const T = +n.dataset.cuenta, t0 = performance.now() + 900; n.textContent = mxn(0); const f = t => { const k = Math.min(1, Math.max(0, (t - t0) / 900)); n.textContent = mxn(T * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(f) }; requestAnimationFrame(f) } }), { threshold: .35 });
    cs.forEach(c => o.observe(c)) } }

/* Pie: abierto en escritorio, plegado en móvil */
const pliega = () => $$('.pie details').forEach(d => d.open = !movil.matches); pliega(); movil.addEventListener('change', pliega);

/* Menú y búsqueda */
const velo = $('.velo'), panel = $('.panel'), caja = $('.cajon'), bm = $('.b-menu'), cab = $('.cab');
const limpia = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const fondo = () => { document.body.classList.toggle('fijo', !caja.hidden || (movil.matches && !panel.hidden)); velo.hidden = panel.hidden; };
const cierraMenu = () => { caja.hidden = true; bm.setAttribute('aria-expanded', 'false'); bm.setAttribute('aria-label', 'Menú'); fondo() };
const cierraPanel = () => { panel.hidden = true; fondo() };
bm.onclick = () => { const a = caja.hidden; cierraPanel(); caja.hidden = !a; caja.style.setProperty('--ct', cab.getBoundingClientRect().bottom + 'px'); bm.setAttribute('aria-expanded', a); bm.setAttribute('aria-label', a ? 'Cerrar menú' : 'Menú'); fondo() };
const zona = document.createElement('div');
const pinta = q => { const t = limpia(q.trim()).split(/\s+/).filter(Boolean), sin = w => w.length > 4 ? w.replace(/(es|s)$/, '') : w;
  const r = t.length ? CAT.filter(c => t.every(w => limpia(c.n + ' ' + c.m + ' ' + c.f).includes(sin(w)))).slice(0, 6) : [];
  zona.innerHTML = !t.length ? '<h3>Búsquedas frecuentes</h3>' + ['Refrigerador', 'Estufa', 'Amasadora', 'Vitrina', 'Báscula'].map(x => `<a class="pop1" href="catalogo.html?q=${encodeURIComponent(x)}">${x}</a>`).join('')
    : r.length ? '<h3>Equipos</h3>' + r.map(c => `<a class="pr" href="producto.html?id=${c.id}"><img src="img/mini/${c.id}.webp" alt=""><b>${esc(c.n)}</b><span>${mxn(c.p)}</span></a>`).join('') + `<a class="pop1" href="catalogo.html?q=${encodeURIComponent(q)}">Ver todos</a>`
    : '<h3>Sin resultados</h3><p>Prueba con otra palabra o pregúntale a un asesor.</p><button class="btn osc" data-popup="asesor" style="margin-top:16px">Hablar con un asesor</button>' };
const abrePanel = () => { if (!caja.hidden) cierraMenu(); if (!zona.isConnected) { if (movil.matches) { const f = $('.cajon .busca').cloneNode(true); f.querySelector('input').setAttribute('aria-label', 'Buscar equipo'); panel.append(f); $('input', f).oninput = e => pinta(e.target.value) } panel.append(zona) } if (panel.hidden) { pinta($('.cab1 .busca input').value); panel.hidden = false; fondo() } };
const inp = $('.cab1 .busca input'); inp.onfocus = abrePanel; inp.oninput = () => { abrePanel(); pinta(inp.value) };
$('.b-busca').onclick = () => { if (panel.hidden) { panel.style.top = cab.getBoundingClientRect().bottom + 'px'; abrePanel(); $('input', panel)?.focus() } else cierraPanel() };
velo.onclick = cierraPanel;
document.addEventListener('focusin', e => { if (!panel.hidden && !movil.matches && !e.target.closest('.cab1')) cierraPanel() });
addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (!panel.hidden) { cierraPanel(); inp.blur() } if (!caja.hidden) { cierraMenu(); bm.focus() } });
movil.addEventListener('change', () => { cierraMenu(); cierraPanel(); panel.textContent = ''; panel.style.top = '' });

/* Cotización */
let car = lee('naresa-v2-cotizacion', []).filter(x => por[x.id]);
const lado = $('#carrito'), bc = $('.b-cart'), aviso = $('.toast'); let tt;
const avisa = t => { aviso.textContent = t; aviso.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => aviso.classList.remove('on'), 2600) };
const cuenta = () => { const n = car.reduce((s, x) => s + x.c, 0), b = $('.n', bc); b.textContent = n; b.hidden = !n; bc.setAttribute('aria-label', n ? `Mi cotización, ${n} ${n === 1 ? 'equipo' : 'equipos'}` : 'Mi cotización') };
const pintaCar = () => { guarda('naresa-v2-cotizacion', car); cuenta(); dispatchEvent(new Event('cotizacion')); const b = $('.lb', lado);
  if (!car.length) { b.innerHTML = '<div class="vac"><p>Aún no agregas equipos. Empieza por tu giro.</p><a class="btn osc" href="index.html#giros">Ver giros</a></div>'; return }
  b.innerHTML = '<ul>' + car.map(x => { const p = por[x.id]; return `<li><img src="img/mini/${x.id}.webp" alt=""><div><b><a href="producto.html?id=${x.id}">${esc(p.n)}</a></b></div><span>${mxn(p.p * x.c)}</span><div class="can"><button data-m="-1" data-id="${x.id}" aria-label="Quitar uno de ${esc(p.n)}">−</button><span aria-live="polite">${x.c}</span><button data-m="1" data-id="${x.id}" aria-label="Agregar otro ${esc(p.n)}">+</button></div><button class="quita" data-q="${x.id}">Quitar</button></li>` }).join('') + `</ul><div class="lf"><p class="tot"><span>Total de referencia</span><span>${mxn(car.reduce((s, x) => s + por[x.id].p * x.c, 0))} MXN</span></p><small>Un asesor confirma contigo precio, disponibilidad y envío.</small><button class="btn azul" data-popup="cotizacion">Pedir mi cotización</button><a class="vcz" href="cotizacion.html">Ver cotización completa</a></div>` };
lado.addEventListener('click', e => { const m = e.target.closest('[data-m]'), q = e.target.closest('[data-q]'); if (!m && !q) return; const id = (m || q).dataset.id || q?.dataset.q, x = car.find(y => y.id === id), d = m && +m.dataset.m;
  if (q || x.c + d < 1) car = car.filter(y => y !== x); else x.c += d; pintaCar(); (m && $(`[data-m="${d}"][data-id="${id}"]`, lado) || $('.lb button,.lb a', lado))?.focus() });
const abreCar = () => { pintaCar(); cierraPanel(); cierraMenu(); if (!lado.open) lado.showModal() };
bc.onclick = abreCar;

/* Popup: datos, llamada, WhatsApp */
const pop = $('#popup'), pc = $('.pc', pop), D = Object.assign({ nombre: '', correo: '', tel: '', giro: '', ciudad: '' }, lee('naresa-v2-datos', {}));
let tipo = 'asesor', paso = 1, dia = null, hora = null, mes = 0;
const TIT = { cotizacion: '¿A quién le preparamos la cotización?', asesor: '¿Con quién tenemos el gusto?', servicio: 'Cuéntanos quién eres y revisamos tu equipo.' }, TEMA = { cotizacion: 'tu cotización', asesor: 'tu proyecto', servicio: 'el servicio de tu equipo' };
const GIROS = ['Restaurante y bar', 'Repostería', 'Carnicería', 'Abarrotes y súper', 'Hotel', 'Cocina económica o comedor', 'Otro'], CIU = ['Nogales', 'Hermosillo', 'Guaymas', 'Cd. Obregón', 'Navojoa', 'Los Mochis', 'Guasave', 'Culiacán', 'Zapopan', 'Otra ciudad'];
const op = (l, v) => '<option value="">Elige una opción</option>' + l.map(x => `<option${x === v ? ' selected' : ''}>${x}</option>`).join('');
const nom = () => esc(D.nombre.trim().split(/\s+/)[0]), MES = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' ');
const fecha = () => `${dia.getDate()} de ${MES[dia.getMonth()]}`;
const mensaje = () => { const s = [`Hola, soy ${D.nombre.trim().split(/\s+/)[0]}.`], c = D.ciudad && D.ciudad !== 'Otra ciudad' ? D.ciudad : '', g = D.giro && D.giro !== 'Otro' ? D.giro : '';
  if (tipo === 'cotizacion' && car.length) { s.push('Quiero cotizar: ' + car.map(x => `${x.c} x ${por[x.id].n}`).join('; ') + '.'); if (c) s.push(`Mi negocio está en ${c}.`) }
  else if (tipo === 'servicio') { s.push('Necesito servicio técnico o una refacción.'); if (c) s.push(`Estoy en ${c}.`) }
  else s.push('Quiero asesoría para equipar mi negocio' + (g ? ` (${g})` : '') + (c ? ` en ${c}` : '') + '.');
  if (D.negocio) s.push(`Mi negocio se llama ${D.negocio}.`); if (D.equipo && tipo !== 'cotizacion') s.push(`Busco: ${D.equipo.toLowerCase()}.`); if (D.cuando) s.push(D.cuando === 'Solo estoy comparando' ? 'Por ahora estoy comparando.' : `Lo necesito ${D.cuando.toLowerCase()}.`);
  if (dia && hora) s.push(`Elegí el ${fecha()} a las ${hora}` + (tipo === 'cotizacion' ? ' para hablar con un asesor.' : '.')); return s.join(' ') };
const hoy = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d };
const feriado = d => ['12-25', '1-1'].includes(d.getMonth() + 1 + '-' + d.getDate());
const horas = d => feriado(d) || d.getDay() === 0 || d.getDay() === 6 ? [] : d.getDay() === 5 ? ['09:30', '11:00', '12:30'] : ['09:30', '11:00', '12:30', '15:00', '16:00', '17:00'];
const libre = d => d > hoy() && (d - hoy()) / 864e5 < 46 && horas(d).length;
const calen = () => { const b = hoy(), p = new Date(b.getFullYear(), b.getMonth() + mes, 1), n = new Date(p.getFullYear(), p.getMonth() + 1, 0).getDate(), v = (p.getDay() + 6) % 7; let h = '';
  for (let i = 1; i <= n; i++) { const d = new Date(p.getFullYear(), p.getMonth(), i); h += `<button type="button"${i === 1 ? ` style="grid-column:${v + 1}"` : ''} data-d="${+d}" ${libre(d) ? '' : 'disabled'} aria-pressed="${dia && +d === +dia}" aria-label="${i} de ${MES[d.getMonth()]}">${i}</button>` }
  const f = (m, t, d, x) => `<button type="button" data-mes="${m}" aria-label="${t}" ${x ? 'disabled' : ''}><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg></button>`;
  return `<div class="cm">${f(-1, 'Mes anterior', 'm12 5-5 5 5 5', mes === 0)}<span aria-live="polite">${MES[p.getMonth()]} ${p.getFullYear()}</span>${f(1, 'Mes siguiente', 'm8 5 5 5-5 5', mes === 2)}</div><div class="cg">${'L M M J V S D'.split(' ').map(x => `<i aria-hidden="true">${x}</i>`).join('')}${h}</div><div class="hr">${dia ? horas(dia).map(x => `<button type="button" data-h="${x}" aria-pressed="${x === hora}">${x}</button>`).join('') || '<p>Ese día no tiene horarios. Prueba con otro.</p>' : '<p>Elige un día para ver los horarios.</p>'}</div>` };
const campo = (n, t, ty, ac, x = '') => `<label${n === 'nombre' ? ' class="a"' : ''}>${t}<input name="${n}" type="${ty}" autocomplete="${ac}" value="${esc(D[n])}" ${x} required></label>`;
const pinPop = () => {
  if (paso === 1) pc.innerHTML = `<p class="paso">Paso 1 de 3 · Tus datos</p><h2 id="pt">${TIT[tipo]}</h2><p>Déjanos tus datos y elige cuándo quieres hablar con un asesor.</p><form novalidate><div class="campos">${campo('nombre', 'Nombre', 'text', 'name')}${campo('correo', 'Correo', 'email', 'email')}${campo('tel', 'Teléfono a 10 dígitos', 'tel', 'tel-national', 'inputmode="numeric"')}<label>¿Qué negocio tienes?<select name="giro">${op(GIROS, D.giro)}</select></label><label>¿En qué ciudad estás?<select name="ciudad">${op(CIU, D.ciudad)}</select></label></div><button class="btn azul">Elegir día y hora</button><small>Usamos tus datos solo para atender tu solicitud. <a href="privacidad.html">Aviso de privacidad</a>.</small></form>`;
  if (paso === 2) pc.innerHTML = `<p class="paso">Paso 2 de 3 · Tu llamada</p><h2 id="pt">${nom()}, ¿cuándo te llamamos?</h2><p>Elige el día y la hora que te queden mejor. Un asesor revisa contigo ${TEMA[tipo]}.</p>${AGENDA_URL ? `<iframe class="cal" src="${AGENDA_URL}" title="Calendario" width="100%" height="560"></iframe>` : `<small class="cen ejc">Calendario de ejemplo</small><div class="cal">${calen()}</div>`}<button class="btn azul" data-ok ${hora || AGENDA_URL ? '' : 'disabled'}>Confirmar y seguir en WhatsApp</button><div class="pn"><button data-atras>Atrás</button><button data-wa>Prefiero WhatsApp</button></div>`;
  if (paso === 3) pc.innerHTML = `<p class="paso">Paso 3 de 3 · WhatsApp</p><h2 id="pt">Listo, ${nom()}. ${hora ? 'Ya elegiste tu horario.' : 'Seguimos por WhatsApp.'}</h2><p>${hora ? `${fecha()}, ${hora}.${AGENDA_URL ? '' : ' Horario de ejemplo, por confirmar.'} ` : ''}Tu mensaje ya está escrito; solo toca enviar.</p><p class="msj">${esc(mensaje())}</p><button class="btn azul" data-abre>Abrir WhatsApp</button><div class="pn"><button data-atras>Atrás</button><button data-copia>Copiar mensaje</button></div><small class="cen" role="status">¿No se abrió? Llámanos al <a href="${TEL_HREF}">${TEL}</a>.</small>`;
  pop.scrollTop = 0 };
const va = n => { paso = n; pinPop(); const f = n === 1 && !movil.matches ? $('input', pc) : $('h2', pc); if (f) { if (f.tagName === 'H2') { f.tabIndex = -1; f.style.outline = 'none' } f.focus() } };
const abrePop = (t, g) => { tipo = t; if (g && !D.giro) D.giro = g; if (lado.open) lado.close(); cierraPanel(); cierraMenu(); dia = hora = null; mes = 0; pinPop(); if (!pop.open) pop.showModal(); va(1) };
const marca = (c, t) => { const l = c.closest('label') || c.closest('div'); $('.err', l)?.remove(); c.toggleAttribute('aria-invalid', !!t); if (t) { c.setAttribute('aria-invalid', 'true'); const e = document.createElement('span'); e.className = 'err'; e.id = 'e-' + c.name; e.textContent = t; c.setAttribute('aria-describedby', e.id); l.append(e) } else c.removeAttribute('aria-describedby') };
const correoOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), digitos = v => v.replace(/\D/g, '').replace(/^52(?=\d{10}$)/, '');
const REG = { nombre: v => v.trim() ? '' : 'Escribe tu nombre.', correo: v => correoOk(v) ? '' : 'Revisa tu correo, parece incompleto.', tel: v => digitos(v).length === 10 ? '' : 'Tu teléfono debe tener 10 dígitos.' };
pc.addEventListener('input', e => { if (e.target.name in D) { D[e.target.name] = e.target.value; guarda('naresa-v2-datos', D) } if (e.target.getAttribute('aria-invalid') && !REG[e.target.name]?.(e.target.value)) marca(e.target, '') });
pc.addEventListener('submit', e => { e.preventDefault(); let p; for (const n in REG) { const c = e.target.elements[n], t = REG[n](c.value); marca(c, t); if (t) p ||= c } p ? p.focus() : va(2) });
pc.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const s = b.dataset;
  if (s.mes) { mes += +s.mes; $('.cal', pc).innerHTML = calen(); $(`[data-mes="${s.mes}"]:not(:disabled)`, pc)?.focus() }
  if (s.d) { dia = new Date(+s.d); hora = null; $('.cal', pc).innerHTML = calen(); $('[data-ok]', pc).disabled = true; $(`[data-d="${s.d}"]`, pc).focus() }
  if (s.h) { hora = s.h; $('.cal', pc).innerHTML = calen(); $('[data-ok]', pc).disabled = false; $(`[data-h="${s.h}"]`, pc).focus() }
  if ('ok' in s) va(3); if ('wa' in s) { dia = hora = null; va(3) } if ('atras' in s) va(paso - 1);
  const copia = () => navigator.clipboard?.writeText(mensaje()).then(() => avisaPop('Copiamos tu mensaje.'), () => {});
  if ('copia' in s) copia();
  if ('abre' in s) { if (WHATSAPP_GENERAL) open(`https://wa.me/${WHATSAPP_GENERAL}?text=${encodeURIComponent(mensaje())}`, '_blank', 'noopener'); else copia(); try { sessionStorage.setItem('naresa-v2-mensaje', mensaje()) } catch {} setTimeout(() => location.href = 'gracias.html', 350) } });
const avisaPop = t => { const s = $('[role=status]', pc); if (s) s.innerHTML = `${t} Llámanos al <a href="${TEL_HREF}">${TEL}</a>.` };

[lado, pop].forEach(d => { d.addEventListener('click', e => { if (e.target === d || e.target.closest('.cierra')) d.close() }); d.addEventListener('close', () => document.body.classList.toggle('fijo', lado.open || pop.open)); new MutationObserver(() => document.body.classList.toggle('fijo', lado.open || pop.open)).observe(d, { attributes: true, attributeFilter: ['open'] }) });
document.addEventListener('click', e => { const p = e.target.closest('[data-popup]'), a = e.target.closest('[data-agrega]'), h = e.target.closest('.cajon a,.lado a');
  if (p) abrePop(p.dataset.popup, p.dataset.giro);
  if (a) { const x = car.find(y => y.id === a.dataset.agrega); x ? x.c++ : car.push({ id: a.dataset.agrega, c: 1 }); bc.classList.remove('sube'); void bc.offsetWidth; bc.classList.add('sube'); abreCar() }
  if (h) { cierraMenu(); lado.close() } });
$('.fpie').addEventListener('submit', e => { e.preventDefault(); const c = $('input', e.target), ok = correoOk(c.value), b = e.target; $('.err', b)?.remove();
  if (!ok) { const s = document.createElement('span'); s.className = 'err'; s.textContent = 'Revisa tu correo, parece incompleto.'; $('div', b).after(s); c.setAttribute('aria-invalid', 'true'); c.focus(); return } c.removeAttribute('aria-invalid'); D.correo = c.value.trim(); abrePop('asesor') });
cuenta();
/* Para las demás páginas */
window.NC = { $, $$, mxn, esc, CAT, por, quieto, movil, limpia, REG, marca, abrePop, WHATSAPP: WHATSAPP_GENERAL,
  agrega: l => { l.forEach(id => { const x = car.find(y => y.id === id); x ? x.c++ : car.push({ id, c: 1 }) }); bc.classList.remove('sube'); void bc.offsetWidth; bc.classList.add('sube'); abreCar() },
  datos: (o, n) => { Object.assign(D, o); guarda('naresa-v2-datos', D); abrePop('asesor'); if (n > 1) va(n) },
  carrito: (id, d) => { if (id) { const x = car.find(y => y.id === id); if (!d || x.c + d < 1) car = car.filter(y => y !== x); else x.c += d; pintaCar() } return car } };
})();
