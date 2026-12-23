(() => {
const { $, $$, mxn, esc, CAT, por, quieto, movil, limpia, agrega, abrePop, datos, REG, marca, carrito, WHATSAPP } = window.NC;
const G = { restaurante: 'R', reposteria: 'P', carniceria: 'C', abarrotes: 'A' };
/* Aparición al entrar en vista */
const ver = $$('.rev,.ub,.uc,.sg,.linea,.etq');
const alVer = new Map();
const muestra = e => { e.classList.add('ve'); alVer.get(e)?.() };
/* Línea a escala */
$$('.linea').forEach(l => { const fs = $$('figure', l), b = $$('[data-i]', l), T = $('[data-tot]', l), P = $('[data-pre]', l), C = $('.cota', l), k = parseFloat(getComputedStyle(l).getPropertyValue('--k'));
  const pinta = () => { const on = fs.filter(f => !f.hidden); T.textContent = on.length ? on.reduce((s, f) => s + +f.dataset.w, 0) + ' cm de frente' : 'Elige un equipo'; P.textContent = mxn(on.reduce((s, f) => s + +f.dataset.p, 0));
    C.style.width = Math.max(190, on.length ? on.at(-1).getBoundingClientRect().right - on[0].getBoundingClientRect().left : 0) + 'px'; $('[data-linea]', l).disabled = !on.length };
  b.forEach(x => x.onclick = () => { l.classList.add('usa'); const f = fs.find(f => f.dataset.id === x.dataset.i), p = new Map(fs.filter(f => !f.hidden).map(f => [f, f.getBoundingClientRect().left])); f.hidden = !f.hidden; x.setAttribute('aria-pressed', !f.hidden);
    if (!quieto.matches) p.forEach((x0, g) => { if (g.hidden) return; const d = x0 - g.getBoundingClientRect().left; if (d) g.animate([{ translate: d + 'px 0' }, { translate: '0 0' }], { duration: 450, easing: 'cubic-bezier(0,0,.2,1)' }) }); pinta() });
  $('[data-linea]', l).onclick = () => agrega(fs.filter(f => !f.hidden).map(f => f.dataset.id)); pinta(); $$('img', l).forEach(i => i.addEventListener('load', pinta)); addEventListener('resize', pinta) });
/* Báscula */
$$('.etq').forEach(e => { const r = $('input', e), O = $('[data-kg]', e), K = $('[data-kg2]', e), T = $('[data-to]', e), S = $('svg path', e); let t;
  const cod = v => { let x = 0, d = '', n = Math.round(v * 1000) + 7; while (x < 188) { n = (n * 73 + 41) % 997; const w = 1 + n % 3; d += `M${x + w / 2} 0V34`; if (w > 2) d += `M${x + w / 2 + .8} 0V34`; x += w + 1.6 + n % 2 } S.setAttribute('d', d) };
  const tik = v => { K.textContent = v.toFixed(3) + ' kg'; T.textContent = mxn(Math.round(v * 1e4) / 100); cod(v) }; tik(+r.value); O.textContent = (+r.value).toFixed(3);
  r.oninput = () => { const v = +r.value; O.textContent = v.toFixed(3); clearTimeout(t); t = setTimeout(() => { tik(v); e.classList.remove('otra'); void e.offsetWidth; e.classList.add('otra') }, 260) };
  alVer.set(e, () => { if (quieto.matches) return; const F = +r.value, t0 = performance.now() + 200, f = n => { const k = Math.min(1, Math.max(0, (n - t0) / 900)); const v = F * (1 - (1 - k) ** 3); if (+r.value !== F) return; O.textContent = (k < 1 ? Math.round(v * 200) / 200 : F).toFixed(3); if (k < 1) requestAnimationFrame(f) }; requestAnimationFrame(f) }) });
/* Masa por tanda */
$$('[data-esc=masa]').forEach(s => { const b = $$('[data-t]', s); b.forEach(x => x.onclick = () => { b.forEach(y => y.setAttribute('aria-pressed', y === x)); $$('.bar li', s).forEach(l => { const v = +(x.dataset.t === '1' ? l.dataset.a : l.dataset.b); $('i', l).style.setProperty('--v', v / 15); $('b', l).textContent = v + ' kg' }) }) });
/* Temperatura */
$$('[data-esc=temp]').forEach(s => { const r = $('input', s), f = () => { const v = +r.value; $('[data-gr]', s).textContent = String(v).replace('-', '−'); r.setAttribute('aria-valuetext', v + ' grados'); $$('.tem li', s).forEach(l => l.classList.toggle('no', v < +l.dataset.a || v > +l.dataset.b)) }; r.oninput = f; f() });
if (quieto.matches || !('IntersectionObserver' in window)) ver.forEach(muestra);
else { const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { o.unobserve(e.target); muestra(e.target) } }), { threshold: .2, rootMargin: '0px 0px -6% 0px' }); ver.forEach(e => o.observe(e)) }
/* Carril de estaciones */
$$('.carril').forEach(c => { const L = $$('li', c), [a, b] = $$('.flc button', c.parentElement); let i = 2;
  const cerca = () => { const m = c.scrollLeft + c.clientWidth / 2; return L.reduce((k, l, j) => Math.abs(l.offsetLeft + l.offsetWidth / 2 - m) < Math.abs(L[k].offsetLeft + L[k].offsetWidth / 2 - m) ? j : k, 0) };
  const est = () => { i = cerca(); L.forEach((l, j) => l.classList.toggle('on', j === i)); a.disabled = i === 0; b.disabled = i === L.length - 1 };
  const ir = (j, s = true) => c.scrollTo({ left: L[j].offsetLeft + L[j].offsetWidth / 2 - c.clientWidth / 2, behavior: s && !quieto.matches ? 'smooth' : 'instant' });
  c.style.position = 'relative'; ir(movil.matches ? 0 : 2, false); est(); c.addEventListener('scroll', est, { passive: true }); a.onclick = () => ir(Math.max(0, i - 1)); b.onclick = () => ir(Math.min(L.length - 1, i + 1)); addEventListener('resize', () => ir(i, false)) });
