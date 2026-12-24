/* Cabecera, carruseles, pestañas y cambios de foto */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const b=document.body,top=()=>{const h=$('.hero');b.classList.toggle('stuck',scrollY>(h&&!b.classList.contains('in')?h.offsetHeight-20:40))};addEventListener('scroll',top,{passive:true});addEventListener('resize',top);top();
/* grupos: [data-sw] con botones [data-i], textos [data-t] y fotos [data-f] del mismo número */
$$('[data-sw]').forEach(g=>{const B=$$('[data-i]',g),n=new Set(B.map(x=>x.dataset.i)).size;let k=0,tm;
  const go=i=>{k=(i+n)%n;B.forEach(x=>{const on=+x.dataset.i===k;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});$$('[data-t]',g).forEach(x=>{const on=+x.dataset.t===k;x.classList.toggle('on',on);x.inert=!on});$$('[data-f]',g).forEach(x=>x.classList.toggle('on',+x.dataset.f===k))};
  const stop=()=>{clearInterval(tm);g.dataset.stop=1};B.forEach(x=>x.addEventListener('click',()=>{stop();go(+x.dataset.i)}));$$('[data-next]',g).forEach(x=>x.addEventListener('click',()=>{stop();go(k+1)}));go(+(g.dataset.sw||0));
  if(g.hasAttribute('data-auto')&&!reduce&&'IntersectionObserver' in window)new IntersectionObserver(([e])=>{clearInterval(tm);if(e.isIntersecting&&!g.dataset.stop)tm=setInterval(()=>{if(!document.hidden&&!g.matches(':hover,:focus-within'))go(k+1)},2600)},{threshold:.4}).observe(g)});
$$('.ps').forEach(s=>{const t=$('.row',s),d=$('.dots',s),n=t.children.length;if(d){d.innerHTML='<i></i>'.repeat(n)}const D=d?[...d.children]:[];const f=()=>{const w=t.children[1].offsetLeft-t.children[0].offsetLeft,end=t.scrollLeft+t.clientWidth>t.scrollWidth-6,i=end&&t.scrollLeft>6?n-1:Math.round(t.scrollLeft/w);D.forEach((x,j)=>x.classList.toggle('on',i===j));if(t.scrollLeft>12)s.classList.add('mv')};t.addEventListener('scroll',f,{passive:true});f()});
$$('.rl').forEach(s=>{const t=$('.row',s),i=$('.bar i',s),f=()=>{const v=t.clientWidth/t.scrollWidth;i.style.setProperty('--w',v*100+'%');i.style.setProperty('--x',t.scrollLeft/t.clientWidth*100+'%')};t.addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()});
$$('.pd .trk').forEach(t=>t.addEventListener('scroll',()=>$('.pd .pg').style.setProperty('--x',t.scrollLeft/Math.max(1,t.scrollWidth-t.clientWidth)*200+'%'),{passive:true}));
const so=$('[data-sort]');if(so)so.addEventListener('change',()=>{const u=$('.rv ul');[...u.children].sort((a,c)=>so.value==='2'?c.innerText.length-a.innerText.length:(a.dataset.d<c.dataset.d?1:-1)*(so.value==='1'?-1:1)).forEach(x=>u.append(x))});
const mo=$('[data-more]');if(mo)mo.addEventListener('click',()=>{const r=$('.rv');r.classList.add('all');mo.parentElement.hidden=true;const x=r.querySelectorAll('li')[3];x.tabIndex=-1;x.focus({preventScroll:true})});
})();
