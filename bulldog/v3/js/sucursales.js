// Deslizador de sucursales: el mismo mueble en locales distintos. La cámara se aleja hasta que caben todos.
(()=>{const s=document.querySelector('.suc');if(!s)return;const cv=s.querySelector('canvas'),x=cv.getContext('2d'),r=s.querySelector('input'),o=s.querySelector('output'),b=s.querySelector('[data-suc]'),q=matchMedia('(prefers-reduced-motion:reduce)');
const N=12,TW=1400,TH=1120,G=22,MAX=+r.max,T=[],pie=(w,h,c)=>{const k=document.createElement('canvas');k.width=w;k.height=h;return k};let L=null,W=0,H=0,dp=1,ord=[],cam=[],c={x:0,y:0,z:0},v={x:0,y:0,z:0},p=new Float32Array(MAX),n=+r.value,vis=false,ult=0,raf=0,auto=0,toco=false;
// copias reducidas con esquina redonda, para que se vean finas a cualquier tamaño
const nivel=im=>{const a=[];let w=im.naturalWidth,h=im.naturalHeight,src=im;while(w>40){const k=pie(w,h),g=k.getContext('2d');g.imageSmoothingQuality='high';if(src===im){g.beginPath();g.roundRect(0,0,w,h,w*.02);g.clip()}g.drawImage(src,0,0,w,h);a.push(k);src=k;w=w>>1;h=h>>1}return a};
const trae=(u,f)=>{const i=new Image;i.decoding='async';i.src=u;i.decode().then(()=>{f(nivel(i));pide()}).catch(()=>{})};
const carga=()=>{if(L===null){L=0;trae('img/local-linea.webp',z=>L=z);for(let i=0;i<N;i++)trae(`img/local-${i+1}.webp`,z=>T[i]=z)}};
const mide=()=>{const e=cv.getBoundingClientRect();dp=Math.min(devicePixelRatio||1,2);W=Math.round(e.width*dp);H=Math.round(e.height*dp);cv.width=W;cv.height=H;const a=(TW+G)/W,h=(TH+G)/H,l=[];for(let j=-9;j<=9;j++)for(let i=-14;i<=14;i++)l.push([i,j,Math.max(Math.abs(i+.01*(i<0))*a,Math.abs(j)*h)+Math.hypot(i*a,j*h)*.04+(i<0)*1e-5+(j<0)*2e-5]);l.sort((m,k)=>m[2]-k[2]);ord=l;cam=[];let q0=0,q1=0,w0=0,w1=0;for(let i=0;i<MAX;i++){const m=l[i];q0=Math.min(q0,m[0]);q1=Math.max(q1,m[0]);w0=Math.min(w0,m[1]);w1=Math.max(w1,m[1]);cam.push({x:(q0+q1)/2*(TW+G),y:(w0+w1)/2*(TH+G),z:Math.log(Math.min(W/((q1-q0+1)*(TW+G)+G*2),H/((w1-w0+1)*(TH+G)+G*2)))})}
 if(!ult||q.matches){Object.assign(c,cam[n-1])}pide()};
const lv=(a,w)=>{let i=0;while(i<a.length-1&&a[i+1].width>=w)i++;return a[i]};
const dib=()=>{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.imageSmoothingQuality='high';const z=Math.exp(c.z),w=TW*z,h=TH*z;for(let i=0;i<ord.length;i++){const m=ord[i],X=(m[0]*(TW+G)-c.x)*z+W/2-w/2,Y=(m[1]*(TH+G)-c.y)*z+H/2-h/2;if(X>W||Y>H||X+w<0||Y+h<0)continue;const k=i<MAX?p[i]:0,t=T[(((m[0]*5+m[1]*7)%N)+N)%N];if(L&&k<1)x.drawImage(lv(L,w),X,Y,w,h);if(t&&k>0){const im=lv(t,w);if(k<1){const f=im.width*k;x.drawImage(im,0,0,f,im.height,X,Y,w*k,h);x.fillStyle='#801737';x.fillRect(X+w*k-dp,Y,2*dp,h)}else x.drawImage(im,X,Y,w,h)}}};
const paso=t=>{raf=0;const d=Math.min(.034,(t-(ult||t))/1000||.016);ult=t;let mov=false;
 if(auto){const k=Math.min(1,Math.max(0,t-auto)/2000);pon(Math.round(1+7*(1-Math.cos(2*Math.PI*k))/2));mov=true;if(k>=1)auto=0}
 const g=cam[n-1];for(const k of['x','y','z']){const a=(g[k]-c[k])*62-v[k]*15.2;v[k]+=a*d;c[k]+=v[k]*d;if(Math.abs(v[k])>1e-3*(k==='z'?1:400)||Math.abs(g[k]-c[k])>(k==='z'?4e-4:.4))mov=true}
 for(let i=0;i<MAX;i++){const m=i<n?1:0;if(p[i]!==m){const k=d/(m?.55:.28);p[i]=m?Math.min(1,p[i]+k):Math.max(0,p[i]-k);mov=true}}
 if(q.matches){Object.assign(c,g);v={x:0,y:0,z:0};for(let i=0;i<MAX;i++)p[i]=i<n?1:0;mov=false}
 dib();if(mov&&vis)pide();else ult=0};
const pide=()=>{if(!raf&&cam.length)raf=requestAnimationFrame(paso)};
const pon=k=>{n=k;r.value=k;r.style.setProperty('--p',(k-1)/(MAX-1));o.textContent=k;const t=k===1?'1 sucursal':k+' sucursales';r.setAttribute('aria-valuetext',t);b.textContent='Cotiza '+t;b.dataset.suc=k;cv.setAttribute('aria-label',(k===1?'Un local':k+' locales distintos')+' con el mismo mueble. Render ilustrativo.');pide()};
const suelta=()=>{auto=0;toco=true};r.addEventListener('pointerdown',suelta);r.addEventListener('keydown',suelta);r.addEventListener('input',()=>{suelta();pon(+r.value);s.dispatchEvent(new CustomEvent('sucursales',{detail:n}))});
new ResizeObserver(mide).observe(cv);new IntersectionObserver(e=>{if(e[0].isIntersecting)carga()},{rootMargin:'900px'}).observe(s);
let una=false;new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&!una&&!toco&&e[0].intersectionRatio>.55){una=true;if(q.matches)pon(12);else setTimeout(()=>{if(!toco)auto=performance.now(),pide()},250)}if(vis)pide()},{threshold:[0,.56]}).observe(cv);pon(q.matches?12:1)})();
