/* Carrito, menú y controles. Sin dependencias. */
(()=>{
const P=window.LEHMAN_P, KEY='lehman-'+(document.documentElement.dataset.v||'v'), SHOP='https://lehmanskincare.com';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const eur=n=>n.toFixed(2).replace('.',',')+' €';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let cart=[];try{cart=(JSON.parse(localStorage.getItem(KEY))||[]).filter(l=>P[l.id]&&!l.sub)}catch{}
const price=l=>P[l.id].price;
const count=()=>cart.reduce((a,l)=>a+l.q,0), total=()=>cart.reduce((a,l)=>a+l.q*price(l),0);
const checkout=()=>{if(!cart.length)return '#';const m={};cart.forEach(l=>m[P[l.id].v]=(m[P[l.id].v]||0)+l.q);return SHOP+'/cart/'+Object.entries(m).map(([v,q])=>v+':'+q).join(',')+'?storefront=true'};
const base=document.documentElement.dataset.base||'';
function draw(){
  $$('[data-count]').forEach(e=>{const n=count();e.textContent=n;e.hidden=!n});
  const box=$('[data-lines]');if(!box)return;
  box.innerHTML=cart.length?cart.map((l,i)=>`<li class="cl"><img src="${base}img/${P[l.id].img}" alt="" width="88" height="96"><div class="cl-b"><p class="cl-t">${P[l.id].n}</p><p class="cl-m">${P[l.id].size}</p><div class="cl-q"><button type="button" data-q="${i},-1" aria-label="Quitar uno">−</button><span aria-live="polite">${l.q}</span><button type="button" data-q="${i},1" aria-label="Añadir uno">+</button></div></div><p class="cl-p">${eur(l.q*price(l))}</p></li>`).join(''):'';
  const c=$('.cart');c.classList.toggle('is-empty',!cart.length);
  $('[data-total]').textContent=eur(total());
  const left=45-total();$('[data-ship]').textContent=left>0?`Envío a la Península 3,95 €. Gratis si añades ${eur(left)} más.`:'Envío gratis a la Península.';
  
  const a=$('[data-checkout]');a.href=checkout();
}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(cart))}catch{}draw()};
function add(id,sub,q=1){const l=cart.find(l=>l.id===id&&!!l.sub===!!sub);l?l.q+=q:cart.push({id,sub:!!sub,q});save();open('cart')}
let last=null;
function open(n){const d=document.getElementById(n);if(!d)return;last=last||document.activeElement;$$('.drawer.is-open').forEach(x=>x!==d&&close(x,1));d.hidden=false;d.getBoundingClientRect();d.classList.add('is-open');document.documentElement.classList.add('locked');const f=$('[data-close],input',d);setTimeout(()=>f&&f.focus({preventScroll:true}),30)}
function close(d,keep){d.classList.remove('is-open');setTimeout(()=>{if(!d.classList.contains('is-open'))d.hidden=true},reduce?0:300);if(!keep){document.documentElement.classList.remove('locked');last&&last.focus&&last.focus({preventScroll:true});last=null}}
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-add],[data-open],[data-close],[data-q],[data-tab],[data-thumb],[data-plan],[data-pack],[data-go],[data-pause],[data-ann]');if(!t)return;const d=t.dataset;
  if('add' in d){e.preventDefault();const [id,sub,q]=d.add.split(':');sub==='1'?location.assign(SHOP+'/products/'+P[id].h):add(id,false,+(q||1))}
  else if('open' in d){e.preventDefault();open(d.open)}
  else if('close' in d){if(t.tagName!=='A')e.preventDefault();const w=t.closest('.drawer');w&&close(w)}
  else if('q' in d){const [i,n]=d.q.split(',').map(Number);cart[i].q+=n;if(cart[i].q<1)cart.splice(i,1);save()}
  else if('tab' in d){const g=t.closest('[data-tabs]');$$('[data-tab]',g).forEach(b=>{const on=b===t;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});$$('[data-panel]',g).forEach(p=>p.hidden=p.dataset.panel!==d.tab)}
  else if('thumb' in d){const g=t.closest('[data-gallery]'),i=+d.thumb;const tr=$('[data-track]',g);tr.scrollTo({left:tr.children[i].offsetLeft-tr.children[0].offsetLeft,behavior:reduce?'auto':'smooth'});$$('[data-thumb]',g).forEach(b=>b.classList.toggle('on',b===t))}
  else if('go' in d){const tr=$('[data-slider]',t.closest('[data-sl]'));tr.scrollBy({left:+d.go*(tr.children[0].offsetWidth+24),behavior:reduce?'auto':'smooth'})}
  else if('pause' in d){const x=document.querySelector(d.pause);const p=x.classList.toggle('paused');t.setAttribute('aria-label',p?'Reanudar':'Pausar');t.classList.toggle('is-paused',p)}
  else if('ann' in d){ann(+d.ann)}
});
document.addEventListener('keydown',e=>{const d=$('.drawer.is-open');
  if(e.key==='Escape'&&d)close(d);
  if(e.key==='Tab'&&d){const f=$$('a[href],button,input,select',d).filter(x=>x.offsetParent);if(!f.length)return;if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus()}}
  if(/Arrow(Left|Right)/.test(e.key)&&e.target.matches&&e.target.matches('[data-tab]')){const l=$$('[data-tab]',e.target.closest('[data-tabs]'));const n=l[(l.indexOf(e.target)+(e.key==='ArrowRight'?1:-1)+l.length)%l.length];n.click();n.focus()}});
