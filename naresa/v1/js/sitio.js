(function(){
'use strict';
var CFG={AGENDA_URL:'',WHATSAPP_GENERAL:'',TEL:'(644) 464-0014'};
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
var CAT={};(window.CATALOGO||[]).forEach(function(p){CAT[p.id]=p});
var quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,raiz=document.documentElement,B=raiz.dataset.raiz||'';
function din(n){return'$'+Number(n).toLocaleString('es-MX',{minimumFractionDigits:2,maximumFractionDigits:2})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
/* encabezado y menú */
var hd=$('#hd'),burger=$('.burger'),menu=$('#menu');
function menuVer(v){raiz.classList.toggle('men',v);menu.inert=!v;burger.setAttribute('aria-expanded',v);burger.setAttribute('aria-label',v?'Cerrar menú':'Abrir menú');document.body.classList.toggle('fijo',v)}
burger.onclick=function(){menuVer(!raiz.classList.contains('men'))};
menu.addEventListener('click',function(e){if(e.target.closest('a,button'))menuVer(false)});
$$('.dd').forEach(function(d){var b=$('button',d);function v(x){d.classList.toggle('ab',x);b.setAttribute('aria-expanded',x)}
b.onclick=function(){v(!d.classList.contains('ab'))};d.addEventListener('focusout',function(e){if(!d.contains(e.relatedTarget))v(false)});d.addEventListener('mouseleave',function(){v(false)});d.addEventListener('click',function(e){if(e.target.closest('.pan'))v(false)})});
document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;if(raiz.classList.contains('men')){menuVer(false);burger.focus()}var a=$('.dd.ab');if(a){a.classList.remove('ab');var b=$('button',a);b.setAttribute('aria-expanded','false');b.focus()}});
/* video */
var film=$('#film'),pausa=$('#pausa');
var manual=quieto;if(film){var estado=function(){var p=film.paused;pausa.classList.toggle('par',p);pausa.setAttribute('aria-label',p?'Reproducir video':'Pausar video')}
if(quieto){film.autoplay=false;film.pause()}film.onplay=film.onpause=estado;estado();
pausa.onclick=function(){manual=!film.paused;film.paused?film.play():film.pause()};}
var iv=new IntersectionObserver(function(x){x.forEach(function(e){var v=e.target;if(e.isIntersecting){if(v===film?!manual:!quieto)v.play().catch(function(){})}else v.pause()})},{rootMargin:'100px'});
if(film)iv.observe(film);$$('[data-loop]').forEach(function(v){iv.observe(v)});
var ir=new IntersectionObserver(function(x){x.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vi');ir.unobserve(e.target)}})},{threshold:.15});$$('.big,.wd').forEach(function(e){ir.observe(e)});
/* giros */
var GIROS={
restaurante:[['est-6qhg','Estufa Torrey de 6 quemadores con horno','Acero inoxidable, gas LP con opción a natural.'],['bar158','Cafetera Bar One de 2 grupos','Caldera de 4 litros y botonera programable.'],['rvsa47ui','Refrigerador Torrey RVSA47UI','Dos puertas sólidas, en acero inoxidable.']],
abarrotes:[['rv-423p','Refrigerador Torrey RV-42 de 3 puertas','41.1 pies cúbicos, con iluminación LED en puertas.'],['drd6-ai','Vitrina cremera Torrey DRD6','17.83 pies cúbicos y tres niveles de exhibición.'],['label20','Báscula etiquetadora Torrey de 20 kg','Imprime etiquetas y se conecta por Wi-Fi.']],
comedor:[['511300','Estufa Coriat EC-6-HG','Quemadores octagonales de hierro fundido.'],['li-17-va','Licuadora International de 17 litros','De volteo, para vaciar sin cargar peso.'],['lv500','Lavalozas Torrey LV-500','Ciclo de 180 segundos, sobre o bajo la barra.']],
reposteria:[['b20','Batidora Torrey de 20 litros','Tres velocidades, con gancho, globo y paleta.'],['a20','Amasadora Torrey de 20 litros','Para bolillo, pizza, churros y pan dulce.'],['651300','Horno Coriat HC-35 de gas','Capacidad para 5 charolas, de 100 a 300 °C.']],
carniceria:[['mj22','Molino para carne MJ22 de 1 HP','Gabinete y charola en acero inoxidable.'],['st295','Sierra Torrey ST-295','Mesa corrediza de acero inoxidable y freno de seguridad.'],['tem150n','Vitrina cremera TEM-150','21 pies cúbicos y cuatro niveles de exhibición.']],
ganaderia:[['pg2000','Báscula ganadera Torrey PG-2000','Pesa hasta 2,000 kg, con corral desarmable.'],['crs5000','Báscula colgante Torrey CRS5000','Pesa hasta 5,000 kg, con control remoto.'],['eqm400','Báscula de recibo Torrey de 400 kg','Cuatro ruedas para moverla con facilidad.']],
acuicola:[['eqb100w','Báscula antihumedad Torrey de 100 kg','Resistente al agua, en acero inoxidable.'],['crs1000','Báscula colgante Torrey de 1,000 kg','Batería recargable y control remoto.'],['cht75','Congelador Torrey CHT75 de 7 pies','Refrigeración en cuatro paredes y cerradura con llave.']]};
if($('#escena-giro'))(function(){
var ge=$('#escena-giro'),gi=$('#ge-img'),giro='restaurante',turno=0;
function pinta(p,ya){var t=++turno;function pon(){if(t!==turno)return;gi.src=B+'img/p/'+p[0]+'.webp';gi.alt=p[1];$('#ge-n').textContent=p[1];$('#ge-d').textContent=p[2];$('#ge-p').textContent=din(CAT[p[0]].p)+' MXN';$('#ge-b').dataset.add=p[0];
var f=function(){if(t===turno)ge.classList.remove('ca')};var fz=f;f=function(){var z=+getComputedStyle(raiz).getPropertyValue('--z')||1,n=gi.naturalWidth,k=Math.min(390,Math.max(n,gi.naturalHeight)/2/Math.max(1,z*.85));gi.style.maxHeight=k+'px';gi.style.maxWidth='min(100%,'+k+'px)';fz()};gi.decode?gi.decode().then(f,f):f()}
$$('#ge-m button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===p[0])});
if(ya||quieto)pon();else{ge.classList.add('ca');setTimeout(pon,260)}}
function ponGiro(g,ya){giro=g;$$('[data-giro]').forEach(function(b){var s=b.dataset.giro===g;b.setAttribute('aria-selected',s);b.tabIndex=s?0:-1;if(s){ge.setAttribute('aria-labelledby',b.id);var P={restaurante:1,reposteria:1,carniceria:1,abarrotes:1};$('#ge-v').href=P[g]?g+'.html':'catalogo.html?giro='+g;var u=b.closest('ul');if(u.scrollWidth>u.clientWidth)u.scrollTo({left:b.getBoundingClientRect().left-u.getBoundingClientRect().left+u.scrollLeft-24,behavior:quieto||ya?'auto':'smooth'})}});
$('#ge-m').innerHTML=GIROS[g].map(function(p){return'<button data-k="'+p[0]+'" aria-label="'+esc(p[1])+'"><img src="'+B+'img/t/'+p[0]+'.webp" alt=""></button>'}).join('');pinta(GIROS[g][0],ya)}
$$('[data-giro]').forEach(function(b,i,a){b.onclick=function(){ponGiro(b.dataset.giro)};b.onkeydown=function(e){var d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();var n=a[(i+d+a.length)%a.length];n.focus();ponGiro(n.dataset.giro)}});
$('#ge-m').onclick=function(e){var b=e.target.closest('button');if(b)pinta(GIROS[giro].filter(function(p){return p[0]===b.dataset.k})[0])};
ponGiro('restaurante',true)})();
/* escena fija */
var pines=$$('[data-pin]').map(function(p){var c=$$('.cl',p);return{p:p,st:$('.st',p),f:$$('.fig>img',p),c:c,v:c.map(function(x){return+x.dataset.v}),pas:''}}),tic=false,hero=$('.hero');
function mide(){tic=false;if(hero)hd.classList.toggle('so',scrollY>60);pines.forEach(function(o){var r=o.p.getBoundingClientRect(),k=(-r.top)/(r.height-Math.min(innerHeight,r.height)),n=o.c.length,a0=.03,a1=.9,w=(a1-a0)/n,a=-1,v=0;
if(k>=a1)v=o.v[n-1];else if(k>=a0){var i=Math.min(n-1,Math.floor((k-a0)/w));v=o.v[i];if((k-a0)-i*w<w*.86)a=i;else if(i<n-1)v=o.v[i+1]}
o.st.style.setProperty('--k',(1+.05*Math.max(0,Math.min(1,k))).toFixed(4));var fin=k>=a1,q=a+'|'+v+'|'+fin;if(q===o.pas)return;o.pas=q;o.st.classList.toggle('fin',fin);o.f.forEach(function(f,i){f.classList.toggle('on',i===v)});o.c.forEach(function(c,i){c.classList.toggle('on',i===a)})})}
addEventListener('scroll',function(){if(!tic){tic=true;requestAnimationFrame(mide)}},{passive:true});addEventListener('resize',mide);mide();
/* reseñas */
if($('#ant'))(function(){var rv=$$('[data-rv]'),ri=0;function ve(d){rv[ri].classList.remove('on');ri=(ri+d+rv.length)%rv.length;rv[ri].classList.add('on');$('#cta').textContent=(ri+1)+' de '+rv.length}
$('#ant').onclick=function(){ve(-1)};$('#sig').onclick=function(){ve(1)}})();
/* familias */
$$('[data-fam]').forEach(function(b){function v(){$$('[data-fam]').forEach(function(x){x.classList.toggle('on',x===b)});$$('[data-fi]').forEach(function(i){i.classList.toggle('on',i.dataset.fi===b.dataset.p)})}b.onmouseenter=b.onfocus=v});
/* carrito */
var car=$('#car'),bus=$('#bus'),pop=$('#pop'),C={};try{C=JSON.parse(localStorage.getItem('naresa-cotizacion')||'{}')||{}}catch(e){}Object.keys(C).forEach(function(k){if(!CAT[k]||!(C[k]>0))delete C[k]});
function abre(d){[car,bus,pop].forEach(function(o){if(o!==d&&o.open)o.close()});if(!d.open)d.showModal();document.body.classList.add('fijo')}
[car,bus,pop].forEach(function(d){d.addEventListener('close',function(){if(!car.open&&!bus.open&&!pop.open)document.body.classList.remove('fijo')});d.addEventListener('mousedown',function(e){if(e.target!==d)return;var r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()})});
$$('[data-x]').forEach(function(b){b.onclick=function(){b.closest('dialog').close()}});
function pintaC(){var k=Object.keys(C),n=0,s=0;$('#car-l').innerHTML=k.map(function(i){var p=CAT[i];n+=C[i];s+=C[i]*p.p;return'<li><img src="'+B+'img/t/'+i+'.webp" alt=""><div><b>'+esc(p.n)+'</b><br>'+din(p.p)+' MXN<div class="ct"><button data-c="-1" data-i="'+i+'" aria-label="Quitar uno">−</button><span>'+C[i]+'</span><button data-c="1" data-i="'+i+'" aria-label="Agregar uno">+</button><button class="q" data-c="0" data-i="'+i+'">Quitar</button></div></div></li>'}).join('');
if($('#cot')){$('#cot').innerHTML=$('#car-l').innerHTML;$('#cot-v').hidden=!!k.length;$('#cot-g').hidden=!k.length;$('#cot-s').textContent=din(s)+' MXN'}
$('#car-l').hidden=$('#car-f').hidden=!k.length;$('#car-v').hidden=!!k.length;$('#car-s').textContent=din(s)+' MXN';$$('[data-n]').forEach(function(b){b.hidden=!n;b.textContent=n});try{localStorage.setItem('naresa-cotizacion',JSON.stringify(C))}catch(e){}}
[$('#car-l'),$('#cot')].forEach(function(L){if(!L)return;L.onclick=function(e){var b=e.target.closest('[data-c]');if(!b)return;var i=b.dataset.i,c=+b.dataset.c;if(!c||C[i]+c<1)delete C[i];else C[i]+=c;$('#car-ok').textContent='';pintaC();var f=$('[data-i="'+i+'"][data-c="'+c+'"]',L)||(car.open?$('.x',car):L);f.focus()}});
/* catálogo */
var bq=$('#bq'),bf=$('#bfam');function lim(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function lista(){var q=lim(bq.value).split(/\s+/).filter(Boolean),f=bf.value,r=window.CATALOGO.filter(function(p){var t=lim(p.n+' '+p.m+' '+p.f+' '+p.g.join(' '));return(!f||p.f===f)&&q.every(function(w){return t.indexOf(w)>-1})});
$('#bn').textContent=r.length+(r.length===1?' equipo':' equipos');$('#bl').innerHTML=r.length?r.map(function(p){return'<li><img src="'+B+'img/t/'+p.id+'.webp" alt="" loading="lazy" width="96" height="96"><div><a href="'+B+'equipo/'+p.id+'.html"><b>'+esc(p.n)+'</b></a><span>'+din(p.p)+' MXN</span><button class="tl" data-add="'+p.id+'">Agregar</button></div></li>'}).join(''):'<li class="na">No encontramos ese equipo. Un asesor te ayuda a buscarlo.</li>'}
function buscar(f){bq.value='';bf.value=f||'';lista();abre(bus);$('#bl').scrollTop=0;bq.focus()}bq.oninput=bf.onchange=lista;
/* ventana de 3 pasos */
var NOTA='',D={},tipo='asesor',mes,dia,hora,p1=$('#p1'),MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],SEM=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
var TIT={carrito:'¿A quién le preparamos la cotización?',asesor:'¿Con quién tenemos el gusto?',servicio:'Cuéntanos quién eres y revisamos tu equipo.'},TEMA={carrito:'tu cotización',asesor:'tu proyecto',servicio:'el servicio de tu equipo'};
function paso(n){[1,2,3].forEach(function(i){$('#p'+i).hidden=i!==n});$('#ps').textContent='Paso '+n+' de 3';pop.scrollTop=0;var h=$('#p'+n+' h2');pop.setAttribute('aria-labelledby',h.id);if(n>1)h.focus()}
function popup(t,pre,sig){tipo=t;$('#pt').textContent=TIT[t];$$('em',p1).forEach(function(e){e.textContent=''});$$('input',p1).forEach(function(i){i.removeAttribute('aria-invalid')});if(pre)Object.keys(pre).forEach(function(k){if(pre[k])p1.elements[k].value=pre[k]});dia=hora=null;var h=new Date();mes=new Date(h.getFullYear(),h.getMonth(),1);paso(1);abre(pop);p1.elements.nombre.focus();if(sig)p1.requestSubmit()}
p1.onsubmit=function(e){e.preventDefault();var c=p1.elements,tel=c.tel.value.replace(/\D/g,'').replace(/^52(?=\d{10}$)/,''),E=[['nombre',c.nombre.value.trim().length>1,'Escribe tu nombre.'],['correo',/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.correo.value.trim()),'Revisa tu correo, parece incompleto.'],['tel',tel.length===10,'Tu teléfono debe tener 10 dígitos.']],m;
E.forEach(function(x,i){$('#e'+(i+1)).textContent=x[1]?'':x[2];c[x[0]].setAttribute('aria-invalid',!x[1]);if(!x[1]&&!m)m=c[x[0]]});if(m){m.focus();return}
D={nombre:c.nombre.value.trim(),tel:tel,giro:c.giro.value,ciudad:c.ciudad.value.trim()};D.pila=D.nombre.split(' ')[0];
$('#p2t').textContent=D.pila+', ¿cuándo te llamamos?';$('#p2d').textContent='Elige el día y la hora que te queden mejor. Un asesor revisa contigo '+TEMA[tipo]+'.';calen();paso(2)};
function calen(){var hoy=new Date();hoy.setHours(0,0,0,0);$('#mm').textContent=MES[mes.getMonth()][0].toUpperCase()+MES[mes.getMonth()].slice(1)+' '+mes.getFullYear();$('#ma').disabled=mes<=hoy;$('#ms').disabled=mes>new Date(hoy.getFullYear(),hoy.getMonth()+1,1);
var o='';['Lu','Ma','Mi','Ju','Vi','Sá','Do'].forEach(function(d){o+='<span>'+d+'</span>'});for(var i=0;i<(mes.getDay()+6)%7;i++)o+='<span></span>';var u=new Date(mes.getFullYear(),mes.getMonth()+1,0).getDate();
for(i=1;i<=u;i++){var f=new Date(mes.getFullYear(),mes.getMonth(),i);o+='<button type="button" data-d="'+i+'"'+(f<=hoy?' disabled':'')+' aria-label="'+SEM[f.getDay()]+' '+i+' de '+MES[mes.getMonth()]+'" aria-pressed="'+(!!dia&&+dia===+f)+'">'+i+'</button>'}$('#cd').innerHTML=o;horas()}
function horas(){$('#hs').innerHTML=!dia?'Elige un día para ver los horarios.':dia.getDay()===0?'Ese día no tiene horarios. Prueba con otro.':(dia.getDay()===6?['10:00','11:30']:['10:00','11:30','13:00','16:00','17:30']).map(function(h){return'<button type="button" aria-pressed="'+(h===hora)+'">'+h+'</button>'}).join('');$('#p2b').disabled=!hora}
$('#ma').onclick=function(){mes=new Date(mes.getFullYear(),mes.getMonth()-1,1);calen()};$('#ms').onclick=function(){mes=new Date(mes.getFullYear(),mes.getMonth()+1,1);calen()};
$('#cd').onclick=function(e){var b=e.target.closest('button');if(!b)return;dia=new Date(mes.getFullYear(),mes.getMonth(),+b.dataset.d);hora=null;calen();$('#cd [data-d="'+dia.getDate()+'"]').focus()};
$('#hs').onclick=function(e){var b=e.target.closest('button');if(!b)return;hora=b.textContent;horas();$('#hs [aria-pressed=true]').focus()};
function fin(){var f=dia&&hora?SEM[dia.getDay()]+' '+dia.getDate()+' de '+MES[dia.getMonth()]:'',m='Hola, soy '+D.pila+'. ';
if(tipo==='carrito'){var l=Object.keys(C).map(function(i){return C[i]+' × '+CAT[i].n});m+=(l.length?'Quiero cotizar: '+l.join('; ')+'. ':'Quiero una cotización. ')+(D.ciudad?'Mi negocio está en '+D.ciudad+'. ':'')}
else if(tipo==='servicio')m+='Necesito servicio técnico o una refacción. '+(D.ciudad?'Estoy en '+D.ciudad+'. ':'');
else m+='Quiero asesoría para equipar mi negocio'+(D.giro?' ('+D.giro.toLowerCase()+')':'')+(D.ciudad?' en '+D.ciudad:'')+'. ';
if(f)m+='Elegí el '+f+' a las '+hora+(tipo==='carrito'?' para hablar con un asesor.':'.');if(NOTA)m=m.trim()+' '+NOTA;m=m.trim();
$('#p3t').textContent='Listo, '+D.pila+'. '+(f?'Ya elegiste tu horario.':'Seguimos por WhatsApp.');$('#p3d').textContent=f?f[0].toUpperCase()+f.slice(1)+', '+hora+'. Tu mensaje ya está escrito; solo toca enviar.':'Tu mensaje ya está escrito; solo toca enviar.';$('#p3e').hidden=!f||!!CFG.AGENDA_URL;$('#p3m').textContent=m;$('#p3w').href='https://wa.me/'+CFG.WHATSAPP_GENERAL+'?text='+encodeURIComponent(m);paso(3)}
$('#p3w').addEventListener('click',function(){var g=B+'gracias.html';setTimeout(function(){location.href=g},400)});$('#p2b').onclick=fin;$('#p2w').onclick=function(){dia=hora=null;fin()};$('#p2a').onclick=function(){paso(1);p1.elements.nombre.focus()};
$('#ft-f').onsubmit=function(e){e.preventDefault();NOTA='';popup('asesor',{nombre:this.elements.nombre.value,correo:this.elements.correo.value})};
document.addEventListener('click',function(e){var b=e.target.closest('[data-add],[data-pop],[data-buscar],[data-carrito]');if(!b)return;
if(b.dataset.add){C[b.dataset.add]=(C[b.dataset.add]||0)+1;pintaC();$('#car-ok').textContent='Listo, lo agregamos a tu cotización.';abre(car)}
else if(b.dataset.pop){NOTA='';popup(b.dataset.pop)}else if('buscar'in b.dataset)buscar(b.dataset.buscar);else{$('#car-ok').textContent='';abre(car)}});
pintaC();
/* galerías */
$$('[data-gal]').forEach(function(g){var v=$$('.pdp-e>*',g),d=$$('.dot',g),n=0,x0=null;if(v.length<2)return;function ve(i){n=(i+v.length)%v.length;g.classList.toggle('osc',v[n].classList.contains('ll'));v.forEach(function(e,k){e.classList.toggle('on',k===n);e.inert=k!==n});d.forEach(function(e,k){e.classList.toggle('on',k===n);e.setAttribute('aria-current',k===n)})}
g.ir=ve;ve(0);$$('.ar',g).forEach(function(b,i){b.onclick=function(){ve(n+(i?1:-1))}});d.forEach(function(b,i){b.onclick=function(){ve(i)}});
g.addEventListener('pointerdown',function(e){x0=e.clientX});g.addEventListener('pointerup',function(e){if(x0!==null&&Math.abs(e.clientX-x0)>40)ve(n+(e.clientX<x0?1:-1));x0=null})});
/* opciones de compra */
$$('[data-op]').forEach(function(b){b.onclick=function(){$$('[data-op]').forEach(function(o){var s=o===b;o.setAttribute('aria-checked',s);o.tabIndex=s?0:-1});var p=CAT[b.dataset.op];$$('[data-pre]').forEach(function(e){e.textContent=din(p.p)+' MXN'});$$('[data-nom]').forEach(function(e){e.textContent=b.dataset.nombre});$$('[data-comprar]').forEach(function(e){e.dataset.add=p.id});$$('[data-ficha]').forEach(function(e){e.href=B+'equipo/'+p.id+'.html'});var g=$('[data-gal]');if(b.dataset.vista&&g.ir)g.ir(+b.dataset.vista)};
b.onkeydown=function(e){if(!/^Arrow/.test(e.key))return;e.preventDefault();var o=$$('[data-op]'),n=o[(o.indexOf(b)+(/Left|Up/.test(e.key)?o.length-1:1))%o.length];n.focus();n.click()}});
/* barra de compra */
var bar=$('.barra'),cta=$('.pdp-c .cta');if(bar&&cta){var bv=function(){var v=cta.getBoundingClientRect().bottom<81,f=$('.ft').getBoundingClientRect().top<innerHeight,k=$('[data-pin]'),q=k&&k.getBoundingClientRect(),s=v&&!f&&!(q&&q.top<innerHeight*.75&&q.bottom>innerHeight*.35);bar.classList.toggle('on',s);bar.inert=!s};addEventListener('scroll',bv,{passive:true});bv()}
/* preguntas */
$$('.fq button').forEach(function(b){b.onclick=function(){var i=b.closest('li'),s=!i.classList.contains('on');i.classList.toggle('on',s);b.setAttribute('aria-expanded',s);b.nextElementSibling.inert=!s};b.nextElementSibling.inert=true});
/* pestañas de medidas */
$$('[data-tab]').forEach(function(b){b.onclick=function(){$$('[data-tab]').forEach(function(o){var s=o===b;o.setAttribute('aria-selected',s);o.tabIndex=s?0:-1});$$('[data-hoja]').forEach(function(h){h.hidden=h.dataset.hoja!==b.dataset.tab})};b.onkeydown=function(e){if(!/^Arrow(Left|Right)/.test(e.key))return;e.preventDefault();var o=$$('[data-tab]'),n=o[(o.indexOf(b)+(/Left|Up/.test(e.key)?o.length-1:1))%o.length];n.focus();n.click()}});
/* riel */
$$('.riel').forEach(function(r){var t=$('.rt',r),a=$$('.ra',r);function m(){a[0].disabled=t.scrollLeft<4;a[1].disabled=t.scrollLeft>t.scrollWidth-t.clientWidth-4}a.forEach(function(b,i){b.onclick=function(){t.scrollBy({left:(i?1:-1)*(t.firstElementChild.offsetWidth+24),behavior:quieto?'auto':'smooth'})}});t.addEventListener('scroll',m,{passive:true});addEventListener('resize',m);m()});
/* formularios de página: siempre siguen en la ventana de tres pasos */
$$('[data-form]').forEach(function(f){f.onsubmit=function(e){e.preventDefault();var o={};$$('input,select,textarea',f).forEach(function(i){if(i.name)o[i.name]=i.value.trim()});NOTA=o.nota||'';delete o.nota;popup(f.dataset.form,o,true)}});
/* catálogo completo */
var cg=$('#cat-l');if(cg){var cq=$('#cat-q'),cf=$('#cat-f'),cm=$('#cat-m'),cgi=$('#cat-g'),u=new URLSearchParams(location.search),GI={restaurante:'Restaurante y bar',reposteria:'Repostería',carniceria:'Carnicería',abarrotes:'Abarrotes y súper',comedor:'Cocina económica y comedor industrial',ganaderia:'Ganadería',acuicola:'Acuícola y agrícola'},tope=24;
cf.value=u.get('familia')||'';cgi.value=GI[u.get('giro')]||'';cq.value=u.get('q')||'';cm.value=u.get('marca')||'';if(cm.selectedIndex<0)cm.value='';if(cf.selectedIndex<0)cf.value='';if(cgi.selectedIndex<0)cgi.value='';
var tar=$$('li',cg),dat=tar.map(function(l){var p=CAT[l.dataset.id];return{l:l,p:p,t:lim(p.n+' '+p.m+' '+p.f+' '+p.g.join(' '))}});
var fil=function(){var q=lim(cq.value).split(/\s+/).filter(Boolean),n=0;dat.forEach(function(d){var s=(!cf.value||d.p.f===cf.value)&&(!cm.value||d.p.m===cm.value)&&(!cgi.value||d.p.g.indexOf(cgi.value)>-1)&&q.every(function(w){return d.t.indexOf(w)>-1});if(s)n++;d.l.hidden=!s||n>tope});$('#cat-n').textContent=n+(n===1?' equipo':' equipos');$('#cat-v').hidden=n>0;$('#cat-mas').hidden=n<=tope;$('#cat-x').hidden=!(cq.value||cf.value||cm.value||cgi.value)};
[cq,cf,cm,cgi].forEach(function(e){e.oninput=function(){tope=24;fil();var z=new URLSearchParams();if(cq.value)z.set('q',cq.value);if(cf.value)z.set('familia',cf.value);if(cm.value)z.set('marca',cm.value);if(cgi.value)z.set('giro',Object.keys(GI).filter(function(k){return GI[k]===cgi.value})[0]);history.replaceState(null,'',location.pathname+(z+''?'?'+z:''))}});
$('#cat-mas').onclick=function(){tope+=24;fil()};$('#cat-x').onclick=function(){cq.value=cf.value=cm.value=cgi.value='';tope=24;fil();history.replaceState(null,'',location.pathname);cq.focus()};fil()}
})();
