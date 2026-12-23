(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Mapa de portada */
const Z=[['miguel-hidalgo','Miguel Hidalgo',600,4],['cuauhtemoc','Cuauhtémoc',900,6],['benito-juarez','Benito Juárez',600,5],['venustiano-carranza','Venustiano Carranza',450,4],['gustavo-a-madero','Gustavo A. Madero',900,4],['azcapotzalco','Azcapotzalco',600,3]];
const capa=$('#capa'),obra=$('#obra'),ficha=$('#ficha'),pts=$('#puntos');let act=-1,auto=null,cuadro=0;
const base=s=>{const n=capa.querySelector('.lote[data-z="'+s+'"]').getAttribute('d').match(/[\d.]+/g).map(Number);return[0,2,4,6].map(i=>[n[i],n[i+1]])};
function torre(b,h,niv){obra.textContent='';if(h<=0)return;const NS='http://www.w3.org/2000/svg';const p=(q,c)=>{const e=document.createElementNS(NS,'path');e.setAttribute('d','M'+q.map(z=>z[0].toFixed(1)+' '+z[1].toFixed(1)).join('L')+'Z');e.setAttribute('fill',c);e.setAttribute('stroke','#3B2A6B');e.setAttribute('stroke-width','.9');e.setAttribute('stroke-linejoin','round');obra.appendChild(e)};
 const c=[0,1].map(i=>b.reduce((s,q)=>s+q[i],0)/4),q=b.map(z=>[c[0]+(z[0]-c[0])*.78,c[1]+(z[1]-c[1])*.82]);
 for(let i=0;i<4;i++){const a=q[i],d=q[(i+1)%4];if(d[0]<a[0]-1){for(let l=0;l<niv;l++){const u=h*l/niv,v=h*(l+1)/niv;p([[a[0],a[1]-u],[d[0],d[1]-u],[d[0],d[1]-v],[a[0],a[1]-v]],l%2?'#C6B0F3':'#D9C8FA')}}}
 p(q.map(z=>[z[0],z[1]-h]),'#F3ECFF')}
function ir(i,rapido){if(i===act)return;act=i;const[s,n,m2,niv]=Z[i];$$('.limite,.lote,.onda',capa).forEach(e=>e.classList.toggle('on',e.dataset.z===s));[...pts.children].forEach((b,k)=>b.setAttribute('aria-current',k===i));
 const d=Predio.datos(m2,niv);ficha.classList.add('cambia');setTimeout(()=>{$('#f-n').textContent=n;$('#f-m').textContent=Predio.f(m2)+' m²';$('#f-l').textContent=niv;$('#f-d').textContent=d.dep+' departamentos';ficha.classList.remove('cambia')},rapido||calma?0:220);
 cancelAnimationFrame(cuadro);const b=base(s),H=niv*6.4;if(calma)return torre(b,H,niv);obra.textContent='';const t0=performance.now()+(rapido?300:700);(function paso(t){const k=Math.max(0,Math.min(1,(t-t0)/700));torre(b,H*(1-Math.pow(1-k,3)),niv);if(k<1)cuadro=requestAnimationFrame(paso)})(t0)}
Z.forEach((z,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',z[1]);b.innerHTML='<i></i>';b.onclick=()=>{alto();ir(i,1)};pts.appendChild(b)});
$$('.limite',capa).forEach(e=>e.addEventListener('click',()=>{alto();ir(Z.findIndex(z=>z[0]===e.dataset.z),1)}));
function alto(){clearInterval(auto);auto=null}
ir(0,1);if(!calma)auto=setInterval(()=>{if(!document.hidden&&scrollY<innerHeight*.7)ir((act+1)%6)},5000);
/* Del predio al edificio */
const b1=$('#b1');let m2=600,niv=4,reloj=[],cuenta=0;const ETI={l:'libre',d:'des',c:'con',p:'dep'};
function cifras(d,k){for(const i in ETI){$('#c-'+i).textContent=Predio.f(Math.round(d[ETI[i]]*(k[i]??1)))+(i==='p'?'':' m²')}}
function pinta(anima){reloj.forEach(clearTimeout);reloj=[];cancelAnimationFrame(cuenta);const d=Predio.dibuja(b1,{m2,niv,casa:anima});if(!anima||calma){b1.querySelector('.p-casa').remove();cifras(d,{});return}
 const q=s=>b1.querySelector(s),ani=(e,k,o)=>e.animate(k,Object.assign({duration:600,easing:'cubic-bezier(.2,.8,.3,1)',fill:'both'},o));
 cifras(d,{l:0,d:0,c:0,p:0});const sube=(i,dur)=>{const t0=performance.now();const v=parseFloat(d[ETI[i]]);(function r(t){const k=Math.min(1,(t-t0)/dur);$('#c-'+i).textContent=Predio.f(Math.round(v*(1-Math.pow(1-k,3))))+(i==='p'?'':' m²');if(k<1)cuenta=requestAnimationFrame(r)})(t0)};
 ani(q('.p-lote'),{opacity:[0,1]},{delay:300});ani(q('.p-casa'),{opacity:[1,0],transform:['none','translateY(-14px)']},{delay:1700,duration:700});
 ani(q('.p-libre'),{opacity:[0,1]},{delay:2300});ani(q('.p-des'),{opacity:[0,1]},{delay:3000});
 [...b1.querySelectorAll('.p-niv')].forEach((n,i)=>ani(n,{opacity:[0,1],transform:['translateY(-34px)','none']},{delay:3700+i*220,duration:520}));
 reloj.push(setTimeout(()=>sube('l',600),2300),setTimeout(()=>sube('d',600),3000),setTimeout(()=>sube('c',220*niv+500),3700),setTimeout(()=>sube('p',600),4200+220*niv))}
const grupo=(id,fn)=>{const g=$(id);g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;[...g.children].forEach(x=>x.setAttribute('aria-pressed',x===b));fn(+(b.dataset.v||b.textContent));pinta(false);if(!calma)[...b1.querySelectorAll('.p-niv')].forEach((n,i)=>n.animate({opacity:[0,1],transform:['translateY(-16px)','none']},{delay:i*60,duration:320,easing:'cubic-bezier(.2,.8,.3,1)',fill:'both'}))})};
grupo('#o-m',v=>m2=v);grupo('#o-n',v=>niv=v);$('#otra').onclick=()=>pinta(true);pinta(false);
const o1=new IntersectionObserver(e=>{if(e[0].isIntersecting){o1.disconnect();pinta(true)}},{threshold:.45});if(!calma)o1.observe(b1);
Predio.dibuja($('#b3'),{m2:600,niv:4});$('#b3 .p-casa').remove();
/* Tres pasos */
const ps=$('#pasos'),tabs=$$('[role=tab]',ps),lam=$$('.lam',ps),gui=$$('.guia',ps),pau=$('.pausa',ps);let n=0;
function pon(i,foco){n=i;tabs.forEach((t,k)=>{t.setAttribute('aria-selected',k===i);t.tabIndex=k===i?0:-1});lam.forEach((l,k)=>l.classList.toggle('on',k===i));gui.forEach((g,k)=>g.classList.toggle('on',k===i));if(foco)tabs[i].focus()}
const para=()=>{ps.classList.remove('corre');pau.classList.add('play');pau.setAttribute('aria-label','Reproducir')};const corre=()=>{ps.classList.add('corre');pau.classList.remove('play');pau.setAttribute('aria-label','Pausar')};
tabs.forEach((t,i)=>{t.onclick=()=>{para();pon(i)};t.onkeydown=e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){para();pon((n+k+3)%3,1)}}});
ps.addEventListener('animationend',e=>{if(e.animationName==='avance')pon((n+1)%3)});pau.onclick=()=>ps.classList.contains('corre')?para():corre();
if(calma)para();else new IntersectionObserver(e=>ps.classList.toggle('quieto',!e[0].isIntersecting),{threshold:.3}).observe(ps),corre();
})();