/* caja de compra: unidad o suscripción, 1 o 2 botes */
$$('[data-buy]').forEach(f=>{
  const id0=f.dataset.buy, id2=f.dataset.buy2, sel=$('[data-packsel]',f), q=$('[data-qty]',f);
  const upd=()=>{const two=sel?sel.value==='2':!!id2&&f.querySelector('[name^=plan]:checked')?.value==='2',id=two?id2:id0,sub=!two&&f.querySelector('[name^=plan]:checked')?.value==='1',n=sub||!q?1:+q.value;if(q){$$('[data-step]',f).forEach(b=>b.disabled=sub);if(sub){q.value=1;const o=$('[data-qshow]',f);if(o)o.textContent=1}}
    $$('[data-opt]',f).forEach(o=>{const on=o.querySelector('input').checked;o.classList.toggle('on',on)});
    $$('[data-once]',f).forEach(e=>e.textContent=eur(P[id].price));$$('[data-subopt]',f).forEach(e=>e.hidden=!!two);
    if(two&&sel){const r=f.querySelector('[name^=plan][value="0"]');if(r&&!r.checked){r.checked=true;return upd()}}
    $$('[data-price]',f).forEach(e=>e.textContent=eur(n*(sub?P[id].sub:P[id].price)));$$('[data-lb]',f).forEach(e=>{e._l=e._l||e.textContent;e.textContent=sub?'Suscribirme':e._l});f._s=[id,sub,n];const sh=document.querySelector('[data-shp]');if(sh){const t=n*(sub?P[id].sub:P[id].price);sh.textContent=sub?'El envío se calcula al finalizar la compra.':t>=45?'Envío gratis a la Península.':'Con envío a la Península, '+eur(t+3.95)+'. Gratis desde 45 €.'}const bb=document.querySelector('[data-blb]');if(bb){bb.textContent=sub?'Suscribirme':id==='duplo'?'Añadir dos botes':'Añadir la crema';document.querySelector('[data-bpr]').textContent=eur(n*(sub?P[id].sub:P[id].price))}};
  f.addEventListener('change',upd);f.addEventListener('submit',e=>{e.preventDefault();const [id,sub]=f._s;sub?location.assign(SHOP+'/products/'+P[id].h):add(...f._s)});
  $$('[data-step]',f).forEach(b=>b.addEventListener('click',()=>{q.value=Math.max(1,Math.min(9,+q.value+ +b.dataset.step));const o=$('[data-qshow]',f);if(o)o.textContent=q.value;upd()}));upd()});
