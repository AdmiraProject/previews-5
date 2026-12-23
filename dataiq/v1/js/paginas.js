(function(){
var D=document,q=matchMedia('(prefers-reduced-motion:reduce)'),$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
/* cada escena aparece una vez y se detiene fuera de pantalla */
var ob=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('vive',e.isIntersecting);if(e.isIntersecting)e.target.classList.add('vis')})},{threshold:.15});
$$('[data-ve]').forEach(function(x){ob.observe(x)});
function anima(s,on){if(s&&s.pauseAnimations)on&&!q.matches?s.unpauseAnimations():s.pauseAnimations()}
/* tableros con filtro */
$$('[data-tab]').forEach(function(t){var c=t.querySelector('.apl-c'),bs=$$('.sg button',t),vista=false;
 bs.forEach(function(b){b.onclick=function(){bs.forEach(function(o){o.setAttribute('aria-pressed',String(o===b))});var h=c.offsetHeight;c.innerHTML=TABLEROS[t.dataset.tab](b.textContent);c.style.minHeight=Math.max(h,parseFloat(c.style.minHeight)||0)+'px';c.classList.remove('cam');void c.offsetWidth;c.classList.add('cam');anima(c.querySelector('.ru'),vista)}});
 new IntersectionObserver(function(e){vista=e[0].isIntersecting;anima(c.querySelector('.ru'),vista)}).observe(t)});
})();
