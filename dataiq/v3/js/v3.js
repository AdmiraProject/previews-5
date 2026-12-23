(function(){
'use strict';
/* Pega aqui la liga real de la agenda. Vacio = calendario de ejemplo. */
var CALENDAR_URL='';
var TEL='5212201266711';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
var d={nombre:'',correo:'',telefono:'',tema:'mis datos',dia:'',hora:'',noticias:false};

/* ---- menu ---- */
var nav=$('#nav'),velo=$('#velo'),bot=$$('.abre'),t1;
function mega(b){bot.forEach(function(x){var on=x===b;x.setAttribute('aria-expanded',on);$('#'+x.getAttribute('aria-controls')).classList.toggle('si',on)});nav.classList.toggle('abierta',!!b);velo.classList.toggle('si',!!b)}
bot.forEach(function(b){
  b.addEventListener('click',function(e){if(e.detail&&matchMedia('(hover:hover)').matches){mega(b);return}mega(b.getAttribute('aria-expanded')==='true'?null:b)});
  b.addEventListener('mouseenter',function(){clearTimeout(t1);t1=setTimeout(function(){mega(b)},90)});
  /* teclado: Tab o flecha abajo entran al panel abierto; Mayus+Tab regresa al boton */
  var P=$('#'+b.getAttribute('aria-controls')),A=$$('a',P);
  b.addEventListener('keydown',function(e){if(b.getAttribute('aria-expanded')!=='true'&&e.key!=='ArrowDown')return;if(e.key==='ArrowDown'||(e.key==='Tab'&&!e.shiftKey)){e.preventDefault();mega(b);void P.offsetWidth;A[0].focus()}});
  A[0].addEventListener('keydown',function(e){if(e.key==='Tab'&&e.shiftKey){e.preventDefault();b.focus()}});
  A[A.length-1].addEventListener('keydown',function(e){if(e.key==='Tab'&&!e.shiftKey){var s=b.parentNode.nextElementSibling;s=s&&$('button,a',s);if(s){e.preventDefault();mega(null);s.focus()}}});
});
nav.addEventListener('mouseleave',function(){clearTimeout(t1);t1=setTimeout(function(){mega(null)},160)});
nav.addEventListener('mouseenter',function(){clearTimeout(t1)});
$$('.nav nav li>a').forEach(function(a){a.addEventListener('mouseenter',function(){clearTimeout(t1);t1=setTimeout(function(){mega(null)},90)})});
nav.addEventListener('focusout',function(e){if(e.relatedTarget&&!nav.contains(e.relatedTarget))mega(null)});
nav.addEventListener('click',function(e){if(e.target.closest('.mega a'))mega(null)});
velo.addEventListener('click',function(){mega(null)});
addEventListener('scroll',function(){nav.classList.toggle('baja',scrollY>8)},{passive:true});
var ham=$('.ham'),mov=$('#movil');
function movil(si){mov.hidden=!si;ham.setAttribute('aria-expanded',si);ham.setAttribute('aria-label',si?'Cerrar menú':'Abrir menú');document.documentElement.style.overflow=si?'hidden':'';$('#contenido').inert=si;$('.pief').inert=si}
ham.addEventListener('click',function(){movil(mov.hidden)});
mov.addEventListener('click',function(e){if(e.target.closest('a,.btn'))movil(false)});
matchMedia('(min-width:1100px)').addEventListener('change',function(){if(!mov.hidden)movil(false)});
addEventListener('keydown',function(e){if(e.key!=='Escape')return;var a=bot.filter(function(b){return b.getAttribute('aria-expanded')==='true'})[0];if(a){mega(null);a.focus()}if(!mov.hidden){movil(false);ham.focus()}});

/* ---- abanico ---- */
var ab=$('#abanico');
if(ab)(function(){
  var cs=$$('.carta',ab),N=cs.length,hero=ab.parentNode,pos=0,timer,listo=false;
  /* centro del grupo en la casilla 4; [x, ancho] medidos sobre 1440 y 390 */
  var G=[[-694,218],[-469,243],[-241,273],[-9,328],[161,443],[443,546],[826,443],[1111,328],[1399,273],[1656,243]];
  var P=[[-707,140],[-550,152],[-407,171],[-262,206],[-155,278],[21,342],[262,278],[440,206],[621,171],[782,152]];
  function casilla(i){
    var W=innerWidth,H=hero.offsetHeight,m=W<700,B=m?P:G,b=m?390:1440,k=W/b,alto=(m?342:546)*k*2/3,cabe=H-(m?376:344),f=Math.min(1,cabe/alto);
    var x=B[i][0]*k,w=B[i][1]*k,c=W/2; x=c+(x-c)*f; w*=f; return [x,w/546];
  }
  function poner(c,i,y){var s=casilla(i);c.style.transform='translate3d('+s[0].toFixed(2)+'px,'+(y||0)+'px,0) scale('+s[1].toFixed(5)+')';c.style.zIndex=10-Math.abs(i-5);c.classList.toggle('c0',i===5)}
  function lugar(k){return ((k-pos)%N+N)%N}
  function baja(){var H=hero.offsetHeight,libre=H-381-casilla(5)[1]*364;hero.style.setProperty('--baja',innerWidth>=1100?Math.max(0,(libre-104)*.42).toFixed(0)+'px':'0px')}
  function todo(){baja();cs.forEach(function(c,k){c.style.transition='none';poner(c,lugar(k))})}
  pos=-5; todo();
  var L='abcdefghijklmnopqrstuvwxyz';
  function mezcla(p){var t=p.dataset.t||(p.dataset.t=p.textContent),n=0;p.setAttribute('aria-label',t);var z=setInterval(function(){n++;p.textContent=t.split('').map(function(ch,i){return ch===' '||i<n*2.2?ch:L[Math.random()*26|0]}).join('');if(n*2.2>=t.length){clearInterval(z);p.textContent=t}},33)}
  function paso(){
    pos++;
    cs.forEach(function(c,k){var i=lugar(k),salto=i===N-1;c.style.transition=salto?'none':'transform 640ms cubic-bezier(.5,.1,.2,1)';poner(c,i);if(i===5)mezcla($('.rot',c))});
  }
  function anda(){clearInterval(timer);if(listo&&!quieto&&!document.hidden&&vis)timer=setInterval(paso,3035)}
  var vis=true;
  if(!quieto){
    var alto=function(){return casilla(5)[1]*364+54};
    cs.forEach(function(c,k){poner(c,lugar(k),alto())});
    var ini=function(){cs.forEach(function(c,k){var i=lugar(k),o=Math.max(0,Math.min(6,8-i));c.style.transition='transform 1080ms cubic-bezier(.2,.85,.3,1) '+(o*130)+'ms';poner(c,i)});ab.classList.add('on','vivo');setTimeout(function(){listo=true;anda()},2050)};
    (document.fonts&&document.fonts.ready||Promise.resolve()).then(function(){setTimeout(ini,180)});
  } else ab.classList.add('on');
  new IntersectionObserver(function(e){vis=e[0].isIntersecting;anda();ab.classList.toggle('vivo',vis&&!quieto)}).observe(hero);
  document.addEventListener('visibilitychange',anda);
  addEventListener('resize',function(){if(listo||quieto)todo()});
  window.__ab={cs:cs};
})();

/* ---- escenas: arrancan completas; luego resaltan una idea a la vez ---- */
$$('[data-esc]').forEach(function(e){
  if(quieto)return;
  var n=+e.dataset.esc,ms=+e.dataset.ms,s=0,z;
  function va(){s=s%n+1;e.dataset.s=s;z=setTimeout(va,s===n?ms*2:ms)}
  new IntersectionObserver(function(x){clearTimeout(z);if(x[0].isIntersecting)z=setTimeout(va,1200)},{threshold:.45}).observe(e);
});
$$('.e-ing,.pasos,.cierre,.gracias').forEach(function(e){
  if(quieto){e.classList.add('on');return}
  new IntersectionObserver(function(x){var v=x[0].isIntersecting;if(v)e.classList.add('on');e.classList.toggle('vivo',v)},{threshold:.2}).observe(e);
});

/* ---- citas reales, una a la vez ---- */
var vz=$('.voces');
if(vz)(function(){
  var L=$$('li',vz),k=0;
  function ir(m){k=(k+m+L.length)%L.length;L.forEach(function(l,i){l.classList.toggle('ve',i===k)});$('.cu').textContent=k+1;mide()}
  function mide(){vz.style.height=L[k].offsetHeight+2+'px'}
  vz.style.transition='none';mide();document.fonts&&document.fonts.ready.then(function(){mide();setTimeout(function(){vz.style.transition=''},60)});addEventListener('resize',mide);addEventListener('load',mide);
  $('.ant').addEventListener('click',function(){ir(-1)});$('.sig').addEventListener('click',function(){ir(1)});
  vz.addEventListener('keydown',function(e){if(e.key==='ArrowRight')ir(1);if(e.key==='ArrowLeft')ir(-1)});
  var x0;vz.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});vz.addEventListener('touchend',function(e){var x=e.changedTouches[0].clientX-x0;if(Math.abs(x)>45)ir(x<0?1:-1)});
})();