/* Botón flotante */
{ const f = $('.flota'); if (f) { const a = $('.uh'), z = $('.ud'), p = $('.pie'); const e = () => { const h = innerHeight, d = z.getBoundingClientRect(); f.classList.toggle('on', a.getBoundingClientRect().bottom < 0 && !(d.top < h && d.bottom > 0) && p.getBoundingClientRect().top > h) }; addEventListener('scroll', e, { passive: true }); e() } }
/* Formularios */
$$('.fd,.fcor').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); let p; const o = {}; for (const c of f.elements) { if (!c.name) continue; o[c.name] = c.value.trim(); const t = REG[c.name]?.(c.value) || ''; marca(c, t); if (t) p ||= c } if (p) return p.focus(); o.giro = f.dataset.giro; datos(o, f.matches('.fd') ? 2 : 1) }));
$$('.fd,.fcor').forEach(f => f.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') && !REG[e.target.name]?.(e.target.value)) marca(e.target, '') }));
/* Tarjeta de producto */
const mas = '<svg class="ic" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12"/></svg>';
const corto = c => (c.m ? c.n.replace(c.m, '').replace(/\s+/g, ' ').replace(/ ,/g, ',').trim() : c.n).replace(/(\w)-(?=\w)/g, '$1-\u2060');
const tarj = c => `<li class="prod"><a class="pt" href="producto.html?id=${c.id}"><img src="img/p-${c.id}.webp" alt="${esc(c.n)}" width="335" height="419" loading="lazy"></a><p class="pm">${esc(c.m || 'Naresa Cheff')}</p><h3><a href="producto.html?id=${c.id}">${esc(corto(c))}</a></h3><p class="pd">${esc(c.d || c.f)}</p><div class="pp"><span>${mxn(c.p)}</span><button class="btn gris" data-agrega="${c.id}" aria-label="Agregar ${esc(c.n)} a cotización"><b>Agregar a cotización</b>${mas}</button></div></li>`;
/* Catálogo */
{ const f = $('.fil'); if (f) { const u = new URLSearchParams(location.search), R = $('.rej'), S = $('.cta'), M = $('.mas'), Q = $('[data-limpia]'); let q = u.get('q') || '', n = 24;
  for (const c of f.elements) if (c.name) { const v = u.get(c.name); if (v && [...c.options].some(o => o.value === v)) c.value = v }
  if (q) $('.cab1 .busca input').value = q;
  const sin = w => w.length > 4 ? w.replace(/(es|s)$/, '') : w, SIN = { vitrina: 'vitrina', horno: 'horno' };
  const pinta = nuevo => { const v = Object.fromEntries(new FormData(f)), [lo, hi] = (v.precio || '-').split('-').map(Number), t = limpia(q.trim()).split(/\s+/).filter(Boolean);
    let r = CAT.filter(c => (!v.giro || !c.g || c.g.includes(G[v.giro])) && (!v.familia || c.f === v.familia) && (!v.marca || c.m === v.marca) && (!v.precio || (c.p >= lo && (!hi || c.p < hi))) && t.every(w => limpia(c.n + ' ' + c.m + ' ' + c.f).includes(sin(w))));
    if (v.giro) r.sort((a, b) => !a.g - !b.g); if (t.length) r.sort((a, b) => limpia(b.n).startsWith(sin(t[0])) - limpia(a.n).startsWith(sin(t[0])));
    if (v.orden === 'menor') r.sort((a, b) => a.p - b.p); if (v.orden === 'mayor') r.sort((a, b) => b.p - a.p); if (v.orden === 'nombre') r.sort((a, b) => a.n.localeCompare(b.n, 'es'));
    S.textContent = `${r.length} ${r.length === 1 ? 'equipo' : 'equipos'}${q ? ` para “${q}”` : ''}`; Q.hidden = !(q || v.giro || v.familia || v.marca || v.precio);
    R.innerHTML = r.length ? r.slice(0, n).map(tarj).join('') : '<li class="nada">No encontramos ese equipo aquí. Un asesor puede buscarlo contigo.<button class="btn azul" data-popup="asesor">Hablar con un asesor</button></li>'; M.hidden = r.length <= n;
    if (nuevo) { const w = new URLSearchParams(Object.entries(v).filter(x => x[1])); if (q) w.set('q', q); history.replaceState(null, '', w.size ? '?' + w : location.pathname) } };
  f.onchange = () => { n = 24; pinta(1) }; f.onsubmit = e => e.preventDefault(); Q.onclick = () => { f.reset(); for (const c of f.elements) c.value = ''; q = ''; $('.cab1 .busca input').value = ''; n = 24; pinta(1) }; M.onclick = () => { const k = n; n += 24; pinta(); R.children[k]?.querySelector('a').focus({ preventScroll: true }) }; pinta() } }
/* Producto */
{ const g = $('.pdg'); if (g) { const id = new URLSearchParams(location.search).get('id'), c = por[id], F = (window.FICHAS || {})[id];
  if (!c) { $('.miga').insertAdjacentHTML('afterend', '<div class="nada"><h1>No encontramos ese equipo.</h1><a class="btn osc" href="catalogo.html">Ver el catálogo</a></div>') }
  else { g.hidden = false; document.title = c.n + ' | Naresa Cheff'; $('.pmk').textContent = c.m; if (!c.m) $('.pmk').hidden = true; $('.inf h1').textContent = c.n.replace(/(\w)-(?=\w)/g, '$1-\u2060'); $('.prc').textContent = mxn(c.p); const mf = $('[data-mf]'); mf.textContent = c.f; mf.href = 'catalogo.html?familia=' + encodeURIComponent(c.f);
    const f = F?.f || [], b = F?.b || [], cor = [...b].sort((x, y) => 0).slice(0, 2).join('. '); const C = $('.cor'); C.textContent = cor ? cor + '.' : ''; C.hidden = !cor;
    const n = F?.n || ['f'], m = $('.min'), u = $('.gra ul'); u.innerHTML = n.map((t, i) => `<li><img src="img/g/${id}-${i + 1}.webp" alt="${t === 'p' ? 'Medidas de ' : ''}${esc(c.n)}${i && t !== 'p' ? ', foto ' + (i + 1) : ''}" ${i ? 'loading="lazy"' : ''}></li>`).join('');
    m.innerHTML = n.length > 1 ? n.map((t, i) => `<button aria-pressed="${!i}" aria-label="${t === 'p' ? 'Ver medidas' : 'Ver foto ' + (i + 1)}"><img src="img/g/${id}-${i + 1}.webp" alt="" loading="lazy"></button>`).join('') : ''; const B = $$('button', m); if (!B.length) { m.hidden = true; $('.gal').style.gridTemplateColumns = '1fr' }
    $$('.gra img').forEach(i => { const f = () => { const s = devicePixelRatio > 1 ? 1.5 : 1; i.style.maxWidth = `min(86%,${Math.round(i.naturalWidth / s)}px)`; i.style.maxHeight = `min(86%,${Math.round(i.naturalHeight / s)}px)` }; i.complete && i.naturalWidth ? f() : i.addEventListener('load', f) });
    const paso = () => (u.children[1] || u.children[0]).offsetLeft - u.children[0].offsetLeft || u.clientWidth, dos = x => String(x).padStart(2, '0'), cnt = $('.cnt'), cuenta = () => { const k = Math.min(n.length - 1, Math.round(u.scrollLeft / paso())); B.forEach((x, i) => x.setAttribute('aria-pressed', i === k)); $('span', cnt).textContent = dos(k + 1) + ' / ' + dos(n.length); $('i', cnt).style.setProperty('--v', (k + 1) / n.length) }; cnt.hidden = n.length < 2; cuenta();
    B.forEach((x, i) => x.onclick = () => u.scrollTo({ left: i * paso(), behavior: quieto.matches ? 'auto' : 'smooth' })); u.addEventListener('scroll', cuenta, { passive: true });
    $('.d1').innerHTML = b.length ? '<ul>' + (b.length > 3 ? b.slice(2) : b).map(x => `<li>${esc(x)}</li>`).join('') + '</ul>' : '<p>Pide la ficha técnica a un asesor.</p>'; $('.d2').innerHTML = f.length ? '<dl>' + f.map(([a, x]) => `<div><dt>${esc(a)}</dt><dd>${esc(x)}</dd></div>`).join('') + '</dl>' : `<p>${n.includes('p') ? 'Mira el plano con medidas en las fotos.' : 'Un asesor te confirma las medidas antes de cotizar.'}</p>`;
    const V = [['b7', '7 L'], ['b10', '10 L'], ['b20', '20 L'], ['b30', '30 L']]; if (V.some(x => x[0] === id)) $('.var').innerHTML = '<p>Capacidad</p><div>' + V.map(([i, t]) => `<a href="producto.html?id=${i}"${i === id ? ' aria-current="page"' : ''}>${t}</a>`).join('') + '</div>';
    let k = 1; $$('[data-c]').forEach(x => x.onclick = () => { k = Math.max(1, k + +x.dataset.c); $('.acc span').textContent = k }); $('[data-suma]').onclick = $('[data-suma2]').onclick = () => agrega(Array(k).fill(id)); $('[data-suma2]').innerHTML = `Agregar a cotización<span aria-hidden="true">|</span>${mxn(c.p)}`; new IntersectionObserver(([x]) => $('.fija').classList.toggle('va', !x.isIntersecting && x.boundingClientRect.top > 0)).observe($('.acc'));
    const r = CAT.filter(x => x.f === c.f && x.id !== id).sort((x, y) => (y.m === c.m) - (x.m === c.m) || Math.abs(x.p - c.p) - Math.abs(y.p - c.p)).slice(0, 4); if (r.length) { $('.rel').hidden = false; $('.rel ul').innerHTML = r.map(tarj).join('') } } } }
/* Cotización completa */
{ const z = $('.czb'); if (z) { const pinta = () => { const l = carrito(); z.innerHTML = !l.length ? '<div class="czv"><p>Aún no agregas equipos. Empieza por tu giro.</p><a class="btn azul" href="index.html#giros">Ver giros</a></div>' : '<ul>' + l.map(({ id, c }) => { const p = por[id]; return `<li><img src="img/p-${id}.webp" alt="" width="120" height="120"><b><a href="producto.html?id=${id}">${esc(p.n)}</a></b><span>${mxn(p.p * c)}</span><div class="can"><button data-zm="-1" data-id="${id}" aria-label="Quitar uno de ${esc(p.n)}">−</button><span>${c}</span><button data-zm="1" data-id="${id}" aria-label="Agregar otro ${esc(p.n)}">+</button></div><button class="quita" data-zm="0" data-id="${id}">Quitar</button></li>` }).join('') + `</ul><div class="czr"><p class="tot"><span>Total de referencia</span><span>${mxn(l.reduce((s, x) => s + por[x.id].p * x.c, 0))} MXN</span></p><small>Un asesor confirma contigo precio, disponibilidad y envío.</small><button class="btn azul" data-popup="cotizacion">Pedir mi cotización</button><a class="tx" href="catalogo.html">Seguir viendo equipos</a></div>` };
  z.onclick = e => { const b = e.target.closest('[data-zm]'); if (!b) return; carrito(b.dataset.id, +b.dataset.zm); ($(`[data-zm="${b.dataset.zm}"][data-id="${b.dataset.id}"]`, z) || $('a,button', z))?.focus() }; addEventListener('cotizacion', pinta); pinta() } }
/* Gracias */
{ const b = $('[data-gwa]'); if (b) { let m = ''; try { m = sessionStorage.getItem('naresa-v2-mensaje') || '' } catch {} const p = $('.gc .msj'); if (m) { p.textContent = m; p.hidden = false }
  b.onclick = () => { if (WHATSAPP) return open(`https://wa.me/${WHATSAPP}${m ? '?text=' + encodeURIComponent(m) : ''}`, '_blank', 'noopener'); if (m) navigator.clipboard?.writeText(m).catch(() => {}); $('.gc small').innerHTML = `${m ? 'Copiamos tu mensaje. ' : ''}WhatsApp por conectar. Llámanos al <a href="tel:+526444640014">(644) 464-0014</a>.` } } }
})();
