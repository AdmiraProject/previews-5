/* del plano a la tienda: el scroll baja la camara y las ciudades reacomodan el mismo mobiliario */
(function(){
var z=document.querySelector('.tres'),R=window.ZAMBULLIDA;if(!z||!R)return;
var quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,v=z.querySelector('video'),bs=[].slice.call(z.querySelectorAll('.ciudades button')),qs=[].slice.call(z.querySelectorAll('.z-q')),ciu=0;
function marca(n){ciu=n;bs.forEach(function(b,i){b.setAttribute('aria-pressed',i==n)});qs.forEach(function(q,i){q.classList.toggle('va',i==n)})}
if(quieto){bs.forEach(function(b,i){b.addEventListener('click',function(){marca(i)})});return}
lienzo(v);z.classList.add('viva','lejos');
var cual=innerWidth<900?'m':innerWidth/innerHeight>2.6?'w':'d',N=R[cual][0],M=R[cual][1],F=R.fps,listo=false,pide=false,act=0,meta=0,vivo=false,viaje=null,solo=true,reloj=0;
var fin=function(c){return c?N-1+c*M:N-1};
function trae(){if(pide)return;pide=true;qs.forEach(function(q){q.querySelector('img').loading='eager'});
 fetch('video/z-'+cual+'.mp4').then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){v.src=URL.createObjectURL(b);v.addEventListener('loadeddata',function(){listo=true;act=-1;alScroll();anda()},{once:true});v.load()}).catch(function(){z.classList.remove('viva','lejos','corre')})}
function pinta(f){if(v.seeking)return false;var t=(Math.max(0,Math.min(N-1+3*M,f))+.5)/F;if(Math.abs(v.currentTime-t)>.4/F)v.currentTime=t;return true}
function avance(){var b=z.getBoundingClientRect(),vh=innerHeight,a=vh*.62,e=Math.min(0,vh-b.height);return Math.max(0,Math.min(1,(a-b.top)/(a-e-8)))}
function alScroll(){var p=avance();meta=Math.max(0,p-.3)/.7*(N-1);/* primero se lee el titular sobre el plano */z.style.setProperty('--d',p.toFixed(4));z.classList.toggle('dentro',p>.93);
 if(!pide&&z.getBoundingClientRect().top<innerHeight*2.2)trae();
 if(p<.97&&(ciu||viaje)){viaje=null;marca(0);act=meta}
 clearTimeout(reloj);if(solo&&p>=.985&&listo)reloj=setTimeout(function(){if(solo&&!viaje&&ciu==0&&avance()>=.985){solo=false;ve(1)}},2200);
 anda()}
function anda(){if(!vivo&&listo){vivo=true;requestAnimationFrame(cuadro)}}
function cuadro(now){
 if(viaje){var u=Math.min(1,(now-viaje.t)/viaje.ms),f=viaje.a+(viaje.b-viaje.a)*u;z.classList.add('corre');z.classList.remove('lejos');pinta(f);if(u<1||v.seeking){requestAnimationFrame(cuadro);return}pinta(viaje.b);act=N-1;viaje=null;setTimeout(function(){if(!viaje&&meta>=N-3)z.classList.remove('corre')},120);vivo=false;return}
 if(act<0)act=meta;var d=meta-act;act=Math.abs(d)<.3?meta:act+d*.2;
 if(ciu==0){z.classList.toggle('lejos',act<.5);var quieta=act>=N-1.2&&meta>=N-1.2;
  if(quieta&&!v.seeking)z.classList.remove('corre');else if(act>=.5)z.classList.add('corre');else z.classList.remove('corre');pinta(act)}
 if(act!==meta||v.seeking)requestAnimationFrame(cuadro);else vivo=false}
function ve(n){if(n==ciu||!listo)return;var de=viaje?viaje.n:ciu,k=(n-de+3)%3,a,b;if(viaje)return;
 if(k==1){a=N-1+de*M;b=a+M}else{b=N-1+n*M;a=b+M}
 if(!pinta(a))v.currentTime=(a+.5)/F;viaje={a:a,b:b,n:n,t:performance.now()+60,ms:R.ms};marca(n);z.classList.add('corre');if(!vivo){vivo=true;requestAnimationFrame(cuadro)}}
