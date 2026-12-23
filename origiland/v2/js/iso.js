/* Dibujo del predio y de su edificio en isométrico. Mismo código para la página y para la construcción del sitio.
   o.tipo: edificio | casa | vacia | varios | venta     o.fin: 0 obra, 1 niveles con fachada, 2 terminado */
(function (g) {
  var T = { 450: [15, 30], 600: [20, 30], 900: [30, 30], 1200: [30, 40] };
  function r(n) { return Math.round(n * 10) / 10; }
  function iso(o) {
    o = o || {};
    var t = T[o.m2 || 600], f = t[0], d = t[1], n = o.n || 4, k = 10, H = 3.5, fin = o.fin === undefined ? 1 : o.fin, s = '', i, j;
    var P = function (x, y, z) { return [(x - y) * .866 * k, (x + y) * .5 * k - (z || 0) * k]; };
    var p = function (x, y, z) { var a = P(x, y, z); return r(a[0]) + ' ' + r(a[1]); };
    var pol = function (c, a) { return '<path class="' + c + '" d="M' + a.join('L') + 'Z"/>'; };
    var T0 = function (c, x0, y0, x1, y1, z) { return pol(c, [p(x0, y0, z), p(x1, y0, z), p(x1, y1, z), p(x0, y1, z)]); };      // plano horizontal
    var F = function (c, x0, x1, z0, z1, y) { return pol(c, [p(x0, y, z1), p(x1, y, z1), p(x1, y, z0), p(x0, y, z0)]); };        // cara a la calle
    var L = function (c, y0, y1, z0, z1, x) { return pol(c, [p(x, y0, z1), p(x, y1, z1), p(x, y1, z0), p(x, y0, z0)]); };        // cara lateral
    var box = function (x0, y0, x1, y1, z0, z1, a) { a = a || ''; return T0('t' + a, x0, y0, x1, y1, z1) + F('l' + a, x0, x1, z0, z1, y1) + L('r' + a, y0, y1, z0, z1, x1); };
    var lin = function (c, a) { return '<path class="' + c + '" d="' + a.map(function (q) { return 'M' + p.apply(0, q[0]) + 'L' + p.apply(0, q[1]); }).join('') + '"/>'; };
    // ventana con marco y dos hojas
    var vF = function (x0, x1, z0, z1, y, c) { return F('m', x0 - .14, x1 + .14, z0 - .14, z1 + .14, y) + F(c || 'w', x0, x1, z0, z1, y) + lin('h', [[[(x0 + x1) / 2, y, z0], [(x0 + x1) / 2, y, z1]]]); };
    var vL = function (y0, y1, z0, z1, x, c) { return L('m', y0 - .14, y1 + .14, z0 - .14, z1 + .14, x) + L(c || 'w2', y0, y1, z0, z1, x) + lin('h', [[[x, (y0 + y1) / 2, z0], [x, (y0 + y1) / 2, z1]]]); };
    var barF = function (x0, x1, y, z, a) { var q = [[[x0, y, z + 1], [x1, y, z + 1]]], u; for (u = x0; u <= x1 + .01; u += (x1 - x0) / Math.max(3, Math.round((x1 - x0) / .7))) q.push([[u, y, z], [u, y, z + 1]]); return F('vd', x0, x1, z, z + 1, y) + lin('bn', q); };
    var barL = function (y0, y1, x, z) { var q = [[[x, y0, z + 1], [x, y1, z + 1]]], u; for (u = y0; u <= y1 + .01; u += (y1 - y0) / Math.max(2, Math.round((y1 - y0) / .7))) q.push([[x, u, z], [x, u, z + 1]]); return L('vd', y0, y1, z, z + 1, x) + lin('bn', q); };
    var bola = function (x, y, z, R, c) { var a = P(x, y, z); return '<circle class="' + c + '" cx="' + r(a[0]) + '" cy="' + r(a[1]) + '" r="' + r(R) + '"/>'; };
    var mata = function (x, y, z, e) { return bola(x, y, z + .5 * e, 7 * e, 'v1') + bola(x + .5 * e, y - .2, z + .9 * e, 5.5 * e, 'v2') + bola(x - .4 * e, y + .3, z + .8 * e, 5 * e, 'v3'); };
    var jaca = function (x, y, e) { // jacaranda
      var a = P(x, y, 0), X = a[0], Y = a[1], h = 46 * e, q = [[0, -h, 27, 'j1'], [-23, -h + 9, 19, 'j2'], [24, -h + 7, 20, 'j2'], [-13, -h - 17, 20, 'j2'], [14, -h - 18, 19, 'j3'], [-2, -h - 9, 17, 'j3'], [-26, -h + 1, 10, 'j3'], [27, -h - 4, 10, 'j3'], [4, -h + 13, 12, 'j1'], [-6, -h - 26, 9, 'j3']];
      return '<g class="jac"><ellipse class="so" cx="' + r(X) + '" cy="' + r(Y + 1) + '" rx="' + r(30 * e) + '" ry="' + r(12 * e) + '"/><path class="tr" d="M' + r(X) + ' ' + r(Y) + 'c' + r(-1 * e) + ' ' + r(-14 * e) + ' ' + r(-3 * e) + ' ' + r(-20 * e) + ' ' + r(-14 * e) + ' ' + r(-34 * e) + 'M' + r(X - 1 * e) + ' ' + r(Y - 16 * e) + 'c' + r(3 * e) + ' ' + r(-10 * e) + ' ' + r(8 * e) + ' ' + r(-14 * e) + ' ' + r(15 * e) + ' ' + r(-22 * e) + '"/>' +
        q.map(function (c) { return '<circle class="' + c[3] + '" cx="' + r(X + c[0] * e) + '" cy="' + r(Y - h + (c[1] + 46) * e) + '" r="' + r(c[2] * e) + '"/>'; }).join('') + '</g>'; };

    /* ---- edificio ---- */
    var fr = d * .3, Y = d - fr, a1 = f * .4, b1 = f * .56, Yt = Y - 4.4;
    var piso = function (i) {
      var z = i * H + .3, z1 = z + H, alto = i === n - 1 && n > 2, y1 = alto ? Yt : Y, q = '', u, w;
      if (!fin) { // obra: columnas y losas
        var xs = [0, f / 3, f * 2 / 3, f], ys = [0, y1 / 3, y1 * 2 / 3, y1]; q = [];
        xs.forEach(function (x) { ys.forEach(function (y) { q.push([[x, y, z], [x, y, z1 - .4]]); }); });
        return lin('co', q.filter(function (c) { return c[0][0] < f && c[0][1] < y1; })) + '<g class="losa">' + box(0, 0, f, y1, z1 - .4, z1) + '</g>' + lin('co f', q.filter(function (c) { return c[0][0] === f || c[0][1] === y1; }));
      }
      q = box(0, 0, f, y1, z, z1);
      q += lin('fi', [[[0, y1, z1], [f, y1, z1]], [[f, 0, z1], [f, y1, z1]]]);
      // cara lateral: ventanas y un balcón
      var m = Math.max(3, Math.round(y1 / 5)), pa = y1 / m;
      for (j = 0; j < m; j++) {
        var c = j * pa;
        if (j === m - 2 && i > 0) { q += vL(c + pa * .1, c + pa * .9, z + .1, z + 2.7, f) + '<g class="bal">' + box(f, c + pa * .04, f + 1.2, c + pa * .96, z - .12, z + .06) + barF(f, f + 1.2, c + pa * .96, z + .06) + barL(c + pa * .04, c + pa * .96, f + 1.2, z + .06) + '</g>'; }
        else q += vL(c + pa * .26, c + pa * .74, z + .9, z + 2.7, f);
      }
      if (i === 0) { // planta baja: vestíbulo, acceso y cochera
        q += vF(f * .05, a1 - f * .03, z + .1, z + 2.8, y1, 'w lu') + F('pu', a1 + (b1 - a1) * .2, b1 - (b1 - a1) * .2, z - .3, z + 2.7, y1) + F('ga', b1 + f * .05, f - f * .05, z - .3, z + 2.6, y1);
        for (u = [], w = 0; w < 5; w++) u.push([[b1 + f * .05, y1, z + .25 + w * .5], [f * .95, y1, z + .25 + w * .5]]); q += lin('h', u);
        q += '<g class="bal">' + box(a1 + .2, y1, b1 - .2, y1 + 1.7, z + 2.9, z + 3.1) + '</g>';
      } else {
        q += F('esc', a1 + (b1 - a1) * .22, b1 - (b1 - a1) * .22, z, z1, y1);
        w = Math.max(2, Math.round((f - b1) / 3.6)); u = (f - b1) / w;
        for (j = 0; j < w; j++) q += vF(b1 + u * (j + .16), b1 + u * (j + .8), z + .7, z + 2.8, y1);
        q += vF(f * .05, a1 - f * .03, z + .1, z + 2.8, y1, 'w' + (i % 2 ? ' lu' : ''));
        if (!alto) { q += '<g class="bal">' + box(f * .02, y1, a1, y1 + 1.6, z - .15, z + .05) + barL(y1, y1 + 1.6, a1, z + .05) + (fin > 1 ? mata(f * .06, y1 + 1.1, z, .62) + mata(a1 - .9, y1 + 1.1, z, .55) : '') + barF(f * .02, a1, y1 + 1.6, z + .05) + '</g>'; }
        else { // terraza del último nivel
          q += '<g class="bal">' + T0('te', .2, y1, f - .2, Y - .2, z) + (fin > 1 ? mata(f * .1, y1 + 2.4, z, .9) + mata(f * .24, y1 + 3, z, .7) + mata(f * .72, y1 + 3, z, .75) + mata(f * .88, y1 + 2.6, z, .95) : '') + barL(y1, Y - .15, f - .15, z) + barF(.15, f - .15, Y - .15, z) + '</g>'; }
      }
      return q;
    };
    var azotea = function () {
      var z = n * H + .3, y1 = n > 2 ? Yt : Y, q = '';
      if (!fin) return '';
      q += T0('az', .5, .5, f - .5, y1 - .5, z) + '<g>' + box(f * .12, 1.4, f * .12 + 4, 5.6, z, z + 2.5) + '</g>';
      if (fin > 1) {
        q += '<g class="jar">' + T0('ve', f * .4, 1.6, f - 1.6, y1 - 1.8, z + .05) + mata(f * .5, 2.6, z, 1) + mata(f * .68, 2.4, z, .8) + mata(f - 2.6, 3, z, 1.05) + mata(f * .47, y1 * .52, z, .8);
        var a = f * .6, b = f - 2.6, c = y1 * .46, e = y1 - 2.6, v = [], u; [[a, c], [b, c], [a, e], [b, e]].forEach(function (x) { v.push([[x[0], x[1], z], [x[0], x[1], z + 2.3]]); });
        q += T0('te', a, c, b, e, z + .08) + lin('pe', v); v = []; for (u = 0; u <= 7; u++) v.push([[a + (b - a) * u / 7, c, z + 2.3], [a + (b - a) * u / 7, e, z + 2.3]]); v.push([[a, c, z + 2.3], [b, c, z + 2.3]], [[a, e, z + 2.3], [b, e, z + 2.3]]);
        q += lin('pe', v) + mata(a - .8, y1 - 2.4, z, .85) + '</g>';
      }
      return q;
    };

    /* ---- casa: dos niveles, cochera, barda y tinaco ---- */
    var casa = function (x0, y0, x1, y1, c) {
      var w = x1 - x0, h = y1 - y0, m = x0 + w * .55, q = '';
      q += box(x0, y0, x1, y1, 0, 3.3) + L('pu', y0 + h * .12, y0 + h * .22, .2, 2.5, x1);
      q += vL(y0 + h * .34, y0 + h * .58, 1, 2.6, x1) + vL(y0 + h * .7, y0 + h * .9, 1, 2.6, x1);
      q += vF(x0 + w * .07, x0 + w * .34, .8, 2.7, y1, 'w lu') + F('pu', x0 + w * .4, x0 + w * .52, 0, 2.6, y1) + F('ga', x0 + w * .6, x0 + w * .95, 0, 2.6, y1);
      var u = [], j; for (j = 0; j < 4; j++) u.push([[x0 + w * .6, y1, .5 + j * .55], [x0 + w * .95, y1, .5 + j * .55]]); q += lin('h', u);
      q += '<g class="bal">' + box(x0 + w * .36, y1, x0 + w * .56, y1 + 1.2, 2.8, 3) + '</g>';
      var y2 = y1 - h * .22; q += T0('te', m, y0 + .3, x1 - .3, y1 - .3, 3.3) + box(x0, y0, m, y2, 3.3, 6.5) + vF(x0 + w * .1, x0 + w * .42, 3.5, 5.9, y2) + vL(y0 + h * .2, y0 + h * .55, 4.1, 5.8, m);
      q += T0('az', x0 + .4, y0 + .4, m - .4, y2 - .4, 6.5) + '<g class="bal">' + barL(y0 + .2, y1 - .1, x1 - .1, 3.3) + barF(x0 + .1, x1 - .1, y1 - .1, 3.3) + '</g>';
      var a = P(x0 + w * .2, y0 + h * .25, 6.5); q += '<g class="tin"><path d="M' + r(a[0] - 7) + ' ' + r(a[1]) + 'v-13a7 4 0 0 1 14 0v13a7 4 0 0 1 -14 0z"/><ellipse cx="' + r(a[0]) + '" cy="' + r(a[1] - 13) + '" rx="7" ry="4"/></g>';
      return '<g class="b casa-d ' + (c || '') + '">' + q + '</g>';
    };
    var barda = function (hueco) { return '<g class="b">' + box(0, d - .3, f * .34, d, 0, 1.5) + box(f * (hueco || .52), d - .3, f * .56, d, 0, 1.5) + box(f * .92, d - .3, f, d, 0, 1.5) + '</g>'; };

    /* ---- escena ---- */
    var e = o.tipo || 'edificio';
    if (o.vecinos !== false) s += pol('v', [p(-f - 2, 0), p(-2, 0), p(-2, d), p(-f - 2, d)]) + pol('v', [p(f + 2, 0), p(f * 2 + 2, 0), p(f * 2 + 2, d), p(f + 2, d)]);
    s += '<path class="lote" pathLength="1" d="M' + [p(0, d), p(0, 0), p(f, 0), p(f, d)].join('L') + 'Z"/>';
    if (e === 'edificio') {
      s += T0('libre', 0, Y, f, d, 0) + T0('despl', 0, 0, f, Y, 0);
      if (o.casa !== false) s += '<g class="casa">' + casa(f * .1, d * .14, f * .86, d * .62) + jaca(f * .2, d * .84, .75) + '</g>';
      // cimiento
      var zs = '', v = [], x, y; for (x = 0; x < 4; x++) for (y = 0; y < 4; y++) { var cx = (f - 1) * x / 3 + .5, cy = (Y - 1) * y / 3 + .5; [-.18, .18].forEach(function (q) { v.push([[cx + q, cy, .3], [cx + q, cy, 1.3]]); }); }
      s += '<g class="cim b">' + box(0, 0, f, Y, 0, .3) + lin('va', v) + '</g><g class="nivs">';
      for (i = 0; i < n; i++) s += '<g class="b niv' + (fin ? '' : ' obra') + '" style="--i:' + i + '">' + piso(i) + '</g>';
      s += '<g class="b niv" style="--i:' + n + '">' + azotea() + '</g></g><g class="ars">';
      if (fin > 1) s += T0('ve', .4, Y + .6, a1, d - .5, .02) + T0('ve', b1, Y + .6, b1 + f * .03, d - .5, .02) + T0('te', a1 + .5, Y, b1 - .4, d, .03) + mata(b1 + .5, Y + 2.2, 0, .7) + mata(b1 + .5, Y + 4.6, 0, .62) + mata(b1 + .5, Y + 7, 0, .7) + mata(1.2, Y + 2, 0, .8) + mata(a1 - .6, d - 1.2, 0, .8);
      s += jaca(f * .2, d - fr * .44, fin > 1 ? 1.08 : .8) + '</g>';
    } else {
      s += T0('libre', 0, 0, f, d, 0) + (o.bajo || '');
      if (e === 'casa') s += '<g class="fijo">' + jaca(f * .84, d * .1, .62) + casa(f * .1, d * .14, f * .86, d * .62) + T0('te', f * .57, d * .62, f * .91, d, .02) + mata(f * .1, d * .9, 0, .8) + mata(f * .45, d * .9, 0, .6) + jaca(f * .22, d * .82, .82) + barda() + '</g>';
      if (e === 'vacia') s += '<g class="fijo">' + casa(f * .1, d * .14, f * .86, d * .62, 'cerrada') + mata(f * .14, d * .78, 0, .7) + mata(f * .4, d * .86, 0, .9) + mata(f * .75, d * .8, 0, .7) + '<g class="luz">' + T0('ve', .5, d * .66, f * .5, d - .8, .02) + T0('te', f * .6, d * .62, f * .9, d, .02) + jaca(f * .2, d * .84, .86) + mata(f * .42, d * .9, 0, .9) + '</g>' + barda() + '</g>';
      if (e === 'varios') { s = [2.6, 1.3].map(function (q) { return T0('hr', -q, -q, f + q, d + q, 0); }).join('') + s + '<g class="fijo">' + jaca(f * .84, d * .1, .62) + casa(f * .1, d * .14, f * .86, d * .62) + jaca(f * .22, d * .82, .82) + barda() + '</g>'; }
      if (e === 'venta') { s += '<g class="fijo">' + casa(f * .1, d * .14, f * .86, d * .62) + jaca(f * .2, d * .82, .8) + barda() + '</g>'; var a = P(f * .7, d * .93, 0); s += '<g class="letr"><path d="M' + r(a[0]) + ' ' + r(a[1]) + 'v-58"/><rect x="' + r(a[0] - 34) + '" y="' + r(a[1] - 88) + '" width="68" height="36" rx="6"/><path class="w" d="M' + r(a[0] - 18) + ' ' + r(a[1] - 75) + 'h36M' + r(a[0] - 18) + ' ' + r(a[1] - 64) + 'h22"/></g>'; }
    }
    if (o.cotas) { var c = function (x, y) { return P(x, y); }, m1 = c(f / 2, d + 3.4), m2 = c(f + 3.4, d / 2);
      s += '<g class="cota">' + lin('', [[[0, d + 1.6], [f, d + 1.6]], [[f + 1.6, 0], [f + 1.6, d]]]) + '<text x="' + r(m1[0]) + '" y="' + r(m1[1] + 12) + '">' + f + ' m</text><text x="' + r(m2[0]) + '" y="' + r(m2[1] + 12) + '">' + d + ' m</text></g>'; }
    var U = e === 'edificio' ? n * 35 + 45 : 100, vb = o.vb || [-d * 8.66 - 18, -U, (f + d) * 8.66 + 36, (f + d) * 5 + U + 18];
    return '<svg class="iso ' + (o.cls || '') + (fin > 1 ? ' fin2' : '') + '" viewBox="' + vb.map(r).join(' ') + '" data-s="' + (o.s || 5) + '" aria-hidden="true">' + s + (o.extra || '') + '</svg>';
  }
  iso.vb = [-372, -262, 660, 650]; // caja fija: cabe la mayor combinación
  iso.datos = function (m2, n) { var l = m2 * .3, de = m2 - l, c = de * n, h = c * .8; return { m2: m2, n: n, libre: l, despl: de, cons: c, hab: h, circ: c - h, dep: Math.round(h / 84) }; };
  iso.num = function (x) { return String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ','); };
  if (typeof module !== 'undefined') module.exports = iso; else g.iso = iso;
})(this);
