/* Barra de compra en móvil: repite la opción y el precio elegidos arriba. */
(()=>{
const f=document.querySelector('form[data-buy]'),b=document.querySelector('[data-cbar]');if(!f||!b)return;
const s=f.querySelector('[type=submit]'),o=b.querySelector('[data-bo]'),p=b.querySelector('[data-bp]'),g=b.querySelector('button');
const set=()=>{const r=f.querySelector('input:checked');o.textContent=r.dataset.n;p.textContent=f.querySelector('[data-price]').textContent;g.textContent=r.value==='1'?'Suscribirme':'Añadir al carrito'};
f.addEventListener('change',set);addEventListener('pageshow',set);set();
g.addEventListener('click',()=>f.requestSubmit(s));
/* la foto acompaña a la opción: dos botes o uno */
f.addEventListener('change',()=>{const t=document.querySelector(`[data-thumb="${f.querySelector('input:checked').value==='2'?3:0}"]`);t&&t.click()});
/* fuera cuando se ve el botón principal o el pie */
const c=document.querySelector('.hd .cta'),h=document.querySelector('.rx .sub'),seen=new Set(),io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target));b.classList.toggle('off',seen.size>0);if(c)c.style.visibility=seen.has(s)||seen.has(h)?'hidden':'visible'});
io.observe(s);h&&io.observe(h);io.observe(document.querySelector('.ft'));
})();
