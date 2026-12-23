(function(){
'use strict';
var q=document.querySelector('.u-cita.mar');if(q)new IntersectionObserver(function(e){if(e[0].isIntersecting)q.classList.add('on');q.classList.toggle('vivo',e[0].isIntersecting)},{threshold:.2}).observe(q);
/* lista que avanza sola cada 6 s; se detiene cuando alguien elige */
var ac=document.querySelector('.acor');if(!ac)return;
var L=[].slice.call(ac.children),k=0,z,suyo=false,ve=false,ancho=matchMedia('(min-width:1100px)'),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
function ir(i){k=i;L.forEach(function(l,j){l.classList.toggle('si',j===i);l.querySelector('button').setAttribute('aria-expanded',!ancho.matches||j===i)})}
function anda(){clearTimeout(z);var on=ve&&!suyo&&!quieto&&ancho.matches&&!document.hidden;ac.classList.remove('anda');if(on){ac.offsetWidth;ac.classList.add('anda');z=setTimeout(function(){ir((k+1)%L.length);anda()},6000)}}
L.forEach(function(l,i){l.querySelector('button').addEventListener('click',function(){if(!ancho.matches)return;suyo=true;ir(i);anda()})});
ancho.addEventListener('change',function(){ir(k);anda()});document.addEventListener('visibilitychange',anda);
new IntersectionObserver(function(e){ve=e[0].isIntersecting;anda()},{threshold:.35}).observe(ac);
ir(0);
})();