/* ---- tablero ---- */
var tb=$('#tablero');
if(tb)(function(){
  var T=$$('[role=tab]',tb),z,suyo=false,k=0;
  function ir(i,foco){k=i;T.forEach(function(t,j){var on=i===j;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;var p=$('#'+t.getAttribute('aria-controls'));p.hidden=!on;p.classList.toggle('cambia',on)});if(foco)T[i].focus()}
  T.forEach(function(t,i){t.addEventListener('click',function(){suyo=true;clearInterval(z);ir(i)});t.addEventListener('keydown',function(e){var m={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(m){e.preventDefault();suyo=true;clearInterval(z);ir((i+m+T.length)%T.length,true)}})});
  if(!quieto){tb.addEventListener('mouseenter',function(){clearInterval(z)});new IntersectionObserver(function(x){clearInterval(z);if(x[0].isIntersecting&&!suyo){if(!tb.dataset.v){tb.dataset.v=1;ir(0)}z=setInterval(function(){ir((k+1)%T.length)},4200)}},{threshold:.4}).observe(tb)}
})();

/* ---- WhatsApp ---- */
function liga(conHora){var m='Hola Data IQ'+(d.nombre?', soy '+d.nombre:'')+'. Quiero mi diagnóstico sobre '+d.tema+'.';if(conHora&&d.dia&&d.hora)m+=' Elegí el '+d.dia+' a las '+d.hora+'.';return 'https://wa.me/'+TEL+'?text='+encodeURIComponent(m)}

/* ---- popup ---- */
var pop=$('#pop'),marco=$('.marco',pop),pasos=$$('.paso',pop),act=1,vuelve;
function alto(){if(innerWidth<600){marco.style.height='';return}marco.style.height=pasos[act-1].offsetHeight+'px'}
function ligas(){$$('.wa',pop).forEach(function(a){a.href=liga(act===3)})}
function paso(n,sin){var dir=n>act?'der':'izq';pasos.forEach(function(p,i){p.hidden=i!==n-1;p.classList.remove('der','izq')});act=n;if(!sin)pasos[n-1].classList.add(dir);
  $('#pop-n').textContent='Paso '+n+' de 3';$$('.prog i',pop).forEach(function(x,i){x.classList.toggle('ya',i<n)});
  var pn=d.nombre.split(' ')[0];
  if(n===2)$('h2',pasos[1]).textContent=pn?'Elige tu horario, '+pn:'Elige tu horario';
  if(n===3){$('h2',pasos[2]).textContent=pn?'Listo, '+pn:'Listo';$('.sub',pasos[2]).textContent=d.dia?'Tu horario: '+d.dia+', '+d.hora+'. Confírmalo con nosotros por WhatsApp.':'Confírmalo con nosotros por WhatsApp.'}
  ligas();alto();$('.caja',pop).scrollTop=0;if(!sin&&n>1)$('h2',pasos[n-1]).focus({preventScroll:true})}
function abrir(tema,n){vuelve=document.activeElement;d.tema=tema||'mis datos';var tp=$('.tema',pop);tp.hidden=d.tema==='mis datos';tp.textContent='Tema: '+d.tema;
  $('#p-nom').value=d.nombre;$('#p-cor').value=d.correo;$('#p-tel').value=d.telefono;$$('.err',pop).forEach(function(e){e.textContent=''});$$('[aria-invalid]',pop).forEach(function(e){e.removeAttribute('aria-invalid')});
  marco.style.transition='none';pop.classList.remove('sale');if(!pop.open)pop.showModal();document.documentElement.style.overflow='hidden';paso(n||1,true);marco.offsetHeight;marco.style.transition='';
  var f=!d.nombre?'#p-nom':!d.correo?'#p-cor':'#p-tel';$(f).focus({preventScroll:true})}
function cerrar(){if(!pop.open)return;function f(){pop.classList.remove('sale');pop.close()}if(quieto)return f();pop.classList.add('sale');setTimeout(f,160)}
pop.addEventListener('close',function(){document.documentElement.style.overflow='';if(vuelve&&vuelve.focus)vuelve.focus({preventScroll:true})});
pop.addEventListener('cancel',function(e){e.preventDefault();cerrar()});
$('.cer',pop).addEventListener('click',cerrar);
pop.addEventListener('mousedown',function(e){if(e.target===pop)cerrar()});
addEventListener('resize',function(){if(pop.open)alto()});

function error(inp,msg){var e=document.getElementById(inp.getAttribute('aria-describedby'));e.textContent=msg||'';if(msg)inp.setAttribute('aria-invalid','true');else inp.removeAttribute('aria-invalid')}
function correoOk(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)}
function digitos(v){v=v.replace(/\D/g,'');if(v.length===12&&v.slice(0,2)==='52')v=v.slice(2);if(v.length===13&&v.slice(0,3)==='521')v=v.slice(3);return v}
document.addEventListener('input',function(e){if(e.target.getAttribute('aria-invalid')){error(e.target,'');if(pop.contains(e.target))alto()}});
pasos[0].addEventListener('submit',function(e){e.preventDefault();var n=$('#p-nom'),c=$('#p-cor'),t=$('#p-tel');
  d.nombre=n.value.trim();d.correo=c.value.trim();d.telefono=t.value.trim();d.noticias=this.noticias.checked;
  error(n,d.nombre?'':'Escribe tu nombre.');error(c,correoOk(d.correo)?'':'Revisa tu correo.');error(t,digitos(d.telefono).length===10?'':'Escribe un teléfono de 10 dígitos.');
  var m=$('[aria-invalid]',this);if(m){alto();m.focus();return}paso(2)});
