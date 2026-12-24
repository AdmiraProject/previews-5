(()=>{'use strict';const{$,$$,chico,pestanas}=window.VC,D=window.VCY;
/* muro */
const muro=$('.muro'),lozas=$$('.loza',muro),nota=$('.nota'),todo=$('.todo'),base=nota.textContent;let sel=null,grande=null;
const de=v=>lozas.filter(l=>l.dataset.v===v).sort((a,b)=>(b.dataset.f===grande)-(a.dataset.f===grande)||D.prim.includes(b.dataset.f)-D.prim.includes(a.dataset.f));
const pon=(l,x,y,w,h,d)=>{l.classList.remove('fuera');for(const[k,v]of[['x',x],['y',y],['w',w],['h',h]])l.style.setProperty('--'+k,v.toFixed(2)+'px');l.style.setProperty('--d',(d||0)+'ms');l.tabIndex=0};
const quita=l=>{l.classList.add('fuera');l.tabIndex=-1};
const nitida=l=>{const i=l.firstElementChild,s='img/muro/'+l.dataset.f+'-g.webp';if(i.getAttribute('src')===s)return;const n=new Image;n.src=s;n.decode().then(()=>i.src=s).catch(()=>{})};
const precio=t=>t.p?'Desde '+t.p+' MXN':t.c;
const ficha=(v,x,y,w,h,d,sola)=>{const t=D.viajes[v],f=document.createElement('article');f.className='ficha'+(sola?' sola':'');f.style.cssText=`left:${x}px;top:${y}px;width:${w}px;${h?`height:${h}px;`:''}--d:${d}ms`;
 f.innerHTML=`<h3>${t.n}</h3><p>${sola?t.c+', '+t.d+' días':t.c}</p>${sola?`<p class="ruta">${t.r}</p>`:`<p>${t.d} días</p>`}<p class="pr">${precio(t)}</p><button class="b${sola?' p':''}" type="button" data-pide="${v}" aria-label="Aparta tu lugar en ${t.n}">Aparta tu lugar</button><a class="enlace" href="viajes-grupales/${v}/" aria-label="Ver el viaje ${t.n}">Ver el viaje</a>`;muro.append(f);return f};
const trio=(L,x,y,w,h,alto,n)=>{const g=8;if(alto){const a=Math.round((h-g)*.62),b=(w-g)/2;pon(L[0],x,y,w,a,n*50);pon(L[1],x,y+a+g,b,h-a-g,n*50+35);pon(L[2],x+b+g,y+a+g,b,h-a-g,n*50+70)}
 else{const a=Math.round((w-g)*.64);pon(L[0],x,y,a,h,n*50);pon(L[1],x+a+g,y,w-a-g,(h-g)/2,n*50+35);pon(L[2],x+a+g,y+(h+g)/2,w-a-g,(h-g)/2,n*50+70)}};
const acomoda=()=>{const m=chico.matches,W=muro.clientWidth,g=m?6:8;$$('.ficha',muro).forEach(f=>f.remove());muro.classList.toggle('con',!!sel);todo.classList.toggle('si',!!sel);
 if(!sel){const cols=m?4:10,filas=m?5:4,H=m?Math.round(W*1.246):603,cw=(W-g*(cols-1))/cols,ch=(H-g*(filas-1))/filas;muro.style.setProperty('--alto',H+'px');
  lozas.forEach((l,i)=>{const c=(m?D.tel:D.esc)[l.dataset.f];if(!c)return quita(l);pon(l,c[0]*(cw+g),c[1]*(ch+g),cw*c[2]+g*(c[2]-1),ch*c[3]+g*(c[3]-1),(c[0]+c[1])*22)});return}
 const n=sel.length;lozas.forEach(l=>{if(!sel.includes(l.dataset.v))quita(l)});
 if(m){let y=0;sel.forEach((v,i)=>{const L=de(v),h=n===1?300:190;trio(L,0,y,W,h,n===1,i);y+=h+g;const f=ficha(v,0,y,W,0,250+i*70,n===1);y+=f.offsetHeight+(i<n-1?24:0)});muro.style.setProperty('--alto',y+'px')}
 else if(n===1){ficha(sel[0],0,0,360,603,300,true);trio(de(sel[0]),368,0,W-368,603,false,0)}
 else{const w=(W-g*(n-1))/n,fh=n>3?196:188;sel.forEach((v,i)=>{const x=i*(w+g);trio(de(v),x,0,w,603-fh-g,n>2,i);ficha(v,x,603-fh,w,fh,300+i*70)})}
 lozas.forEach(l=>{if(!l.classList.contains('fuera'))nitida(l)})};
const muestra=(v,txt)=>{sel=v;if(!v)grande=null;nota.textContent=v?((txt?txt+' ':'')+'Precio por persona, en habitación doble. Puede cambiar.'):base;acomoda()};
const marca=b=>$$('.ops button').forEach(x=>x.setAttribute('aria-pressed',x===b));
$$('.ops button').forEach(b=>b.onclick=()=>{const ya=b.getAttribute('aria-pressed')==='true';marca(ya?null:b);grande=null;const o=D.op[b.dataset.k][b.dataset.i];ya?muestra(null):muestra(o.v,o.n);if(!ya&&$('.muro').getBoundingClientRect().top>innerHeight*.45)$('#muro').scrollIntoView()});
pestanas($('.elige [role=tablist]'),t=>$$('.ops').forEach(o=>o.hidden=o.id!==t.getAttribute('aria-controls')));
todo.onclick=()=>{marca(null);muestra(null);$('.elige [role=tab][aria-selected=true]').focus({preventScroll:true})};
lozas.forEach(l=>l.onclick=()=>{grande=l.dataset.f;if(!(sel&&sel.length===1))marca(null);muestra([l.dataset.v])});
acomoda();requestAnimationFrame(()=>requestAnimationFrame(()=>muro.classList.add('listo')));
let an=innerWidth;addEventListener('resize',()=>{if(innerWidth===an)return;an=innerWidth;muro.classList.remove('listo');acomoda();requestAnimationFrame(()=>muro.classList.add('listo'))});
document.fonts&&document.fonts.ready.then(()=>sel&&acomoda());

/* historias */
const lis=$('.lis'),panel=$('.panel'),hueco=panel.parentNode,sitio=()=>{chico.matches?$('[aria-selected=true]',lis).after(panel):hueco.append(panel)};
const apa=$('.hist .apa');pestanas($('.lis'),t=>{$$('.pan').forEach(p=>p.classList.toggle('on',p.id===t.getAttribute('aria-controls')));apa.dataset.pide=t.dataset.v;$('.verv').href=`viajes-grupales/${t.dataset.v}/`;sitio()});sitio();chico.addEventListener('change',sitio);
})();