bs.forEach(function(b,i){b.addEventListener('click',function(){solo=false;ve(i)})});
addEventListener('scroll',alScroll,{passive:true});addEventListener('resize',alScroll);alScroll();
})();

/* pelicula que se recorre con el scroll o con el tiempo */
function Cinta(v,src,fps,hecho,mal){this.v=v;this.fps=fps;var y=this;
 fetch(src).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){v.src=URL.createObjectURL(b);v.addEventListener('loadeddata',function(){y.lista=true;hecho()},{once:true});v.load()}).catch(mal)}
Cinta.prototype.en=function(f){var v=this.v;if(v.seeking)return false;var t=(f+.5)/this.fps;if(Math.abs(v.currentTime-t)>.4/this.fps)v.currentTime=t;return true};

/* del render a la tienda: linea, barra y la cafeteria completa alrededor */
(function(){
var r=document.querySelector('.render'),C=window.CAFE;if(!r||!C)return;
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var v=r.querySelector('video'),act=-1,meta=0,vivo=false,pide=false,cin=null;lienzo(v);r.classList.add('viva');
function lee(){var b=r.getBoundingClientRect(),vh=innerHeight;return Math.max(0,Math.min(1,(vh*.86-b.top)/(b.height>vh*.95?vh*.82:Math.min(b.height,vh)*.9+vh*.06)))}
function trae(){pide=true;[].forEach.call(r.querySelectorAll('img'),function(i){i.loading='eager'});cin=new Cinta(v,'video/cafe-'+(innerWidth<900?'m':'d')+'.mp4',C.fps,function(){act=meta;anda()},function(){r.classList.remove('viva')})}
function anda(){if(!vivo&&cin&&cin.lista){vivo=true;requestAnimationFrame(cuadro)}}
function cuadro(){var d=meta-act;act=Math.abs(d)<.002?meta:act+d*.16;var a=Math.min(1,act/.24),f=Math.max(0,(act-.24)/.74)*(C.n-1);
 r.style.setProperty('--a',a.toFixed(4));cin.en(Math.min(C.n-1,f));r.classList.toggle('fin',act>=.985&&!v.seeking);
 if(act!==meta||v.seeking)requestAnimationFrame(cuadro);else vivo=false}
function mueve(){meta=lee();if(!pide&&r.getBoundingClientRect().top<innerHeight*2)trae();anda()}
addEventListener('scroll',mueve,{passive:true});addEventListener('resize',mueve);mueve();
})();

