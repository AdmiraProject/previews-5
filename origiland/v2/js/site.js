(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* menú */
  var ham = $('.ham'), menu = $('#menu');
  function abre(v) { ham.setAttribute('aria-expanded', v); ham.setAttribute('aria-label', v ? 'Cerrar menú' : 'Abrir menú'); menu.hidden = !v; document.body.classList.toggle('fijo', v); if (v) scrollTo({ top: 0, behavior: 'instant' }); }
  ham.onclick = function () { abre(menu.hidden); };
  menu.onclick = function (e) { if (e.target.closest('a,button')) abre(false); };
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { abre(false); ham.focus(); } });
  addEventListener('resize', function () { if (innerWidth > 1100 && !menu.hidden) abre(false); });

  /* ---------- la línea del predio ---------- */
  var riel = $('#riel'), main = $('main'), tramos = [], nodos = [], listo = quieto, corre = 0, t0 = 0, H0 = 0, W0 = 0;
  function pos(el) { var a = el.getBoundingClientRect(), m = main.getBoundingClientRect(); return { x: a.left - m.left, y: a.top - m.top, w: a.width, h: a.height, r: a.right - m.left, b: a.bottom - m.top, cy: (a.top + a.bottom) / 2 - m.top, cx: (a.left + a.right) / 2 - m.left }; }
  function red(p, rad) { // línea con esquinas redondeadas
    var q = []; p.forEach(function (a) { var u = q[q.length - 1]; if (!u || Math.hypot(u[0] - a[0], u[1] - a[1]) > .5) q.push(a); }); p = q;
    var f = function (x, y) { return x.toFixed(1) + ' ' + y.toFixed(1); }, d = 'M' + f(p[0][0], p[0][1]);
    for (var i = 1; i < p.length - 1; i++) {
      var a = p[i - 1], b = p[i], c = p[i + 1], l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]), r = Math.min(b[2] === undefined ? rad : b[2], l1 / 2, l2 / 2);
      d += 'L' + f(b[0] - (b[0] - a[0]) / l1 * r, b[1] - (b[1] - a[1]) / l1 * r) + 'Q' + f(b[0], b[1]) + ' ' + f(b[0] + (c[0] - b[0]) / l2 * r, b[1] + (c[1] - b[1]) / l2 * r);
    }
    var z = p[p.length - 1]; return d + 'L' + f(z[0], z[1]);
  }
  function traza() {
    var W = main.clientWidth, H = main.offsetHeight, mv = innerWidth < 768, w0 = $('.w');
    var c = { W: W, H: H, mv: mv, L: mv ? 14 : Math.max(14, pos(w0).x - 66), C: W / 2, rd: 28, k: main.dataset.k, $: $, $$: $$, pos: pos, red: function (p) { return red(p, 28); } };
    c.R = W - c.L;
    c.medio = function (a, b) { return (a.b + b.y) / 2; };
    c.filas = function (t) { return $$('[data-fila=' + t + ']').map(pos); };
    c.entre = function (l) { return l.slice(1).map(function (b, i) { return c.medio(l[i], b); }); };
    c.baja = function (pts, ys, der) { var d = !!der; ys.forEach(function (y) { pts.push([d ? c.R : c.L, y]); d = !d; pts.push([d ? c.R : c.L, y]); }); return d ? c.R : c.L; };
    var r = LINEAS[main.dataset.linea](c), P = r.P, s;
    if ($('#obra')) (function () {
    // cierre: la línea vuelve a ser el contorno del predio y encima se levanta el edificio
    var f = pos($('.final')), lo = $('#obra .lote'), m = lo.getScreenCTM(), o = main.getBoundingClientRect(), n = lo.getAttribute('d').match(/-?[\d.]+/g).map(Number), Q = [];
    for (var i = 0; i < 8; i += 2) Q.push([m.a * n[i] + m.e - o.left, m.d * n[i + 1] + m.f - o.top]); // izquierda, fondo, derecha, frente
    var cx = (Q[0][0] + Q[2][0]) / 2, cy = (Q[1][1] + Q[3][1]) / 2; Q = Q.map(function (q) { return [q[0] + Math.sign(q[0] - cx) * 5, q[1] + Math.sign(q[1] - cy) * 4, 3]; });
    Q[1][0] -= Math.sign(Q[1][0] - cx) * 5; Q[3][0] -= Math.sign(Q[3][0] - cx) * 5; Q[1][1] -= 1; Q[3][1] += 1;
    var ye = f.y + (mv ? 36 : 48), yb = Q[0][1];
    P.d = red([[c.C, f.y], [c.C, ye], [c.L, ye], [c.L, yb], Q[0], Q[3], Q[2], Q[1], Q[0]], 28);
    })();
    s = '<defs><linearGradient id="gl" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="' + H + '"><stop offset="0" stop-color="#B79CF5"/><stop offset=".12" stop-color="#8E74FA"/><stop offset=".4" stop-color="#7C63FD"/><stop offset=".72" stop-color="#52369C"/><stop offset="1" stop-color="#34207A"/></linearGradient></defs>' + (r.fondo || '');
    var ids = Object.keys(P).filter(function (k) { return P[k]; });
    ids.forEach(function (t) { if (t !== 'lote' && t !== 'd') s += '<path d="' + P[t] + '" fill="none" stroke="#E2DAF3" stroke-width="2"/>'; });
    ids.forEach(function (t) { s += '<path data-t="' + t + '" d="' + P[t] + '" fill="none" stroke="url(#gl)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'; });
    s += r.puntos || '';
    riel.setAttribute('viewBox', '0 0 ' + W + ' ' + H); riel.innerHTML = s; H0 = H; W0 = W;
    var ant = {}; tramos.forEach(function (t) { ant[t.id] = t.v / t.l; });
    tramos = $$('[data-t]', riel).map(function (p) {
      var l = p.getTotalLength(), t = { id: p.dataset.t, p: p, l: l, ys: [], ls: [], v: (ant[p.dataset.t] || 0) * l }, m = -1e9;
      if (t.id !== 'lote') for (var i = 0, n = Math.ceil(l / 10); i <= n; i++) { m = Math.max(m, p.getPointAtLength(l * i / n).y + i * .001); t.ys.push(m); t.ls.push(l * i / n); }
      p.style.strokeDasharray = l + ' ' + (l + 10); if (t.id !== 'lote') p.style.opacity = 0; return t;
    });
    nodos = $$('[data-nodo]').map(function (n) { return { el: n, y: pos(n).cy }; });
    if (listo) pinta();
  }
  function meta(t, top) {
    if (quieto || innerHeight + scrollY >= document.documentElement.scrollHeight - 4) return t.l;
    var y = innerHeight * (t.id === 'd' ? .8 : .52) - top, a = 0, b = t.ys.length - 1;
    if (y >= t.ys[b]) return t.l; if (y <= t.ys[0]) return 0;
    while (b - a > 1) { var m = (a + b) >> 1; if (t.ys[m] <= y) a = m; else b = m; }
    return t.ls[a] + (t.ls[b] - t.ls[a]) * (y - t.ys[a]) / (t.ys[b] - t.ys[a] || 1);
  }
  function pinta() {
    var sigue = false, top = main.getBoundingClientRect().top, tip = quieto ? 1e9 : innerHeight * .52 - top;
    tramos.forEach(function (t) {
      var g = t.id === 'lote' ? t.l : meta(t, top), d = g - t.v;
      if (t.id === 'lote' || quieto || Math.abs(d) < .6) t.v = g; else { t.v += Math.sign(d) * Math.min(Math.abs(d), Math.abs(d) * .14 + .5, 110); sigue = true; }
      t.p.style.strokeDashoffset = (t.l - t.v).toFixed(1); t.p.style.opacity = t.v < 1 ? 0 : 1;
      if (t.id === 'd') obra(t.v > t.l * .96 ? 5 : t.v > t.l * .5 ? 3 : 2);
    });
    nodos.forEach(function (n) { n.el.classList.toggle('on', tip >= n.y); });
    corre = sigue ? requestAnimationFrame(pinta) : 0;
  }
  function obra(n) { var i = $('#obra .iso'); if (i && i.dataset.s != n) i.dataset.s = n; }
  function pide() { if (!corre && listo) corre = requestAnimationFrame(pinta); }
  if (riel) {
    if (!quieto) obra(2);
    traza();
    if (!quieto) { // el contorno se dibuja al entrar
      var ve = function (e) { var t = tramos[0]; if (t.id !== 'lote') return; t.p.style.strokeDashoffset = t.l * (1 - e); $$('.vt', riel).forEach(function (c, i) { c.style.opacity = e > [.27, .4, .72, .82][i] ? 1 : 0; }); };
      var fin0 = function () { if (!listo) { listo = true; ve(1); pide(); } };
      var paso = function (t) { if (listo) return; t0 = t0 || t; var k = Math.min(1, (t - t0) / 1800); ve(1 - Math.pow(1 - k, 3)); if (k < 1) requestAnimationFrame(paso); else fin0(); };
      ve(0); requestAnimationFrame(paso); setTimeout(fin0, 2600);
    }
    addEventListener('scroll', pide, { passive: true });
    var tt; new ResizeObserver(function () { clearTimeout(tt); tt = setTimeout(function () { if (main.offsetHeight !== H0 || main.clientWidth !== W0) traza(); }, 60); }).observe(main);
    if (document.fonts) document.fonts.ready.then(traza);
  }

  /* aparece una vez */
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } }); }, { threshold: .3 });
  $$('.v,.m3,.fam').forEach(function (e) { io.observe(e); });

  /* escena: de la casa a lo que cabe */
  var esc = $('#escena');
  if (esc) {
    var rel = [], i0 = $('.t1 .iso'), et = function (n) { esc.dataset.s = n; i0.dataset.s = n === 4 ? 5 : n; if (n === 4) esc.classList.remove('anda'); };
    var toca = function () { rel.forEach(clearTimeout); if (quieto) return et(4); esc.classList.remove('anda'); void esc.offsetWidth; esc.classList.add('anda'); et(0); [1, 2, 3, 4].forEach(function (n) { rel.push(setTimeout(et, 500 + (n - 1) * 1500, n)); }); };
    $('#otra').onclick = function () { toca(); esc.scrollIntoView({ block: 'center', behavior: quieto ? 'auto' : 'smooth' }); };
    var i1 = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { i1.disconnect(); toca(); } }, { threshold: .45 }); i1.observe(esc);
  }

  /* zonas */
  if ($('.zmap')) {
    var zona = function (n) { $$('.zmap path').forEach(function (p) { p.classList.toggle('on', p.dataset.z === n); p.setAttribute('aria-pressed', p.dataset.z === n); }); $$('.zl button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.z === n); }); $('#zn').textContent = n; $('#zb').dataset.zona = n; };
    zona('Benito Juárez');
    $$('.zmap path,.zl button').forEach(function (e) { e.addEventListener('click', function () { zona(e.dataset.z); }); if (e.tagName === 'path') e.addEventListener('keydown', function (k) { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); zona(e.dataset.z); } }); });
  }

  /* tamaño y niveles */
  var j = $('#juega');
  if (j) {
    var est = { m: 600, n: 4 }, cambia = function (v) { var t = document.createElement('div'); t.innerHTML = v; return t.firstChild; };
    var dib = function () {
      var d = iso.datos(est.m, est.n), v = cambia(iso({ m2: est.m, n: est.n, s: quieto ? 5 : 3, vb: iso.vb, cotas: true })); $('.iso', j).replaceWith(v);
      if (!quieto) { v.getBoundingClientRect(); requestAnimationFrame(function () { v.dataset.s = 5; }); }
      var ob = $('#obra .iso'), w = cambia(iso({ m2: est.m, n: est.n, fin: 2, casa: false, s: ob.dataset.s })); ob.replaceWith(w); traza(); // el cierre muestra el edificio que armaste
      $('#jd').textContent = d.dep; $('#jt').textContent = iso.num(d.cons) + ' m² construidos, con ' + iso.num(d.libre) + ' m² libres.';
    };
    $$('.seg').forEach(function (g) {
      var bs = $$('button', g), pon = function (b, f) { bs.forEach(function (x) { x.setAttribute('aria-checked', x === b); x.tabIndex = x === b ? 0 : -1; }); if (b.dataset.m) est.m = +b.dataset.m; else est.n = +b.dataset.n; if (f) b.focus(); dib(); };
      bs.forEach(function (b, i) { b.tabIndex = b.getAttribute('aria-checked') === 'true' ? 0 : -1; b.onclick = function () { pon(b); }; b.onkeydown = function (e) { var k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (k) { e.preventDefault(); pon(bs[(i + k + bs.length) % bs.length], true); } }; });
    });
  }

  /* pestañas con dibujo */
  $$('.vf').forEach(function (vf) {
    var g = vf.dataset.g, bs = $$('[aria-controls=' + g + '-p]');
    var pon = function (i, f) {
      bs.forEach(function (b, k) { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; }); if (f) bs[i].focus();
      vf.setAttribute('aria-labelledby', g + '-t' + i); var d = TXT[g][i]; $('p', vf).textContent = d[1];
      if (g === 'sit') { var t = document.createElement('div'); t.innerHTML = iso({ tipo: d[2], m2: 600, vecinos: false, vb: [-292, -110, 494, 382] }); $('.iso', vf).replaceWith(t.firstChild); $('#sit-l').href = d[3]; }
      vf.classList.remove('camb'); void vf.offsetWidth; vf.classList.add('camb');
    };
    bs.forEach(function (b, i) { b.onclick = function () { pon(i); }; b.onkeydown = function (e) { var k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { e.preventDefault(); pon((i + k + bs.length) % bs.length, true); } }; });
  });

  /* WhatsApp en teléfono: después de la portada y sin tapar texto */
  var wa = $('.wa'), hero = $('.hero'), tw;
  if (wa) {
    var libre = function () {
      var no = false;
      if (innerWidth < 768) {
        if (hero && hero.getBoundingClientRect().bottom > 0) no = true;
        else { var a = { l: innerWidth - 74, r: innerWidth - 12, t: innerHeight - 74, b: innerHeight - 12 };
          no = $$('main h1,main h2,main h3,main p,main a,main button,main label,main select,main summary,main dt,main dd,main small,main b,.pie a,.pie p,.pie h2,.pie button').some(function (e) {
            var q = e.getBoundingClientRect(); if (!q.width || q.bottom < a.t || q.top > a.b || q.right < a.l) return false;
            if (/^(A|BUTTON|SELECT)$/.test(e.tagName)) return true; var g = document.createRange(); g.selectNodeContents(e);
            return [].some.call(g.getClientRects(), function (k) { return k.width && k.right > a.l && k.left < a.r && k.bottom > a.t && k.top < a.b; }); }); }
      }
      wa.classList.toggle('no', no);
    };
    if (innerWidth < 768) wa.classList.add('no');
    addEventListener('scroll', function () { if (innerWidth < 768) wa.classList.add('no'); clearTimeout(tw); tw = setTimeout(libre, 180); }, { passive: true });
    addEventListener('resize', libre); libre();
  }

  /* reseñas en teléfono */
  $$('.rn button').forEach(function (b) { b.onclick = function () { $('.rr').scrollBy({ left: 288 * b.dataset.d, behavior: quieto ? 'auto' : 'smooth' }); }; });
})();
