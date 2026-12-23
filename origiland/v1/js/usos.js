// Páginas de uso: dibujos del predio y la escena de portada.
(function(){
const calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('[data-predio]').forEach(s=>{Predio.dibuja(s,{m2:600,niv:+s.dataset.predio});const c=s.querySelector('.p-casa');c&&c.remove();const k=s.dataset.capa,q=x=>s.querySelectorAll(x).forEach(e=>e.remove());if(k){if(k!=='niv')q('.p-niv');if(k==='lote'||k==='libre')q('.p-des');if(k==='lote'||k==='des')q('.p-libre')}});
const e=document.getElementById('escena');if(!e)return;const modo=document.getElementById('modo'),otra=document.getElementById('otra-u');
const marca=m=>modo&&[...modo.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));
let rel=0;const vuelta=()=>{clearTimeout(rel);marca('hoy');rel=setTimeout(marca,1900,'cabe')};
function corre(){calma||vuelta();e.classList.remove('corre','espera','hoy');if(calma)return;void e.offsetWidth;e.classList.add('corre')}
otra.onclick=corre;
if(modo)modo.onclick=x=>{const b=x.target.closest('button');if(!b)return;clearTimeout(rel);e.classList.remove('corre','espera');marca(b.dataset.m);e.classList.toggle('hoy',b.dataset.m==='hoy')};
if(!calma)marca('hoy'),new IntersectionObserver((s,o)=>{if(s[0].isIntersecting){o.disconnect();setTimeout(()=>{if(e.classList.contains('espera')){e.classList.remove('espera');vuelta()}},350)}},{threshold:.35}).observe(e.querySelector('.lienzo'));
})();
