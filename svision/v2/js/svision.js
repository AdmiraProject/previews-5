(() => {
'use strict';
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const calma = matchMedia('(prefers-reduced-motion:reduce)'), CFG = window.SV || {};
const chico = () => innerWidth < 1024;

/* ---------- ventanas ---------- */
let origen = null;
function abrir(d) { if (!d.open) { origen = origen || document.activeElement; d.showModal(); document.documentElement.style.overflow = 'hidden'; } }
$$('dialog').forEach(d => {
  d.addEventListener('close', () => { if (!$('dialog[open]')) { document.documentElement.style.overflow = ''; if (origen && origen.isConnected) origen.focus({ preventScroll: true }); origen = null; } });
  d.addEventListener('mousedown', e => { if (e.target === d) d.close(); });
  $('.cx', d).addEventListener('click', () => d.close());
  d.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const f = $$('a[href],button,input', d).filter(n => n.offsetParent && !n.disabled); if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
    else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
  });
});

/* ---------- demo: datos, horario, WhatsApp ---------- */
const dm = $('#demo'), P1 = $('.dm-1', dm), P2 = $('.dm-2', dm), P3 = $('.dm-3', dm);
const dato = { tema: 'tu operación' };
const paso = n => { [P1, P2, P3].forEach((p, i) => p.hidden = i !== n - 1); dm.scrollTop = 0; dm.setAttribute('aria-label', ['Datos', 'Horario', 'Confirmación'][n - 1]); };
function demo(tema, correo) {
  dato.tema = tema || 'tu operación'; if (correo) P1.elements.correo.value = correo;
  const md = $('#modulo'); if (md.open) { const o = origen; md.close(); origen = o; }
  cierraMenus(); paso(1); abrir(dm);
  (P1.elements.nombre.value ? P1.elements.tel : P1.elements.nombre).focus();
}
const error = (i, t) => { i.setAttribute('aria-invalid', !!t); i.parentNode.querySelector('.er').textContent = t; return !t; };
const reglas = {
  nombre: v => v.trim().length > 1 ? '' : 'Escribe tu nombre.',
  correo: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Revisa tu correo.',
  tel: v => { const d = v.replace(/\D/g, ''); return d.length === 10 || (d.length === 12 && d.startsWith('52')) ? '' : 'Escribe un teléfono de 10 dígitos.'; }
};
function valida(F = P1) {
  let ok = true, primero;
  for (const k in reglas) { const i = F.elements[k]; if (!error(i, reglas[k](i.value))) { ok = false; primero = primero || i; } }
  if (primero) primero.focus();
  if (ok) dato.nombre = F.elements.nombre.value.trim().split(/\s+/)[0];
  return ok;
}
for (const k in reglas) P1.elements[k].addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') error(e.target, reglas[k](e.target.value)); });
const D3 = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'], DL = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], M = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
function dias() {
  const f = $('.di', dm); if ($('label', f)) return;
  const d = new Date(); let n = 0;
  while (n < 10) { d.setDate(d.getDate() + 1); if (d.getDay() % 6 === 0 || ['25/12', '1/1'].includes(d.getDate() + '/' + (d.getMonth() + 1))) continue; n++;
    f.insertAdjacentHTML('beforeend', `<label><input type="radio" name="dia" value="${DL[d.getDay()]} ${d.getDate()} de ${M[d.getMonth()]}"><span>${D3[d.getDay()]}<b>${d.getDate()}</b>${M[d.getMonth()].slice(0, 3)}</span></label>`); }
  for (let h = 9; h < 17; h++) $('.ho-s', dm).insertAdjacentHTML('beforeend', `<label><input type="radio" name="hora" value="${h}:00"><span>${h}:00</span></label>`);
}
function horario() {
  if (CFG.CALENDAR_URL) { open(CFG.CALENDAR_URL, '_blank', 'noopener'); }
  dias(); $('h2', P2).textContent = `Elige tu horario, ${dato.nombre}`; paso(2); ($('.di :checked', dm) || $('.di input', dm)).focus(); }
