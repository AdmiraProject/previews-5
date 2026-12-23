try {
  var n = sessionStorage.getItem('origiland-nombre'), w = sessionStorage.getItem('origiland-wa');
  if (n) document.getElementById('g').textContent = 'Gracias, ' + n + '. Ya dimos el primer paso.';
  if (w && w.indexOf('https://wa.me/') === 0) document.getElementById('g-wa').href = w;
  document.getElementById('g-h').hidden = !(sessionStorage.getItem('origiland-ej') === '1');
} catch (e) { /* sin datos guardados */ }
