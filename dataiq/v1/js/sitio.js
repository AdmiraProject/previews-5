(function(){
var RAIZ=new URL('../',document.currentScript.src).href;
var D=document,q=matchMedia('(prefers-reduced-motion:reduce)'),$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))},$=function(s,r){return(r||D).querySelector(s)};
var ancho=function(){return innerWidth>=1024};
/* cabecera */
var cab=$('#cab');function f(){cab.classList.toggle('flota',scrollY>8)}addEventListener('scroll',f,{passive:true});f();
$$('.menu .con').forEach(function(li){var b=$('button',li),t;function pon(v){$$('.menu .con').forEach(function(o){if(o!==li||!v){o.classList.remove('abi');$('button',o).setAttribute('aria-expanded','false')}});if(v){li.classList.add('abi');b.setAttribute('aria-expanded','true')}}
 li.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){clearTimeout(t);pon(true)}});li.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')t=setTimeout(function(){pon(false)},160)});
 b.addEventListener('click',function(e){if(e.detail===0||!matchMedia('(hover:hover)').matches)pon(!li.classList.contains('abi'))});
 li.addEventListener('focusout',function(e){if(!li.contains(e.relatedTarget)&&!li.matches(':hover'))pon(false)});
 li.addEventListener('keydown',function(e){if(e.key==='Escape'){pon(false);b.focus()}});
 $$('.panel a',li).forEach(function(a){a.addEventListener('click',function(){pon(false)})})});
var ham=$('.ham'),mo=$('#movil');function movil(v){mo.hidden=!v;ham.setAttribute('aria-expanded',v);ham.setAttribute('aria-label',v?'Cerrar menú':'Abrir menú');cab.classList.toggle('flota',v||scrollY>8);D.documentElement.style.overflow=v?'hidden':'';$('#contenido').inert=v}
ham.onclick=function(){movil(mo.hidden)};mo.addEventListener('click',function(e){if(e.target.closest('a'))movil(false)});D.addEventListener('keydown',function(e){if(e.key==='Escape'&&!mo.hidden){movil(false);ham.focus()}});addEventListener('resize',function(){if(ancho()&&!mo.hidden)movil(false)});
/* entradas */
var ob=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vis');ob.unobserve(e.target)}})},{threshold:.12});
$$('.t,.car,.met,.dia').forEach(function(x){ob.observe(x)});
$$('.s-res h2.ti,.dos,.sub h3,.s-nav h2.ti,.s-ind .ind-h,.ac-f').forEach(function(x){x.classList.add('en-v');ob.observe(x)});
/* escenas vivas: se pausan fuera de pantalla */
var viv=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('vive',e.isIntersecting);$$('svg',e.target).forEach(function(s){if(s.pauseAnimations&&$('animateMotion',s))e.isIntersecting&&!q.matches?s.unpauseAnimations():s.pauseAnimations()})})},{rootMargin:'40px'});
$$('.t,.dia,.car,.tira').forEach(function(x){viv.observe(x)});
var tira=$('.cinta');if(tira)new IntersectionObserver(function(e){tira.style.animationPlayState=e[0].isIntersecting?'running':'paused'}).observe(tira.parentNode);
if(!q.matches){
 var c=$('.esc-c'),g=$('[data-gira]');if(c){setInterval(function(){if(!c.closest('.vive')||D.hidden)return;c.classList.add('rev');setTimeout(function(){c.classList.remove('rev')},1500)},5600)}
 if(g){var L=g.dataset.gira.split('|'),i=0;setInterval(function(){if(!g.closest('.vive')||D.hidden)return;g.style.opacity=0;setTimeout(function(){g.textContent=L[++i%L.length];g.style.opacity=1},300)},4000)}
}
/* contador de la entrada: dígitos que ruedan hasta el valor que ya está en el HTML */
var o=$('[data-odo]');if(o&&!q.matches){var t=o.textContent;o.setAttribute('aria-label',t);o.innerHTML=t.split('').map(function(x){return/\d/.test(x)?'<span aria-hidden="true" data-v="'+x+'">'+[0,1,2,3,4,5,6,7,8,9].map(function(n){return'<i>'+n+'</i>'}).join('')+'</span>':'<span aria-hidden="true">'+x+'</span>'}).join('');setTimeout(function(){$$('[data-v]',o).forEach(function(s,k){s.style.transitionDelay=k*90+'ms';s.style.transform='translateY(-'+s.dataset.v*18+'px)'})},500)}
/* números: rotan solos y el dibujo cambia con ellos */
var num=$('.num');if(num){var bs=$$('button',num),k=0,man=false,visto=false,on=false,tm;
 function pon(n){k=n;bs.forEach(function(b,j){b.setAttribute('aria-pressed',String(j===n))});$('.ind',num).style.transform='translateX('+n*100+'%)';if(window.Numeros)window.Numeros(n)}
 function cuenta(){bs.forEach(function(b){var e=$('b',b),v=+e.dataset.n,p=e.dataset.p,t0=performance.now();if(q.matches)return;(function s(t){var x=Math.min(1,(t-t0)/1200),y=1-Math.pow(1-x,3);e.textContent=p+Math.round(v*y);if(x<1)requestAnimationFrame(s);else e.textContent=p+v})(t0)})}
 bs.forEach(function(b,j){b.onclick=function(){if(!ancho())return;man=true;pon(j)}});
 new IntersectionObserver(function(e){on=e[0].isIntersecting;if(on&&!visto){visto=true;cuenta()}},{threshold:.4}).observe(num);
 setInterval(function(){if(!man&&on&&!D.hidden&&!q.matches&&visto)pon((k+1)%4)},5000);window.addEventListener('load',function(){pon(0)})}
