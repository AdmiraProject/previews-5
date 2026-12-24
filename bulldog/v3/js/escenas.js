// Escenas de la portada: cuatro pasos de un solo mueble, luz y material en el muro, y el cajón del cierre.
(()=>{const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)],q=matchMedia('(prefers-reduced-motion:reduce)'),quieto=()=>q.matches,lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),cerca=(el,f,m='900px')=>{const o=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){o.disconnect();f()}},{rootMargin:m});o.observe(el)};
// 1. cuatro pasos, el mismo mueble
const pas=$('.pas-c');if(pas&&!quieto()){const ps=$$('.pi',pas),D=[1500,2300,2000,2000],raf=[];pas.classList.add('vivo');
 cerca(pas,()=>ps.forEach(p=>{const v=$('video',p);if(v){v.poster=v.dataset.ini;v.preload='auto';v.load()}}));
 const fin=[0,0,0,0],corre=(i,cb)=>{const p=ps[i];cancelAnimationFrame(raf[i]);fin[i]=0;p.classList.add('ya');const v=$('video',p);if(v){v.currentTime=0;const r=v.play();r&&r.catch(()=>{})}
  let t0=0,ll=false;const nums=$$('[data-cm]',p);const g=t=>{t0||=t;const k=lim((t-t0)/D[i]);p.style.setProperty('--k',k.toFixed(4));nums.forEach((n,j)=>{const m=lim((k-.1-j*.3)/.5);n.textContent=Math.round(n.dataset.cm*(1-Math.pow(1-m,3)))+' cm'});if(k>.72&&!ll){ll=true;cb&&cb()}if(k<1)raf[i]=requestAnimationFrame(g);else fin[i]=1};raf[i]=requestAnimationFrame(g)};
 const visto=[0,0,0,0],ancho=()=>innerWidth>767,cad=i=>{if(i>3||visto[i])return;visto[i]=1;corre(i,()=>ancho()&&cad(i+1))};
 ps.forEach((p,i)=>{new IntersectionObserver(e=>{if(e[0].intersectionRatio>.55&&!visto[i]&&(!ancho()||i===0||visto[i-1]&&fin[i-1]))cad(i)},{threshold:[.56]}).observe(p);p.addEventListener('click',()=>{visto[i]=1;corre(i)});p.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&fin[i])corre(i)})})}
