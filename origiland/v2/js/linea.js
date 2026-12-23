/* Recorrido de la línea en cada página. c trae medidas y ayudas (ver site.js). */
var LINEAS = {
  // Inicio: el contorno del predio baja por la página y termina siendo el predio con su edificio
  inicio: function (c) {
    var pos = c.pos, $ = c.$, C = c.C, L = c.L, mv = c.mv, P = {}, h = pos($('[data-lote]')), k = mv ? .5 : 1;
    var V = [[h.x + 4 * k, h.y + 16 * k], [h.r - 30 * k, h.y], [h.r, h.b - 20 * k], [h.x + 24 * k, h.b]];
    var by = V[3][1] + (V[2][1] - V[3][1]) * (C - V[3][0]) / (V[2][0] - V[3][0]);
    P.lote = c.red([[C, by], V[3], V[0], V[1], V[2], [C, by]]);
    var fin = function (pts, x, y, h2) { pts.push([x, y], [C, y], [C, pos($(h2)).y - (mv ? 26 : 34)]); };
    var ini = function (c2, y) { return [[C, pos($(c2)).b + (mv ? 22 : 28)], [C, y], [L, y]]; }, ar = mv ? 40 : 50;
    var fa = c.filas('a'), s1 = pos($('.s1')).y + (mv ? 24 : 18), pa = [[C, by], [C, s1, 16], [L, s1]], ci = pos($('[data-fin=a]'));
    fin(pa, c.baja(pa, [pos($('[data-nodo=a]')).cy].concat(c.entre(fa))), ci.y + (mv ? 35 : 40), '[data-fin=a] h2'); P.a = c.red(pa);
    var fb = c.filas('b')[0], pb = ini('.s3 .c2', fb.y - ar); fin(pb, L, fb.b + (mv ? 34 : 44), '.s4 .c1'); P.b = c.red(pb);
    var fc = c.filas('c')[0], pc = ini('.s4 .c2', fc.y - ar); fin(pc, L, fc.b + (mv ? 34 : 44), '.res h2'); P.c = c.red(pc);
    var cy = h.cy;
    return { P: P, fondo: '<path d="' + P.lote + '" fill="#fff"/>', puntos: V.map(function (v) { return '<circle class="vt" cx="' + (v[0] + Math.sign(C - v[0]) * 8.5) + '" cy="' + (v[1] + Math.sign(cy - v[1]) * 8.5) + '" r="6" fill="#fff" stroke="#7C63FD" stroke-width="3"/>'; }).join('') };
  },
  // Situaciones: baja por un lado, cruza entre bloques y termina en el cierre
  uso: function (c) {
    var pos = c.pos, C = c.C, mv = c.mv, g = c.$$('[data-g]').map(pos), y0 = pos(c.$('.lh .acc')).b + (mv ? 20 : 24), y1 = g[0].y - (mv ? 49 : 66), fin = pos(c.$('[data-cierre] h2')).y - (mv ? 24 : 30), P = {}, pts;
    if (mv) { c.L = 17; c.R = c.W - 17; }
    pts = [[C, y0], [C, y1], [c.L, y1]]; var x = c.baja(pts, c.entre(g).map(function (y) { return mv ? y - 12 : y; })), yf = fin - 40; pts.push([x, yf], [C, yf], [C, fin]); P.a = c.red(pts);
    var f = function (n) { return n.toFixed(1); };
    if (c.k === 'herencia') { // varias líneas se vuelven una
      var ye = y1 - 34; pts[0] = [C, ye]; P.a = c.red(pts); [-96, -32, 32, 96].forEach(function (d, i) { P['h' + i] = 'M' + f(C + d) + ' ' + f(y0) + 'C' + f(C + d) + ' ' + f(y0 + (ye - y0) * .62) + ' ' + f(C) + ' ' + f(y0 + (ye - y0) * .3) + ' ' + f(C) + ' ' + f(ye); });
    }
    if (c.k === 'ya-esta-en-venta') { // empieza enredada y se endereza
      var h = y1 - 30 - y0, q = function (a, b) { return f(C + a) + ' ' + f(y0 + h * b); };
      pts[0] = [C, y0 + h]; P.a = 'M' + q(0, 0) + 'C' + q(70, 0) + ' ' + q(74, .62) + ' ' + q(4, .6) + 'C' + q(-74, .58) + ' ' + q(-66, .02) + ' ' + q(-6, .2) + 'C' + q(58, .38) + ' ' + q(46, .95) + ' ' + q(-18, .84) + 'C' + q(-56, .76) + ' ' + q(-22, .42) + ' ' + q(-6, .55) + 'C' + q(4, .64) + ' ' + q(0, .8) + ' ' + q(0, 1) + c.red(pts).replace(/^M[^L]*/, '');
    }
    return { P: P };
  }
};
