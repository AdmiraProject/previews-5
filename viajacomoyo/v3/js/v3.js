(function(){
'use strict';
var D=document,R=D.documentElement,C=window.VCY||{};
var $=function(s,e){return (e||D).querySelector(s)},$$=function(s,e){return [].slice.call((e||D).querySelectorAll(s))};
var quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!quieto)R.classList.add('mov');
var F='../assets/fotos/',vw,vh,movil;
var lim=function(v,a,b){return v<a?a:v>b?b:v},mez=function(a,b,t){return a+(b-a)*t},suave=function(t){return t*t*(3-2*t)};

/* film de portada */
var film=$('.hero video');
function ponFilm(){var a=innerWidth<768?'movil':innerWidth*Math.min(devicePixelRatio||1,2)>1300?'2560':'1280',u='../assets/video/v3-seul-lazo-'+a+'.mp4';
  if(a==='movil')film.poster=F+'v3__poster-seul-m.webp';
  if(film.getAttribute('src')!==u){film.src=u;film.muted=true;var p=film.play();if(p)p.catch(function(){})}}
if(!quieto)ponFilm();else{film.removeAttribute('autoplay');if(innerWidth<768)film.poster=F+'v3__poster-seul-m.webp'}

/* franjas de la escena horizontal */
if(!quieto)$$('.tiras i').forEach(function(t){t.innerHTML='<div class="cop"><picture><source media="(max-width:767px)" srcset="'+F+'v3__h-arnarstapi-m.webp"><img class="cubre" src="'+F+'v3__h-arnarstapi.webp" alt=""></picture><b>A tu manera</b></div>'});

/* mapa */
var mapa=$('.mapa'),lien=$('.lienzo'),svg0=$('.r0'),svg1=$('.r1'),rel=$('.relieve'),avi=$('.avion'),hilo=$('.hilo'),nomb=$('.nombres'),dias=$$('.dia'),W=5888,H=5120,PT={},NOM={madrid:'Madrid',burdeos:'Burdeos',blois:'Blois',paris:'París',lucerna:'Lucerna',zurich:'Zúrich',verona:'Verona',venecia:'Venecia',florencia:'Florencia',roma:'Roma',pisa:'Pisa',niza:'Niza',barcelona:'Barcelona',zaragoza:'Zaragoza'},IZQ={blois:1,lucerna:1,pisa:1,verona:1,niza:1,burdeos:1};
mapa.dataset.ptos.split(' ').forEach(function(s){var a=s.split(':'),c=a[1].split(','),o=+c[0],l=+c[1]*Math.PI/180;
  PT[a[0]]={x:((o+180)/360*256-119)*256,y:((1-Math.asinh(Math.tan(l))/Math.PI)/2*256-82)*256}});
var seg=[],leg=[],aqui='oeste',visto={};PT.oeste={x:-250,y:PT.madrid.y-1500};
function arco(a,b){var p=PT[a],q=PT[b],dx=q.x-p.x,dy=q.y-p.y,k=(a==='oeste'||b==='oeste')?.14:.13;return {a:a,b:b,p:p,q:q,c:{x:(p.x+q.x)/2+dy*k,y:(p.y+q.y)/2-dx*k}}}
function en(l,t){var u=1-t;return {x:u*u*l.p.x+2*u*t*l.c.x+t*t*l.q.x,y:u*u*l.p.y+2*u*t*l.c.y+t*t*l.q.y}}
dias.forEach(function(d,i){var ps=d.dataset.puntos?d.dataset.puntos.split(' '):[i?'oeste':'madrid'];
  ps.forEach(function(p){if(p!==aqui){leg.push(arco(aqui,p));seg.push({d:i,l:leg.length-1,w:1,a:aqui,b:p});aqui=p}
    seg.push({d:i,l:-1,w:i===0?.5:i===16?1.5:.85,b:p,foto:(i===0||i===16)?'':p,n:leg.length})})});
var peso=0;seg.forEach(function(s){s.i=peso;peso+=s.w});
var UNI=.255;
function traza(n,t){var s='',j,k;for(j=0;j<n+(t>0?1:0);j++){var l=leg[j],m=j<n?16:Math.max(1,Math.ceil(16*t)),f=j<n?1:t;for(k=j?1:0;k<=m;k++){var p=en(l,f*k/m);s+=(s?'L':'M')+p.x.toFixed(1)+' '+p.y.toFixed(1)}}return s||'M0 0'}
svg0.setAttribute('d',traza(leg.length,0));
Object.keys(NOM).forEach(function(k){var s=D.createElement('span');s.innerHTML='<b>'+NOM[k]+'</b>';if(IZQ[k])s.className='iz';nomb.appendChild(s);PT[k].el=s});
var LW,LH,foco,ficha=$('.ficha'),fotos=$('.fotos'),paradas={};$$('.parada').forEach(function(f){paradas[f.dataset.p]=f});
var diaYa=-1,fotoYa=null;
function camara(cx,cy,z,fx,fy){var w=LW*z,h=LH*z,x=lim(fx-cx/W*w,vw-w,0),y=lim(fy-cy/H*h,vh-h,0);lien.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) scale('+z.toFixed(5)+')';return function(p){return {x:x+p.x/W*w,y:y+p.y/H*h}}}
function general(){return {z:Math.max(movil?vw*1.75/LW:vw*1.22/LW,vh/LH*1.02),x:(PT.madrid.x+PT.roma.x)/2,y:(PT.paris.y+PT.roma.y)/2}}
function pintaMapa(p){
  var u=lim(p,0,1)*peso,s=seg[0],k;for(k=0;k<seg.length;k++)if(u>=seg[k].i)s=seg[k];
  var t=lim((u-s.i)/s.w,0,1),pos,n,f=0;
  if(s.l>=0){f=suave(t);pos=en(leg[s.l],f);n=s.l}else{pos=PT[s.b];n=s.n}
  var g=general(),z=1,cx=pos.x,cy=pos.y,fx=foco.x,fy=foco.y,ab=0;
  if(s.d===0)ab=1-(s.l>=0?suave(t):1);
  if(s.d===16)ab=s.l>=0?suave(lim(t*1.25,0,1)):1;
  if(ab){z=mez(1,g.z,ab);cx=mez(pos.x,g.x,ab);cy=mez(pos.y,g.y,ab);fx=mez(foco.x,movil?vw/2:vw*.62,ab);fy=mez(foco.y,movil?vh*.36:vh*.5,ab)}
  var pr=camara(cx,cy,z,fx,fy),a=pr(pos);
  svg1.setAttribute('d',traza(n,f));avi.style.transform='translate('+a.x.toFixed(1)+'px,'+a.y.toFixed(1)+'px)';
  var vis={};for(k=0;k<n;k++){vis[leg[k].b]=1}
  Object.keys(NOM).forEach(function(q){var o=pr(PT[q]),e=PT[q].el,on=vis[q]&&!(movil&&ab&&/blois|zurich|verona|pisa|lucerna|zaragoza/.test(q))&&(movil||ab||o.x>530||o.y<vh*.48);e.style.transform='translate('+o.x.toFixed(1)+'px,'+o.y.toFixed(1)+'px)';e.classList.toggle('puesto',!!on)});
  if(s.d!==diaYa){diaYa=s.d;dias.forEach(function(d,i){d.classList.toggle('ya',i===s.d)})}
  var q=s.foto||'';if(s.l>=0){if(t>.86&&seg[seg.indexOf(s)+1].foto)q=s.b;else if(t<.1&&s.d>1)q=s.a}
  if(q&&!paradas[q])q='';
  if(q!==fotoYa){fotoYa=q;Object.keys(paradas).forEach(function(r){paradas[r].classList.toggle('ab',r===q)})}
  var b=fotos.getBoundingClientRect(),h=mapa.querySelector('.mapa-fijo').getBoundingClientRect(),L;
  if(movil){L=a.y-(b.bottom-h.top)-12;hilo.style.transform='translate('+a.x+'px,'+(a.y-12)+'px) rotate(-90deg) scaleX('+(q&&L>0?L:0)+')'}
  else{L=b.left-a.x-12;hilo.style.transform='translate('+(a.x+12)+'px,'+a.y+'px) scaleX('+(q&&L>0?L:0)+')'}
  hilo.style.transition=q?'transform .3s cubic-bezier(.76,0,.24,1)':'none';
}

/* medidas */
var S={},alt=function(e){var y=0;while(e){y+=e.offsetTop;e=e.offsetParent}return y};
var hero=$('.hero'),lat=$('.lat'),pista=$('.pista'),desv=$('.desvela'),alta=$('.alta'),altaT=$('.alta-t'),letr=$('.letras'),cier=$('.cierre'),fondo=$('.fondo'),latF=$('.lat-fijo'),tiras=$$('.tiras i');
var ultA=0;
function mide(){
  vw=R.clientWidth;movil=vw<768;var nh=innerHeight;if(!vh||!movil||vw!==ultA||Math.abs(nh-vh)>130)vh=nh;ultA=vw;
  LW=movil?Math.max(vw*4.6,vh*2.15):Math.max(vw*1.35,Math.min(vw*2.4,4400));LH=LW*H/W;lien.style.width=LW+'px';lien.style.height=LH+'px';
  if(!quieto){
    S.r=pista.scrollWidth-vw;S.U=2.5*vh+1.5*S.r;lat.style.setProperty('--alto',(S.U+vh)+'px');
    S.mT=peso*UNI*vh;mapa.style.setProperty('--alto',(S.mT+vh)+'px');
    S.hero=alt(hero);S.lat=alt(lat);S.mapa=alt(mapa);S.alta=alt(alta);S.altaH=alta.offsetHeight;S.letr=alt(letr);S.cier=alt(cier);S.desv=alt(desv);S.desvH=desv.offsetHeight;
    var fr=ficha.offsetLeft+ficha.offsetWidth,fl=fotos.offsetLeft;
    foco=movil?{x:vw/2,y:(fotos.offsetTop+fotos.offsetHeight+ficha.offsetTop)/2+8}:{x:(fr+fl)/2,y:vh/2};
  }else{var g=general();var pr=camara(g.x,g.y,g.z,vw/2,vh/2);svg1.setAttribute('d',traza(leg.length,0));Object.keys(NOM).forEach(function(q){var o=pr(PT[q]);PT[q].el.style.transform='translate('+o.x+'px,'+o.y+'px)';PT[q].el.classList.toggle('puesto',!(movil&&IZQ[q]))})}
}
var y=scrollY,yo=-1;
var tonos=$$('[data-tono]').filter(function(e){return e.tagName!=='HEADER'}),barra=$('.barra'),tab=$('.tab');
var yv=scrollY,yac=0;function tono(){var dy=scrollY-yv;yv=scrollY;yac=dy*yac>0?yac+dy:dy;if(scrollY<60||yac<-12)barra.classList.remove('va');else if(yac>12)barra.classList.add('va');var c=40,o=true;tonos.forEach(function(e){var b=e.getBoundingClientRect();if(b.top<=c&&b.bottom>c)o=false});
  var h=hero.getBoundingClientRect(),nb=$('.niebla').getBoundingClientRect();if(!quieto&&-h.top>vh*1.02)if(h.bottom>c)o=true;
  if(nb.top<=c&&nb.bottom>c)o=nb.top<-vh*.35;barra.classList.toggle('osc',o);
  var pb=$('.pie').getBoundingClientRect();tab.classList.toggle('sale',scrollY>hero.offsetHeight*.55&&pb.top>vh*.6)}
function v(e,n,x){e.style.setProperty(n,x)}
function pinta(){
  var d,k;
  if(y<S.hero+2.2*vh)v(hero,'--p',lim((y-S.hero)/vh,0,1).toFixed(4));
  d=S.desv-y;var a0=.8*vh,a1=.6*vh-S.desvH;v(desv,'--m',(mez(-40,100,lim((a0-d)/(a0-a1),0,1))).toFixed(2));
  if(!movil){k=lim((y+vh-S.alta)/(vh+S.altaH),0,1);v(altaT,'--y',mez(20,-5,k).toFixed(3)+'rem')}
  d=y-S.lat;
  if(d>-1.2*vh&&d<S.U+3*vh){
    v(latF,'--e0',lim(-d/vh,0,1).toFixed(4));
    var T=S.U,m=movil?[1,.52,.4]:[1,90/140,60/140];
    v(latF,'--ts',(d<0?mez(m[0],m[1],lim(1+d/vh,0,1)):mez(m[1],m[2],lim(d/(.0924*T),0,1))).toFixed(4));
    if(movil){v(latF,'--py',Math.max(.56*vh,.56*vh-1.3*d).toFixed(1));v(latF,'--po',(1-lim((d-.06*T)/(.03*T),0,1)).toFixed(3))}else v(latF,'--py',(.583*vh-1.105*d).toFixed(1));
    [.125,.0936,.0626].forEach(function(q,i){tiras[i].style.width=(33.4*(1-lim((d-.0924*T)/(q*T),0,1)))+'%'});
    var x=S.r*lim((d-.134*T)/(.866*T),0,1);v(latF,'--x',x.toFixed(1));
    var x0=S.r-1.378*vw,f=lim((x-x0)/(S.r-x0),0,1);v(latF,'--f',(f*vw).toFixed(1));
    fondo.classList.toggle('ya',d>.3*T);v(fondo,'--o',(.15+.35*f-(d>T?lim((d-T)/vh,0,1)*.2:0)).toFixed(3));
  }
  d=y-(S.letr-.307*vh);k=lim(d/(1.7*vh),0,1);v(letr,'--ly',(k*1.2*vh).toFixed(1));v(letr,'--lo',(1-.5*k).toFixed(3));
  d=y-S.mapa;if(d>-1.3*vh&&d<S.mT+1.3*vh)pintaMapa(d/S.mT);
  d=S.cier-y;v(cier,'--c',lim((d-.5*vh)/(.3*vh),0,1).toFixed(3));
}
function ciclo(){var o=scrollY,q=o-y;y=Math.abs(q)<.3?o:Math.abs(q)>3*vh?o:y+q*.14;if(y!==yo){yo=y;pinta()}requestAnimationFrame(ciclo)}
function cargaMapa(){if(!rel.src)rel.src=rel.dataset[innerWidth<768?'m':'g'];$$('.parada img').forEach(function(i){i.loading='eager'})}
new IntersectionObserver(function(e,o){if(e[0].isIntersecting){cargaMapa();o.disconnect()}},{rootMargin:'250% 0px'}).observe(mapa);
mide();addEventListener('resize',function(){mide();yo=-1;tono()});addEventListener('load',function(){mide();yo=-1;tono();if(location.hash)ir(location.hash)});if(D.fonts)D.fonts.ready.then(function(){mide();yo=-1});
addEventListener('scroll',tono,{passive:true});tono();if(!quieto)ciclo();
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('visto');io.unobserve(x.target)}})},{rootMargin:'0px 0px -20% 0px'});$$('.intro .it,.ts').forEach(function(e){io.observe(e)});
new IntersectionObserver(function(e){if(quieto)return;if(e[0].isIntersecting){var p=film.play();if(p)p.catch(function(){})}else film.pause()}).observe(hero);

/* anclas */
function ir(h){var t;if(h==='#opiniones'&&!quieto)t=S.lat+S.U;else if(h==='#contenido')t=0;else{var e=$(h);if(!e)return;t=e.getBoundingClientRect().top+scrollY+(h==='#viajes'?vw<768?120:200:0)}scrollTo({top:t,behavior:'auto'})}
$$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();C.cierra();ir(a.getAttribute('href'))})});

/* acordeon */
var tj=$$('.tarjeta');function act(t){tj.forEach(function(x){x.classList.toggle('activa',x===t)})}
tj.forEach(function(t){t.addEventListener('mouseenter',function(){act(t)});t.addEventListener('focus',function(){act(t)})});
})();