/* acordeón de casos */
$$('[data-aco]').forEach(function(A){var ac=$$('.ac',A);function ab(x,v){x.classList.toggle('on',v);$('h4 button',x).setAttribute('aria-expanded',String(v))}
 ac.forEach(function(x){$('h4 button',x).onclick=function(){var v=x.classList.contains('on');ac.forEach(function(z){ab(z,z===x?!v:false)});}});
});
/* carril de servicios */
var car=$('#svc');if(car){var an=$('[data-ant=svc]'),si=$('[data-sig=svc]');function est(){an.disabled=car.scrollLeft<4;si.disabled=car.scrollLeft>car.scrollWidth-car.clientWidth-4}
 function mv(n){car.scrollBy({left:n*(car.children[1].offsetLeft-car.children[0].offsetLeft)*(ancho()?2:1),behavior:q.matches?'auto':'smooth'})}an.onclick=function(){mv(-1)};si.onclick=function(){mv(1)};car.addEventListener('scroll',est,{passive:true});addEventListener('resize',est);est();
}
/* tablero */
var T=$('[data-tablero]');if(T)fetch(RAIZ+'js/tablero.json').then(function(r){return r.json()}).then(function(J){var tb=$$('[role=tab]',T);
 function curva(v,w,h){var a=Math.min.apply(0,v),b=Math.max.apply(0,v),m=a*.86,M=b*1.04,x=function(i){return i*w/(v.length-1)},y=function(n){return h-(n-m)/(M-m)*h},s='M0 '+y(v[0]).toFixed(1);for(var i=1;i<v.length;i++){var c=(x(1)-x(0))*.42;s+='C'+(x(i-1)+c).toFixed(1)+' '+y(v[i-1]).toFixed(1)+' '+(x(i)-c).toFixed(1)+' '+y(v[i]).toFixed(1)+' '+x(i).toFixed(1)+' '+y(v[i]).toFixed(1)}return s}
 function pon(n){var r=J.areas[n],mx=Math.max.apply(0,r.barras.map(function(b){return b[1]}));tb.forEach(function(b,j){b.setAttribute('aria-selected',String(j===n));b.tabIndex=j===n?0:-1});$('#tb').setAttribute('aria-labelledby','ta'+n);
  $$('.tb-k div',T).forEach(function(k,j){var b=$('b',k);b.style.opacity=0;setTimeout(function(){$('small',k).textContent=r.kpi[j][0];b.textContent=r.kpi[j][1];b.style.opacity=1},q.matches?0:180)});
  $('.tb-l small',T).textContent=r.linea;$('.tb-b small',T).textContent=r.barra;var s=curva(r.serie,1000,220),L=$('.tb-l .ln',T),A=$('.tb-l .ar',T);L.setAttribute('d',s);L.style.d='path("'+s+'")';A.setAttribute('d',s+'L1000 220L0 220Z');A.style.d='path("'+s+'L1000 220L0 220Z")';
  $$('.tb-b p',T).forEach(function(p,j){$('span',p).textContent=r.barras[j][0];$('u',p).style.width=r.barras[j][1]/mx*100+'%';$('b',p).textContent=r.pre+r.barras[j][1].toLocaleString('es-MX',r.pre?{minimumFractionDigits:1}:{})+r.suf})}
 tb.forEach(function(b,j){b.onclick=function(){pon(j)};b.onkeydown=function(e){var n=e.key==='ArrowRight'?j+1:e.key==='ArrowLeft'?j-1:e.key==='Home'?0:e.key==='End'?3:null;if(n===null)return;e.preventDefault();n=(n+4)%4;pon(n);tb[n].focus()}})}).catch(function(){});
