(() => {
const $$=(s,r=document)=>[...r.querySelectorAll(s)], quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* escena de la portada: una sola vez, de la solicitud al cierre */
const e=document.querySelector('.esn');
if(e&&!quieto){e.dataset.paso=1;
  const corre=()=>{requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add('lista')));[2,3,4].forEach((n,i)=>setTimeout(()=>e.dataset.paso=n,1900+i*1200))};
  /* si la pestaña se abre en segundo plano, espera a que se vea */
  if(document.hidden)document.addEventListener('visibilitychange',function f(){if(!document.hidden){document.removeEventListener('visibilitychange',f);corre()}});else corre()}
/* dudas */
$$('.dud button').forEach(b=>b.onclick=()=>{const v=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',v);b.closest('li').classList.toggle('ab',v)});
/* video: solo al acercarse */
$$('video[data-src]').forEach(v=>{if(quieto)return;new IntersectionObserver(([x])=>{if(x.isIntersecting){if(!v.src)v.src=v.dataset.src;v.play().catch(()=>{})}else v.pause()},{rootMargin:'300px'}).observe(v)});
/* gracias: nombre en esta visita */
const g=document.getElementById('gr');if(g){let n='';try{n=sessionStorage.getItem('sv-nombre')||''}catch{}if(n)g.textContent=`Gracias, ${n}.`}
})();
