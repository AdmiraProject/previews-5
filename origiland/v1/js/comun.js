// Riel, entradas, menús y barra de formulario: igual en todas las páginas.
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
const Z=['Miguel Hidalgo','Cuauhtémoc','Benito Juárez','Venustiano Carranza','Gustavo A. Madero','Azcapotzalco'];
const LL=[[19.4281,99.2046],[19.4314,99.1491],[19.3806,99.1611],[19.4305,99.0931],[19.5041,99.1159],[19.4853,99.1821]];
/* Riel: el mapa acompaña la lectura */
const esc=['3 km','2 km','1 km','500 m','200 m','100 m'];let marco=0;function riel(){marco=0;const h=document.documentElement.scrollHeight-innerHeight,k=Math.max(0,Math.min(.9999,h?scrollY/h:0))*5,i=Math.floor(k),f=k-i;const a=LL[i],b=LL[i+1];const v=j=>(a[j]+(b[j]-a[j])*f).toFixed(4);$('#r-n').textContent=Z[Math.round(k)];$('#r-lat').textContent=v(0)+'° N';$('#r-lon').textContent=v(1)+'° O';$('#r-e').textContent=esc[Math.round(k)];$('#r-b').style.width=[50,42,48,40,50,44][Math.round(k)]+'px';$('#wa').classList.toggle('oculto',scrollY<innerHeight*.6)}
addEventListener('scroll',()=>{marco=marco||requestAnimationFrame(riel)},{passive:true});riel();
/* Entradas */
const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ve');ob.unobserve(e.target)}}),{threshold:.18});$$('.sube,#casos,#calle').forEach(e=>ob.observe(e));
/* Menús */
$$('.item>button').forEach(b=>b.onclick=()=>{const p=b.parentNode,a=p.classList.toggle('abre');b.setAttribute('aria-expanded',a)});
addEventListener('keydown',e=>{const m=$('.hamb');if(e.key==='Escape'&&m&&m.open){m.open=false;m.querySelector('summary').focus()}if(e.key==='Escape')$$('.item.abre').forEach(i=>{i.classList.remove('abre');i.children[1].setAttribute('aria-expanded',false)})});
addEventListener('click',e=>$$('.item.abre').forEach(i=>{if(!i.contains(e.target)){i.classList.remove('abre');i.children[1].setAttribute('aria-expanded',false)}}));
$$('.hoja-m a,.hoja-m button').forEach(a=>a.addEventListener('click',()=>$('.hamb').open=false));
/* Barra: abre la ventana con lo elegido */
$('#busca')&&$('#busca').addEventListener('submit',e=>{e.preventDefault();Ventana.abre({zona:$('#b-z').value,m2:$('#b-m').value,rel:$('#b-r').value},e.submitter)});
})();
