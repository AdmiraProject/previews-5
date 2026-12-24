(function(){
'use strict';
var D=document,R=D.documentElement,C=window.VCY=window.VCY||{};
var $=function(s,e){return (e||D).querySelector(s)},$$=function(s,e){return [].slice.call((e||D).querySelectorAll(s))};
var quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,RAIZ=D.body.dataset.raiz||'',F=RAIZ+'../assets/fotos/';

/* reseñas */
var rs=$$('.resena'),ri=0;$$('[data-r]').forEach(function(b){b.addEventListener('click',function(){rs[ri].classList.remove('ve');ri=(ri+ +b.dataset.r+rs.length)%rs.length;rs[ri].classList.add('ve')})});

/* deslizar con el dedo: mismo paso que las flechas */
$$('.rs,.ej').forEach(function(z){var x=0,y=0;z.addEventListener('touchstart',function(e){x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});z.addEventListener('touchend',function(e){var t=e.changedTouches[0],a=t.clientX-x,b=$$('.on button',z.parentNode);if(Math.abs(a)>40&&Math.abs(a)>1.5*Math.abs(t.clientY-y)&&b.length)b[a<0?b.length-1:0].click()},{passive:true})});

/* capas */
var abierta=null,vuelve=null,capa=$('.capa'),menu=$('#menu'),hojaC=$('#cita');
C.cierra=function(){cierra()};
function abre(e,o){if(abierta)cierra(true);else vuelve=o||D.activeElement;abierta=e;e.hidden=false;if(e!==menu)capa.hidden=false;D.body.classList.add('fijo');void e.offsetWidth;e.classList.add('ve');capa.classList.toggle('ve',e!==menu);
  setTimeout(function(){var f=e.querySelector(e===hojaC?'input':'button');if(f&&abierta===e)f.focus({preventScroll:true})},quieto?0:460)}
function cierra(ya){var e=abierta;if(!e)return;abierta=null;e.classList.remove('ve');capa.classList.remove('ve');$$('[data-menu]').forEach(function(b){b.setAttribute('aria-expanded','false')});
  if(ya===true){e.hidden=true;return}D.body.classList.remove('fijo');setTimeout(function(){if(abierta!==e)e.hidden=true;if(!abierta)capa.hidden=true},460);if(vuelve&&vuelve.focus)vuelve.focus({preventScroll:true})}
capa.addEventListener('click',cierra);$$('[data-cierra]').forEach(function(b){b.addEventListener('click',cierra)});
D.addEventListener('keydown',function(e){if(!abierta)return;if(e.key==='Escape'){cierra();return}if(e.key==='Tab'){var f=$$('button,a[href],input,select',abierta).filter(function(x){return x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];if(!abierta.contains(D.activeElement)){e.preventDefault();a.focus()}else if(e.shiftKey&&D.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&D.activeElement===z){e.preventDefault();a.focus()}}});
$$('[data-pasos]').forEach(function(b){b.addEventListener('click',function(){abre($('#pasos'),b)})});
function mfoto(b){var i=$('.mf img');i.hidden=!b.dataset.foto;if(b.dataset.foto)i.src=F+b.dataset.foto+'.webp';i.alt=b.dataset.lugar;$('.mf figcaption').textContent=b.dataset.lugar}
$$('[data-menu]').forEach(function(b){b.addEventListener('click',function(){menu.dataset.ver=b.dataset.menu;b.setAttribute('aria-expanded','true');var p=$('.mg[data-g="'+(b.dataset.menu==='modo'?'modo':'viajes')+'"] .ml');mfoto(p);abre(menu,b)})});
$$('.ml[data-lugar]').forEach(function(b){['mouseenter','focus'].forEach(function(n){b.addEventListener(n,function(){mfoto(b)})})});

/* pestaña lateral: se guarda en cuanto un texto, foto o botón va a pasar debajo */
var tab=$('.tab'),NT='h1,h2,h3,h4,p,li,a,button,label,cite,small,summary,img,video,svg,.donde,.og,.gig',cosas=$$('main,.pie').reduce(function(a,m){return a.concat($$(NT,m))},[]),reloj=0;
function tapa(){reloj=0;if(!tab||innerWidth<768)return;var an=tab.offsetWidth+16,al=tab.offsetHeight,t=(innerHeight-al)/2-170,b=(innerHeight+al)/2+170,x=innerWidth-an,r=D.createRange();
  tab.classList.toggle('tapa',cosas.some(function(e){var q=e.getBoundingClientRect();if(q.right<=x||q.left>=innerWidth||q.bottom<t||q.top>b||!q.width)return false;var g=/^(img|video|svg)$/i.test(e.tagName);
    if(!g){r.selectNodeContents(e);q=r.getBoundingClientRect();if(q.right<=x||q.bottom<t||q.top>b||!q.width)return false}
    return !e.checkVisibility||e.checkVisibility({opacityProperty:true,visibilityProperty:true})}))}
function mira(){if(!reloj)reloj=setTimeout(function(){tapa();clearTimeout(mira.z);mira.z=setTimeout(tapa,500)},60)}
if(tab){addEventListener('scroll',mira,{passive:true});addEventListener('resize',mira);tapa()}

/* cita: datos, horario, WhatsApp */
var fm=$('form',hojaC),est={tipo:'general',paso:1,f:null,h:null},hh=$('#hc'),sub=$('.sub',hojaC),bp=$('.pr',hojaC),bw=$('.se',hojaC),bv=$('.vo',hojaC);
var TIT={general:['Aparta tu lugar','Te llamamos y resolvemos tus dudas.'],viaje:['Aparta tu lugar','Te llamamos y resolvemos tus dudas.'],pro:['Cotiza tu Viaje Pro','Vuelos no incluidos.'],boda:['Cotiza tu boda','Cuéntanos la playa y te llamamos.'],contacto:['Hablemos de tu viaje','Te llamamos y resolvemos tus dudas.'],medida:['Cuéntanos tu viaje','Con estos datos te preparamos una propuesta.']};
var NOTA={Islandia:'Vuelos no incluidos. La aurora es un fenómeno natural y no se puede garantizar.',Polinesia:'Vuelos no incluidos. Los vuelos entre islas tampoco están incluidos.'};
var nombre=function(){return fm.nombre.value.trim().split(/\s+/)[0]};
function paso(n){est.paso=n;$$('.paso',fm).forEach(function(p){p.hidden=+p.dataset.paso!==n});$('.cuenta',fm).textContent=n===4?'':'Paso '+n+' de 3';
  bw.hidden=n>2;bv.hidden=n===1||n===4;bv.textContent=n===3?'Cambiar horario':'Regresar';$('.avi',fm).hidden=n!==1;$('.bs',fm).hidden=n===4;
  var T=TIT[est.tipo],q=est.tipo==='viaje'&&fm.viaje.value?T[0]+' en '+fm.viaje.selectedOptions[0].textContent:est.tipo==='pro'&&fm.pro.value?'Cotiza '+fm.pro.value:T[0];if(n===1){hh.textContent=q;sub.textContent=est.tipo==='pro'&&NOTA[fm.pro.value]||T[1];$('.bt',bp).textContent='Elegir horario'}
  if(n===2){hh.textContent='Elige tu horario, '+nombre();sub.textContent='Una llamada de 20 minutos con una persona del equipo.';$('.bt',bp).textContent='Confirmar horario'}
  if(n===3){hh.textContent='Listo, '+nombre();sub.textContent='Tu horario: '+est.f+', '+est.h+'. Envíanos el mensaje para confirmarlo.';$('.bt',bp).textContent='Abrir WhatsApp'}
  if(n===4){hh.textContent='Ya casi estamos en camino';sub.textContent='Envía el mensaje de WhatsApp para confirmar. Te contesta una persona del equipo.'}
  hojaC.scrollTop=0;if(n>1)hh.focus({preventScroll:true})}
function err(i,t){i.setAttribute('aria-invalid',t?'true':'false');i.parentNode.querySelector('em').textContent=t}
function valida(){var n=fm.nombre,c=fm.correo,t=fm.tel,ok=true,m;[[n,n.value.trim().length>1?'':'Escribe tu nombre.'],[c,/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.value.trim())?'':'Revisa tu correo.'],[t,/^(52)?\d{10}$/.test(t.value.replace(/\D/g,''))?'':'Escribe un teléfono de 10 dígitos.']].forEach(function(x){err(x[0],x[1]);if(x[1]&&ok){ok=false;m=x[0]}});if(m)m.focus();return ok}
function mensaje(con){var m='Hola, soy '+nombre()+'. ',o=fm.viaje.selectedOptions[0],h=con&&est.h?' Elegí el '+est.f+' a las '+est.h:'';
  if(est.tipo==='pro')m+='Quiero cotizar '+(fm.pro.value?'el Viaje Pro a '+fm.pro.value:'un Viaje Pro')+'.';
  else if(est.tipo==='boda')m+='Quiero cotizar mi boda en '+(fm.playa.value||'la playa')+'.';
  else if(est.tipo==='medida')m+='Quiero un viaje a la medida'+(est.idea?': '+est.idea:'')+'.';
  else if(fm.viaje.value){m+='Quiero apartar mi lugar en el viaje grupal '+o.textContent+(o.dataset.fecha?' ('+o.dataset.fecha+')':'')+'.';if(h)h+=' para la llamada'}
  else m+='Quiero viajar con ustedes.';
  return m+(h?h+'.':'')}
function whats(con){var n=est.tipo==='boda'?C.WHATSAPP_BODAS:C.WHATSAPP_VIAJES;window.open('https://wa.me/'+n+'?text='+encodeURIComponent(mensaje(con)),'_blank','noopener');location.href=RAIZ+'gracias/'}
function horario(){var b=$('.fechas',fm),h=$('.horas',fm),d=new Date(),n=0;if(b.children.length)return;
  if(C.CALENDAR_URL){$('.muestra',fm).hidden=true}
  while(n<10){d.setDate(d.getDate()+1);if(d.getDay()%6===0)continue;n++;(function(x){var t=x.toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'}).replace(',',''),q=D.createElement('button');q.type='button';q.setAttribute('aria-pressed','false');q.setAttribute('aria-label',t);q.innerHTML=x.toLocaleDateString('es-MX',{weekday:'short'}).replace('.','')+'<br>'+x.getDate()+' '+x.toLocaleDateString('es-MX',{month:'short'}).replace('.','');q.onclick=function(){est.f=t;marca(b,q)};b.appendChild(q)})(new Date(d))}
  for(var m=660;m<1080;m+=20){(function(m){var t=Math.floor(m/60)+':'+('0'+m%60).slice(-2),q=D.createElement('button');q.type='button';q.textContent=t;q.setAttribute('aria-pressed','false');q.onclick=function(){est.h=t;marca(h,q)};h.appendChild(q)})(m)}}
function marca(g,q){$$('button',g).forEach(function(x){x.setAttribute('aria-pressed',x===q?'true':'false')});$('.eh',fm).textContent=''}
fm.addEventListener('submit',function(e){e.preventDefault();if(est.paso===1){if(valida()){horario();paso(2)}}else if(est.paso===2){if(est.f&&est.h)paso(3);else $('.eh',fm).textContent='Elige un horario para seguir.'}else if(est.paso===3)whats(true)});
bw.addEventListener('click',function(){if(valida())whats(false);else if(est.paso!==1)paso(1)});bv.addEventListener('click',function(){paso(est.paso-1)});
C.cita=function(tipo,o,b){o=o||{};est.tipo=tipo;est.idea=o.idea||'';fm.viaje.value=o.viaje||'';fm.pro.value=o.pro||'';fm.playa.value=o.playa||'';$('.cv',fm).hidden=!/general|viaje|contacto/.test(tipo);$('.cp',fm).hidden=tipo!=='pro';$('.cb',fm).hidden=tipo!=='boda';paso(1);abre(hojaC,b)};
$$('[data-abre]').forEach(function(b){b.addEventListener('click',function(){C.cita(b.dataset.abre,b.dataset,b)})});
/* el formulario de contacto pasa directo al calendario */
C.datos=function(f){var q=$$('input',f);q.forEach(function(i){fm[i.name].value=i.value});var ok=valida(),m;q.forEach(function(i){var e=fm[i.name].parentNode.querySelector('em').textContent;err(i,e);if(e&&!m)m=i});if(!ok){m.focus();return}C.cita('contacto',{},$('button',f));horario();paso(2)};
[fm.pro,fm.viaje].forEach(function(x){x.addEventListener('change',function(){if(est.paso===1)paso(1)})});
})();
