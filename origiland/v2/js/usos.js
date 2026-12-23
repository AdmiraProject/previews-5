(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var quieto = matchMedia('(prefers-reduced-motion:reduce)').matches, e = $('#lsc');
  /* escena: 0 oculta, 1 primera parte, 2 segunda parte */
  if (e) {
    var k = e.dataset.k, T = { 'casa-grande': 2500, herencia: 1900, 'propiedad-vacia': 1500, 'ya-esta-en-venta': 0 }[k];
    $$('svg', e).forEach(function (s) { $$('.cerrada .w,.cerrada .w2', s).forEach(function (w, i) { w.style.setProperty('--d', i); }); });
    // línea enredada: x va de a a b; g es cuánto se enreda
    var L = $$('.en2', e).map(function (p) { return { p: p, a: p.dataset.a.split(',').map(Number), b: p.dataset.b.split(',').map(Number), g: +p.dataset.enr }; });
    var hilo = function (l, hasta, g) {
      var dx = l.b[0] - l.a[0], dy = l.b[1] - l.a[1], d = '', n = 220, u = Math.hypot(dx, dy), nx = dx / u, ny = dy / u;
      for (var i = 0; i <= n * hasta; i++) { var t = i / n, s = Math.pow(Math.sin(Math.PI * t), .8) * g * l.g, a = 118 * s * Math.sin(2 * Math.PI * 2.5 * t), b = 128 * s * Math.sin(2 * Math.PI * 3.5 * t + .5 * s); d += (i ? 'L' : 'M') + (l.a[0] + dx * t + nx * a - ny * b).toFixed(1) + ' ' + (l.a[1] + dy * t + ny * a + nx * b).toFixed(1); }
      l.p.setAttribute('d', d || 'M' + l.a.join(' '));
    };
    var enreda = function () {
      var t0 = 0, sale = function (x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
      e.dataset.s = 1;
      requestAnimationFrame(function f(t) {
        t0 = t0 || t; var m = t - t0, a = Math.min(1, m / 1900), b = Math.min(1, Math.max(0, (m - 2300) / 1300));
        L.forEach(function (l) { hilo(l, sale(a), 1 - sale(b)); }); if (b > .3 && e.dataset.s != 2) e.dataset.s = 2; if (b < 1) requestAnimationFrame(f);
      });
    };
    if (!quieto && 'IntersectionObserver' in window) {
      e.dataset.s = 0; L.forEach(function (l) { hilo(l, 0, 1); });
      new IntersectionObserver(function (v, o) {
        if (!v[0].isIntersecting) return; o.disconnect();
        if (L.length) return enreda();
        void e.offsetWidth; e.dataset.s = 1; setTimeout(function () { e.dataset.s = 2; }, T);
      }, { threshold: .35 }).observe(e);
    }
  }
  function radios(bs, pon) { bs.forEach(function (b, i) { var el = function (x, f) { bs.forEach(function (y) { y.setAttribute('aria-checked', y === x); y.tabIndex = y === x ? 0 : -1; }); if (f) x.focus(); pon(x); }; b.tabIndex = b.getAttribute('aria-checked') === 'true' ? 0 : -1; b.onclick = function () { el(b); }; b.onkeydown = function (v) { var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[v.key]; if (d) { v.preventDefault(); el(bs[(i + d + bs.length) % bs.length], true); } }; }); }
  /* etapa de los papeles */
  radios($$('[data-et]'), function (b) { $('#et-b').dataset.etapa = b.dataset.et; var c = b.parentNode; if (c.scrollWidth > c.clientWidth) c.scrollTo({ left: b.offsetLeft - 16, behavior: quieto ? 'auto' : 'smooth' }); });
  /* en teléfono la fila se desliza: el borde se desvanece mientras quedan etapas por ver */
  var fc = $('.ope-c'); if (fc) { var mas = function () { fc.classList.toggle('mas', fc.scrollWidth - fc.clientWidth - fc.scrollLeft > 8); }; fc.addEventListener('scroll', mas, { passive: true }); addEventListener('resize', mas); mas(); }
  /* como casa o como proyecto */
  var m = $('.mira');
  if (m) {
    var sv = $('.mi-e .iso', m), ts = [], solo = 0;
    ['pointerdown', 'keydown'].forEach(function (x) { m.addEventListener(x, function () { clearTimeout(solo); solo = -1; }); });
    var pon = function (v) {
      if (m.dataset.v === v) return; m.dataset.v = v; ts.forEach(clearTimeout);
      ts = quieto ? [(sv.dataset.s = v === '1' ? 5 : 1)] : v === '1' ? [setTimeout(function () { sv.dataset.s = 3; }, 0), setTimeout(function () { sv.dataset.s = 5; }, 450)] : [setTimeout(function () { sv.dataset.s = 3; }, 0), setTimeout(function () { sv.dataset.s = 1; }, 520)];
    };
    radios($$('[data-mv]', m), function (b) { pon(b.dataset.mv); });
    // al llegar: primero la casa y después el proyecto
    if (!quieto && 'IntersectionObserver' in window) { m.dataset.v = 0; sv.dataset.s = 1; $$('[data-mv]', m).forEach(function (b) { b.setAttribute('aria-checked', b.dataset.mv === '0'); }); new IntersectionObserver(function (v, o) { if (!v[0].isIntersecting) return; o.disconnect(); if (solo) return; solo = setTimeout(function () { if (m.dataset.v === '0') $('[data-mv="1"]', m).click(); }, 1100); }, { threshold: .5 }).observe(m); }
  }
})();
