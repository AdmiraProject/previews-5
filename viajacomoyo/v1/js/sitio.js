(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const quieto=matchMedia("(prefers-reduced-motion:reduce)").matches,raiz=document.documentElement;

/* cabecera */
const cab=$(".cab");
const fija=cab.classList.contains("fija"),mira=()=>{cab.classList.toggle("baja",fija||scrollY>0);};
addEventListener("scroll",mira,{passive:true});mira();

/* menu */
const menu=$(".menu"),hamb=$(".hamb"),fuera=[cab,$("main"),$(".pie")];
let previo;
const abre=si=>{menu.classList.toggle("abierto",si);raiz.classList.toggle("menu-abierto",si);document.body.classList.toggle("fijo",si);hamb.setAttribute("aria-expanded",si);menu.inert=!si;fuera.forEach(e=>e.inert=si);if(si){previo=document.activeElement;[60,350,800].forEach(t=>setTimeout(()=>menu.classList.contains("abierto")&&!menu.contains(document.activeElement)&&$(".menu-cerrar").focus({preventScroll:true}),t))}else previo?.focus({preventScroll:true})};
hamb.onclick=()=>abre(true);$(".menu-cerrar").onclick=()=>abre(false);
menu.addEventListener("click",e=>{if(e.target===menu||e.target.closest("li a"))abre(false)});
addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.classList.contains("abierto"))abre(false)});

/* aparicion */
if("IntersectionObserver" in window&&!quieto){const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("ya");io.unobserve(e.target)}}),{threshold:.2,rootMargin:"0px 0px -5% 0px"});$$(".mira").forEach(e=>io.observe(e))}else $$(".mira").forEach(e=>e.classList.add("ya"));

/* films: solo si hay movimiento permitido; los de 1080 no se estiran en pantallas mas anchas */
$$("video[data-g]").forEach(film=>{
if(!(film.dataset.max&&innerWidth>+film.dataset.max)&&!(innerWidth<768&&!film.dataset.m)&&!quieto&&!navigator.connection?.saveData){const m=innerWidth<768,f=m?film.dataset.m:film.dataset.x&&innerWidth*Math.min(devicePixelRatio,2)>=3000?film.dataset.x:innerWidth*devicePixelRatio>1300?film.dataset.g:film.dataset.p;film.addEventListener("playing",()=>film.classList.add("lista"),{once:true});new IntersectionObserver(([e])=>{if(e.isIntersecting){if(!film.src)film.src=f;film.play().catch(()=>{})}else film.pause()},{rootMargin:"30% 0px"}).observe(film)}
});

