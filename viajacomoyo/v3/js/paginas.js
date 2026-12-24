(function(){
'use strict';
var D=document,R=D.documentElement,C=window.VCY=window.VCY||{};
var $=function(s,e){return (e||D).querySelector(s)},$$=function(s,e){return [].slice.call((e||D).querySelectorAll(s))};
var quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;if(!quieto)R.classList.add('mov');
var lim=function(v,a,b){return v<a?a:v>b?b:v},v=function(e,n,x){e.style.setProperty(n,x)};
var V=(D.body.dataset.raiz||'')+'../assets/video/v3-';

/* películas: una medida por pantalla, solo mientras se ven */
$$('video[data-film]').forEach(function(f){
  var g=f.dataset.g,m=innerWidth<768;if(m)f.poster=f.dataset.m;
  if(quieto)return;
  var u=V+f.dataset.film+'-'+(m?'movil':innerWidth*Math.min(devicePixelRatio||1,2)>1300?g:'1280')+'.mp4';
  new IntersectionObserver(function(e){if(e[0].isIntersecting){if(!f.getAttribute('src')){f.src=u;f.muted=true}var p=f.play();if(p)p.catch(function(){})}else f.pause()},{rootMargin:'30% 0px'}).observe(f)});

/* barra */
var barra=$('.barra'),tab=$('.tab'),fija=$('.fija'),tonos=$$('main [data-tono]'),yv=scrollY,yac=0,ph=$('.ph'),pie=$('.pie');
function tono(){var dy=scrollY-yv;yv=scrollY;yac=dy*yac>0?yac+dy:dy;if(scrollY<60||yac<-12)barra.classList.remove('va');else if(yac>12)barra.classList.add('va');
  var o=true;tonos.forEach(function(e){var b=e.getBoundingClientRect();if(b.top<=40&&b.bottom>40)o=false});barra.classList.toggle('osc',o);
  var t=pie.getBoundingClientRect().top,s=scrollY>(ph?ph.offsetHeight*.7:200);tab.classList.toggle('sale',!!ph&&s&&t>innerHeight*.6);if(fija)fija.classList.toggle('sale',s&&t>innerHeight*.9)}
addEventListener('scroll',tono,{passive:true});addEventListener('resize',tono);tono();

/* escenas ligadas al scroll */
var mundo=$('.mundo'),aur=$('.aurora'),lazo=$('.lazo ol'),arcos=mundo?$$('.lg path',mundo):[],pts=mundo?$$('.ps g',mundo):[],ciu=$$('.mundo-l li'),y=scrollY,yo=-1;
function pos(e){return e.getBoundingClientRect().top+scrollY-y}
function pinta(){var h=innerHeight;
  if(ph&&y<h*1.2)v(ph,'--p',lim(y/h,0,1).toFixed(4));
  if(mundo){var p=lim(-pos(mundo)/(mundo.offsetHeight-h),0,1),n=arcos.length,q=lim(p/.86,0,1)*(n+1.4);
    arcos.forEach(function(a,i){var k=lim((q-i)/2.4,0,1);a.style.strokeDashoffset=(1-k*k*(3-2*k)).toFixed(4);pts[i].style.opacity=k>.93?1:0;ciu[i].classList.toggle('ya',k>.93)})}
  if(aur)v(aur,'--k',lim((h*.95-pos(aur))/(aur.offsetHeight-h*.4),0,1).toFixed(4));
  if(lazo){var l=lim((h*.62-pos(lazo))/lazo.offsetHeight,0,1);v(lazo,'--k',l.toFixed(4));$$('li',lazo).forEach(function(x){x.classList.toggle('ya',x.offsetTop<l*lazo.offsetHeight+20)})}
}
function ciclo(){var o=scrollY,q=o-y;y=Math.abs(q)<.3||Math.abs(q)>3*innerHeight?o:y+q*.14;if(y!==yo){yo=y;pinta()}requestAnimationFrame(ciclo)}
if(!quieto){addEventListener('resize',function(){yo=-1});addEventListener('load',function(){yo=-1});ciclo()}
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('visto');io.unobserve(x.target)}})},{rootMargin:'0px 0px -20% 0px'});$$('.tit2').forEach(function(e){io.observe(e)});

/* galería */
$$('.gal-c').forEach(function(g){var f=$$('figure',g),b=$$('.gal-m button',g),n=$('.gal-n',g),i=0;
  function ve(k){i=(k+f.length)%f.length;f.forEach(function(x,j){x.classList.toggle('ve',j===i)});b.forEach(function(x,j){x.classList.toggle('ve',j===i);x.setAttribute('aria-pressed',j===i?'true':'false')});n.textContent=f[i].dataset.n}
  b.forEach(function(x,j){x.addEventListener('click',function(){ve(j)})});$$('.gal-z',g).forEach(function(z,j){z.addEventListener('click',function(){ve(i+(j?1:-1))})})});

/* reseñas de ejemplo */
$$('.voz .on').forEach(function(o){var q=$$('.ej blockquote',o.parentNode),i=0;$$('button',o).forEach(function(b,j){b.addEventListener('click',function(){q[i].classList.remove('ve');i=(i+(j?1:-1)+q.length)%q.length;q[i].classList.add('ve')})})});

