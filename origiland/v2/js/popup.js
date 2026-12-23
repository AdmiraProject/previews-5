(function () {
  var C = window.CFG, D = { nombre: '', correo: '', tel: '', zona: '', m2: '', rel: '', serv: '', dia: '', hora: '' }, paso = 1, omite = false, foco, mes = 0, falta = { zona: 1, m2: 1 };
  var ej = !C.CALENDAR_URL, SERV = ['Búsqueda', 'Mercado', 'Negociación', 'Proyecto comercial', 'Lista cero', 'Cajones'];
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  var may = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); }, min = function (s) { return s.charAt(0).toLowerCase() + s.slice(1); };
  var MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'], DIA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  // fecha y hora del centro de México
  var ah = {}; new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Mexico_City', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (p) { ah[p.type] = +p.value; });
  var HOY = new Date(ah.year, ah.month - 1, ah.day), MIN = ah.hour * 60 + ah.minute;
  function clave(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function horas(k) { var o = []; for (var m = 600; m <= 1050; m += 30) if (k !== clave(HOY) || m > MIN + 60) o.push((m / 60 | 0) + ':' + (m % 60 ? '30' : '00')); return o; }
  function libre(d) { return d >= HOY && d.getDay() % 6 !== 0 && ['1-1', '25-12'].indexOf(d.getDate() + '-' + (d.getMonth() + 1)) < 0 && horas(clave(d)).length > 0; }
  function larga(k) { var p = k.split('-'), d = new Date(p[0], p[1] - 1, p[2]); return DIA[d.getDay()] + ' ' + d.getDate() + ' de ' + MES[d.getMonth()]; }

  function mensaje() {
    var t = 'Hola Origiland' + (D.nombre.trim() ? ', soy ' + D.nombre.trim() : '') + '. ', z = D.zona !== 'Otra zona' && D.zona;
    if (D.rel === 'Soy desarrollador') t += 'Soy desarrollador' + (D.serv ? ' y busco ' + (D.serv === 'Búsqueda' ? 'propiedades' : D.serv.toLowerCase()) : '') + '.';
    else if (D.m2 && z) t += 'Quiero analizar mi propiedad de ' + min(D.m2) + ' en ' + z + '.';
    else t += 'Quiero analizar mi propiedad en la Ciudad de México.';
    if (D.etapa && D.rel === 'Soy heredero') t += ' Papeles: ' + min(D.etapa) + '.';
    if (D.dia && D.hora) t += ' Elegí el ' + larga(D.dia) + ' a las ' + D.hora + '.';
    return 'https://wa.me/' + C.WHATSAPP + '?text=' + encodeURIComponent(t);
  }
  var pop = document.createElement('div'); pop.className = 'pop'; pop.setAttribute('inert', '');
  pop.innerHTML = '<div class="pop-c" role="dialog" aria-modal="true" aria-labelledby="pt"><div class="pop-l"><img src="img/origiland-negativo.svg" width="142" height="28" alt=""><div class="pi"></div><p></p></div><div class="pop-r"></div><button type="button" class="pop-x" aria-label="Cerrar"><svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15"/></svg></button></div>';
  document.body.appendChild(pop);
  var R = pop.querySelector('.pop-r'), q = function (s) { return R.querySelector(s); };
  function cab(n) { return '<p class="pp">Paso ' + n + ' de 3</p><div class="pb" aria-hidden="true">' + [1, 2, 3].map(function (i) { return '<i' + (i <= n ? ' class="on"' : '') + '></i>'; }).join('') + '</div>'; }
  function wa(t, c) { return '<a class="' + (c || 'lk') + ' aw" href="' + esc(mensaje()) + '" target="_blank" rel="noopener">' + t + '</a>'; }
  function campo(id, l, tipo, ac, err, tel) { return '<label class="campo"><span>' + l + '</span>' + (tel ? '<div class="tl"><b>+52</b>' : '') + '<input name="' + id + '" type="' + tipo + '" autocomplete="' + ac + '" value="' + esc(D[id]) + '" aria-describedby="e-' + id + '"' + (tel ? ' inputmode="tel" maxlength="18"' : '') + '>' + (tel ? '</div>' : '') + '<em id="e-' + id + '">' + err + '</em></label>'; }
  var OK = { nombre: function (v) { return v.trim().length > 1; }, correo: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }, tel: function (v) { return v.replace(/\D/g, '').replace(/^52(?=\d{10}$)/, '').length === 10; } };
  function dibujo() {
    var m = { 'Menos de 450 m²': 450, '450 a 800 m²': 600, '800 a 1,200 m²': 900, 'Más de 1,200 m²': 1200 }[D.m2] || 600;
    pop.querySelector('.pi').innerHTML = iso({ m2: m, n: 4, s: paso === 1 ? 1 : paso === 2 ? 3 : 5, vecinos: false, cls: 'claro' });
    pop.querySelector('.pop-l p').textContent = (D.zona && D.zona !== 'Otra zona' ? D.zona : 'Ciudad de México') + (D.m2 ? ', ' + min(D.m2) : '');
  }
  function va(n) { paso = n; pinta(); }
  function pinta(sinFoco) {
    dibujo(); var h, n1 = esc(D.nombre.trim().split(/\s+/)[0]), cor = D.rel === 'Soy corredor', dev = D.rel === 'Soy desarrollador';
    if (!omite && (cor || !dev && (D.zona === 'Otra zona' || D.m2 === 'Menos de 450 m²'))) {
      h = '<div class="ps cen"><h2 id="pt" tabindex="-1">' + (cor ? 'Para corredores, el mejor camino es MAAT' : 'Conoce su potencial en MAAT') + '</h2><p class="s">' + (cor ? 'Conoce el potencial de cada propiedad, sin costo.' : 'Hoy buscamos propiedades desde 450 m² en seis alcaldías. La tuya queda fuera por ahora, pero puedes conocer su potencial en MAAT, sin costo.') + '</p><div class="pf"><a class="btn" href="' + C.MAAT + '" target="_blank" rel="noopener">Ir a MAAT</a><button type="button" class="lk" data-a="omite">Escribir de todos modos</button></div></div>';
    } else if (paso === 1) {
      h = cab(1) + '<form novalidate><h2 id="pt" tabindex="-1">Empecemos por ti</h2>' + campo('nombre', 'Nombre', 'text', 'name', 'Escribe tu nombre.') + campo('correo', 'Correo', 'email', 'email', 'Revisa tu correo.') + campo('tel', 'Teléfono', 'tel', 'tel-national', 'Escribe un teléfono de 10 dígitos.', 1) + '<small>Al continuar aceptas el <a href="privacidad.html" target="_blank">aviso de privacidad</a>.</small><div class="pf"><button class="btn">Elegir horario</button>' + wa('Prefiero WhatsApp') + '</div></form>';
    } else if (paso === 2) {
      h = cab(2) + '<div class="ps"><h2 id="pt" tabindex="-1">¿Cuándo hablamos, ' + n1 + '?</h2><p class="s">Una llamada corta para conocer tu propiedad.</p>' + (ej ? '<div class="cal"><div class="cm"></div><div class="ch2"><div class="cal-h" role="group" aria-label="Horarios"></div></div></div><p class="pp"><span class="eti">Calendario de ejemplo</span> Hora del centro de México</p>' : '<iframe title="Elige tu horario" src="' + esc(C.CALENDAR_URL + (C.CALENDAR_URL.indexOf('?') < 0 ? '?' : '&') + 'hide_gdpr_banner=1&embed_domain=' + location.hostname + '&embed_type=Inline&name=' + encodeURIComponent(D.nombre) + '&email=' + encodeURIComponent(D.correo)) + '"></iframe>') + '<p class="err" role="alert"></p><div class="pf">' + (ej ? '<button type="button" class="btn" data-a="conf">Confirmar horario</button>' : '') + '<button type="button" class="lk" data-a="reg">Regresar</button>' + wa('Prefiero WhatsApp') + '</div></div>';
    } else {
      var ops = function (k, t, a) { return '<div class="ops" role="group" aria-label="' + t + '"><span>' + t + '</span><div>' + a.map(function (x) { return '<button type="button" data-o="' + k + '" aria-pressed="' + (D[k] === x) + '">' + x + '</button>'; }).join('') + '</div></div>'; };
      h = cab(3) + '<div class="ps"><h2 id="pt" tabindex="-1">Listo, ' + n1 + '</h2>' + (D.dia ? '<div class="res-h"><span class="pp">' + (ej ? 'Horario de ejemplo' : 'Tu horario') + '</span><b>' + may(larga(D.dia)) + ', ' + D.hora + '</b></div>' : '') + (dev ? ops('serv', '¿Qué servicio buscas?', SERV) : (falta.zona ? ops('zona', '¿Dónde está?', C.ZONAS) : '') + (falta.m2 ? ops('m2', '¿Cuánto mide?', C.TAMANOS) : '')) + '<div class="pf">' + wa('Abrir WhatsApp', 'btn go') + '<button type="button" class="lk" data-a="cambia">Cambiar horario</button></div></div>';
    }
    R.innerHTML = h; R.scrollTop = 0; if (q('.cm')) cal();
    if (!sinFoco) setTimeout(function () { q('#pt') && q('#pt').focus({ preventScroll: true }); }, 30);
  }
  function cal() {
    var b = new Date(HOY.getFullYear(), HOY.getMonth() + mes, 1), n = new Date(b.getFullYear(), b.getMonth() + 1, 0).getDate(), v = (b.getDay() + 6) % 7;
    var h = '<div class="cal-m"><button type="button" data-m="-1" aria-label="Mes anterior"' + (mes ? '' : ' disabled') + '>‹</button><span>' + may(MES[b.getMonth()]) + ' ' + b.getFullYear() + '</span><button type="button" data-m="1" aria-label="Mes siguiente"' + (mes > 1 ? ' disabled' : '') + '>›</button></div><div class="cal-g">' + ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(function (x) { return '<span aria-hidden="true">' + x + '</span>'; }).join('') + Array(v + 1).join('<i></i>');
    for (var i = 1; i <= n; i++) { var d = new Date(b.getFullYear(), b.getMonth(), i), k = clave(d); h += '<button type="button" data-d="' + k + '" aria-label="' + larga(k) + '" aria-pressed="' + (D.dia === k) + '"' + (libre(d) ? '' : ' disabled') + '>' + i + '</button>'; }
    q('.cm').innerHTML = h + '</div>';
    q('.cal-h').innerHTML = D.dia ? horas(D.dia).map(function (x) { return '<button type="button" data-h="' + x + '" aria-pressed="' + (D.hora === x) + '">' + x + '</button>'; }).join('') : '<p>Elige un día para ver las horas.</p>';
  }
  function abre(o) {
    foco = document.activeElement; omite = false; if (o && o.zona) D.zona = o.zona;
    falta = { zona: !D.zona, m2: !D.m2 }; if (paso === 3) paso = 1; pinta();
    pop.removeAttribute('inert'); pop.classList.add('ab'); document.body.classList.add('fijo');
  }
  function cierra() { pop.classList.remove('ab'); pop.setAttribute('inert', ''); document.body.classList.remove('fijo'); foco && foco.focus && foco.focus({ preventScroll: true }); }
  R.addEventListener('input', function (e) { var t = e.target; if (!t.name) return; D[t.name] = t.value; if (OK[t.name](t.value)) { t.closest('.campo').classList.remove('mal'); t.removeAttribute('aria-invalid'); } q('.aw').href = mensaje(); });
  R.addEventListener('submit', function (e) {
    e.preventDefault(); var mal = null; Object.keys(OK).forEach(function (k) { var i = q('[name=' + k + ']'), ok = OK[k](i.value); i.closest('.campo').classList.toggle('mal', !ok); if (ok) i.removeAttribute('aria-invalid'); else { i.setAttribute('aria-invalid', true); mal = mal || i; } });
    if (mal) mal.focus(); else va(2);
  });
  R.addEventListener('click', function (e) {
    var b = e.target.closest('button,a'); if (!b) return; var s = b.dataset, sel, st;
    if (s.a === 'omite') { omite = true; pinta(); } if (s.a === 'reg') va(1); if (s.a === 'cambia') va(2);
    if (s.a === 'conf') { if (D.dia && D.hora) va(3); else q('.err').textContent = 'Elige un horario para seguir.'; }
    if (s.m) { mes += +s.m; cal(); sel = '[data-m="' + s.m + '"]:not(:disabled)'; }
    if (s.d) { D.dia = s.d; if (horas(s.d).indexOf(D.hora) < 0) D.hora = ''; cal(); sel = '[data-d="' + s.d + '"]'; }
    if (s.h) { D.hora = s.h; st = q('.cal-h').scrollTop; cal(); q('.cal-h').scrollTop = st; q('.err').textContent = ''; sel = '[data-h="' + s.h + '"]'; }
    if (s.o) { var t = b.textContent, on = D[s.o] !== t; D[s.o] = on ? t : ''; [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', on && x === b); }); q('.aw').href = mensaje(); dibujo(); }
    if (sel && q(sel)) q(sel).focus({ preventScroll: true });
    if (b.classList.contains('go')) { try { sessionStorage.setItem('wa', b.href); sessionStorage.setItem('ej', ej && D.dia ? 1 : ''); } catch (x) {} setTimeout(function () { location.href = 'gracias.html'; }, 350); }
  });
  addEventListener('message', function (e) { if (!ej && e.origin === 'https://calendly.com' && e.data && e.data.event === 'calendly.event_scheduled') { D.dia = D.hora = ''; va(3); } });
  pop.addEventListener('mousedown', function (e) { if (e.target === pop) cierra(); }); pop.querySelector('.pop-x').onclick = cierra;
  addEventListener('keydown', function (e) {
    if (!pop.classList.contains('ab')) return; if (e.key === 'Escape') return cierra();
    if (e.key === 'Tab') { var f = [].filter.call(pop.querySelectorAll('button:not(:disabled),a[href],input'), function (x) { return x.offsetParent; }), a = f[0], z = f[f.length - 1], x = document.activeElement; if (e.shiftKey && (x === a || x.id === 'pt')) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && x === z) { e.preventDefault(); a.focus(); } }
  });
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-pop]'); if (b) { D.rel = b.dataset.rel || (D.rel === 'Soy desarrollador' ? '' : D.rel); if (b.dataset.etapa) D.etapa = b.dataset.etapa; abre({ zona: b.dataset.zona }); } });
  [].forEach.call(document.querySelectorAll('[data-form]'), function (f) { f.addEventListener('submit', function (e) { e.preventDefault(); D.zona = f.zona.value; D.m2 = f.m2.value; D.rel = f.rel.value; abre(); }); });
  // página de gracias
  var g = document.getElementById('g-w'); if (g) try { var u = sessionStorage.getItem('wa'); if (u && u.indexOf('https://wa.me/' + C.WHATSAPP) === 0) g.href = u; if (sessionStorage.getItem('ej')) document.getElementById('g-h').innerHTML = 'Este horario es de ejemplo.<br>'; } catch (x) {}
})();
