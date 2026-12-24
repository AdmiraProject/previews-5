(function(){
'use strict';
var S=window.SITIO,d=document,$=function(s,r){return(r||d).querySelector(s)},$$=function(s,r){return[].slice.call((r||d).querySelectorAll(s))};
var quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,ancho=matchMedia('(min-width:900px)'),fino=matchMedia('(hover:hover) and (pointer:fine)');
$$('.cab-logo .lv').forEach(function(i){i.src=S.LOGO.claro});$$('.cab-logo .lb').forEach(function(i){i.src=S.LOGO.vino});
$$('[data-cliente]').forEach(function(e){if(S.CLIENTES[e.dataset.cliente]===false)e.hidden=true});$$('.logos').forEach(function(e){if(!e.querySelector('li:not([hidden])'))e.hidden=true});

/* video de portada: pausa, y descanso fuera de pantalla */
var vid=$('.l-hero video');if(vid){var vp=$('.l-hero .pausa'),alto=quieto;
 var pinta=function(){vp.setAttribute('aria-pressed',alto);vp.setAttribute('aria-label',alto?'Reanudar video':'Pausar video')};
 new IntersectionObserver(function(e){if(e[0].isIntersecting&&!alto)vid.play().catch(function(){});else vid.pause()}).observe(vid);
 vp.addEventListener('click',function(){alto=!alto;if(alto)vid.pause();else vid.play();pinta()});pinta()}

/* sucursales: el mismo mostrador, de 1 a 24 */
var suc=$('.sucursales');if(suc){var ran=$('#suc'),sal=$('#suc-n'),im=$$('img',suc),toco=false;
 var reparte=function(n){var A=1280/730,W=suc.clientWidth,H=suc.clientHeight,m=null,c,f,a;
  for(c=1;c<=n;c++){f=Math.ceil(n/c);a=Math.min(W/c,H/f*A);if(!m||a>m.a+.5)m={a:a,c:c,f:f}}
  var cw=W/m.c,ch=H/m.f;
  im.forEach(function(e,i){var on=i<n,k=on?i:n-1,fila=Math.floor(k/m.c),enf=fila==m.f-1?n-fila*m.c:m.c,x=(k%m.c)*cw+(cw-m.a)/2+(m.c-enf)*cw/2,y=fila*ch+(ch-m.a/A)/2;
   e.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) scale('+(m.a/W*(on?1:.6)).toFixed(4)+')';e.style.opacity=on?1:0});
  sal.textContent=n;ran.value=n;ran.style.setProperty('--v',(n-1)/23*100+'%');ran.setAttribute('aria-valuetext',n+(n>1?' sucursales':' sucursal'))};
 ran.addEventListener('input',function(){toco=true;reparte(+ran.value)});addEventListener('resize',function(){reparte(+ran.value)});
 if(quieto)reparte(12);else{reparte(1);new IntersectionObserver(function(e,o){if(!e[0].isIntersecting)return;o.disconnect();[2,4,8,12].forEach(function(n,i){setTimeout(function(){if(!toco)reparte(n)},700+i*800)})},{threshold:.5}).observe(suc)}}

/* avance por scroll: 0 al asomar, 1 al quedar completo */
var avances=$$('[data-avance]');

/* scroll: cabecera, titular partido, tarjetas, render */
var cab=$('.cab'),ult=scrollY,sube=0,zonas=$$('[data-tono]:not(.cab)'),parte=$$('.parte span'),tres=$('.tres'),tj=$('.tarjetas'),arts=$$('.tarjetas article');
var partidos=$$('.eb,.ec').map(function(b){var c=b.matches('.ec');return[b,$$('.enorme span',b),function(i){return c?i>1:i==1}]});
function top(e){return e.getBoundingClientRect().top+scrollY}
function alScroll(){var y=scrollY,vh=innerHeight,dif=y-ult;ult=y;
 if(y<80){cab.classList.remove('fuera','flota');sube=0}
 else if(dif>0){sube=0;cab.classList.add('fuera')}
 else if(dif<0){sube-=dif;if(sube>60){cab.classList.add('flota');cab.classList.remove('fuera')}}
 var z=zonas.filter(function(s){var b=s.getBoundingClientRect();return b.top<=30&&b.bottom>30})[0];if(z)cab.dataset.tono=z.dataset.tono;
 var a=ancho.matches&&!quieto;
 if(tres){var t=a?Math.max(0,.519*(y-(top(tres)+64))):0;parte[0].style.transform=t?'translateX('+-t+'px)':'';parte[1].style.transform=t?'translateX('+t+'px)':''}
 partidos.forEach(function(q){var t=a?Math.max(0,.519*(y-(top(q[0])+64))):0;q[1].forEach(function(e,i){e.style.transform=t?'translateX('+(q[2](i)?(i==3?30*Math.tanh(t/30):t):-30*Math.tanh(t/30)).toFixed(2)+'px)':''})});
 if(tj){var m=y-(top(tj)-920);arts.forEach(function(e){e.style.transform=a&&innerWidth<2200?'translateY('+(Math.max(0,m)*e.dataset.v).toFixed(1)+'px)':''});}
 if(!quieto)avances.forEach(function(r){var b=r.getBoundingClientRect(),k=+r.dataset.avance||.7,p=Math.max(0,Math.min(1,(vh*.95-b.top)/(Math.min(b.height,vh)*k+vh*.12)));r.style.setProperty('--p',p.toFixed(4))});
}
var toca=false;addEventListener('scroll',function(){if(!toca){toca=true;requestAnimationFrame(function(){toca=false;alScroll()})}},{passive:true});addEventListener('resize',alScroll);alScroll();

/* boton que acompana al cursor dentro de su bloque */
if(!quieto)$$('.sigue').forEach(function(b){var z=b.closest('.bloque'),x=0,y=0,tx=0,ty=0,on=false,c=null;
 function paso(){x+=(tx-x)*.18;y+=(ty-y)*.18;b.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)';if(on||Math.abs(x-tx)+Math.abs(y-ty)>.4)c=requestAnimationFrame(paso);else{b.style.transform='';x=y=0;c=null}}
 z.addEventListener('pointermove',function(e){if(!fino.matches||!ancho.matches)return;if(e.target.closest('.pausa,.ciudades,.toca')){on=false;tx=ty=0;return}var q=b.getBoundingClientRect();tx=e.clientX-(q.left-x+q.width/2);ty=e.clientY-(q.top-y+q.height/2);on=true;if(!c)c=requestAnimationFrame(paso)});
 z.addEventListener('pointerleave',function(){on=false;tx=ty=0})});

/* carriles y ver todo */
$$('.flechas').forEach(function(f){var c=$(f.dataset.de),b=$$('button',f);function e(){b[0].disabled=c.scrollLeft<4;b[1].disabled=c.scrollLeft>c.scrollWidth-c.clientWidth-4}
 b.forEach(function(x,i){x.addEventListener('click',function(){c.scrollBy({left:(i?1:-1)*(function(v){return v[1].offsetLeft-v[0].offsetLeft})([].filter.call(c.children,function(e){return e.offsetParent})),behavior:quieto?'auto':'smooth'})})});c.addEventListener('scroll',e,{passive:true});e()});
if($('.mas'))$('.mas').addEventListener('click',function(){var l=$('.losas'),a=l.classList.toggle('abierta');this.setAttribute('aria-expanded',a);this.innerHTML=a?'Ver menos <span aria-hidden="true">−</span>':'Ver todo <span aria-hidden="true">+</span>';alScroll()});

/* catalogo por sector: con los botones o con #comercial, #oficinas, #residencial */
var cat=$('.losas[data-ver]');if(cat){var SX=['comercial','oficinas','residencial'],sb=$$('.sectores button');
 var sector=function(k){if(SX.indexOf(k)<0)return;cat.dataset.ver=k;sb.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.ver===k)});cat.scrollLeft=0;cat.dispatchEvent(new Event('scroll'));alScroll()};
 sb.forEach(function(b){b.addEventListener('click',function(){sector(b.dataset.ver)})});
 $$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(){sector(a.hash.slice(1))})});
 addEventListener('hashchange',function(){sector(location.hash.slice(1))});sector(location.hash.slice(1))}

