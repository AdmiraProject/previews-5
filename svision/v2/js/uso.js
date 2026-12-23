(() => {
'use strict';
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const calma = matchMedia('(prefers-reduced-motion:reduce)');

/* ---------- película ---------- */
const caja = $('.uf0');
if (caja) {
  const v = $('video', caja), b = $('.pau', caja); let quieto = calma.matches, ve = true;
  const pon = () => { if (!quieto && ve) { if (!v.src) v.src = v.dataset.src + (caja.offsetHeight * devicePixelRatio > 1080 || caja.dataset.solo ? '-g.mp4' : '-c.mp4'); v.play().catch(() => {}); } else v.pause(); b.classList.toggle('off', quieto); b.setAttribute('aria-label', quieto ? 'Reproducir película' : 'Pausar película'); };
  // las tarjetas siguen al equipo mientras la cámara se mueve
  const P = $('.pista', caja), tg = $$('.tg', caja);
  if (P) { const { dt, p } = JSON.parse(P.textContent); (function sigue() { if (!v.paused) { const q = v.currentTime / dt; tg.forEach((t, i) => { const a = p[i], k = Math.min(Math.floor(q), a.length - 1), n = a[(k + 1) % a.length], f = q - k; ['--x', '--y'].forEach((c, j) => t.style.setProperty(c, a[k][j] + (n[j] - a[k][j]) * Math.min(f, 1) + '%')); }); } requestAnimationFrame(sigue); })(); }
  b.addEventListener('click', () => { quieto = !quieto; pon(); }); calma.addEventListener('change', e => { quieto = e.matches; pon(); });
  new IntersectionObserver(([e]) => { ve = e.isIntersecting; pon(); }).observe(caja); pon();
}

/* ---------- índice de la página ---------- */
const nav = $('.un');
if (nav) {
  const li = $$('a', nav), sec = li.map(a => $(a.getAttribute('href'))); let act;
  const marca = () => { let k = 0; sec.forEach((s, i) => { if (s.getBoundingClientRect().top < 120) k = i; }); if (k === act) return; act = k; li.forEach((a, i) => i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); const u = $('ul', nav); if (u.scrollWidth > u.clientWidth) u.scrollTo({ left: li[k].offsetLeft - 20, behavior: calma.matches ? 'auto' : 'smooth' }); };
  addEventListener('scroll', marca, { passive: true }); addEventListener('resize', marca); marca();
}

/* ---------- escena ---------- */
const E = $('.ue');
if (E) {
  const modo = E.dataset.modo, ho = $$('.uh', E), ar = $$('.ue-a', E), up = $$('.up', E), z = $('.ue-z', E); let n = 0, h = 0;
  const libres = () => ho.map((_, i) => i).filter(i => !ho[i].classList.contains('fuera'));
  function ver(i) {
    n = i; ho.forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', k === i); }); ar.forEach((a, k) => a.classList.toggle('on', k === i));
  }
  function pildora(k) { h = k; up.forEach((b, i) => { b.classList.toggle('on', i === k); b.setAttribute('aria-pressed', i === k); }); const b = up[k], u = b && b.parentNode; if (u && u.scrollWidth > u.clientWidth) u.scrollTo({ left: b.offsetLeft - 20, behavior: calma.matches ? 'auto' : 'smooth' }); }
  function acerca(i) {
    if (i === null) { z.style.transform = ''; z.style.setProperty('--k', 1); return; }
    const s = 1.6, x = parseFloat(ho[i].style.getPropertyValue('--x')), y = parseFloat(ho[i].style.getPropertyValue('--y')), t = v => Math.max(100 - 100 * s, Math.min(0, 50 - v * s));
    z.style.setProperty('--k', 1 / s); z.style.transform = `translate(${t(x)}%,${t(y)}%) scale(${s})`;
  }
  const lugar = i => up.findIndex(b => b.textContent === ar[i].dataset.g);
  up.forEach((b, k) => b.addEventListener('click', () => {
    pildora(k);
    if (modo === 'historial') $$('.hi', E).forEach(o => o.hidden = +o.dataset.h !== k);
    if (modo === 'estado') { ho.forEach((c, i) => c.classList.toggle('fuera', k > 0 && ar[i].dataset.g !== b.textContent)); const l = libres(); if (!l.includes(n)) ver(l[0]); }
    if (modo === 'lugar') { if (!k) acerca(null); else { const i = ar.findIndex(a => a.dataset.g === b.textContent); ver(i); acerca(i); } }
  }));
  const toca = i => { if (modo === 'estado' && ho[i].classList.contains('fuera')) { pildora(0); ho.forEach(c => c.classList.remove('fuera')); } ver(i); if (modo === 'lugar') { pildora(lugar(i)); acerca(i); } };
  ho.forEach((b, i) => b.addEventListener('click', () => toca(i)));
  const mueve = d => { const l = libres(); toca(l[(l.indexOf(n) + d + l.length) % l.length]); };
  $('.fl-a', E).addEventListener('click', () => mueve(-1)); $('.fl-b', E).addEventListener('click', () => mueve(1));
  if (modo === 'limpieza') $$('.ue-r', E).forEach((b, i) => b.addEventListener('click', () => {
    const uso = $('#i-ok') ? '<svg class="i" aria-hidden="true"><use href="#i-ok"/></svg>' : '';
    ho[i].classList.add('hecho'); $('.i', ho[i]).outerHTML = uso; $('.ue-s', ar[i]).innerHTML = `<span class="st st-ok">${uso}Con evidencia</span>`; b.disabled = true; $('.bt-t', b).textContent = 'Limpieza registrada';
    const q = $$('.hecho', E).length; $('.ue-b', E).style.setProperty('--q', q / ho.length); $('.ue-av b', E).textContent = `${q} de ${ho.length}`;
    const f = ho.findIndex(c => !c.classList.contains('hecho')); if (f >= 0) setTimeout(() => { if (n === i) { ver(f); const r = $('.ue-r', ar[f]); let k = 0; (function foco() { r.focus({ preventScroll: true }); if (document.activeElement !== r && n === f && k++ < 90) requestAnimationFrame(foco); })(); } }, calma.matches ? 0 : 900); else $('.fl-b', E).focus({ preventScroll: true });
  }));
}

/* ---------- contacto y gracias ---------- */
const co = $('.co-f');
if (co) co.addEventListener('submit', e => {
  e.preventDefault(); const D = $('.dm-1');
  ['nombre', 'correo', 'tel'].forEach(k => D.elements[k].value = co.elements[k].value);
  if (window.valida(co)) window.directo('una consulta');
});
const g = $('.gr-h'); if (g) { const x = sessionStorage.getItem('sv-nombre'); if (x) g.textContent = `Gracias, ${x}.`; }
})();
