/* Agenda en tres pasos. CALENDAR_URL vacío = calendario de ejemplo, no reserva nada. */
(function(){
var RAIZ=new URL('../',document.currentScript.src).href;
var CALENDAR_URL='',TEL='5212201266711';
var d=document.getElementById('agenda');if(!d||!d.showModal)return;
var $=function(s,r){return(r||d).querySelector(s)},$$=function(s,r){return[].slice.call((r||d).querySelectorAll(s))};
var datos={nombre:'',tema:'mis datos',dia:null,hora:''},paso=1,origen=null,mes0=null,mes=null;
var caja=$('.ag-c'),marco=$('.ag-m'),quieto=matchMedia('(prefers-reduced-motion:reduce)');
var raiz=RAIZ;
function fecha(f){var t=new Intl.DateTimeFormat('es-MX',{weekday:'long',day:'numeric',month:'long'}).format(f);return t.replace(',','')}
function primer(){return datos.nombre.trim().split(/\s+/)[0]||''}
function mensaje(sinFecha){var n=datos.nombre.trim();var t='Hola Data IQ'+(n?', soy '+n:'')+'. Quiero mi diagnóstico sobre '+datos.tema+'.';if(!sinFecha&&datos.dia&&datos.hora)t+=' Elegí el '+fecha(datos.dia)+' a las '+datos.hora+'.';return'https://wa.me/'+TEL+'?text='+encodeURIComponent(t)}
function ligas(){$$('[data-wa]').forEach(function(a){a.href=mensaje(!a.hasAttribute('data-fin'))})}
function ve(n,dir){
  var h0=d.offsetHeight;paso=n;
  $$('.ps').forEach(function(p){var on=+p.dataset.p===n;p.hidden=!on;p.classList.toggle('on',on);p.classList.remove('ent');if(on&&dir){p.style.setProperty('--dx',dir>0?'24px':'-24px');void p.offsetWidth;p.classList.add('ent')}});
  d.classList.toggle('an',n===2);$('.ag-n').textContent='Paso '+n+' de 3';$('.ag-p u').style.width=(n*33.333)+'%';
  if(dir&&!quieto.matches&&innerWidth>=640&&d.animate){var h1=d.offsetHeight;d.animate([{height:h0+'px'},{height:h1+'px'}],{duration:220,easing:'cubic-bezier(.33,1,.68,1)'})}
  d.scrollTop=0;var on=$('.ps.on');d.setAttribute('aria-labelledby',on.querySelector('h2').id||(on.querySelector('h2').id='ag-t'+n));
  var f=n===1?$('#ag-no'):on.querySelector('h2');if(dir!==null)f.focus({preventScroll:true});
  if(n===2){var p=primer();on.querySelector('h2').textContent='Elige tu horario'+(p?', '+p:'');pintaDias()}
  if(n===3){var q=primer();on.querySelector('h2').textContent='Listo'+(q?', '+q:'');$('.ho-t').textContent='Tu horario: '+fecha(datos.dia)+', '+datos.hora+'. Confírmalo con nosotros por WhatsApp.'}
  ligas();
}
/* calendario de ejemplo: lunes a viernes, desde mañana, 30 minutos */
function hoy(){var p=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Mexico_City'}).format(new Date()).split('-');return new Date(+p[0],p[1]-1,+p[2])}
function habil(f){var h=hoy(),x=new Date(h);x.setDate(x.getDate()+42);return f>h&&f<=x&&f.getDay()>0&&f.getDay()<6&&['12-25','1-1'].indexOf((f.getMonth()+1)+'-'+f.getDate())<0}
function igual(a,b){return a&&b&&a.toDateString()===b.toDateString()}
var HORAS=['9:00','9:30','10:00','10:30','11:00','11:30','12:00','12:30','16:00','16:30','17:00','17:30'];
function horas(f){var s=f.getDate();return HORAS.filter(function(_,i){return(i*7+s*3)%5>1})}
function boton(f){var b=document.createElement('button');b.type='button';b.innerHTML='<small>'+new Intl.DateTimeFormat('es-MX',{weekday:'short'}).format(f)+'</small>'+f.getDate();b.setAttribute('aria-label',fecha(f));b.setAttribute('aria-pressed',String(!!igual(f,datos.dia)));b.onclick=function(){datos.dia=f;datos.hora='';pintaDias(true)};return b}
function pintaDias(foco){
  var h=hoy();if(!datos.dia){var f=new Date(h);do{f.setDate(f.getDate()+1)}while(!habil(f));datos.dia=f}
  if(!mes)mes=new Date(datos.dia.getFullYear(),datos.dia.getMonth(),1);mes0=new Date(h.getFullYear(),h.getMonth(),1);
  var c=$('.cal-d');c.textContent='';
  if(innerWidth<640){var g=new Date(h),n=0;while(n<12){g=new Date(g);g.setDate(g.getDate()+1);if(habil(g)){c.appendChild(boton(new Date(g)));n++}}}
  else{['L','M','M','J','V','S','D'].forEach(function(x){var s=document.createElement('span');s.className='sm';s.textContent=x;s.setAttribute('aria-hidden','true');c.appendChild(s)});
    var hue=(mes.getDay()+6)%7,tot=new Date(mes.getFullYear(),mes.getMonth()+1,0).getDate();for(var i=0;i<hue;i++)c.appendChild(document.createElement('span'));
    for(i=1;i<=tot;i++){var k=new Date(mes.getFullYear(),mes.getMonth(),i);if(habil(k))c.appendChild(boton(k));else{var e=document.createElement('span');e.className='nb';e.textContent=i;c.appendChild(e)}}
    $('.cal-h b').textContent=new Intl.DateTimeFormat('es-MX',{month:'long',year:'numeric'}).format(mes).replace(/^./,function(x){return x.toUpperCase()});
    $('.ant').disabled=mes<=mes0;var lim=new Date(h);lim.setDate(lim.getDate()+42);$('.sig').disabled=new Date(mes.getFullYear(),mes.getMonth()+1,1)>lim}
  $('.cal-s>b').textContent=fecha(datos.dia).replace(/^./,function(x){return x.toUpperCase()});
  var o=$('.cal-o');o.textContent='';horas(datos.dia).forEach(function(x){var b=document.createElement('button');b.type='button';b.textContent=x;b.setAttribute('aria-pressed',String(x===datos.hora));b.onclick=function(){datos.hora=x;$$('.cal-o button').forEach(function(y){y.setAttribute('aria-pressed',String(y===b))});$('#er-ho').classList.remove('si')};o.appendChild(b)});
  if(foco){var s=c.querySelector('[aria-pressed=true]');if(s)s.focus({preventScroll:true})}
}
$('.ant').onclick=function(){mes=new Date(mes.getFullYear(),mes.getMonth()-1,1);pintaDias()};
$('.sig').onclick=function(){mes=new Date(mes.getFullYear(),mes.getMonth()+1,1);pintaDias()};
function marca(i,mal){i.closest('.ca').classList.toggle('mal',mal);i.setAttribute('aria-invalid',String(mal));return!mal}
var no=$('#ag-no'),co=$('#ag-co'),te=$('#ag-te');
function okCo(v){return/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())}
function okTe(v){var n=v.replace(/\D/g,'');if(n.length>10)n=n.replace(/^(521|52)/,'');return n.length===10}
[no,co,te].forEach(function(i){i.addEventListener('input',function(){if(i.closest('.mal'))valida(i)})});
function valida(i){return i===no?marca(no,!no.value.trim()):i===co?marca(co,!okCo(co.value)):marca(te,!okTe(te.value))}
$('[data-p="1"]').addEventListener('submit',function(e){e.preventDefault();var mal=[no,co,te].filter(function(i){return!valida(i)});if(mal.length){mal[0].focus();return}datos.nombre=no.value;ve(2,1)});
no.addEventListener('input',function(){datos.nombre=no.value;ligas()});
$('[data-p="2"]').addEventListener('submit',function(e){e.preventDefault();if(!datos.hora){$('#er-ho').classList.add('si');var b=$('.cal-o button');if(b)b.focus();return}ve(3,1)});
$('[data-atras]').onclick=function(){ve(1,-1)};$('[data-cambia]').onclick=function(){ve(2,-1)};
$$('[data-wa]').forEach(function(a){a.addEventListener('click',function(){try{sessionStorage.setItem('diq',JSON.stringify({n:primer(),u:a.href}))}catch(e){}setTimeout(function(){location.href=raiz+'gracias/'},400)})});
function abre(el,n,correo){origen=el;datos.tema=(el&&el.dataset&&el.dataset.agenda)||'mis datos';if(correo){co.value=correo}
  d.showModal();document.documentElement.style.overflow='hidden';ve(n||1,0)}
d.addEventListener('close',function(){document.documentElement.style.overflow='';if(!origen)return;origen.focus({preventScroll:true});if(document.activeElement!==origen){var h=document.querySelector('.ham');if(h)h.focus({preventScroll:true})}});
$('.ag-x').onclick=function(){d.close()};d.addEventListener('mousedown',function(e){if(e.target===d){var r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
document.addEventListener('click',function(e){var a=e.target.closest('[data-agenda]');if(a){e.preventDefault();abre(a)}});
document.addEventListener('submit',function(e){var f=e.target.closest('[data-inline]');if(!f)return;e.preventDefault();var b=f.querySelector('[type=submit]'),n=f.querySelector('[name=nombre]'),i=f.querySelector('[name=correo]'),t=f.querySelector('[name=telefono]');
  if(n){var mal=[[n,!n.value.trim()],[i,!okCo(i.value)],[t,!okTe(t.value)]].filter(function(x){marca(x[0],x[1]);return x[1]});if(mal.length){mal[0][0].focus();return}no.value=n.value;co.value=i.value;te.value=t.value;[no,co,te].forEach(valida);datos.nombre=n.value;b.dataset.agenda=b.dataset.tema||'mis datos';abre(b,2);b.removeAttribute('data-agenda');return}
  abre(b,1,i.value);if(i.value&&!okCo(i.value))marca(co,true)});
document.addEventListener('input',function(e){var c=e.target.closest('[data-inline] .mal');if(c){c.classList.remove('mal');e.target.setAttribute('aria-invalid','false')}});
var g=document.querySelector('[data-gracias]');if(g){try{var s=JSON.parse(sessionStorage.getItem('diq')||'{}');if(s.n)g.textContent='Gracias, '+s.n+'.';if(s.u&&s.u.indexOf('https://wa.me/'+TEL)===0)document.querySelector('[data-wa-gracias]').href=s.u}catch(x){}}
})();