/* carrusel de viajes: sin fin, con arrastre */
const pista=$(".pista");
if(pista){const orig=$$(".viaje",pista),N=orig.length;
let en=N,x=0,mueve=false;
for(const lado of [0,1])for(const s of lado?orig:[...orig].reverse()){const c=s.cloneNode(true);c.removeAttribute("id");c.setAttribute("aria-hidden","true");c.inert=true;c.dataset.copia="";lado?pista.append(c):pista.prepend(c)}
const todos=$$(".viaje",pista),paso=()=>todos[1].offsetLeft-todos[0].offsetLeft,centro=i=>innerWidth/2-paso()*i-todos[0].offsetWidth/2;
const ancho=()=>raiz.clientWidth;
const pon=(i,anima=true)=>{en=i;x=ancho()/2-paso()*i-todos[0].offsetWidth/2;pista.style.transition=anima&&!quieto?"transform .8s ease":"none";pista.style.transform=`translate3d(${x}px,0,0)`;todos.forEach((t,k)=>{const cerca=Math.abs(k-i)*paso()<ancho()/2;t.inert=!cerca;t.setAttribute("aria-hidden",!cerca)})};
const vuelve=()=>{if(en<N||en>=2*N){const foco=pista.contains(document.activeElement);pon((en%N)+N,false);if(foco)(todos[en].querySelector("button,a[href]:not([tabindex])")||$("[data-carr=sig]")).focus({preventScroll:true})}};
pista.addEventListener("transitionend",e=>e.target===pista&&vuelve());
const anda=d=>{vuelve();pista.offsetWidth;pon(en+d);if(quieto)vuelve();avisa()};
/* avanza solo cada 3 s mientras se ve; se detiene al tocarlo, con el cursor encima o con el teclado */
const zona=pista.closest("section");let solo=!quieto,vista=false,encima=false;
const pide=new IntersectionObserver(([e])=>{if(e.isIntersecting){pide.disconnect();$$("img",pista).forEach(i=>i.loading="eager")}},{rootMargin:"40% 0px"});pide.observe(pista.parentElement);
new IntersectionObserver(([e])=>vista=e.intersectionRatio>=.5,{threshold:[0,.5,.6]}).observe(pista.parentElement);
zona.addEventListener("pointerenter",()=>encima=true);zona.addEventListener("pointerleave",()=>encima=false);
for(const t of ["pointerdown","focusin","keydown"])zona.addEventListener(t,()=>solo=false);
let cuenta0=performance.now();setInterval(()=>{if(!solo||!vista||encima||document.hidden||$("dialog[open]")||menu.classList.contains("abierto")){cuenta0=performance.now();return}if(performance.now()-cuenta0>=3000){vuelve();pista.offsetWidth;pon(en+1);cuenta0=performance.now()+800}},50);
const voz=$("#viaje-aviso"),avisa=()=>voz.textContent=todos[en].querySelector("h3").textContent;
$("[data-carr=ant]").onclick=()=>anda(-1);$("[data-carr=sig]").onclick=()=>anda(1);
pista.addEventListener("pointerdown",e=>{if(e.button)return;vuelve();const x0=e.clientX,t0=performance.now(),b=x;let d=0,on=false;
 const mv=v=>{d=v.clientX-x0;if(!on&&Math.abs(d)>6){on=true;pista.classList.add("toma");pista.setPointerCapture(e.pointerId)}if(on){pista.style.transition="none";pista.style.transform=`translate3d(${b+d}px,0,0)`}};
 const fin=()=>{pista.removeEventListener("pointermove",mv);pista.removeEventListener("pointerup",fin);pista.removeEventListener("pointercancel",fin);pista.classList.remove("toma");if(!on)return;mueve=true;setTimeout(()=>mueve=false,50);const r=Math.abs(d)/paso(),rap=performance.now()-t0<300;pon(en-Math.sign(d)*(rap?Math.max(1,Math.round(r)):Math.round(r)));avisa()};
 pista.addEventListener("pointermove",mv);pista.addEventListener("pointerup",fin);pista.addEventListener("pointercancel",fin)});
pista.addEventListener("click",e=>{if(mueve){e.preventDefault();e.stopPropagation()}},true);
pista.addEventListener("dragstart",e=>e.preventDefault());
addEventListener("resize",()=>pon(en,false));pon(N,false);
}