/* citas */
var ci=$('[data-citas]');if(ci){var ct=$$('.cit-t button',ci),cf=$$('.ci',ci),ck=0,cm=false;function cp(n){ck=n;cf.forEach(function(x,j){x.classList.toggle('on',j===n)});ct.forEach(function(x,j){x.setAttribute('aria-pressed',String(j===n))})}
 ct.forEach(function(b,j){b.onclick=function(){cm=true;ci.classList.remove('corre');cp(j)};$('u',b).addEventListener('animationend',function(){if(!cm)cp((j+1)%ct.length)})});
 new IntersectionObserver(function(e){ci.classList.toggle('corre',e[0].isIntersecting&&!cm&&!q.matches)},{threshold:.3}).observe(ci);ci.addEventListener('mouseenter',function(){ci.classList.add('quieto')});ci.addEventListener('mouseleave',function(){ci.classList.remove('quieto')})}
/* casos por industria: el activo grande, los demás se van cerrando */
var ex=$('[data-exp]');if(ex){var it=$$('.ex',ex),ei=0,GA=16;function eb(){var W=ex.clientWidth,n=it.length;if(!ancho()){it.forEach(function(x){var b=$('button',x);b.style.cssText='';b.tabIndex=-1});return}
  var r=[0,.158,.079,.039,.0235],a=[],s=0;for(var i=1;i<n;i++){a[i]=Math.round(W*r[i]);s+=a[i]+GA}a[0]=W-s;var x=0,X=[];for(i=0;i<n;i++){X[i]=x;x+=a[i]+GA}
  it.forEach(function(e,j){var p=(j-ei+n)%n,b=$('button',e);b.style.setProperty('--x',X[p]+'px');b.style.setProperty('--w',a[p]+'px');b.tabIndex=p>2?-1:0;$('img',e).style.width=Math.max(a[0],800)+'px';e.classList.toggle('on',!p)})}
 function em(n){n=(n+it.length)%it.length;if(!ancho()){ei=n;var e=it[n];ex.scrollTo({left:e.offsetLeft-it[0].offsetLeft,behavior:'smooth'});return}
  var sale=n===(ei+1)%it.length?it[ei]:null,ent=n===(ei-1+it.length)%it.length?it[n]:null;ei=n;var m=sale||ent;if(m&&!q.matches){var b=$('button',m);b.style.opacity=0;setTimeout(function(){b.style.opacity=1},sale?420:120)}eb()}
 it.forEach(function(x,j){$('button',x).onclick=function(){if(ancho()&&j!==ei)em(j)}});$('[data-ant=exp]').onclick=function(){em(ei-1)};$('[data-sig=exp]').onclick=function(){em(ei+1)};addEventListener('resize',eb);eb()}
/* reseñas */
var rs=$('[data-rese]');if(rs){var rv=$$('.rv',rs),ri=0;function rp(n){ri=(n+rv.length)%rv.length;rv.forEach(function(x,j){x.classList.toggle('on',j===ri)})}$('[data-ant=rese]').onclick=function(){rp(ri-1)};$('[data-sig=rese]').onclick=function(){rp(ri+1)}}
})();