/* foco dentro de un panel */
function trampa(c,e){if(e.key!=='Tab')return;var f=$$('a[href],button,input,select,iframe',c).filter(function(x){return x.offsetParent&&!x.disabled});if(!f.length)return;var p=f[0],u=f[f.length-1];if(e.shiftKey&&(d.activeElement===p||!c.contains(d.activeElement))){e.preventDefault();u.focus()}else if(!e.shiftKey&&d.activeElement===u){e.preventDefault();p.focus()}}
var menu=$('#menu'),bm=$('.cab-menu');
function abreMenu(a){menu.hidden=!a;bm.setAttribute('aria-expanded',a);d.body.style.overflow=a?'hidden':'';(a?$('.menu-x'):bm).focus()}
bm.addEventListener('click',function(){abreMenu(true)});$('.menu-x').addEventListener('click',function(){abreMenu(false)});
$$('nav a',menu).forEach(function(a){a.addEventListener('click',function(){abreMenu(false)})});

/* cotizacion en tres pasos */
var pop=$('#popup'),pasos=$$('.paso',pop),dt={nombre:'',correo:'',tel:'',dia:'',hora:'',espacio:'',num:'',pieza:''},regresa=null;
function abre(x){regresa=d.activeElement;if(!menu.hidden)abreMenu(false);x=x||{};dt.pieza=x.pieza||'';if(x.espacio){dt.espacio=x.espacio;dt.auto=1}else if(dt.auto){dt.espacio='';dt.auto=0}if(x&&x.num)dt.num=x.num;pop.hidden=false;d.body.style.overflow='hidden';va(1)}
function cierra(){pop.hidden=true;d.body.style.overflow='';var v=regresa&&regresa.offsetParent?regresa:bm;if(v)v.focus()}
function va(n){pasos.forEach(function(p){p.hidden=p.dataset.paso!=n});$('.pop-n').textContent='Paso '+n+' de 3';$('.pop-b i').style.width=n*33.34+'%';$$('[data-n]').forEach(function(s){s.textContent=dt.nombre.split(' ')[0]});if(n==2)calendario();if(n==3)final();pop.scrollTop=0;var p=pasos[n-1];(n==1?$('input',p):$('h2',p)).focus({preventScroll:true})}
$$('[data-cotizar]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();abre({espacio:b.dataset.espacio,pieza:b.dataset.pieza})})});
$('.pie-f').addEventListener('submit',function(e){e.preventDefault();abre({num:$('#pf').value})});
$('.pop-x').addEventListener('click',cierra);pop.addEventListener('mousedown',function(e){if(e.target===pop)cierra()});
d.addEventListener('keydown',function(e){if(!pop.hidden){if(e.key==='Escape')cierra();else trampa($('.pop'),e)}else if(!menu.hidden){if(e.key==='Escape')abreMenu(false);else trampa(menu,e)}});
pasos[0].addEventListener('input',function(e){var er=e.target.parentNode.querySelector('.err');if(er&&er.textContent){er.textContent='';e.target.removeAttribute('aria-invalid')}});
function valida(){return revisa(pasos[0])}
function revisa(f){var ok=true,v={nombre:[f.nombre.value.trim().length>1,'Escribe tu nombre.'],correo:[/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.correo.value.trim()),'Revisa tu correo.'],tel:[f.tel.value.replace(/\D/g,'').replace(/^52(?=\d{10}$)/,'').length===10,'Escribe un teléfono de 10 dígitos.']},pri=null;
 Object.keys(v).forEach(function(k){var i=f[k],er=i.parentNode.querySelector('.err');er.textContent=v[k][0]?'':v[k][1];i.setAttribute('aria-invalid',!v[k][0]);if(!v[k][0]){ok=false;pri=pri||i}else dt[k]=i.value.trim()});if(pri)pri.focus();return ok}