/* portada: el mostrador gira con el cursor o el dedo, con tres acabados */
(function(){
var G=window.GIRO,uno=document.querySelector('.uno');if(!G||!uno)return;
var quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,chico=innerWidth<900,t=uno.querySelector('.toca'),bs=[].slice.call(uno.querySelectorAll('.acabados button')),cv=uno.querySelector('.g-c'),x=cv.getContext('2d'),
 N=G.n,D=G.fijo,ac=0,ang=0,vel=0,tira=null,im={},gr={},vivo=false,toco=false,cual=-1;
function pon(){var b=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=Math.round(b.width*d);cv.height=Math.round(b.width*d*.7487);cual=-1}
function dos(n){return(n<10?'0':'')+n}
function una(a,i){var L=im[a]||(im[a]=[]);if(L[i])return;var g=L[i]=new Image();g.src='img/g/'+'abc'[a]+'-'+dos(i)+'.webp';g.decode&&g.decode().catch(function(){})}
function trae(a){if(im[a]&&im[a].todo)return;var i,k;una(a,idx());for(k=4;k>=1;k/=2)for(i=0;i<N;i+=k)una(a,i);im[a].todo=1}
function hay(g){return g&&g.complete&&g.naturalWidth}
function cerca(a,i){var L=im[a]||[],k;for(k=0;k<5;k++){if(hay(L[(i+k)%N]))return L[(i+k)%N];if(hay(L[(i-k+N)%N]))return L[(i-k+N)%N]}}
function idx(){return((Math.round(ang/360*N)%N)+N)%N}
function pinta(){var i=idx(),key=ac+'-'+i,fino=gr[key],img=hay(fino)?fino:cerca(ac,i);if(!img)return false;var id=img.src;if(cual===id)return true;cual=id;
 x.clearRect(0,0,cv.width,cv.height);x.imageSmoothingQuality='high';var g=Math.min(i,N-i)*360/N/40,z;g=g>1?1:g*g*(3-2*g);z=1-(chico||matchMedia('(min-width:1800px) and (min-aspect-ratio:31/10)').matches?0:.13)*g;x.drawImage(img,cv.width*(1-z)/2,cv.height*(1-z),cv.width*z,cv.height*z);uno.classList.add('gira');return true}
function fina(){if(chico)return;var i=idx(),key=ac+'-'+i;if(gr[key])return;var g=gr[key]=new Image();g.onload=function(){if(!vivo&&!tira)pinta()};g.src='img/g/x'+'abc'[ac]+'-'+dos(i)+'.webp'}
var paso=360/D,meta=null;
function anda(){if(!vivo){vivo=true;requestAnimationFrame(cuadro)}}
function cuadro(){if(tira){pinta();requestAnimationFrame(cuadro);return}
 if(meta===null){ang+=vel;vel*=.94;if(Math.abs(vel)<.9)meta=Math.round((ang+vel*6)/paso)*paso}
 if(meta!==null){var d=meta-ang;ang=Math.abs(d)<.15?meta:ang+d*.14}
 pinta();if(meta!==null&&ang===meta){vivo=false;fina()}else requestAnimationFrame(cuadro)}
function toma(){toco=true;trae(ac)}
t.addEventListener('pointerdown',function(e){if(e.button)return;toma();tira={x:e.clientX,a:ang,t:performance.now(),u:e.clientX};vel=0;meta=null;t.setPointerCapture(e.pointerId);t.classList.add('tomado');anda()});
t.addEventListener('pointermove',function(e){if(!tira)return;var n=performance.now(),dt=Math.max(1,n-tira.t),g=-360/(t.clientWidth*1.15);vel=vel*.6+(e.clientX-tira.u)*g/dt*16*.4;tira.u=e.clientX;tira.t=n;ang=tira.a+(e.clientX-tira.x)*g});
function suelta(){if(!tira)return;if(performance.now()-tira.t>90||quieto)vel=0;tira=null;t.classList.remove('tomado')}t.addEventListener('pointerup',suelta);t.addEventListener('pointercancel',suelta);
['pointerenter','focus'].forEach(function(n){t.addEventListener(n,function(){trae(ac)})});t.addEventListener('keydown',function(e){var s={ArrowLeft:1,ArrowRight:-1}[e.key];if(!s)return;e.preventDefault();toma();meta=Math.round(((meta===null?ang:meta)+s*paso)/paso)*paso;t.setAttribute('aria-valuenow',((meta%360)+360)%360);anda()});
bs.forEach(function(b,i){b.addEventListener('click',function(){toco=true;uno.acaba&&uno.acaba();ac=i;bs.forEach(function(o,j){o.setAttribute('aria-pressed',i==j)});cual=-1;fina();trae(i);var n=0;(function espera(){if(ac!=i)return;if(!pinta()&&n++<200)setTimeout(espera,50)})()})});
addEventListener('resize',function(){pon();if(uno.classList.contains('gira'))pinta()});pon();
function lista(f){if(uno.classList.contains('lista'))f();else setTimeout(function(){lista(f)},150)}
addEventListener('load',function(){lista(function(){uno.classList.add('puede');if(quieto)return;var U=[0],k;for(k=N-N/D;k<N;k++)U.push(k);U.forEach(function(i){una(0,i)});var n=0;(function ya(){if(toco||scrollY>innerHeight*.5)return;if(U.every(function(i){return hay(im[0][i])})){meta=-360/D;anda();setTimeout(function(){if(!toco){meta=0;anda()}},900)}else if(n++<60)setTimeout(ya,200)})()})});
})();
