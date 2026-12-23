(function(){
'use strict';
var CALENDAR_URL='';            // vacio = calendario de ejemplo
var WA='https://wa.me/5212201266711?text=';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,raiz=document.body.dataset.raiz||'';
/* encabezado */
var hd=$('.hd'),pon=function(){hd.classList.toggle('fijo',scrollY>21)};addEventListener('scroll',pon,{passive:true});pon();
$$('.dd').forEach(function(d){var b=$('.nl',d),t;var set=function(v){$$('.dd .nl').forEach(function(x){x.setAttribute('aria-expanded',x===b?v:false)})};
 d.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){clearTimeout(t);set(true)}});d.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')t=setTimeout(function(){b.setAttribute('aria-expanded',false)},120)});
 b.addEventListener('click',function(e){set(e.detail&&matchMedia('(hover:hover)').matches?true:b.getAttribute('aria-expanded')!=='true')});
 d.addEventListener('focusout',function(e){if(!d.contains(e.relatedTarget))b.setAttribute('aria-expanded',false)});
 d.addEventListener('keydown',function(e){if(e.key==='Escape'){b.setAttribute('aria-expanded',false);b.focus()}})});
var mb=$('.mb'),mm=$('.mm');var menu=function(v){mb.setAttribute('aria-expanded',v);mb.setAttribute('aria-label',v?'Cerrar menú':'Abrir menú');mm.hidden=!v;document.body.style.overflow=v?'hidden':'';hd.classList.toggle('fijo',v||scrollY>21)};
mb.addEventListener('click',function(){menu(mb.getAttribute('aria-expanded')!=='true')});addEventListener('keydown',function(e){if(e.key==='Escape'&&!mm.hidden){menu(false);mb.focus()}});
matchMedia('(min-width:1241px)').addEventListener('change',function(e){if(e.matches&&!mm.hidden)menu(false)});
/* entradas en vista */
var ver=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ver.unobserve(e.target)}})},{threshold:.2,rootMargin:'0px 0px -6% 0px'});$$('.anim').forEach(function(e){ver.observe(e)});
/* numeros */
var nu=$('.nums');if(nu&&!quieto)new IntersectionObserver(function(es,o){if(!es[0].isIntersecting)return;o.disconnect();var t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/1000),e=1-Math.pow(1-k,3);$$('dd',nu).forEach(function(d){d.textContent=d.dataset.p+(k>.9?d.dataset.n:Math.floor(d.dataset.n*e))});if(k<1)requestAnimationFrame(f)})(t0);setTimeout(function(){$$('dd',nu).forEach(function(d){d.textContent=d.dataset.p+d.dataset.n})},1100)},{threshold:.5}).observe(nu);
/* preguntas de la escena */
$$('.ask button').forEach(function(b){b.addEventListener('click',function(){if(b.getAttribute('aria-pressed')==='true')return;$$('.ask button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('#preg').textContent=b.dataset.q;var w=$('.main');w.classList.remove('in');$$('.res').forEach(function(r){r.hidden=r.id!=='r-'+b.dataset.r});void w.offsetWidth;w.classList.add('in')})});
/* pestanas del tablero */
var tabs=$$('[role=tab]');tabs.forEach(function(t,i){var go=function(k,f){tabs.forEach(function(x,j){x.setAttribute('aria-selected',j===k);x.tabIndex=j===k?0:-1;$('#a'+j).hidden=j!==k});if(f)tabs[k].focus()};t.addEventListener('click',function(){go(i)});t.addEventListener('keydown',function(e){var k={ArrowRight:(i+1)%4,ArrowLeft:(i+3)%4,Home:0,End:3}[e.key];if(k!==undefined){e.preventDefault();go(k,true)}})});
/* metodo: avanza con el scroll, o a mano */
var ring=$('.ring'),pas=$$('.pa'),cen=$$('.cen>div'),mano=0,act=0;function paso(i){if(i===act)return;act=i;pas.forEach(function(p,j){p.classList.toggle('on',j===i);p.setAttribute('aria-pressed',j===i)});cen.forEach(function(p,j){p.classList.toggle('on',j===i)});ring.style.setProperty('--pr',(i+1)/4)}
pas.forEach(function(p,i){p.addEventListener('click',function(){mano=Date.now()+6000;paso(i)})});
/* hero: datos sueltos que se acomodan una vez en la reticula y ahi se quedan */
var dib=[];
$$('.hc').forEach(function(hc){var ord=hc.hasAttribute('data-orden'),x=hc.getContext('2d'),W,H,D=Math.min(2,devicePixelRatio||1),P=[],t0,fin=false,col=['#0f206c','#425cc7','#00c1de'];
 var rnd=function(i,k){var s=Math.sin(i*127.1+k*311.7)*43758.5453;return s-Math.floor(s)};
 function med(){W=hc.clientWidth;H=hc.clientHeight;hc.width=W*D;hc.height=H*D;P=[];if(ord)return orden();var ch=W<700,g=32,c0=W/2%g,y0=H-(H-1)%g-1,n=ch?Math.floor((W-2*c0)/g/2):Math.max(3,Math.min(8,Math.floor((W/2-430)/g))),i=0;
  for(var s=0;s<2;s++)for(var c=0;c<n;c++){var alt=ch?1+((s?c:n-1-c)+s)%3:s?2+Math.round(c*.9):1+Math.round((n-1-c)*.55);
   for(var r=0;r<alt;r++,i++){var bx=(s?W-c0-g*(n-c):c0+g*c)+g/2,by=y0-g*r-g/2;P.push({a:[bx+(rnd(i,1)-.5)*(ch?90:150),ch?Math.min(H-12,Math.max(H*.83,by+(rnd(i,2)-.5)*90)):Math.max(90,by-rnd(i,2)*(H*.62))],b:[bx,by],f:r===alt-1?col[2]:col[s||c%2?0:1],d:rnd(i,3)*.7,w:rnd(i,4)*6.28});var o=P[P.length-1];if(!ch){var z=W/2-Math.min(520,W*.39);o.a[0]=s?Math.max(W-z,o.a[0]):Math.min(z,o.a[0])}o.a[0]=Math.max(8,Math.min(W-8,o.a[0]))}}}
 /* cierre: los mismos datos, ya todos en su lugar */
 function orden(){var g=32,f=W<700?4:5,n=Math.floor((W-24)/g),x0=(W-(n-1)*g)/2;for(var c=0;c<n;c++)for(var r=0;r<f;r++){var i=c*f+r,bx=x0+c*g,by=H-24-r*g;P.push({a:[Math.max(8,Math.min(W-8,bx+(rnd(i,1)-.5)*180)),Math.max(H*.45,by-rnd(i,2)*H*.4)],b:[bx,by],f:col[r===f-1?2:r===f-2?1:0],d:c/n*.9-.9+rnd(i,3)*.35,w:rnd(i,4)*6.28})}}
 function pinta(t){x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);P.forEach(function(o){var p=Math.max(0,Math.min(1,(t-1.1-o.d)/1.5));p=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;var fl=1-p,X=o.a[0]+(o.b[0]-o.a[0])*p+Math.sin(t*.8+o.w)*5*fl,Y=o.a[1]+(o.b[1]-o.a[1])*p+Math.cos(t*.7+o.w)*5*fl;x.globalAlpha=Math.min(1,t/.6);x.beginPath();x.arc(X,Y,4,0,6.283);x.fillStyle=o.f;x.fill()});x.globalAlpha=1}
 med();var ro;addEventListener('resize',function(){clearTimeout(ro);ro=setTimeout(function(){med();if(fin)pinta(9)},120)});
 if(quieto){fin=true;pinta(9);return}
 var ve=!ord;if(ord){new IntersectionObserver(function(e,o){if(e[0].isIntersecting){ve=true;o.disconnect()}},{threshold:.45}).observe(hc)}
 dib.push(function(t){if(fin||!ve)return;t0=t0||t;var s=(t-t0)/1000;pinta(s);if(s>3.4)fin=true})});

/* enfoque: fuentes que recorren sus lineas hasta una sola vista */
var cur=$('.cur');
if(cur)(function(){var NS='http://www.w3.org/2000/svg',cu=$('.cu',cur),no=$('.no',cur),L=[],vis=false;
 [[-70,20,560],[10,130,520],[138,226,440],[302,380,420],[684,684,300],[1066,988,420],[1230,1142,440],[1358,1238,520],[1438,1348,560]].forEach(function(c){var p=document.createElementNS(NS,'path');p.setAttribute('d','M'+c[0]+' 100Q'+c[1]+' '+c[2]+' 684 585');p.setAttribute('fill','none');p.setAttribute('stroke','url(#cg)');p.setAttribute('stroke-width','1.25');cu.appendChild(p);L.push({p:p,n:p.getTotalLength()})});
 var mk=function(h){var g=document.createElementNS(NS,'g');g.innerHTML=h;no.appendChild(g);return g};
 var ico=$$('.cur .ovl i').map(function(i){return i.innerHTML.replace('<svg','<svg x="-10" y="-10"')});
 var J=[];[[1,.3,1],[2,.55,2],[3,.2,'s'],[5,.35,'s'],[6,.5,3],[7,.22,0]].forEach(function(a){
  var h=a[2]==='s'?'<rect x="-4" y="-4" width="8" height="8" fill="#00c1de" stroke="#0f206c"/>':a[2]==='?'?'<text text-anchor="middle" y="7" style="font:500 20px MP;fill:#425cc7">?</text>':'<circle r="20.500" fill="#fff" stroke="#c3cee4"/>'+ico[a[2]];J.push({l:a[0],t:a[1],g:mk(h),n:a[2]})});
 var fin=mk('<circle class="pu" r="16" fill="#00c1de" opacity="0"/><rect x="-6" y="-6" width="12" height="12" fill="#00c1de" stroke="#0f206c" stroke-width="1.500"/>');fin.setAttribute('transform','translate(684 585)');
 var pu=$('.pu',fin),ap=$('.ap');
 function pinta(t){var r=ap.getBoundingClientRect(),s=Math.max(0,Math.min(1,(innerHeight*.75-r.top)/(innerHeight*.9)));var llega=0;
  J.forEach(function(j){var o=L[j.l],k=j.t+s*.34+t*.012;k=k%1;var q=o.p.getPointAtLength(k*o.n),dx=Math.abs(q.x-684),a=Math.min(1,k/.05+.2)*(k>.9?(1-k)*10:1);if(dx<425&&q.y<478)a*=Math.max(0,(dx-385)/40);else if(q.y>=478&&dx<425)a*=Math.min(1,(q.y-470)/30);var z=k>.7?1-(k-.7)*1.900:1;if(k>.95)llega=1;j.g.setAttribute('transform','translate('+q.x.toFixed(1)+' '+q.y.toFixed(1)+') scale('+z.toFixed(3)+')');j.g.style.opacity=a.toFixed(3)});
  pu.setAttribute('opacity',(.25+.2*Math.sin(t*3))*(llega?1:.5));}
 new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(cur);pinta(0);
 if(quieto)return;var t0;dib.push(function(t){t0=t0||t;if(vis&&cur.offsetWidth)pinta((t-t0)/1000)})})();
if(ring){var rs=function(){if(Date.now()<mano)return;var r=$('.disc').getBoundingClientRect(),k=(innerHeight*.72-r.top)/(innerHeight*.72);paso(k<.25?0:k<.5?1:k<.75?2:3)};addEventListener('scroll',rs,{passive:true});rs()}
if(dib.length)(function f(t){dib.forEach(function(g){g(t)});requestAnimationFrame(f)})(performance.now());

/* ventana: datos, horario, WhatsApp */
var pop=$('#pop'),bx=$('.pbx'),pv=$('.pv'),form=$('form',pop),est={tema:'mis datos',nombre:'',fecha:null,hora:'',paso:1},vuelve;
var dias=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'],mes=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
var larga=function(d){return dias[d.getDay()]+' '+d.getDate()+' de '+mes[d.getMonth()]};
function msg(con){return 'Hola Data IQ'+(est.nombre?', soy '+est.nombre:'')+'. Quiero mi diagnóstico sobre '+est.tema+'.'+(con&&est.fecha&&est.hora?' Elegí el '+larga(est.fecha)+' a las '+est.hora+'.':'')}
function liga(con){return WA+encodeURIComponent(msg(con))}
function nom(){$$('[data-n]',pop).filter(function(x){return x.tagName==='SPAN'}).forEach(function(s){s.textContent=est.nombre?', '+est.nombre:''})}
function ir(n){var h0=pv.offsetHeight,atr=n<est.paso;est.paso=n;nom();if(n===2)cal();if(n===3){$('[data-h]').textContent=larga(est.fecha)+', '+est.hora;$('[data-abrir]').href=liga(true);$('[data-ej]').hidden=!!CALENDAR_URL}
 var el;$$('.ps',pop).forEach(function(s){var on=+s.dataset.paso===n;s.hidden=!on;s.classList.remove('ent','atr');if(on)el=s});bx.classList.toggle('an',n===2);$('.pbar i').style.width=n*33.334+'%';$('.pn').textContent='Paso '+n+' de 3';bx.setAttribute('aria-labelledby',n===1?'pt1':'');if(n>1){var h=$('h2',el);h.id='pt'+n;bx.setAttribute('aria-labelledby','pt'+n)}
 bx.scrollTop=0;if(!quieto){el.classList.add('ent');if(atr)el.classList.add('atr');var h1=el.offsetHeight;pv.style.height=h0+'px';void pv.offsetHeight;pv.style.height=h1+'px';setTimeout(function(){pv.style.height=''},240)}
 (n===1?$('#p-nombre'):$('h2',el)).focus({preventScroll:true})}
function abre(tema,n,from){est.tema=tema||'mis datos';vuelve=from||document.activeElement;if(!mm.hidden)menu(false);pop.hidden=false;document.documentElement.style.overflow='hidden';est.paso=n||1;ir(n||1);fondo(true)}
function cierra(){pop.hidden=true;document.documentElement.style.overflow='';fondo(false);if(vuelve&&vuelve.offsetParent)vuelve.focus()}
function fondo(v){$$('body>*').forEach(function(e){if(e!==pop&&e.tagName!=='SCRIPT')e.inert=v})}
document.addEventListener('click',function(e){var a=e.target.closest('[data-agenda]');if(a){e.preventDefault();abre(a.dataset.agenda,1,a)}});
$$('[data-cerrar]').forEach(function(b){b.addEventListener('click',cierra)});addEventListener('keydown',function(e){if(e.key==='Escape'&&!pop.hidden)cierra()});
function err(i,t){i.setAttribute('aria-invalid',t?'true':'false');document.getElementById(i.id+'-e').textContent=t}
var regla={nombre:function(v){return v.trim().length>1?'':'Escribe tu nombre.'},correo:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())?'':'Revisa tu correo.'},tel:function(v){var d=v.replace(/\D/g,'').replace(/^52(?=\d{10}$)/,'');return d.length===10?'':'Escribe un teléfono de 10 dígitos.'}};
function valida(f){var mal;Object.keys(regla).forEach(function(k){var i=f.elements[k],t=regla[k](i.value);err(i,t);if(t&&!mal)mal=i});if(mal)mal.focus();return !mal}
$$('form').forEach(function(f){Object.keys(regla).forEach(function(k){f.elements[k].addEventListener('input',function(){if(this.getAttribute('aria-invalid')==='true')err(this,regla[k](this.value))})});
 f.addEventListener('submit',function(e){e.preventDefault();if(!valida(f))return;est.nombre=f.elements.nombre.value.trim().split(/\s+/)[0];if(f!==form){Object.keys(regla).forEach(function(k){form.elements[k].value=f.elements[k].value});abre('mis datos',2,$('[type=submit]',f))}else ir(2)})});
$$('[data-ir]').forEach(function(b){b.addEventListener('click',function(){ir(+b.dataset.ir)})});
$$('[data-wa]').forEach(function(b){b.addEventListener('click',function(){est.nombre=form.elements.nombre.value.trim().split(/\s+/)[0]||'';sale(liga(false),true)})});
$('[data-abrir]').addEventListener('click',function(){guarda(liga(true));setTimeout(gracias,60)});
function guarda(u){try{sessionStorage.setItem('dq',JSON.stringify({n:est.nombre,u:u}))}catch(e){}}
function gracias(){location.href=raiz+'gracias/index.html'}
function sale(u){guarda(u);window.open(u,'_blank','noopener');gracias()}
$('[data-conf]').addEventListener('click',function(){if(!est.fecha||!est.hora){$('#e-h').textContent='Elige un horario para seguir.';return}ir(3)});
/* calendario de ejemplo: de hoy en adelante, dias habiles, cada 30 minutos */
var vm;function cal(){var c=$('.cal'),hoy=new Date();hoy.setHours(0,0,0,0);if(CALENDAR_URL){c.innerHTML='<iframe title="Calendario" src="'+CALENDAR_URL+'" style="grid-column:1/-1;width:100%;height:520px;border:0"></iframe>';return}
 var prim=new Date(hoy);do{prim.setDate(prim.getDate()+1)}while(prim.getDay()%6===0);var tope=new Date(hoy);tope.setDate(tope.getDate()+45);
 if(!est.fecha)est.fecha=prim;vm=vm||new Date(est.fecha.getFullYear(),est.fecha.getMonth(),1);
 var y=vm.getFullYear(),m=vm.getMonth(),ini=(vm.getDay()+6)%7,n=new Date(y,m+1,0).getDate(),o='<div class="cm1"><div class="cmh"><button type="button" data-m="-1" aria-label="Mes anterior"'+(vm<=hoy?' disabled':'')+'><svg viewBox="0 0 8 14" width="8" height="14"><path d="M7 1 1 7l6 6" fill="none" stroke="currentColor" stroke-width="1.75"/></svg></button><b>'+mes[m]+' '+y+'</b><button type="button" data-m="1" aria-label="Mes siguiente"'+(new Date(y,m+1,1)>tope?' disabled':'')+'><svg viewBox="0 0 8 14" width="8" height="14"><path d="m1 1 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.75"/></svg></button></div><div class="cgx">';
 ['L','M','M','J','V','S','D'].forEach(function(d){o+='<span aria-hidden="true">'+d+'</span>'});for(var i=0;i<ini;i++)o+='<span></span>';
 for(var d=1;d<=n;d++){var f=new Date(y,m,d),off=f<prim||f>tope||f.getDay()%6===0||(d===25&&m===11)||(d===1&&m===0);o+='<button type="button" data-d="'+d+'" aria-label="'+larga(f)+'" aria-pressed="'+(+f===+est.fecha)+'"'+(off?' disabled':'')+'>'+d+'</button>'}
 o+='</div></div><div class="ch1"><p>'+larga(est.fecha).replace(/^./,function(a){return a.toUpperCase()})+'</p><div class="hrs" role="group" aria-label="Horarios">';
 for(var h=9.5;h<17;h+=.5){if(h>=13.5&&h<15)continue;if((est.fecha.getDate()*7+h*2)%5<1.5)continue;var t=Math.floor(h)+':'+(h%1?'30':'00');o+='<button type="button" data-h1="'+t+'" aria-pressed="'+(est.hora===t)+'">'+t+'</button>'}
 o+='</div></div><div class="cf1"><span>Hora del centro de México</span><span class="tag">Calendario de ejemplo</span></div>';c.innerHTML=o}
$('.cal').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var q;if(b.dataset.m){vm=new Date(vm.getFullYear(),vm.getMonth()+ +b.dataset.m,1);q='[data-m="'+b.dataset.m+'"]'}else if(b.dataset.d){est.fecha=new Date(vm.getFullYear(),vm.getMonth(),+b.dataset.d);est.hora='';q='[data-d="'+b.dataset.d+'"]'}else{est.hora=b.dataset.h1;$('#e-h').textContent='';q='[data-h1="'+est.hora+'"]'}var s=$('.hrs').scrollTop;cal();if(b.dataset.h1)$('.hrs').scrollTop=s;var z=$('.cal '+q);if(z&&!z.disabled)z.focus()});
/* gracias */
var gn=$('[data-gn]');if(gn){try{var g=JSON.parse(sessionStorage.getItem('dq')||'{}');if(g.n)gn.textContent=', '+g.n;if(g.u&&g.u.indexOf(WA)===0)$('[data-gw]').href=g.u}catch(e){}}
})();