P1.addEventListener('submit', e => { e.preventDefault(); if (valida()) horario(); });
window.valida = valida; window.directo = t => { dato.tema = t; abrir(dm); horario(); };
P2.addEventListener('change', () => $('.er', P2).textContent = '');
P2.addEventListener('submit', e => { e.preventDefault(); const a = P2.elements.dia.value, h = P2.elements.hora.value;
  if (!a || !h) { $('.er', P2).textContent = 'Elige un horario para seguir.'; (a ? $('.ho-s input', dm) : $('.di input', dm)).focus(); return; }
  dato.dia = a; dato.hora = h; fin(true); });
function fin(cita) {
  const n = CFG.WHATSAPP_NUMBER, msg = `Hola, soy ${dato.nombre}. Quiero una demo de SVISION sobre ${dato.tema}.` + (cita ? ` Elegí el ${dato.dia} a las ${dato.hora}.` : '');
  $('h2', P3).textContent = `Listo, ${dato.nombre}`;
  $('.dm-s', P3).textContent = (cita ? `Elegiste ${dato.dia}, ${dato.hora}. ` : '') + (n ? (cita ? 'Envíanos el mensaje para confirmar.' : 'Envíanos el mensaje y seguimos por ahí.') : 'WhatsApp por confirmar. Este es un sitio de muestra: no se envió ni se agendó nada.');
  $('.dm-m', P3).textContent = msg;
  const a = $('.wa', P3); a.hidden = !n; if (n) a.href = `https://wa.me/${n}?text=${encodeURIComponent(msg)}`; else a.removeAttribute('href');
  $('.fin', P3).hidden = !!n; $('[data-back]', P3).textContent = cita ? 'Cambiar horario' : 'Elegir horario';
  paso(3); $('h2', P3).focus();
}
$$('[data-wa]', dm).forEach(b => b.addEventListener('click', () => { if (P1.hidden || valida()) fin(false); }));
$$('[data-back]', dm).forEach(b => b.addEventListener('click', () => { const n = +b.dataset.back; if (n === 2) { dias(); $('h2', P2).textContent = `Elige tu horario, ${dato.nombre}`; } paso(n); $('input', n === 1 ? P1 : P2).focus(); }));
$('.fin', dm).addEventListener('click', () => { sessionStorage.setItem('sv-nombre', dato.nombre); location.href = 'gracias.html'; });
$$('.fm').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); demo(f.dataset.tema, f.correo.value); }));

/* ---------- módulos ---------- */
function modulo(k) { const d = $('#modulo'); $('.md-c', d).replaceChildren($('#t-' + k).content.cloneNode(true)); cierraMenus(); abrir(d); }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-demo],[data-mod]'); if (!b) return;
  b.dataset.mod ? modulo(b.dataset.mod) : demo(b.dataset.demo);
});

/* ---------- menús ---------- */
const velo = $('.velo'), mov = $('#movil'), hb = $('.hd-m'); let tm;
function cierraMega() { $$('.mg.on').forEach(m => m.classList.remove('on')); $$('[data-mega]').forEach(b => b.setAttribute('aria-expanded', false)); velo.classList.remove('on'); }
function cierraMenus() { cierraMega(); if (!mov.hidden) menu(false); }
function mega(b) { clearTimeout(tm); $$('.mg').forEach(m => m.classList.toggle('on', m.id === 'mg-' + b.dataset.mega)); $$('[data-mega]').forEach(x => x.setAttribute('aria-expanded', x === b)); velo.classList.add('on'); }
$$('[data-mega]').forEach(b => {
  b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') mega(b); });
  b.addEventListener('click', e => { if (b.getAttribute('aria-expanded') === 'true' && e.detail === 0) cierraMenus(); else { mega(b); if (e.detail === 0) setTimeout(() => $('button,a', $('#mg-' + b.dataset.mega)).focus(), 60); } });
});
$$('.hd-n a,.hd-r').forEach(a => a.addEventListener('pointerenter', cierraMega));
const hd = $('.hd'); hd.addEventListener('pointerleave', () => tm = setTimeout(cierraMega, 180)); hd.addEventListener('pointerenter', () => clearTimeout(tm));
hd.addEventListener('focusout', e => { if (e.relatedTarget && !hd.contains(e.relatedTarget)) cierraMega(); });
$$('.mg-l button').forEach(b => ['pointerenter', 'focus'].forEach(t => b.addEventListener(t, () => { $$('.mg-l button').forEach(x => x.classList.toggle('on', x === b)); $$('.mg-v').forEach(v => v.classList.toggle('on', v.dataset.v === b.dataset.mod)); })));
function menu(s) { mov.hidden = !s; hb.setAttribute('aria-expanded', s); hb.setAttribute('aria-label', s ? 'Cerrar menú' : 'Abrir menú'); document.documentElement.style.overflow = s ? 'hidden' : ''; }
hb.addEventListener('click', () => menu(mov.hidden));
$$('.mv a').forEach(a => a.addEventListener('click', () => menu(false)));
addEventListener('keydown', e => { if (e.key !== 'Escape') return; const b = $('[data-mega][aria-expanded=true]'); if (b) { b.focus(); cierraMenus(); } else if (!mov.hidden) { menu(false); hb.focus(); } else if (window.cierraFicha) cierraFicha(); });