$('#p-nom').addEventListener('input',function(){d.nombre=this.value.trim();ligas()});

/* calendario de ejemplo: cinco dias habiles desde manana */
var DS=['dom','lun','mar','mié','jue','vie','sáb'],DL=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'],ML=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
var dias=$('.dias',pop),horas=$('.horas',pop);
function radios(cont,ops,el){cont.innerHTML='';ops.forEach(function(o,i){var b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-checked','false');b.tabIndex=i?-1:0;b.innerHTML=o.h;b.setAttribute('aria-label',o.l);
  b.addEventListener('click',function(){$$('button',cont).forEach(function(x){x.setAttribute('aria-checked',x===b);x.tabIndex=x===b?0:-1});el(o.l)});
  b.addEventListener('keydown',function(e){var m={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(m){e.preventDefault();var B=$$('button',cont),q=B[(i+m+B.length)%B.length];q.focus();q.click()}});cont.appendChild(b)})}
if(CALENDAR_URL){$('.cal',pop).hidden=true;$('.tagc',pasos[1]).hidden=true;$('.tagc',pasos[2]).hidden=true;$('.ext',pop).innerHTML='<iframe title="Agenda de Data IQ" src="'+CALENDAR_URL+'"></iframe>'}
else{
  var o=[],f=new Date();f.setHours(12,0,0,0);while(o.length<5){f.setDate(f.getDate()+1);if(f.getDay()%6&&['25-12','1-1','1-5','16-9'].indexOf(f.getDate()+'-'+(f.getMonth()+1))<0)o.push({h:DS[f.getDay()]+'<b>'+f.getDate()+'</b>',l:DL[f.getDay()]+' '+f.getDate()+' de '+ML[f.getMonth()]})}
  var H=[['10:00','10:30','11:00','12:30','16:00','16:30'],['9:30','11:30','12:00','13:00','16:30','17:00'],['10:00','11:00','11:30','15:30','16:00','17:30']];
  var ver=function(i){d.hora='';radios(horas,H[i%3].map(function(h){return {h:h,l:h}}),function(h){d.hora=h;$('#e-hor').textContent='';alto()})};
  radios(dias,o,function(l){d.dia=l;ver(o.findIndex(function(x){return x.l===l}));alto()});
  d.dia=o[0].l;$('button',dias).setAttribute('aria-checked','true');ver(0);
}
pasos[1].addEventListener('submit',function(e){e.preventDefault();if(!CALENDAR_URL&&!d.hora){$('#e-hor').textContent='Elige un horario para seguir.';alto();return}if(CALENDAR_URL)d.dia='';paso(3)});
$('.reg',pop).addEventListener('click',function(){paso(1)});
$('.cam',pop).addEventListener('click',function(){paso(2)});
$$('.wa',pop).forEach(function(a){a.addEventListener('click',function(){try{sessionStorage.setItem('diq',JSON.stringify({n:d.nombre.split(' ')[0],u:a.href}))}catch(e){}setTimeout(function(){location.href='gracias.html'},400)})});

/* ---- disparadores ---- */
document.addEventListener('click',function(e){var b=e.target.closest('[data-cita]');if(!b)return;e.preventDefault();mega(null);abrir(b.dataset.cita)});
$$('[data-correo]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var i=f.correo,v=i.value.trim();if(!correoOk(v)){error(i,'Revisa tu correo.');i.focus();return}d.correo=v;abrir(document.body.dataset.tema||'mis datos')})});
/* ---- gracias ---- */
var g=$('#gr-t');
if(g){try{var x=JSON.parse(sessionStorage.getItem('diq')||'{}');if(x.n)g.textContent='Gracias, '+x.n+'.';if(x.u&&x.u.indexOf('https://wa.me/'+TEL)===0)$('#gr-wa').href=x.u}catch(e){}}
/* con movimiento reducido la tira se recorre a mano: tambien con teclado */
var ri=$('.riel');if(ri&&matchMedia('(prefers-reduced-motion:reduce)').matches){ri.tabIndex=0;ri.setAttribute('role','group');ri.setAttribute('aria-label','Data IQ en números')}
})();
