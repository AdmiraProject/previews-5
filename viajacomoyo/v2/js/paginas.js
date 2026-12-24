(()=>{'use strict';const{$,$$,abrir,valida}=window.VC;
/* reja: dos alturas de tarjeta, cada una a la columna más corta */
const mamp=$('.mamp');
if(mamp){const T=$$('.tj',mamp);
 const acomoda=()=>{const W=mamp.clientWidth,n=innerWidth<768?2:W<1100?3:4,g=innerWidth<768?4:12,w=(W-g*(n-1))/n,h=Array(n).fill(0);
  T.forEach(t=>{if(t.classList.contains('fuera'))return;const a=t.classList.contains('ov')?(n===2?253:w<260?304:283):n===2?340:376;const c=h.indexOf(Math.min(...h));t.style.cssText=`width:${w}px;height:${a}px;--x:${(c*(w+g)).toFixed(2)}px;--y:${h[c]}px;--i:${T.indexOf(t)}`;h[c]+=a+g});
  mamp.style.height=Math.max(0,Math.max(...h)-g)+'px'};
 mamp.classList.add('js1');acomoda();requestAnimationFrame(()=>requestAnimationFrame(()=>mamp.classList.add('listo')));
 let an=innerWidth;addEventListener('resize',()=>{if(innerWidth===an)return;an=innerWidth;mamp.classList.remove('listo');acomoda();void mamp.offsetWidth;requestAnimationFrame(()=>mamp.classList.add('listo'))});

 const caj=$('.cajon');
 if(caj){const F={destino:'',mes:'',presupuesto:'',duracion:''},V=T.filter(t=>!('fijo'in t.dataset)),vac=$('.vacio');
  const valen={};$$('.cajon [data-g]').forEach(b=>(valen[b.dataset.g]??=[]).push(b.dataset.o));
  const u=new URLSearchParams(location.search);for(const k in F)if(valen[k].includes(u.get(k)))F[k]=u.get(k);
  const pinta=ini=>{let n=0;V.forEach(t=>{const si=Object.entries(F).every(([k,v])=>!v||t.dataset[k].split(' ').includes(v));t.classList.toggle('fuera',!si);t.tabIndex=si?0:-1;n+=si});
   T.filter(t=>'fijo'in t.dataset).forEach(t=>t.classList.toggle('fuera',!n));vac.hidden=!!n;acomoda();
   $$('[data-g]').forEach(b=>b.setAttribute('aria-pressed',F[b.dataset.g]===b.dataset.o));const q=Object.values(F).filter(Boolean).length,tx=n===1?'1 viaje':n+' viajes';
   $$('.nf').forEach(x=>x.textContent=`(${q})`);$$('.barra .cuenta').forEach(x=>x.textContent=tx);$('.cajon .cuenta').textContent=n?'Ver '+tx:'Sin viajes';
   if(!ini){$('#aviso').textContent=tx;const p=new URLSearchParams;for(const k in F)if(F[k])p.set(k,F[k]);history.replaceState(null,'',location.pathname+(p.size?'?'+p:''))}};
  document.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b){F[b.dataset.g]=F[b.dataset.g]===b.dataset.o?'':b.dataset.o;pinta();const r=$('.reja').getBoundingClientRect().top;if(b.closest('.barra')&&r<0)$('.reja').scrollIntoView()}
   if(e.target.closest('[data-limpia]')){for(const k in F)F[k]='';pinta()}
   if(e.target.closest('[data-cajon]')){caj.showModal();document.documentElement.style.overflow='hidden'}
   if(e.target.closest('[data-cierra]')||e.target===caj)caj.close()});
  caj.addEventListener('close',()=>document.documentElement.style.overflow='');pinta(true);
  const bar=$('.barra'),reja=$('.reja');const ve=()=>{const r=reja.getBoundingClientRect(),s=r.top<(innerWidth<1024?123:150)&&r.bottom>260;bar.classList.toggle('si',s);bar.inert=!s};addEventListener('scroll',ve,{passive:true});ve()}}

/* mapa: el día abierto marca sus ciudades */
const mp=$('.mapa');if(mp){const G=$$('[data-c]',mp),D=$$('.dias2 details'),p=()=>G.forEach(g=>g.classList.toggle('act',D.some(d=>d.open&&d.textContent.includes(g.dataset.c))));D.forEach(d=>d.addEventListener('toggle',p));p()}

/* a la medida */
const fm=$('#medida');if(fm)fm.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(['destino','fechas','personas','presupuesto'].map(k=>[k,fm[k].value.trim()]));if(!d.destino){$('.err',fm).textContent='Escribe a dónde quieres ir.';fm.destino.setAttribute('aria-invalid','true');return fm.destino.focus()}$('.err',fm).textContent='';fm.destino.removeAttribute('aria-invalid');abrir('medida',{plan:d},fm.querySelector('[type=submit]'))};
/* contacto: con los datos listos abre el calendario */
const fc=$('#contacto');if(fc)fc.onsubmit=e=>{e.preventDefault();const d=valida(fc,'c-');if(d)abrir('',{...d,paso:2},fc.querySelector('[type=submit]'))};
const wa=$('#wa');if(wa)wa.href='https://wa.me/'+window.CONFIG.WHATSAPP_VIAJES;
})();
