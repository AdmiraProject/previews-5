(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
function alVer(e,f,u){if(!e)return;new IntersectionObserver(function(x,o){if(x[0].isIntersecting){o.disconnect();f()}},{threshold:u||.35}).observe(e)}
function pulsa(bs,f){bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b)});f(b)})})}
function cuenta(el,a,b,ms){var t0=performance.now();if(el._r)cancelAnimationFrame(el._r);(function f(t){var k=Math.min(1,Math.max(0,(t-t0)/ms)),e=1-Math.pow(1-k,3);el.textContent='$'+(a+(b-a)*e).toFixed(1)+' M';if(k<1)el._r=requestAnimationFrame(f)})(t0)}
/* retail: las tiendas se encienden de menor a mayor venta */
var no=$('[data-noche]');
if(no)(function(){var ts=$$('.ti3',no),tot=$('[data-tot]',no),tt=$('.ntt',no),nos=$('.nos',no),act=23.7,manual=false;
 if(quieto)ts.forEach(function(t){t.classList.add('on')});
 else{tot.textContent='$0.0 M';alVer(nos,function(){ts.forEach(function(t){setTimeout(function(){t.classList.add('on')},300+90*(+t.style.getPropertyValue('--o')))});},.2);alVer(tot,function(){if(!manual)cuenta(tot,0,23.7,2600)},.9)}
 pulsa($$('.nseg button',no),function(b){manual=true;var r=b.dataset.r,n=+b.dataset.t;no.classList.toggle('fil',r!=='Todas');ts.forEach(function(t){t.classList.toggle('si',t.dataset.r===r)});tt.hidden=true;if(quieto)tot.textContent='$'+n.toFixed(1)+' M';else cuenta(tot,act,n,500);act=n});
 function ver(t){var s=t.ownerSVGElement,k=s.clientWidth/s.viewBox.baseVal.width,x=t.dataset.x*k,m=84;tt.innerHTML='Tienda '+t.dataset.i+' · '+t.dataset.r+'<b>$'+(+t.dataset.v).toFixed(1)+' M</b>';tt.hidden=false;tt.style.left=Math.max(m,Math.min(nos.clientWidth-m,x))+'px';tt.style.top=(t.dataset.y*k-2)+'px';ts.forEach(function(o){o.classList.toggle('ac',o===t)})}
 function fuera(){tt.hidden=true;ts.forEach(function(o){o.classList.remove('ac')})}
 ts.forEach(function(t){t.addEventListener('pointerenter',function(){ver(t)});t.addEventListener('click',function(){ver(t)})});nos.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')fuera()});addEventListener('scroll',function(){if(!tt.hidden&&matchMedia('(hover:none)').matches)fuera()},{passive:true})})();
/* finanzas: el reporte se cierra solo */
var ci=$('[data-cierre]');
if(ci)(function(){var A=$$('.bk li',ci),B=$$('.lb li',ci),L=$('.lb ul',ci),pt=$$('.hil path',ci),sv=$('.hil',ci),dif=$('[data-dif]',ci),es=$('[data-est]',ci),ord=[1,3,0,2];
 ord.forEach(function(i){L.appendChild(B[i])});
 function traza(){var r=sv.getBoundingClientRect();if(!r.width)return;sv.setAttribute('viewBox','0 0 '+r.width+' '+r.height);A.forEach(function(a,i){var p=a.getBoundingClientRect(),q=B[i].getBoundingClientRect(),y1=p.top+p.height/2-r.top,y2=q.top+q.height/2-r.top,m=r.width/2;pt[i].setAttribute('pathLength',1);pt[i].setAttribute('d','M4 '+y1+'C'+m+' '+y1+' '+m+' '+y2+' '+(r.width-4)+' '+y2)})}
 traza();document.fonts.ready.then(traza);addEventListener('resize',traza);if(quieto)return;
 var pb=$('b',B[3]);pb.textContent='$3.4 M';dif.textContent='$0.2 M';es.textContent='Abierto';ci.classList.add('abi');pt.forEach(function(p){p.style.strokeDashoffset=1});
 var fin=function(){[0,1,2].forEach(function(i){setTimeout(function(){pt[i].style.strokeDashoffset=0},500+i*350)});
  setTimeout(function(){pt[3].classList.add('am');pt[3].style.strokeDashoffset=0;A[3].classList.add('ma');B[3].classList.add('ma')},1600);
  setTimeout(function(){pb.textContent='$3.6 M';pt[3].classList.remove('am');A[3].classList.remove('ma');B[3].classList.remove('ma');cuenta(dif,.2,0,450)},2900);
  setTimeout(function(){es.textContent='Cerrado';ci.classList.remove('abi')},3500)};alVer($('.cfb',ci),fin,.4)})();
$$('.or2 button').length&&pulsa($$('.or2 button'),function(b){$('.ori').dataset.a=b.dataset.k});
/* manufactura: la orden recorre cinco estaciones */
var li=$('[data-linea]');
if(li)(function(){var o=$('.orden',li),bs=$$('.esn button',li),sv=$('.lin3',li),X=[137,410,684,958,1231],e=$('[data-e]',li),T=[];
 function va(k){o.dataset.e=k;o.style.transform='translateX('+X[k]+'px)';bs.forEach(function(b,i){b.setAttribute('aria-pressed',i===k);b.classList.toggle('ya',i<k)});li.className='lnh en'+k+(quieto?'':' mueve');setTimeout(function(){li.classList.remove('mueve')},900);e.textContent=$('b',bs[k]).textContent;cam(k)}
 var ult=4;function cam(k){ult=k;if(innerWidth<=700){var s=sv.clientWidth/1368;sv.style.transform='translateX('+(li.clientWidth/2-X[k]*s)+'px)'}else sv.style.transform=''}
 o.dataset.e=4;cam(4);bs.forEach(function(b,i){b.classList.toggle('ya',i<4)});addEventListener('resize',function(){cam(ult)});
 bs.forEach(function(b,i){b.addEventListener('click',function(){T.forEach(clearTimeout);va(i)})});
 if(quieto)return;o.style.transition='none';sv.style.transition='none';va(0);li.classList.remove('mueve');void o.getBoundingClientRect();o.style.transition='';sv.style.transition='';
 alVer(li,function(){[1,2,3,4].forEach(function(k){T.push(setTimeout(function(){va(k)},900+(k-1)*1700))})},.45)})();
var ga=$('.gan');
if(ga){var op=ga.dataset.op.split('|').map(function(s){var p=s.split(':');return [p[0],p[1].split(';').map(function(q){return q.split(',')})]});pulsa($$('.seg button',ga),function(b){var d=op[+b.dataset.k];$$('.gb i',ga).forEach(function(i,j){i.style.left=d[1][j][0]+'%';i.style.width=d[1][j][1]+'%'});$('.ge b',ga).textContent=d[0]})}
var ru=$('.rut');
if(ru)(function(){var c=$('.cmn',ru),raf;function anda(k){var p=$('#ru'+k),n=p.getTotalLength(),t0;ru.dataset.r=k;cancelAnimationFrame(raf);var pon=function(q){var a=p.getPointAtLength(n*q);c.setAttribute('transform','translate('+a.x+' '+a.y+')')};if(quieto){pon(.55);return}(function f(t){t0=t0||t;var q=Math.min(1,(t-t0)/2200);q=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;pon(q*.94);if(q<1)raf=requestAnimationFrame(f)})(performance.now())}
 c.setAttribute('transform','translate(70 250)');pulsa($$('.rts button',ru),function(b){anda(+b.dataset.k)});alVer(ru,function(){anda(+ru.dataset.r)},.4)})();
/* salud: los expedientes se ordenan y los permisos cierran cada dato */
var ex=$('[data-exp]');
if(ex){pulsa($$('.seg button',ex),function(b){ex.dataset.rol=b.dataset.k});if(!quieto){ex.classList.add('suelto');alVer(ex,function(){setTimeout(function(){ex.classList.remove('suelto')},350)},.2)}}
})();