/* galería: marca la miniatura visible */
$$('[data-track]').forEach(t=>{let r;t.addEventListener('scroll',()=>{cancelAnimationFrame(r);r=requestAnimationFrame(()=>{const w=t.children[0].offsetWidth,i=Math.round(t.scrollLeft/w);$$('[data-thumb]',t.closest('[data-gallery]')).forEach((b,j)=>b.classList.toggle('on',i===j))})},{passive:true})});
/* flechas de carrusel */
$$('[data-sl]').forEach(s=>{const t=$('[data-slider]',s),a=$('[data-go="-1"]',s),b=$('[data-go="1"]',s);if(!a)return;const f=()=>{a.disabled=t.scrollLeft<4;b.disabled=t.scrollLeft+t.clientWidth>t.scrollWidth-4};t.addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()});
/* mensajes de la barra */
const an=$$('[data-msg]');let ai=0,at;const ann=d=>{if(an.length<2)return;an[ai].classList.remove('on');ai=(ai+d+an.length)%an.length;an[ai].classList.add('on')};
if(an.length>1&&!reduce)at=setInterval(()=>{if(!$('.ann').classList.contains('paused')&&!document.hidden)ann(1)},5000);
/* buscador */
const si=$('[data-search]');if(si){const go=()=>{const n=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();const q=n(si.value.trim());let k=0;$$('[data-find]').forEach(e=>{const ok=!q||n(e.dataset.find).includes(q);e.hidden=!ok;k+=ok});$('[data-none]').hidden=k>0};si.addEventListener('input',go)}
/* aparición al hacer scroll (solo donde se pide) */
const rv=$$('[data-rv]');if(rv.length&&!reduce&&'IntersectionObserver' in window){document.documentElement.classList.add('rv');const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});rv.forEach(e=>io.observe(e))}
$$('video[data-auto]').forEach(v=>{if(!reduce)v.play().catch(()=>{})});
addEventListener('pageshow',draw);draw();window.LEHMAN={add,open,get cart(){return cart},checkout};
})();

/* opiniones que rotan, línea de avance de los carruseles y barra de compra fija */
(()=>{const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const q=$$('[data-quote]');if(q.length){let i=0,t;const b=$$('[data-qgo]');const go=n=>{q[i].classList.remove('on');b[i].setAttribute('aria-pressed','false');i=n%q.length;q[i].classList.add('on');b[i].setAttribute('aria-pressed','true')};b.forEach((x,n)=>x.addEventListener('click',()=>{clearInterval(t);go(n)}));if(!matchMedia('(prefers-reduced-motion: reduce)').matches)t=setInterval(()=>document.hidden||go(i+1),6000);q[0].parentElement.addEventListener('focusin',()=>clearInterval(t))}
$$('[data-sl]').forEach(s=>{const t=s.querySelector('[data-slider]'),l=s.querySelector('[data-line]');if(!l)return;const f=()=>{const r=t.clientWidth/t.scrollWidth;l.hidden=r>.995;l.firstElementChild.style.width=r*100+'%';l.firstElementChild.style.transform='translateX('+(t.scrollLeft/t.clientWidth*100)+'%)'};t.addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()});
const bar=document.querySelector('.bar'),mk=document.querySelector('.buy .cta');if(bar&&mk){const v={m:1,f:0},ft=document.querySelector('.ft'),o=new IntersectionObserver(e=>{e.forEach(x=>v[x.target===ft?'f':'m']=x.isIntersecting);bar.classList.toggle('on',!v.m&&!v.f)});o.observe(mk);if(ft)o.observe(ft)}
})();

document.querySelector('[data-bar]')?.addEventListener('click',()=>document.querySelector('[data-buy]').requestSubmit());