pasos[0].addEventListener('submit',function(e){e.preventDefault();if(valida())va(2)});
$$('[data-wa3]').forEach(function(b){b.addEventListener('click',function(){if(!pasos[0].hidden&&!valida())return;dt.dia=dt.hora='';va(3)})});
$$('[data-atras]').forEach(function(b){b.addEventListener('click',function(){va(+b.dataset.atras)})});
var hecho=false;
function radios(c,xs,k){xs.forEach(function(x){var b=d.createElement('button');b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-checked','false');b.innerHTML=x[0];b.addEventListener('click',function(){dt[k]=x[1];$$('button',c).forEach(function(o){o.setAttribute('aria-checked',o===b)});pasos[1].querySelector('.cal+.err').textContent=''});c.appendChild(b)})}
function calendario(){if(hecho)return;hecho=true;
 if(S.CALENDAR_URL){var i=d.createElement('iframe');i.title='Calendario';i.src=S.CALENDAR_URL+(S.CALENDAR_URL.indexOf('?')<0?'?':'&')+'name='+encodeURIComponent(dt.nombre)+'&email='+encodeURIComponent(dt.correo);var c=$('.cal');c.innerHTML='';c.appendChild(i);return}
 var D=['dom','lun','mar','mié','jue','vie','sáb'],DL=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'],M=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'],ML=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],xs=[],f=new Date();
 while(xs.length<5){f.setDate(f.getDate()+1);var w=f.getDay();if(w&&w<6&&['25/11','1/0'].indexOf(f.getDate()+'/'+f.getMonth())<0)xs.push([D[w]+'<br>'+f.getDate()+' '+M[f.getMonth()],DL[w]+' '+f.getDate()+' de '+ML[f.getMonth()]])}
 radios($('.dias'),xs,'dia');radios($('.horas'),['10:00','11:30','13:00','16:00','17:00','18:00'].map(function(h){return[h,h]}),'hora')}
pasos[1].addEventListener('submit',function(e){e.preventDefault();if(S.CALENDAR_URL||(dt.dia&&dt.hora))va(3);else pasos[1].querySelector('.cal+.err').textContent='Elige un horario para seguir.'});
function final(){$('[data-cita]').textContent=dt.dia?'Tu horario: '+dt.dia+', '+dt.hora+(S.CALENDAR_URL?'':' (horario de ejemplo)')+'. Envíanos estos datos por WhatsApp.':'Envíanos estos datos por WhatsApp.';$('[data-atras="2"]').textContent=dt.dia?'Cambiar horario':'Elegir horario';
 $$('.fichas').forEach(function(g){$$('button',g).forEach(function(b){b.setAttribute('aria-pressed',b.textContent===dt[g.dataset.g])})});
 var t='Hola Bulldog Design, soy '+dt.nombre+'.'+(dt.pieza?' Quiero cotizar '+dt.pieza.toLowerCase()+(dt.espacio&&dt.espacio!=='Otro'?' para '+dt.espacio.toLowerCase():'')+'.':dt.espacio&&dt.espacio!=='Otro'?' Quiero mobiliario para '+dt.espacio.toLowerCase()+'.':' Quiero cotizar mobiliario.')+(dt.num?' Número de sucursales: '+dt.num.toLowerCase()+'.':'')+(dt.dia?' Elegí el '+dt.dia+' a las '+dt.hora+'.':'')+(dt.correo&&dt.tel?' Mi correo es '+dt.correo+' y mi teléfono, '+dt.tel+'.':dt.correo?' Mi correo es '+dt.correo+'.':dt.tel?' Mi teléfono es '+dt.tel+'.':'');
 $('.msj').textContent=t;$('[data-enviar]').href='https://wa.me/'+S.WHATSAPP+'?text='+encodeURIComponent(t)}
$$('.fichas').forEach(function(g){g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var k=g.dataset.g;dt[k]=dt[k]===b.textContent?'':b.textContent;if(k==='espacio')dt.auto=0;final()})});
/* al abrir WhatsApp, esta pagina sigue en gracias */
$('[data-enviar]').addEventListener('click',function(){try{sessionStorage.setItem('bd',JSON.stringify({n:dt.nombre.split(' ')[0],u:this.href}))}catch(e){}setTimeout(function(){location.href='gracias.html'},400)});
var gr=$('[data-gracias]');if(gr){try{var g0=JSON.parse(sessionStorage.getItem('bd')||'{}');if(g0.n)gr.textContent='Gracias, '+g0.n+'.';if(/^https:\/\/wa\.me\//.test(g0.u||''))$('[data-seguir]').href=g0.u}catch(e){}}
/* contacto: los datos ya escritos pasan al horario */
var fc=$('.f-contacto');if(fc)fc.addEventListener('submit',function(e){e.preventDefault();if(!revisa(fc))return;regresa=d.activeElement;['nombre','correo','tel'].forEach(function(k){pasos[0][k].value=dt[k]});pop.hidden=false;d.body.style.overflow='hidden';va(2)});
})();