/* lista con foto */
$$('.lis').forEach(function(s){var it=$$('.lis-l li',s),fo=$$('.lis-i [data-k]',s),tx=$('.lis-i p',s);
  function ve(l){fo.forEach(function(x){x.classList.toggle('ve',x.dataset.k===l.dataset.k)});tx.innerHTML=$('.mov-t',l).innerHTML}
  it.forEach(function(l){var a=$('a',l);['mouseenter','focus'].forEach(function(n){a.addEventListener(n,function(){ve(l)})})});
  var fl=$('.fil',s);if(!fl)return;var cu=$('.cu',s),sel=$$('select',fl),u=new URLSearchParams(location.search);
  sel.forEach(function(x){var q=u.get(x.name);if(q&&$$('option',x).some(function(o){return o.value===q}))x.value=q});
  function filtra(e){var n=0,p,hay=false,q=new URLSearchParams();sel.forEach(function(x){if(x.value){hay=true;q.set(x.name,x.value)}});
    it.forEach(function(l){var ok=sel.every(function(x){return !x.value||(' '+(l.dataset[x.name]||'')+' ').indexOf(' '+x.value+' ')>-1});l.hidden=!ok;if(ok){n++;p=p||l}});
    if(p)ve(p);$('.lis-i',s).hidden=!n;
    cu.innerHTML='<span></span>'+(hay?'<button type="button">Quitar filtros</button>':'');cu.firstChild.textContent=n?(n===1?'1 viaje':n+' viajes'):'No hay viajes con esos filtros. Quita uno o escríbenos.';
    if(hay)cu.lastChild.addEventListener('click',function(){sel.forEach(function(x){x.value=''});filtra(1);sel[0].focus()});
    if(e){var t=q.toString();history.replaceState(null,'',location.pathname+(t?'?'+t:'')+location.hash)}}
  sel.forEach(function(x){x.addEventListener('change',filtra)});filtra()});

/* día a día: abrir un día dibuja la ruta hasta ahí */
var rut=$('.rut');if(rut){var dd=$$('.ac',rut),lg=$$('.lg path',rut),ps=$$('.ps g',rut),yo2=$('.yo',rut);
  var hasta=function(i){lg.forEach(function(p){p.classList.toggle('no',+p.dataset.d>i)});ps.forEach(function(p){p.classList.toggle('no',+p.dataset.d>i)});var c=dd[i].dataset.u.split(',');yo2.setAttribute('transform','translate('+c[0]+' '+c[1]+')');yo2.style.transform='translate('+c[0]+'px,'+c[1]+'px)'};
  dd.forEach(function(d,i){d.addEventListener('toggle',function(){if(d.open){fijo=scrollY;pon(i)}})});
  var act=-1,fijo=-1e9,pon=function(i){if(i!==act){act=i;hasta(i)}};
  var sigue=function(){if(Math.abs(scrollY-fijo)<140)return;fijo=-1e9;var i=0,l=innerHeight*(innerWidth<768?.72:.62);dd.forEach(function(d,j){if(d.getBoundingClientRect().top<l)i=j});pon(i)};
  if(quieto)hasta(dd.length-1);else{addEventListener('scroll',sigue,{passive:true});sigue()}}
/* acordeones: alto animado, uno abierto */
$$('.ac').forEach(function(d){var s=$('summary',d),c=$('.ab',d);s.addEventListener('click',function(e){if(quieto)return;e.preventDefault();var g=$$('.ac',d.parentNode).filter(function(x){return x!==d&&x.open});
  function anima(x,ab){var b=$('.ab',x);if(ab)x.open=true;var h=b.scrollHeight,a=b.animate([{height:ab?'0px':h+'px'},{height:ab?h+'px':'0px'}],{duration:450,easing:'cubic-bezier(.76,0,.24,1)'});if(!ab)a.onfinish=function(){x.open=false}}
  g.forEach(function(x){anima(x,false)});anima(d,!d.open)})});

/* frase del viaje a la medida */
var fr=$('.fra form');if(fr){var ca=$$('input',fr),em=$('em',fr);
  function ancho(i){if(!CSS.supports('field-sizing','content'))i.style.width=Math.max((i.value||i.placeholder).length*.5,4)+'em'}ca.forEach(function(i){ancho(i);i.addEventListener('input',function(){ancho(i);em.textContent=''})});
  fr.addEventListener('submit',function(e){e.preventDefault();var q={};ca.forEach(function(i){q[i.name]=i.value.trim()});if(!q.destino){em.textContent='Escribe a dónde quieres ir.';ca[0].focus();return}
    C.cita('medida',{idea:['ir a '+q.destino,q.fechas&&'salir en '+q.fechas,q.personas&&'somos '+q.personas,q.dinero&&'presupuesto de '+q.dinero+' por persona'].filter(Boolean).join(', ')},$('button',fr))})}
/* contacto */
var co=$('.cont form');if(co)co.addEventListener('submit',function(e){e.preventDefault();C.datos(co)});
})();