/* ---------- película de portada ---------- */
if ($('.hr-f')) {
const es = $$('.es'), pg = $$('.pg'), pau = $('.pau'); let act = 0, t0 = 0, pas = 0, quieto = calma.matches, visible = true;
function cargaV(v) { if (v && !v.src) v.src = v.dataset.src + (innerWidth > 2700 ? '-3840.mp4' : innerWidth * devicePixelRatio > 1400 ? '-2560.mp4' : '-1280.mp4'); }
function toca(v) { if (v && !quieto && visible) { cargaV(v); v.play().catch(() => {}); } }
function escena(n) {
  es.forEach((s, i) => { s.classList.toggle('on', i === n); s.setAttribute('aria-hidden', i !== n); const v = $('video', s); if (v) { if (i === n) { if (n !== act) v.currentTime = 0; toca(v); } else setTimeout(() => { if (act !== i) v.pause(); }, 500); } });
  pg.forEach((b, i) => { b.classList.toggle('on', i === n); b.setAttribute('aria-pressed', i === n); $('circle', b).style.strokeDashoffset = 97.4; $('span', b).textContent = es[i].dataset.s; });
  act = n; pas = 0; t0 = 0; const sig = $('img[loading=lazy]', es[(n + 1) % es.length]); if (sig && !quieto) sig.loading = 'eager';
}
pg.forEach((b, i) => b.addEventListener('click', () => escena(i)));
function pausa(s) { quieto = s; pau.classList.toggle('off', s); pau.setAttribute('aria-label', s ? 'Reproducir película' : 'Pausar película'); const v = $('video', es[act]); if (v) s ? v.pause() : toca(v); es.forEach(x => x.firstElementChild.style.animationPlayState = s ? 'paused' : ''); }
pau.addEventListener('click', () => pausa(!quieto));
function tic(t) {
  if (t0 && !quieto && visible && !$('dialog[open]') && !document.hidden) pas += Math.min(t - t0, 100); t0 = t;
  const s = +es[act].dataset.s, q = Math.min(pas / 1000 / s, 1);
  $('circle', pg[act]).style.strokeDashoffset = 97.4 * (1 - q); const r = String(Math.max(Math.ceil(s - pas / 1000), 1)), sp = $('span', pg[act]); if (sp.textContent !== r) sp.textContent = r;
  if (q >= 1) escena((act + 1) % es.length);
  requestAnimationFrame(tic);
}
new IntersectionObserver(([e]) => { visible = e.isIntersecting; const v = $('video', es[act]); if (v) visible ? toca(v) : v.pause(); }).observe($('.hr-f'));
escena(0); pausa(quieto); if (!quieto) requestAnimationFrame(tic);
calma.addEventListener('change', e => { pausa(e.matches); if (!e.matches) requestAnimationFrame(tic); });
}

