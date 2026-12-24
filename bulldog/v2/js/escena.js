/* portada: el plano se dibuja, los muebles se levantan y la camara se asienta */
window.lienzo=function(v,alVer){ /* pinta la pelicula en un canvas: mismo color que las fotos en todos los navegadores */
var c=document.createElement('canvas'),x=c.getContext('2d');c.className='pel';c.setAttribute('aria-hidden','true');v.after(c);v.classList.add('fuente');
function pinta(){if(v.readyState<2||!v.videoWidth)return;if(c.width!==v.videoWidth){c.width=v.videoWidth;c.height=v.videoHeight}x.drawImage(v,0,0);alVer&&alVer()}
v.addEventListener('loadeddata',pinta);v.addEventListener('seeked',pinta);c.pinta=pinta;return c};
(function(){
var u=document.querySelector('.uno');if(!u)return;var v=u.querySelector('.escena video'),fin=false,c=u.classList,L=lienzo(v);
function acaba(){if(fin)return;L.pinta();fin=true;c.add('lista');c.remove('dibuja');setTimeout(function(){v.removeAttribute('src');v.load&&v.load()},600)}
u.acaba=acaba;
if(matchMedia('(prefers-reduced-motion:reduce)').matches||scrollY>innerHeight*.8){acaba();return}
var q=matchMedia('(max-width:899px)').matches?'m':matchMedia('(min-width:1800px) and (min-aspect-ratio:31/10)').matches?'w':'d';
c.add('dibuja');var plazo=setTimeout(acaba,2500);
v.addEventListener('playing',function(){clearTimeout(plazo);c.add('corre-p');(function sigue(){if(fin)return;L.pinta();requestAnimationFrame(sigue)})();plazo=setTimeout(acaba,7000)},{once:true});
v.addEventListener('ended',acaba);v.addEventListener('error',acaba);v.muted=true;v.preload='auto';v.src='video/portada-'+q+'.mp4';
var p=v.play();if(p&&p.catch)p.catch(acaba);
})();
