// Páginas de solución: escena propia, fotos en capas, galería y acordeón.
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],rm=matchMedia('(prefers-reduced-motion:reduce)'),quieto=()=>rm.matches,tel=matchMedia('(max-width:767px)');
const ve=(el,f,t=.35)=>new IntersectionObserver(x=>x.forEach(y=>f(y.isIntersecting)),{threshold:t}).observe(el);
// fotos en capas: recorrido completo en px a 1440 (escritorio) y a 390 (teléfono)
{const c=$('.coi');if(c){const a=document.body.classList.contains('s-a');
 const K=a?[[[-200,200],[-150,25],[-100,10]],[[-153,153],[-114.7,19.1],[-76.5,57.3]]]:[[[162.1,-162.1],[-81,81],[40.5,-40.5]],[[34,-34],[-34,34],[51,-51]]];
 const fs=$$('figure',c),f=()=>{const r=c.getBoundingClientRect(),v=innerHeight;if(r.bottom<-300||r.top>v+300)return;const p=Math.min(1,Math.max(0,(v-r.top)/(r.height+v))),m=tel.matches,e=m?innerWidth/390:Math.min(innerWidth,parseFloat(getComputedStyle(c).maxWidth)||1600)/1440;fs.forEach((x,i)=>{const[q,w]=K[+m][i];x.style.transform=quieto()?'':`translateY(${((q+(w-q)*p)*e).toFixed(2)}px)`})};
 let r;const g=()=>{cancelAnimationFrame(r);r=requestAnimationFrame(f)};addEventListener('scroll',g,{passive:true});addEventListener('resize',g);f()}}
// texto de entrada: baja despacio mientras pasa la sección (74 px en 1515; teléfono 100 en 1277)
{const t=$('.it');if(t){const f=()=>{if(quieto()){t.style.transform='';return}const m=tel.matches,top=t.parentElement.getBoundingClientRect().top+scrollY+(m?32:72),q=Math.min(1,Math.max(0,(scrollY+innerHeight-top)/(m?1277:1515)));t.style.transform=`translateY(${(q*(m?100:74.2)).toFixed(1)}px)`};let r;const g=()=>{cancelAnimationFrame(r);r=requestAnimationFrame(f)};addEventListener('scroll',g,{passive:true});addEventListener('resize',g);f()}}
// galería: puntos en teléfono
{const g=$('.tk.g');if(g){const fg=$$('figure',g),pu=$$('.pun i');g.addEventListener('scroll',()=>{const x=g.scrollLeft+g.clientWidth*.4;let k=0;fg.forEach((e,i)=>{if(e.offsetLeft-g.offsetLeft<=x)k=i});if(g.scrollLeft+g.clientWidth>g.scrollWidth-4)k=fg.length-1;pu.forEach((p,i)=>p.classList.toggle('on',i===k))},{passive:true});
 g.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();g.scrollBy({left:d*(fg[0].offsetWidth+24),behavior:quieto()?'auto':'smooth'})}}}}
// acordeón solo en teléfono
{const bs=$$('.gr h3 button'),pon=(b,v)=>{b.setAttribute('aria-expanded',v);$('#'+b.getAttribute('aria-controls')).toggleAttribute('data-c',!v)};const aj=()=>bs.forEach(b=>{pon(b,!tel.matches);b.tabIndex=tel.matches?0:-1});aj();tel.addEventListener('change',aj);bs.forEach(b=>b.onclick=()=>tel.matches&&pon(b,b.getAttribute('aria-expanded')!=='true'))}
// escenas
const E=$('[data-escena]');if(!E)return;const dat=(k,v)=>{const e=$(`[data-v="${k}"]`);if(e)e.textContent=v},cota=$('.cota.h span',E);
const auto=(n,pon,ms)=>{const bs=$$('.sel button',E.parentElement);let i=0,t,vis=false,man=false;const ir=k=>{i=k;bs.forEach((b,j)=>b.setAttribute('aria-pressed',j===k));pon(k)};const sig=()=>{clearTimeout(t);if(man||!vis||quieto())return;t=setTimeout(()=>{ir((i+1)%n);sig()},ms)};bs.forEach((b,k)=>b.onclick=()=>{man=true;clearTimeout(t);ir(k)});ve(E,v=>{vis=v;sig()},.5);ir(0)};
const cuenta=(de,a,f)=>{if(quieto()){f(a);return}const t0=performance.now();const p=t=>{const q=Math.min(1,(t-t0)/800),e=1-Math.pow(1-q,4);f(de+(a-de)*e);if(q<1)requestAnimationFrame(p)};requestAnimationFrame(p)};
const S={
 local(){let v=6;auto(3,k=>{const a=6-k;E.dataset.n=2-k;E.style.setProperty('--an',a);dat('mod',5-k);cuenta(v,a,x=>{const s=+x.toFixed(1)+' m';cota.textContent=s;dat('ancho',s)});v=a},2800)},
 fila(){const z=[['Backwall',2,25,'2.5 m'],['Mostrador',27.6,49.3,'2.3 m'],['Barra',52,75,'2.5 m'],['Mesa',78,98.2,'2.1 m']];auto(4,k=>{const[n,a,b,m]=z[k];E.style.setProperty('--a1',a+'%');E.style.setProperty('--b1',b+'%');E.style.setProperty('--mx',`${50-(a+b)/2*3}vw`);cota.textContent=m;dat('pieza',n);dat('ancho',m)},2800)},
 paso(){const r=$('input',E),p=v=>{E.style.setProperty('--x',v+'%');r.value=v};let man=false;r.oninput=()=>{man=true;p(+r.value)};if(quieto()){p(50);return}p(4);let h=false;ve(E,v=>{if(!v||h||man)return;h=true;const t0=performance.now(),d=2200;const f=t=>{if(man)return;const q=Math.min(1,(t-t0)/d),e=q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2;p(+(4+(62-4)*e).toFixed(2));if(q<1)requestAnimationFrame(f)};requestAnimationFrame(f)},.6)},
 edif(){const g=$('.edif',E),m=$('.marco',E);let k0=0;const pon=k=>{k0=k;g.dataset.n=k;const w=g.offsetWidth,h=g.offsetHeight,W=m.clientWidth,H=m.clientHeight,n=[1,2,4][k],f=[1,2,3][k],cw=w/4,ch=h/3,z=Math.min(W/(n*cw),H/(f*ch));const col=[1,1,0][k],fi=[1,1,0][k];const x=(W-n*cw*z)/2-col*cw*z,y=(H-f*ch*z)/2-fi*ch*z;g.style.setProperty('--z',z.toFixed(4));g.style.setProperty('--tx',x.toFixed(1)+'px');g.style.setProperty('--ty',y.toFixed(1)+'px');dat('uni',[1,4,12][k])};auto(3,pon,2800);addEventListener('resize',()=>pon(k0));addEventListener('load',()=>pon(k0))}};
S[E.dataset.escena]();
})();