/* ---------- carruseles ---------- */
$$('[data-car]').forEach(c => {
  const t = $('.cr-t', c), a = $('.fl-a', c), b = $('.fl-b', c); let anim;
  const li = () => $$(':scope>li', t), sangria = () => parseFloat(getComputedStyle(t).scrollPaddingLeft) || 0;
  const pos = () => li().map(x => Math.min(x.offsetLeft - t.offsetLeft - sangria(), t.scrollWidth - t.clientWidth));
  const estado = () => { a.disabled = t.scrollLeft < 8; b.disabled = t.scrollLeft > t.scrollWidth - t.clientWidth - 8; };
  function ir(d) {
    const p = pos(), i = p.reduce((m, x, k) => Math.abs(x - t.scrollLeft) < Math.abs(p[m] - t.scrollLeft) ? k : m, 0), fin = p[Math.max(0, Math.min(p.length - 1, i + d))], ini = t.scrollLeft;
    if (calma.matches) { t.scrollLeft = fin; return; }
    cancelAnimationFrame(anim); t.classList.add('mueve'); let z;
    const bez = x => { let lo = 0, hi = 1, m; for (let k = 0; k < 20; k++) { m = (lo + hi) / 2; (3 * (1 - m) ** 2 * m * .45 + 3 * (1 - m) * m * m * .2 + m ** 3 < x) ? lo = m : hi = m; } return 3 * (1 - m) * m * m + m ** 3; };
    anim = requestAnimationFrame(function f(n) { z = z || n; const q = Math.min((n - z) / 640, 1); t.scrollLeft = ini + (fin - ini) * bez(q); if (q < 1) anim = requestAnimationFrame(f); else t.classList.remove('mueve'); });
  }
  a.addEventListener('click', () => ir(-1)); b.addEventListener('click', () => ir(1));
  t.addEventListener('keydown', e => { if (e.target === t && /Arrow(Left|Right)/.test(e.key)) { e.preventDefault(); ir(e.key === 'ArrowRight' ? 1 : -1); } });
  t.addEventListener('scroll', estado, { passive: true }); addEventListener('resize', estado); estado();
});

/* ---------- equipos sobre la foto ---------- */
if ($('.pl-f')) {
const plf = $('.pl-f'), po = $('.po'); let ult;
new IntersectionObserver((e, o) => e.forEach(x => { if (x.isIntersecting) { plf.classList.add('ve'); o.disconnect(); } }), { threshold: .25 }).observe(plf);
function ficha(b) {
  $$('.ho').forEach(h => { h.classList.toggle('on', h === b); h.setAttribute('aria-expanded', h === b); }); plf.classList.toggle('hay', !!b);
  if (!b) { po.hidden = true; if (ult) ult.focus({ preventScroll: true }); ult = null; return; }
  ult = b; $('.po-c', po).replaceChildren($('#q-' + b.dataset.eq).content.cloneNode(true)); po.hidden = false; po.classList.add('va');
  const W = plf.clientWidth, H = plf.clientHeight, x = b.offsetLeft + b.offsetWidth / 2, y = b.offsetTop + b.offsetHeight / 2, r = b.offsetWidth / 2 + 16;
  po.style.left = (x + r + 390 < W - 16 ? x + r : x - r - 390) + 'px'; po.style.top = Math.max(16, Math.min(y - po.offsetHeight / 2, H - po.offsetHeight - 16)) + 'px';
  po.offsetWidth; po.classList.remove('va');
}
$$('.ho').forEach(b => b.addEventListener('click', () => ficha(b === ult ? null : b)));
$('.po-x').addEventListener('click', () => ficha(null));
window.cierraFicha = () => { if (!po.hidden) ficha(null); };
}

/* ---------- pestañas ---------- */
const tb = $$('[role=tab]');
function tab(b, foco) { tb.forEach(x => { const s = x === b; x.setAttribute('aria-selected', s); x.tabIndex = s ? 0 : -1; $('#' + x.getAttribute('aria-controls')).classList.toggle('on', s); }); if (foco) b.focus(); if (chico()) b.parentNode.scrollTo({ left: b.offsetLeft - 20, behavior: calma.matches ? 'auto' : 'smooth' }); }
tb.forEach((b, i) => { b.addEventListener('click', () => tab(b)); b.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); tab(tb[(i + d + tb.length) % tb.length], true); } }); });

/* ---------- pie en celular ---------- */
const mq = matchMedia('(max-width:1023px)'), pie = () => $$('.ft-c').forEach(d => d.open = !mq.matches);
mq.addEventListener('change', () => { pie(); cierraMenus(); }); pie();
$$('.ft-c summary').forEach(s => s.addEventListener('click', e => { if (!mq.matches) e.preventDefault(); }));
})();