/* la ruta: siete lugares en el orden del viaje */
const ruta=$(".ruta");
if(ruta&&!quieto){
 ruta.classList.add("viva");
 const abreE=$(".ruta-abre"),cierra=$(".ruta-cierra"),vent=$(".ventana"),L=$$(".lugar"),linea=$(".ruta-linea"),pinta=$("i",linea),punto=$("b",linea),bot=$$("button",linea),n=L.length;
 const A=.9,P=.88,F=.34,total=()=>ruta.offsetHeight-innerHeight; /* A abre, P por lugar, F cruce, en pantallas */
 const unidades=A+P*n+.9;
 let meta=0,p=-1,corre=false,t=0;
 const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),suave=v=>v*v*(3-2*v);
 const dibuja=()=>{
  const u=p*unidades,o=suave(lim((u-.24)/(A-.24))),fin=A+P*n,c=suave(lim((u-fin)/.55));
  const cierre=.5*(1-o)+.5*c;
  vent.style.clipPath=`inset(${cierre*100}% 0)`;
  vent.style.visibility=cierre>.4999?"hidden":"visible";
  abreE.style.opacity=1-lim((u-.06)/.2);abreE.style.visibility=u>.27?"hidden":"visible";
  const cv=lim((u-fin-.42)/.3);cierra.style.opacity=cv;cierra.style.visibility=cv>0?"visible":"hidden";cierra.inert=cv<.5;
  const q=(u-A)/P;
  L.forEach((e,i)=>{const ini=i-F/2/P*2,op=i===0?1:lim((q-ini)/(F/P)),sig=i<n-1?lim((q-(i+1-F/P))/(F/P)):0,ve=op>0&&sig<1;
   e.style.visibility=ve?"visible":"hidden";if(!ve)return;
   e.style.opacity=op;e.style.zIndex=i;
   $(".lugar-foto",e).style.transform=`scale(${1.02+.1*lim((q-i+1)/2.2)})`;
   const tx=i===0?lim((u-A*.72)/.2):lim((op-.55)/.45);const sal=i<n-1?1-lim(sig/.45):1-lim((u-fin)/.2);
   const T=$(".lugar-txt",e);T.style.opacity=Math.min(tx,sal);T.style.transform=`translateY(${(1-suave(tx))*28}px)`});
  const r=lim((q-.35)/(n-1)),lv=lim((u-A*.72)/.2)*(1-lim((u-fin)/.2));
  pinta.style.transform=`scaleX(${r})`;punto.style.left=r*100+"%";linea.style.opacity=lv;linea.style.visibility=lv>.02?"visible":"hidden";
  const act=lim(Math.round(q-.2),0,n-1);bot.forEach((b,i)=>i===act?b.setAttribute("aria-current","step"):b.removeAttribute("aria-current"));
 };
 const cuadro=ts=>{const dt=Math.min(60,ts-t||16);t=ts;p+=(meta-p)*(1-Math.exp(-dt/110));if(Math.abs(meta-p)<.00004){p=meta;corre=false}dibuja();if(corre)requestAnimationFrame(cuadro)};
 const lee=()=>{meta=lim((scrollY-ruta.offsetTop)/total());if(p<0||Math.abs(meta-p)>.6)p=meta,dibuja();if(meta!==p&&!corre){corre=true;t=performance.now();requestAnimationFrame(cuadro)}};
 addEventListener("scroll",lee,{passive:true});addEventListener("resize",()=>{lee();dibuja()});lee();
 bot.forEach((b,i)=>b.onclick=()=>scrollTo({top:ruta.offsetTop+total()*(A+P*(i+.38))/unidades,behavior:"smooth"}));
 /* las fotos entran antes de que hagan falta */
 new IntersectionObserver((l,o)=>{if(l[0].isIntersecting){$$("img",ruta).forEach(i=>i.loading="eager");o.disconnect()}},{rootMargin:"200% 0px"}).observe(ruta);
}

/* opiniones */
const voces=$$(".voz"),cuenta=$("#voz-cuenta");let v=0;
if(voces.length){
const dice=i=>{v=(i+voces.length)%voces.length;voces.forEach((e,k)=>{e.classList.toggle("ve",k===v);e.setAttribute("aria-hidden",k!==v)});cuenta.textContent=`${v+1} de ${voces.length}`};
dice(0);$("[data-voz=ant]").onclick=()=>dice(v-1);$("[data-voz=sig]").onclick=()=>dice(v+1);
let vx=null,vy=0;const caja=$(".voces");caja.style.touchAction="pan-y";caja.addEventListener("pointerdown",e=>{vx=e.clientX;vy=e.clientY});addEventListener("pointerup",e=>{if(vx===null)return;const d=e.clientX-vx,h=e.clientY-vy;vx=null;if(Math.abs(d)>45&&Math.abs(d)>Math.abs(h)*1.4)dice(v+(d<0?1:-1))});addEventListener("pointercancel",()=>vx=null);}
})();