// 2. sol y acabados
const mat=$('.mat');if(mat){const cv=$('canvas',mat),bs=$$('.mue button',mat),ids=bs.map(b=>b.dataset.a),gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});if(gl){
 const VS='#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}',FS=`#version 300 es
precision highp float;uniform sampler2D A0,B0,A1,B1;uniform vec2 R,O,E;uniform float K,S,T;out vec4 o;
const vec3 ojo=vec3(0,1.22,-5);const float W=.45,AS=.5690625;
float hoja(vec2 p,vec2 c,float a,float l){p-=c;float s=sin(a),k=cos(a);p=vec2(k*p.x+s*p.y,-s*p.x+k*p.y);p.x=clamp(p.x/l,-2.,2.);float w=.23*l*(1.-p.x*p.x);return abs(p.y)-w*(1.-.25*p.x);}
float luz(vec3 p,float r,float e){float d=-(p.z)*0.;vec3 s=normalize(vec3(-r,e,-1.));float t=(-3.6-p.x)/s.x;if(t<0.)return 0.;vec2 g=vec2(p.z+s.z*t,p.y+s.y*t);float b=.012+.011*t;
 vec2 a=smoothstep(vec2(-2.75,1.25)-b,vec2(-2.75,1.25)+b,g)*(1.-smoothstep(vec2(-.85,3.55)-b,vec2(-.85,3.55)+b,g));float m=a.x*a.y;m*=smoothstep(.035-b,.035+b,abs(g.x+1.8));m*=smoothstep(.03-b,.03+b,abs(g.y-2.75));
 float h=1.;for(int i=0;i<13;i++){float f=float(i),v=fract(sin(f*12.99)*4375.5),w=fract(sin(f*78.23)*2375.5);vec2 c=vec2(-2.72+.62*v+.05*sin(T*.5+f),1.5+.13*f+.03*sin(T*.43+f*1.7));h=min(h,smoothstep(-b*1.5,b*1.5,hoja(g,c,.5+2.2*(w-.5)+.09*sin(T*.7+f*2.1),.17+.08*v)));}
 return m*mix(1.,h,.86);}
void main(){vec2 uv=(vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/R)*E+O;vec2 n=vec2(uv.x*2.-1.,1.-uv.y*2.);vec3 d=vec3(n.x*W,n.y*W*AS-.03,1.);
 float t=5.;vec3 p=ojo+d*5.;if(p.y<0.){t=-ojo.y/d.y;p=ojo+d*t;}
 {vec3 q=ojo+d*4.55;if(q.x>-1.63&&q.x<.19&&q.y>.36&&q.y<.81)p=q;else if(d.y<0.){float k=(.81-ojo.y)/d.y;q=ojo+d*k;if(k<4.97&&k>4.5&&q.x>-1.63&&q.x<.19)p=q;}}
 float r=mix(.62,2.75,S),e=mix(.92,.6,S);float m=luz(p,r,e);
 float xw=ojo.x+d.x*5.,id=floor((xw+3.4)/.09)-10.;float f=clamp((K*44.-id)/9.,0.,1.);float z=smoothstep(0.,.1,f*1.1-uv.y);
 vec3 a=mix(texture(A0,uv).rgb,texture(A1,uv).rgb,z),b=mix(texture(B0,uv).rgb,texture(B1,uv).rgb,z);vec3 c=mix(a,b,m);
 float br=(1.-smoothstep(0.,.05,abs(f*1.1-uv.y-.05)))*step(.001,f)*step(f,.999)*step(xw,.76);c+=br*vec3(.10,.085,.06);
 c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5)/255.;o=vec4(c,1);}`;
 const co=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},P=gl.createProgram();gl.attachShader(P,co(gl.VERTEX_SHADER,VS));gl.attachShader(P,co(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);
 if(gl.getProgramParameter(P,gl.LINK_STATUS)){gl.useProgram(P);const U=n=>gl.getUniformLocation(P,n);['A0','B0','A1','B1'].forEach((n,i)=>gl.uniform1i(U(n),i));const uR=U('R'),uO=U('O'),uE=U('E'),uK=U('K'),uS=U('S'),uT=U('T'),X={};let act=0,sig=0,k=0,s=.3,vis=false,raf=0,ant=0,listo=false,toco=false,cola=null;
 const fino=innerWidth*Math.min(devicePixelRatio||1,2)>1700?'':'-m';
 const tex=u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>createImageBitmap(b)).then(im=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.SRGB8_ALPHA8,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);const x=gl.getExtension('EXT_texture_filter_anisotropic');x&&gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,4);im.close();return t});
 const par=i=>X[i]||=Promise.all(['a','b'].map(c=>tex(`img/muro-${ids[i]}-${c}${fino}.webp`))).then(t=>X[i].t=t);
 const mide=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),W=Math.round(r.width*d),H=Math.round(r.height*d);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}gl.viewport(0,0,W,H);const as=3200/1821,ac=W/H,e=ac>as?[1,as/ac]:[ac/as,1];gl.uniform2f(uR,W,H);gl.uniform2f(uE,e[0],e[1]);gl.uniform2f(uO,(1-e[0])*.84,(1-e[1])*.75);pide()};
 const meta=()=>{if(quieto())return .42;const r=mat.getBoundingClientRect();return lim((innerHeight*.92-r.top)/(innerHeight*.92+r.height*.75))};
 const dib=t=>{raf=0;const d=Math.min(.05,(t-(ant||t))/1000);ant=t;s+=(meta()-s)*(quieto()?1:1-Math.exp(-d*6));if(sig!==act){k+=quieto()?1:d/1.25;if(k>=1){act=sig;k=0;if(cola!==null&&cola!==act){sig=cola}cola=null}}const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;const a=X[act].t,b=X[sig].t||a;[a[0],a[1],b[0],b[1]].forEach((x,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x)});gl.uniform1f(uK,sig===act?0:e*1.25);gl.uniform1f(uS,s);gl.uniform1f(uT,quieto()?0:t/1000%1e4);gl.drawArrays(gl.TRIANGLES,0,3);if(!listo){listo=true;mat.classList.add('listo')}if(vis&&!quieto())pide();else ant=0};
 const pide=()=>{if(!raf&&X[0]&&X[0].t)raf=requestAnimationFrame(dib)};
 const pon=(i,u)=>{bs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('.mue output',mat).textContent=bs[i].textContent;par(i).then(()=>{if(sig!==act)cola=i;else if(i!==act){sig=i;k=0}pide()}).catch(()=>{})};
 bs.forEach((b,i)=>{b.onclick=()=>{toco=true;pon(i)};b.onkeydown=e=>{const m={ArrowRight:1,ArrowLeft:-1}[e.key];if(m){e.preventDefault();bs[(i+m+bs.length)%bs.length].focus();bs[(i+m+bs.length)%bs.length].click()}}});
 cerca(mat,()=>par(0).then(()=>{new ResizeObserver(mide).observe(cv);mide();bs.reduce((p,_,i)=>p.then(()=>par(i)),Promise.resolve()).catch(()=>{})}).catch(()=>{}),'1400px');
 let una=false;new IntersectionObserver(e=>{vis=e[0].isIntersecting;ant=0;if(vis)pide();if(e[0].intersectionRatio>.6&&!una&&!quieto()){una=true;[1,2,0].forEach((i,j)=>setTimeout(()=>{if(!toco)pon(i)},900+j*2100))}},{threshold:[0,.61]}).observe(mat);
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();mat.classList.remove('listo');vis=false})}}}
// 3. cajón que abre y cierra con el recorrido
const pre=$('.pre'),ca=$('.caj');if(pre&&ca&&!quieto()){const cv=$('canvas',ca),x=cv.getContext('2d'),N=+ca.dataset.n,F=[];let v=0,a=0,mano=null,raf=0,ant=0,ult=-1,ok=0;
 const mide=()=>{const r=ca.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);ult=-1;pide()};
 const auto=()=>{const r=pre.getBoundingClientRect(),h=innerHeight,c=(r.top+r.height/2)/h;return c>.5?lim((1.0-c)/.36):lim((c+.02)/.34)};
 const g=t=>{raf=0;const d=Math.min(.034,(t-(ant||t))/1000||.016);ant=t;const m=mano??auto();v+=((m-a)*70-v*16)*d;a=lim(a+v*d);const i=Math.round(a*(N-1));if(i!==ult&&F[i]){ult=i;const im=F[i],e=Math.max(cv.width/im.width,cv.height/im.height),w=im.width*e,h=im.height*e;x.imageSmoothingQuality='high';x.drawImage(im,0,(cv.height-h)/2,w,h);if(!ok){ok=1;ca.classList.add('listo')}}if(Math.abs(v)>.001||Math.abs(m-a)>.002)pide();else ant=0};
 const pide=()=>{if(!raf)raf=requestAnimationFrame(g)};
 cerca(pre,()=>{new ResizeObserver(mide).observe(ca);const ch=innerWidth<768?'m':'g';for(let i=0;i<N;i++){const im=new Image;im.decoding='async';im.src=`img/cajon/${ch}-${String(i).padStart(2,'0')}.webp`;im.decode().then(()=>{F[i]=im;pide()}).catch(()=>{})}addEventListener('scroll',()=>{if(mano!==null&&Math.abs(scrollY-ca._y)>90)mano=null;pide()},{passive:true})},'1200px');
 ca.addEventListener('click',()=>{mano=a>.5?0:1;ca._y=scrollY;pide()})}
})();
