/* escenas de las páginas de caso */
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* números que ruedan */
  const fmt = n => n.toLocaleString('es-MX');
  const TIRA = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<b>${d}</b>`).join('');
  const rueda = (o, n) => {
    const t = fmt(n), pieza = c => c === ',' ? 'co' : 'dg'; o.setAttribute('aria-label', t);
    if (!o.firstElementChild) o.textContent = '';
    const cs = [...t].reverse(), ya = [...o.children].reverse();
    cs.forEach((c, k) => {
      let s = ya[k];
      if (!s || s.className !== pieza(c)) {
        const nuevo = document.createElement('span'); nuevo.className = pieza(c); nuevo.setAttribute('aria-hidden', 'true');
        if (c === ',') nuevo.textContent = c; else { nuevo.innerHTML = `<i>${TIRA}</i>`; nuevo.firstChild.style.transform = `translateY(-${ya.length ? 0 : c}lh)`; }
        o.prepend(nuevo); s = nuevo; if (c !== ',') s.offsetWidth;
      }
      if (c !== ',') s.firstChild.style.transform = `translateY(-${c}lh)`;
    });
    ya.slice(cs.length).forEach(s => s.remove());
  };
  const paso = (id, f) => {
    const p = $('#' + id); if (!p) return; const [a, b] = $$('button', p), o = $('output', p), d = p.dataset; let v = +d.v;
    const pon = n => { v = Math.max(+d.min, Math.min(+d.max, n)); a.disabled = v <= +d.min; b.disabled = v >= +d.max; rueda(o, v); f(v); };
    a.onclick = () => pon(v - +d.st); b.onclick = () => pon(v + +d.st); pon(v); return pon;
  };

  /* portada con cuadros: palabra a palabra, en sincronía con el riel */
  const ap = $('.a-p');
  if (ap) {
    const fr = ap.dataset.frases.split('|'), lam = $$('.lam'), gl = $$('.globos span');
    ap.setAttribute('aria-label', fr[0]); ap.innerHTML = '';
    const lin = fr.map(t => { const s = document.createElement('span'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = t.split(' ').map((w, i, l) => `<i>${w}${i < l.length - 1 ? ' ' : ''}</i>`).join(''); ap.append(s); return s; });
    lin.forEach((s, i) => i && $$('i', s).forEach(w => w.style.opacity = 0));
    gl[0] && gl[0].classList.add('on');
    let n = 0, vueltas = 0, pausa = false; const N = fr.length;
    const cambia = () => {
      const de = n, a = (n + 1) % N; n = a; const va = $$('i', lin[de]), ve = $$('i', lin[a]);
      va.forEach((w, i) => w.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-6px)' }], { duration: 500, delay: i * 40, easing: 'cubic-bezier(.7,0,.84,0)', fill: 'both' }));
      ve.forEach((w, i) => w.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: 400 + (va.length - 1) * 40 + i * 70, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' }));
      const esc = innerWidth < 900 && document.body.classList.contains('p-herencia') ? ' scale(.86)' : '', op = { duration: 700, delay: 440, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' };
      lam[de].animate([{ transform: 'translateX(0)' + esc }, { transform: 'translateX(-489px)' + esc }], op);
      lam[a].animate([{ transform: 'translateX(489px)' + esc }, { transform: 'translateX(0)' + esc }], op);
      gl.forEach((g, i) => g.classList.toggle('on', i === a));
    };
    const pared = $('.pared'); [pared, ap].forEach(e => { e.onmouseenter = () => pausa = true; e.onmouseleave = () => pausa = false; });
    if (!quieto) { const t = setInterval(() => { if (pausa || document.hidden) return; cambia(); if (n === 0 && ++vueltas === 3) clearInterval(t); }, 2500); }
  }

  /* mesa de la familia */
  paso('lugares', v => $$('.mesa img').forEach(i => i.classList.toggle('on', +i.dataset.n === v)));

  /* predio que crece con los metros */
  const dg = $('#datos');
  if (dg) {
    const v = $$('.d-v', dg), o = $$('output', dg);
    const pinta = m2 => {
      window.Dibujo.tres(m2).forEach((h, i) => v[i].innerHTML = h);
      [.7, .3, 2.8].forEach((q, i) => rueda(o[i], Math.round(m2 * q)));
    };
    paso('metros', m => { pinta(m); dg.dataset.m = m; });
    const ma = $('#m-a'), pide = f => f && f.addEventListener('submit', e => { e.preventDefault(); e.stopImmediatePropagation(); window.Origiland.abrir({ alcaldia: f.alcaldia.value || ma.value, tamano: window.Origiland.tam(+dg.dataset.m) }); }, true);
    const f = $('.a-tira form'), sinc = () => { f.alcaldia.value = ma.value; }; ma.onchange = sinc; sinc(); pide(f);
  }

  /* la casa que se va quedando vacía */
  const mu = $('#muneca');
  if (mu) {
    const c = $$('.cu', mu), orden = [0, 1, 4, 2, 5, 3, 6, 7], pinta = n => c.forEach(e => e.classList.toggle('no', orden.indexOf(+e.dataset.i) >= n));
    const p = paso('cuartos', pinta);
    if (!quieto) { p(8); let n = 8; setTimeout(function baja() { if (mu.dataset.t) return; p(--n); if (n > 3) setTimeout(baja, 420); }, 1100); $('.b-pil', mu).addEventListener('pointerdown', () => mu.dataset.t = 1); $('.b-pil', mu).addEventListener('keydown', () => mu.dataset.t = 1); }
  }

  /* antes y después */
  const pa = $('#partida');
  if (pa) {
    const r = $('input', pa), pon = v => { pa.style.setProperty('--p', v); r.value = v; }; let toca = false;
    r.addEventListener('input', () => { toca = true; pa.style.setProperty('--p', r.value); });
    if (!quieto) { const t0 = performance.now() + 700; pon(96); requestAnimationFrame(function f(t) { if (toca) return; const k = Math.max(0, Math.min(1, (t - t0) / 1800)), e = 1 - Math.pow(1 - k, 4); pon(96 - e * 46); if (k < 1) requestAnimationFrame(f); }); }
  }

  /* vistas del predio */
  const es = $('#escena');
  if (es) { const b = $$('.b-seg button', es), im = $$('.b-img img', es); b.forEach((x, i) => x.onclick = () => { b.forEach((y, j) => y.setAttribute('aria-pressed', i === j)); im.forEach((y, j) => y.classList.toggle('on', i === j)); }); }
})();
