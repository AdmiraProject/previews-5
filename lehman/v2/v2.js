/* Portada giratoria, cabecera y vídeos */
(()=>{
const $$=(s,r=document)=>[...r.querySelectorAll(s)],reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hd=document.querySelector('.hd');const st=()=>hd.classList.toggle('stuck',scrollY>46);addEventListener('scroll',st,{passive:true});st();
$$('.hc').forEach(h=>{
  const t=h.querySelector('.hc-t'),o=[...t.children],n=o.length,c=2;let i=n+c,tm;
  const cl=x=>{const k=x.cloneNode(true);k.setAttribute('aria-hidden','true');k.classList.remove('on');k.querySelectorAll('a').forEach(a=>a.tabIndex=-1);k.querySelectorAll('h1').forEach(a=>{const p=document.createElement('p');p.className=a.className;p.textContent=a.textContent;a.replaceWith(p)});k.querySelectorAll('img').forEach(m=>m.loading='eager');return k};
  t.prepend(...o.map(cl));t.append(...o.map(cl));t.style.justifyContent='flex-start';const all=[...t.children];
  const put=()=>{t.style.transform=`translate3d(calc(50vw - ${i+.5} * var(--hw)),0,0)`;all.forEach((x,j)=>{x.classList.toggle('on',j%n===i%n);x.inert=j!==i})};
  const go=d=>{h.classList.add('go');i+=d;put()};
  t.addEventListener('transitionend',e=>{if(e.target!==t)return;if(i<n||i>=2*n){h.classList.remove('go');i=n+((i%n)+n)%n;put();t.getBoundingClientRect()}});
  h.querySelectorAll('[data-hero]').forEach(b=>b.addEventListener('click',()=>{stop();if(i>0&&i<all.length-1)go(+b.dataset.hero)}));
  const stop=()=>{clearInterval(tm);tm=0};if(!reduce)tm=setInterval(()=>{if(!document.hidden&&!h.matches(':hover,:focus-within'))go(1)},5000);
  let x0=null;h.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});h.addEventListener('touchend',e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(d)>40){stop();go(d<0?1:-1)}},{passive:true});
  put();
});
$$('[data-video]').forEach(b=>{const v=b.parentElement.querySelector('video');const f=()=>{const p=v.paused;b.classList.toggle('is-paused',p);b.setAttribute('aria-label',p?'Reproducir vídeo':'Pausar vídeo')};b.addEventListener('click',()=>{v.dataset.m=1;v.paused?v.play():v.pause()});v.addEventListener('play',f);v.addEventListener('pause',f);
  if(!reduce&&'IntersectionObserver' in window)new IntersectionObserver(([e])=>{if(v.dataset.m)return;e.isIntersecting?v.play().catch(()=>{}):v.pause()},{threshold:.2}).observe(v);f()});
/* barra de compra: se esconde cuando el botón de la ficha está a la vista */
const bb=document.querySelector('[data-mbar]'),bs=document.querySelector('.pdi [type=submit]');if(bb&&bs&&'IntersectionObserver' in window)new IntersectionObserver(([e])=>bb.classList.toggle('off',e.isIntersecting)).observe(bs);
})();
