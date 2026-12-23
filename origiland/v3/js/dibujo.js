/* Dibujos de línea. Todo sale de dos proyecciones: la de la foto (un punto de fuga) y la isométrica. */
(function (g) {
  const f = n => (Math.round(n * 10) / 10), f2 = n => (Math.round(n * 100) / 100);
  const pts = a => a.map(p => f2(p[0]) + ' ' + f2(p[1])).join('L');
  const poly = (a, c) => `<path class="${c}" d="M${pts(a)}Z"/>`;
  const lin = (a, c) => `<path class="${c}" d="M${pts(a)}"/>`;

  /* ---------- Cámara de la foto ----------
     Para otra foto basta medir cuatro esquinas del lote en un lienzo de 1500 de ancho:
     frente izquierda, frente derecha, fondo derecha, fondo izquierda. Lo demás se calcula. Todo va en metros. */
  const LOTE = { w: 20, d: 30 };
  function camara(e) {
    const cruce = (p, q, r, t) => { const a = q[0] - p[0], b = q[1] - p[1], c = t[0] - r[0], d = t[1] - r[1], k = ((r[0] - p[0]) * d - (r[1] - p[1]) * c) / (a * d - b * c); return [p[0] + a * k, p[1] + b * k]; };
    const [fi, fd, bd, bi] = e, V = cruce(fi, bi, fd, bd), yf = (fi[1] + fd[1]) / 2, yb = (bi[1] + bd[1]) / 2;
    const U = (fd[0] - fi[0]) / LOTE.w, x0 = (fi[0] + fd[0]) / 2 - V[0], q = ((yf - V[1]) / (yb - V[1]) - 1) / LOTE.d, ojo = (yf - V[1]) / U;
    const P = (x, d, z) => { const k = 1 / (1 + d * q); return [V[0] + (x0 + x * U) * k, V[1] + (ojo - z) * U * k]; };
    return { P, q, ojo, U, cx: x0 / U };
  }
  let cam = camara([[58, 725], [1458, 725], [948, 612], [551, 612]]);
  /* las bardas bajas del frente quedan delante del dibujo */
  let bardas = 'M-60 0H1560V688.3H1280L931.6 688.3V727L938 738.5H562L569.5 727V688.3H-60Z';
  const lote = () => { const P = cam.P, m = .3, W = LOTE.w / 2 - m; return `<clipPath id="bardas"><path d="${bardas}"/></clipPath><g clip-path="url(#bardas)">` + poly([P(-W, .4, 0), P(W, .4, 0), P(W, LOTE.d - m, 0), P(-W, LOTE.d - m, 0)], 'lote') + '</g>'; };

  /* ---------- Caras: la misma arquitectura en cualquier proyección ----------
     pt(u, z) da el punto en pantalla; fondo(O, r) dice dónde se ve, sobre la cara, algo metido r metros. */
  const caraFoto = dm => ({
    pt: (u, z) => cam.P(u, dm, z),
    fondo: (O, r) => { const k = (1 + dm * cam.q) / (1 + (dm + r) * cam.q), c = -cam.cx, e = cam.ojo; return [c + (O[0] - c) * k, c + (O[1] - c) * k, e + (O[2] - e) * k, e + (O[3] - e) * k]; }
  });
  const mas = (O, r) => [O[0] + r, O[1] + r, O[2] + r, O[3] + r];
  const caraY = (x, y, z) => ({ pt: (u, h) => I(x + u, y, z + h), fondo: mas });
  const caraX = (x, y, z) => ({ pt: (u, h) => I(x, y + u, z + h), fondo: mas });
  const cuad = (c, a, b, z0, z1, k) => poly([c.pt(a, z0), c.pt(b, z0), c.pt(b, z1), c.pt(a, z1)], k);
  const seg = (c, a, z0, b, z1, k) => lin([c.pt(a, z0), c.pt(b, z1)], k);

  /* azar repetible y manchas de follaje en un solo trazo */
  const azar = n => () => { n = (n * 16807) % 2147483647; return n / 2147483647; };
  const bola = (x, y, r) => `M${f2(x - r)} ${f2(y)}a${f2(r)} ${f2(r)} 0 1 0 ${f2(2 * r)} 0a${f2(r)} ${f2(r)} 0 1 0 ${f2(-2 * r)} 0`;
  function mata(x, y, w, n) { /* arbusto: x centro, y base */
    const z = azar(n * 77 + 13); let a = '', b = '', c = '';
    for (let i = 0; i < 34; i++) { const u = z() * 2 - 1, t = z(), r = w * (.045 + z() * .045), h = (1 - u * u) * w * .3 * t, q = bola(x + u * w * .46, y - r * .8 - h, r); if (t > .66) c += q; else if (t > .3) b += q; else a += q; }
    return `<path class="h3" d="${a}"/><path class="h1" d="${b}"/><path class="h2" d="${c}"/>`;
  }
  function jacaranda(X, Y, h, n, fina) { /* medidas de pantalla; fina = más racimos, para verse de cerca */
    const z = azar(n * 131 + 7), R = ['', '', '', ''], cy = Y - h * .69, p = (x, y) => f2(X + x * h) + ' ' + f2(Y - y * h);
    const N = fina ? 420 : 150, g = fina ? 1 : 1.65, nubes = [[-.33, .05, .15], [-.17, -.09, .19], [.04, -.13, .2], [.24, -.05, .18], [.37, .08, .12], [.08, .06, .2], [-.12, .08, .17]];
    for (let i = 0; i < N; i++) {
      const q = nubes[i % nubes.length], t = z() * 6.283, k = Math.pow(z(), .6), x = q[0] + Math.cos(t) * k * q[2], y = q[1] + Math.sin(t) * k * q[2] * .62, r = h * (.011 + z() * .017) * g, l = Math.sin(t) * k + z() * .7 - .35;
      R[l > .45 ? 0 : l > -.05 ? 1 : l > -.5 ? 2 : 3] += bola(X + x * h, cy + y * h, r);
    }
    let pet = ''; for (let i = 0; i < (fina ? 60 : 22); i++) { const t = z() * 6.283, k = Math.sqrt(z()); pet += `M${f2(X + Math.cos(t) * k * h * .46)} ${f2(Y + Math.sin(t) * k * h * .05)}h${f2(h * .008)}`; }
    const ram = (d, w) => `<path class="tr" style="stroke-width:${f2(h * w)}px" d="${d}"/>`;
    return `<g class="jac"><ellipse class="jsom" cx="${f2(X)}" cy="${f2(Y)}" rx="${f2(h * .4)}" ry="${f2(h * .045)}"/><path class="pet" style="stroke-width:${f2(h * .009)}px" d="${pet}"/><path class="j4" d="${R[0]}"/>` +
      ram(`M${p(0, 0)}C${p(.02, .14)} ${p(-.03, .24)} ${p(-.005, .38)}`, .026) + ram(`M${p(-.01, .3)}C${p(-.05, .42)} ${p(-.16, .46)} ${p(-.27, .62)}M${p(-.005, .36)}C${p(.04, .46)} ${p(.14, .48)} ${p(.27, .64)}`, .014) + ram(`M${p(-.005, .36)}C${p(-.01, .5)} ${p(-.05, .56)} ${p(-.04, .76)}M${p(.07, .46)}C${p(.08, .54)} ${p(.06, .6)} ${p(.11, .76)}M${p(-.12, .465)}C${p(-.12, .54)} ${p(-.17, .6)} ${p(-.16, .73)}M${p(.17, .53)}C${p(.2, .6)} ${p(.2, .64)} ${p(.19, .72)}M${p(-.2, .55)}C${p(-.26, .57)} ${p(-.3, .58)} ${p(-.36, .62)}`, .007) +
      `<path class="j3" d="${R[1]}"/><path class="j2" d="${R[2]}"/><path class="j1" d="${R[3]}"/></g>`;
  }

  /* ---------- Fachada ---------- */
  const tope = (v, a, b) => Math.max(a, Math.min(b, v));
  function hueco(c, a, b, z0, z1, r, o) {
    const B = c.fondo([a, b, z0, z1], r), l = tope(B[0], a, b), d = tope(B[1], a, b), p = tope(B[2], z0, z1), t = tope(B[3], z0, z1), n = o.n || 2;
    let s = cuad(c, l, d, p, t, 'vi' + (o.luz ? ' luz' : ''));
    const w = d - l, g = t - p; if (r > .4) s += cuad(c, l, d, t - Math.min(.55, g * .3), t, 'sm2'); s += poly([c.pt(l + w * .12, p), c.pt(l + w * .34, p), c.pt(l + w * .34 + Math.min(w * .3, g * .5), t), c.pt(l + w * .12 + Math.min(w * .3, g * .5), t)], 'bri');
    for (let i = 1; i < n; i++) { const u = B[0] + (B[1] - B[0]) * i / n; if (u > l + .05 && u < d - .05) s += seg(c, u, p, u, t, 'ma'); }
    if (l > a + .001) s += poly([c.pt(a, z0), c.pt(l, p), c.pt(l, t), c.pt(a, z1)], 'la');
    if (d < b - .001) s += poly([c.pt(b, z0), c.pt(d, p), c.pt(d, t), c.pt(b, z1)], 'la');
    if (p > z0 + .001) s += poly([c.pt(a, z0), c.pt(b, z0), c.pt(d, p), c.pt(l, p)], 'pi');
    if (t < z1 - .001) s += poly([c.pt(a, z1), c.pt(b, z1), c.pt(d, t), c.pt(l, t)], 'so');
    if (o.mata) { const q = c.pt(a + (b - a) * o.mata, z0 + .1), q2 = c.pt(a + (b - a) * o.mata + 1.5, z0 + .1); s += mata(q[0], q[1], Math.hypot(q2[0] - q[0], q2[1] - q[1]), Math.round((a + z0) * 9) + 60); }
    if (o.ba) s += cuad(c, a, b, z0, z0 + 1, 'ba') + seg(c, a, z0 + 1, b, z0 + 1, 'pa');
    return s + cuad(c, a, b, z0, z1, 'bo');
  }
  /* vanos: L terraza metida, V ventana, G vidrio de planta baja, D puerta, P muro. Número = ancho relativo */
  function piso(c, a, b, z, p, e, vs) {
    const T = vs.reduce((t, v) => t + v[1], 0), m = .34, W = b - a - m * (vs.length + 1); let u = a + m, s = cuad(c, a, b, z, z + p, 'mu');
    vs.forEach((v, i) => {
      const w = W * v[1] / T, t = z + p - e;
      if (v[0] === 'L') s += hueco(c, u, u + w, z, t - .12, 1.5, { n: Math.max(2, Math.round(w / 1.3)), ba: 1, mata: v[2] });
      if (v[0] === 'V') s += hueco(c, u, u + w, z + .55, t - .32, .28, { n: w > 1.5 ? 2 : 1 });
      if (v[0] === 'C') { s += hueco(c, u, u + w, z, t - .12, .5, { n: 1 }); const k = Math.max(5, Math.round(w / .24)); let q = ''; for (let j = 0; j <= k; j++) { const x = u + .04 + (w - .08) * j / k; q += seg(c, x, z, x, t - .12, 'cel'); } s += q; }
      if (v[0] === 'G') s += hueco(c, u, u + w, z + .12, t - .2, .5, { n: Math.max(2, Math.round(w / 1.2)), luz: 1 });
      if (v[0] === 'D') s += hueco(c, u, u + w, z, t - .2, 1.1, { n: 2, luz: 1 }) + seg(c, u + w * .47, z + 1, u + w * .47, z + 1.5, 'pa') + seg(c, u + w * .53, z + 1, u + w * .53, z + 1.5, 'pa');
      u += w + m;
    });
    return s + cuad(c, a, b, z + p - e - .28, z + p - e, 'sm');
  }
  const NIV = [
    [['G', 3, 0], ['D', 1.9], ['G', 3]],
    [['L', 3.3, .2], ['C', 1.1], ['V', 1.3], ['L', 3.3, .5]],
    [['V', 1.3], ['L', 3.3, .55], ['C', 1.1], ['L', 3.3, .15]],
    [['L', 3.3, .5], ['V', 1.3], ['C', 1.1], ['L', 3.3, .25]]
  ];

  /* ---------- Edificio en la foto: centrado, de frente ---------- */
  function edificio(o) {
    const { w = 14, n = 4, dm = 9, p = 3, arboles = true, azotea = true } = o, e = .34, a = -w / 2, P = cam.P;
    let s = `<g class="huella">${poly([P(a - .6, dm - 1.6, 0), P(-a + .6, dm - 1.6, 0), P(-a + .2, dm + 1, 0), P(a - .2, dm + 1, 0)], 'csom')}</g>`;
    const losa = (l, r, d, z, i) => { /* vuela 0.6 m: se ve su canto y su cara de abajo o de arriba */
      const q = d - .6, y = z > cam.ojo ? z - e : z; return poly([P(l - .35, q, y), P(r + .35, q, y), P(r + .2, d + .1, y), P(l - .2, d + .1, y)], z > cam.ojo ? 'so2' : 'pi') + poly([P(l - .35, q, z - e), P(r + .35, q, z - e), P(r + .35, q, z), P(l - .35, q, z)], 'lo');
    };
    for (let i = 0; i < n; i++) {
      const alto = i === n - 1 && n > 2, l = alto ? a + 1.7 : a, r = -l, d = alto ? dm + 1.8 : dm, c = caraFoto(d), z = i * p + (i ? 0 : .12);
      let q = '';
      if (alto) { q += piso(c, l, r, z, p, e, [['C', 1.1], ['G', 3.4], ['G', 3.4], ['C', 1.1]]); }
      else q += piso(c, l, r, z, p - (i ? 0 : .12), e, NIV[i % 4]);
      q += losa(l, r, d, (i + 1) * p);
      if (alto || (i === n - 1)) { /* azotea con jardín y pérgola */
        const zt = n * p, dj = d - .2, k = P(1, dj, 0)[0] - P(0, dj, 0)[0]; let g = '';
        if (azotea) [-.34, .3].forEach((t, j) => { const b = P(t * (r - l), dj, zt); g += jacaranda(b[0], b[1], k * (j ? 2.7 : 3.1), 5 + j, 0); });
        for (let x = l + .8, j = 0; x < r - .4; x += 1.25, j++) { const b = P(x, dj, zt); g += mata(b[0], b[1] + 2, k * 1.5, j + 3); }
        const cg = caraFoto(d + .5), m = (r - l) * .17; if (azotea && w > 9) g = [-m, -m / 3, m / 3, m].map(x => seg(cg, x, zt, x, zt + 2.3, 'per')).join('') + Array.from({ length: 13 }, (_, j) => seg(cg, -m - .4 + (2 * m + .8) * j / 12, zt + 2.3, -m - .4 + (2 * m + .8) * j / 12, zt + 2.48, 'per')).join('') + seg(cg, -m - .5, zt + 2.3, m + .5, zt + 2.3, 'per2') + g;
        q = g + q;
      }
      if (i === n - 2 && n > 2) { /* jardineras en el retiro del último nivel */
        const zt = (i + 1) * p, k = P(1, dm, 0)[0] - P(0, dm, 0)[0], cb = caraFoto(dm - .5);
        let g = ''; [a + .9, a + 2.1, -a - 2.1, -a - .9].forEach((x, j) => { const b = P(x, dm - .3, zt); g += mata(b[0], b[1] + 1, k * 1.5, j + 21); });
        q += `<g class="tarde">${g}${cuad(cb, a, -a, zt, zt + .95, 'ba')}${seg(cb, a, zt + .95, -a, zt + .95, 'pa')}</g>`;
      }
      if (!i) { /* marquesina y jardineras de la entrada */
        const m = w * .16, k = P(1, dm - 1, 0)[0] - P(0, dm - 1, 0)[0], y = 2.62;
        q += poly([P(-m, dm - 1.7, y), P(m, dm - 1.7, y), P(m, dm, y), P(-m, dm, y)], 'pi') + poly([P(-m, dm - 1.7, y - .16), P(m, dm - 1.7, y - .16), P(m, dm - 1.7, y), P(-m, dm - 1.7, y)], 'lo');
        for (let j = 0; j < 8; j++) { const x = (j < 4 ? a + .8 + j * (w / 2 - m - 1) / 3.4 : m + .9 + (j - 4) * (w / 2 - m - 1) / 3.4), b = P(x, dm - .9, 0); q += mata(b[0], b[1] + 2, k * 1.7, j + 33); }
      }
      s += `<g class="nivel" style="--i:${i}">${q}</g>`;
    }
    if (arboles && w < 15.5) { const g = [[-w / 2 - 2.1, 7.4, 6.4, 2], [w / 2 + 2, 9.6, 5.7, 9]].map(t => { const b = P(t[0], t[1], 0), k = P(1, t[1], 0)[0] - P(0, t[1], 0)[0]; return jacaranda(b[0], b[1], k * t[2], t[3], 1); }).join(''); s += `<g class="arbol-f">${g}</g>`; }
    return `<g class="ed">${s}</g>`;
  }

  /* ---------- Isométrica ---------- */
  const C = Math.cos(Math.PI / 6);
  const I = (x, y, z) => [(x - y) * C, (x + y) * .5 - z];
  const plano = (x, y, w, d, z, c) => poly([I(x, y, z), I(x + w, y, z), I(x + w, y + d, z), I(x, y + d, z)], c);
  function caja(x, y, w, d, z, h, c) {
    return `<g class="${c || 'vol'}">` +
      poly([I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], 'ci') +
      poly([I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], 'cd') +
      plano(x, y, w, d, z + h, 'ca') + '</g>';
  }
  function casa(x, y, w, d, h, r) { /* dos aguas, cumbrera a lo largo de x */
    const m = y + d / 2;
    return '<g class="casa">' +
      poly([I(x, y + d, 0), I(x + w, y + d, 0), I(x + w, y + d, h), I(x, y + d, h)], 'ci') +
      poly([I(x + w, y, 0), I(x + w, y + d, 0), I(x + w, y + d, h), I(x + w, m, h + r), I(x + w, y, h)], 'cd') +
      poly([I(x, y + d, h), I(x + w, y + d, h), I(x + w, m, h + r), I(x, m, h + r)], 'ca') +
      poly([I(x + w * .16, y + d, 0), I(x + w * .32, y + d, 0), I(x + w * .32, y + d, h * .7), I(x + w * .16, y + d, h * .7)], 'hueco') +
      poly([I(x + w * .52, y + d, h * .35), I(x + w * .82, y + d, h * .35), I(x + w * .82, y + d, h * .72), I(x + w * .52, y + d, h * .72)], 'hueco') +
      '</g>';
  }
  function arbol(x, y, h, r) {
    const a = I(x, y, 0), b = I(x, y, h);
    return `<g class="arbol">${lin([a, b], 'linea')}<circle cx="${f(b[0])}" cy="${f(b[1])}" r="${r}"/></g>`;
  }
  /* contorno de lo que podría ser, en línea punteada */
  function idea(x, y, w, d, n, p) {
    const h = n * p; let s = '<g class="idea">';
    s += plano(x, y, w, d, h, 'ln');
    [[x, y + d], [x + w, y + d], [x + w, y]].forEach(q => s += lin([I(q[0], q[1], 0), I(q[0], q[1], h)], 'ln'));
    for (let i = 1; i < n; i++) s += lin([I(x, y + d, i * p), I(x + w, y + d, i * p), I(x + w, y, i * p)], 'ln');
    return s + '</g>';
  }
  /* ---------- Edificio isométrico ----------
     vols: [{x,y,w,d,z,n}] de atrás hacia adelante; z es el nivel donde empieza cada volumen */
  const jac = (x, y, h, n, z) => { const b = I(x, y, z || 0); return jacaranda(b[0], b[1], h, n); };
  const verde = (x, y, w, n, z) => { const b = I(x, y, z || 0); return mata(b[0], b[1] + .15, w, n); };
  function bloque(v, p, k) {
    const e = .34; let s = '';
    for (let i = 0; i < v.n; i++) {
      const z = (v.z + i) * p, baja = !(v.z + i), pat = (v.pat || NIV)[(v.z + i) % 4], T = v.w < 9 ? pat.slice(0, 2) : pat, L = v.d < 9 ? pat.slice(1, 3) : v.d > 15 ? pat.concat(pat.slice(0, 2)) : pat;
      const cy = caraY(v.x, v.y + v.d, z), cx = caraX(v.x + v.w, v.y, z), lad = L.map(q => q[0] === 'D' ? ['G', q[1]] : q).slice().reverse();
      let q = `<g class="cy">${piso(cy, 0, v.w, 0, p, e, T)}</g><g class="cx">${piso(cx, 0, v.d, 0, p, e, lad)}</g>`;
      q += caja(v.x - .3, v.y - .3, v.w + .6, v.d + .6, z + p - e, e, 'losa-i');
      s += `<g class="nivel${baja ? ' baja' : ''}" style="--i:${k + i}">${q}</g>`;
    }
    const zt = (v.z + v.n) * p, u = plano(v.x + .15, v.y + .15, v.w - .3, v.d - .3, zt, 'azo');
    return s + `<g class="nivel azotea" style="--i:${k + v.n}">${u}${(v.techo || (() => ''))(v, zt)}</g>`;
  }
  const jardin = (v, z) => {
    const a = v.x + .9, b = v.y + .9, w = v.w - 1.8, d = v.d - 1.8; let s = plano(a, b, w, d * .52, z, 'pas') + plano(a + w * .5, b + d * .62, w * .5, d * .38, z, 'dek');
    s += jac(a + w * .3, b + d * .22, 5.2, 4, z) + jac(a + w * .78, b + d * .32, 4.3, 8, z);
    for (let i = 0; i < 5; i++) s += verde(a + .8 + i * (w - 1.6) / 4, b + d * .5, 1.9, i + 2, z);
    for (let i = 0; i < 4; i++) s += verde(a + .2, b + d * .62 + i * d * .1, 1.6, i + 12, z);
    const x = a + w * .56, y = b + d * .68, m = w * .34, t = d * .24; /* pérgola */
    [[x, y], [x + m, y], [x, y + t], [x + m, y + t]].forEach(q => { s += lin([I(q[0], q[1], z), I(q[0], q[1], z + 2.2)], 'per'); });
    for (let i = 0; i <= 5; i++) s += lin([I(x + m * i / 5, y - .3, z + 2.2), I(x + m * i / 5, y + t + .3, z + 2.2)], 'per');
    return s + lin([I(x - .3, y, z + 2.2), I(x + m + .3, y, z + 2.2)], 'per2') + lin([I(x - .3, y + t, z + 2.2), I(x + m + .3, y + t, z + 2.2)], 'per2');
  };
  const terraza = (v, z) => verde(v.x + v.w - 1, v.y + v.d - 1, 2, 3, z) + verde(v.x + v.w * .5, v.y + v.d - .9, 2, 5, z) + verde(v.x + 1, v.y + v.d - .9, 2, 7, z) + verde(v.x + v.w - .9, v.y + v.d * .5, 2, 9, z);
  /* Tres arquitecturas. El lote deja al frente su área libre */
  const TIPOS = {
    escalonado: (w, d, L) => [{ x: 1, y: 1, w: w - 2, d: d - L - 1, z: 0, n: 3, techo: terraza }, { x: 2.4, y: 1, w: w - 5, d: d - L - 4, z: 3, n: 1, techo: jardin }],
    esquina: (w, d, L) => [{ x: 1, y: 1, w: w - 2, d: (d - L) * .42, z: 0, n: 4, techo: jardin }, { x: 1, y: 1 + (d - L) * .42, w: w * .46, d: (d - L) * .58 - 1, z: 0, n: 2, techo: (v, z) => plano(v.x + .8, v.y + .8, v.w - 1.6, v.d - 1.6, z, 'pas') + jac(v.x + v.w * .5, v.y + v.d * .45, 5, 6, z) + terraza(v, z) }],
    patio: (w, d, L) => [{ x: 1, y: 1, w: w - 2, d: (d - L) * .34, z: 0, n: 4, techo: jardin }, { x: 1, y: 1 + (d - L) * .66, w: w - 2, d: (d - L) * .34 - 1, z: 0, n: 3, techo: jardin }]
  };
  function predio(o) {
    const { w = 20, d = 30, p = 3, tipo = 'escalonado', n } = o, L = d * .3; let k = 0;
    let vs = TIPOS[tipo](w, d, L); if (n && n < 4) vs = [{ ...vs[0], n, techo: jardin }];
    let s = plano(0, 0, w, d, 0, 'suelo'), lib = plano(.4, d - L + .4, w - .8, L - .8, 0, 'libre'), cam_ = plano(w * .42, d - L, w * .16, L, 0, 'paso');
    if (tipo === 'patio') lib += plano(1, 1 + (d - L) * .34, w - 2, (d - L) * .32, 0, 'libre');
    s += `<g class="p-libre">${lib}</g>`;
    vs.forEach((v, i) => { s += bloque(v, p, k); k += v.n; if (tipo === 'patio' && !i) s += `<g class="p-libre">${jac(w * .3, (d - L) * .5, 6.6, 3)}${jac(w * .74, (d - L) * .52, 5.6, 5)}</g>`; });
    s += `<g class="p-libre frente">${cam_}${jac(w * .2, d - L * .42, 6.8, 2)}${jac(w * .8, d - L * .5, 6, 9)}${[.08, .3, .68, .92].map((t, i) => verde(w * t, d - .9, 2.2, i + 41)).join('')}</g>`;
    return `<g class="ed iso-e">${s}</g>`;
  }
  /* marco del dibujo isométrico */
  function marco(w, d, h, m) {
    const x0 = -d * C - m, x1 = w * C + m, y0 = -h - m, y1 = (w + d) * .5 + m;
    return [x0, y0, x1 - x0, y1 - y0].map(f).join(' ');
  }
  g.Dibujo = { lote, edificio, plano, caja, casa, arbol, idea, predio, marco, lin, poly, I, jac, verde, jacaranda, mata, camara, ponCamara: (e, b) => { cam = camara(e); bardas = b || 'M-60-60H1560V900H-60Z'; }, NIV };
  /* un predio de ejemplo: lo ocupado, lo libre y el edificio */
  g.Dibujo.tres = m2 => {
    const D = g.Dibujo, n1 = n => Math.round(n * 10) / 10, P = (a, c, x = '') => `<path d="M${a.map(q => q.map(n1).join(' ')).join('L')}Z" fill="${c}" ${x}/>`;
    const piso = (x, y, w, d, c, z = 0) => P([I(x, y, z), I(x + w, y, z), I(x + w, y + d, z), I(x, y + d, z)], c);
    const vb = (w, d, h) => { const a = [I(0, d, 0), I(w, 0, 0), I(w, d, 0), I(0, 0, h)], x0 = a[0][0], x1 = a[1][0], y0 = Math.min(a[3][1], I(0, 0, 0)[1]), y1 = a[2][1]; let W = Math.max(x1 - x0, (y1 - y0) * 1.9) * 1.16, H = W / 1.9; return [(x0 + x1) / 2 - W / 2, (y0 + y1) / 2 - H / 2, W, H].map(n1).join(' '); };

      const w = Math.sqrt(m2 / 1.3), d = w * 1.3, f = Math.sqrt(.7), W = w * f, H = d * f, x = (w - W) / 2, y = (d - H) / 2, e = Math.max(w, 30) / w;
      const caja = vb(w * e, d * e, 0), marco = `<g transform="translate(${n1(I(w * (e - 1) / 2, d * (e - 1) / 2, 0)[0])} ${n1(I(w * (e - 1) / 2, d * (e - 1) / 2, 0)[1])})">`, bo = Math.max(1, w * .035);
      const lote = c => piso(-bo, -bo, w + 2 * bo, d + 2 * bo, '#fff') + piso(0, 0, w, d, c);
      const s = (b, t) => `<svg class="iso-e" viewBox="${b}" aria-hidden="true">${t}</svg>`;
      const r0 = s(caja, marco + lote('#DCE5D3') + piso(x, y, W, H, '#7C63FD') + '</g>');
      const z = 1.35 - .35 * Math.min(1, (w - 18) / 30); let ar = ''; const k = Math.max(4, Math.min(9, Math.round(w / 4))); for (let i = 0; i < k; i++) ar += D.jac(w - x * .5, d * (i + .5) / k, 5, i + 1, 1); let ab = ''; for (let i = 0; i < k - 1; i++) ab += D.jac(w * (i + .4) / k, d - y * .5, 5, i + 4, 1);
      const r1 = s(caja, marco + lote('#B9D0A6') + piso(x, y, W, H, '#F4EFFF') + ar + ab + '</g>');
      const r2 = s(vb(24 * z, 31 * z, 15 * z), `<g transform="translate(${n1(I(12 * (z - 1), 15.5 * (z - 1), 0)[0])} ${n1(I(12 * (z - 1), 15.5 * (z - 1), 0)[1])})">` + D.predio({ w: 24, d: 31, tipo: 'escalonado' }) + '</g>');
    return [r0, r1, r2];
  };
})(typeof window === 'undefined' ? globalThis : window);
