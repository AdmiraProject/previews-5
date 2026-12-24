(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const quieto=matchMedia("(prefers-reduced-motion:reduce)").matches,lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),suave=v=>v*v*(3-2*v);

/* listas que abren y cambian la foto */
$$(".acor-item").forEach(li=>{const b=$(".acor-b",li),caja=li.closest("[data-acor]"),p=$(".acor-p>div",li);
 b.addEventListener("click",()=>{const si=!li.classList.contains("abierto");
  if(si&&!caja.dataset.varias)$$(".acor-item.abierto",caja).forEach(o=>o!==li&&cierra(o));
  li.classList.toggle("abierto",si);b.setAttribute("aria-expanded",si);
  if(si&&li.dataset.foto){const F=$$(".acor-fotos img",caja);if(F.some(i=>i.dataset.foto===li.dataset.foto))F.forEach(i=>i.classList.toggle("ve",i.dataset.foto===li.dataset.foto));const t=$(".pie-foto",caja);if(t&&li.dataset.pie)t.textContent=li.dataset.pie}
  if(si){const c=$("input,select",p);if(c)setTimeout(()=>c.focus({preventScroll:true}),quieto?0:120)}})});
const cierra=o=>{o.classList.remove("abierto");$(".acor-b",o).setAttribute("aria-expanded",false)};

/* catalogo: los filtros viven en la direccion */
const fil=$("#filtros");
if(fil){const F=$$(".ficha"),q=new URLSearchParams(location.search),K=["destino","mes","precio","dias"],cta=$("#cuantos"),vac=$(".vacio"),quita=$$("[data-quita]");
 K.forEach(k=>{const v=q.get(k);if(v&&[...fil[k].options].some(o=>o.value===v))fil[k].value=v});
 const pasa=f=>K.every(k=>!fil[k].value||(f.dataset[k]||"").split(" ").includes(fil[k].value));
 const pinta=()=>{let n=0;F.forEach(f=>{const si=pasa(f);f.hidden=!si;n+=si});cta.textContent=n===1?"1 viaje":`${n} viajes`;vac.hidden=n>0;quita[0].hidden=!K.some(k=>fil[k].value);
  const u=new URLSearchParams();K.forEach(k=>fil[k].value&&u.set(k,fil[k].value));history.replaceState(null,"",location.pathname+(u.size?"?"+u:"")+location.hash)};
 fil.addEventListener("change",pinta);fil.addEventListener("submit",e=>e.preventDefault());
 quita.forEach(b=>b.addEventListener("click",()=>{K.forEach(k=>fil[k].value="");pinta();fil.destino.focus({preventScroll:true})}));pinta()}

/* los meses: cambia solo cada 5 s hasta que la persona elige */
const mes=$(".meses");
if(mes){const B=$$("li button",mes),I=$$(".mes-foto",mes),D=$$(".mes-dato",mes);let i=0,solo=!quieto,vista=false,t=0;
 const pon=n=>{i=(n+B.length)%B.length;B.forEach((b,k)=>b.setAttribute("aria-pressed",k===i));I.forEach((e,k)=>e.classList.toggle("ve",k===i));D.forEach((e,k)=>{e.classList.toggle("ve",k===i);e.inert=k!==i})};
 B.forEach((b,k)=>{b.addEventListener("click",()=>{solo=false;pon(k)});b.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse"){solo=false;pon(k)}});b.addEventListener("focus",()=>{if(b.matches(":focus-visible")){solo=false;pon(k)}})});
 mes.addEventListener("focusin",()=>solo=false);
 new IntersectionObserver(([e])=>{vista=e.intersectionRatio>.55;if(e.isIntersecting)$$("img",mes).forEach(x=>x.loading="eager")},{threshold:[0,.55,.6]}).observe(mes);
 setInterval(()=>{if(!solo||!vista||document.hidden||$("dialog[open]")||$(".menu.abierto")){t=0;return}t+=100;if(t>=5000){t=0;pon(i+1)}},100);pon(0)}

/* escenas ligadas al avance de la pagina */
const escena=(s,dibuja)=>{if(!s||quieto)return;s.classList.add("viva");let meta=0,p=-1,corre=false,t=0;
 const cuadro=ts=>{const d=Math.min(60,ts-t||16);t=ts;p+=(meta-p)*(1-Math.exp(-d/110));if(Math.abs(meta-p)<.0002){p=meta;corre=false}dibuja(p);if(corre)requestAnimationFrame(cuadro)};
 const lee=()=>{meta=lim((scrollY-s.offsetTop)/(s.offsetHeight-innerHeight));if(p<0||Math.abs(meta-p)>.6){p=meta;dibuja(p)}if(p!==meta&&!corre){corre=true;t=performance.now();requestAnimationFrame(cuadro)}};
 addEventListener("scroll",lee,{passive:true});addEventListener("resize",()=>{lee();dibuja(p)});lee()};
const vel=$(".velada");
if(vel){const N=$(".noche-c",vel),[a,b]=$$(".velada-t",vel),im=$(".tarde img",vel);
 escena(vel,p=>{const o=suave(lim((p-.3)/.32));N.style.opacity=o;N.style.visibility=o>0?"visible":"hidden";im.style.transform=`scale(${1.02+.07*p})`;
  a.style.opacity=1-lim((p-.24)/.12);a.style.transform=`translateY(${-30*lim((p-.24)/.12)}px)`;a.style.visibility=p>.37?"hidden":"visible";
  const k=lim((p-.6)/.14);b.style.opacity=k;b.style.transform=`translateY(${(1-suave(k))*28}px)`;b.style.visibility=k>0?"visible":"hidden"})}
const arc=$(".arco");
if(arc){const f=$(".arco-film",arc),t=$(".arco-t",arc),c=$(".arco-c",arc);
 escena(arc,p=>{const W=innerWidth,H=innerHeight,m=W<768,o=suave(lim((p-.1)/.6)),w=m?W*.62:Math.min(420,W*.3),h=m?H*.46:H*.52,ab=m?H*.2:H*.07,q=1-o;
  const lado=(W-w)/2*q,arriba=(H-h-ab)*q,abajo=ab*q,r=w/2*q;
  f.style.clipPath=`inset(${arriba}px ${lado}px ${abajo}px ${lado}px round ${r}px ${r}px 0 0)`;
  t.style.opacity=1-lim((p-.12)/.16);t.style.transform=`translateY(${-40*lim((p-.12)/.16)}px)`;
  c.style.opacity=lim((p-.72)/.12)})}

/* recorrido: las ciudades se encienden en orden */
const tr=$(".trayecto");
if(tr){const L=$$("li",tr);if(quieto)L.forEach(l=>l.classList.add("pasa"));else{const v=()=>{const r=tr.getBoundingClientRect(),p=lim((innerHeight*.86-r.top)/(r.height*.75+innerHeight*.16)),n=Math.ceil(p*L.length);L.forEach((l,i)=>l.classList.toggle("pasa",i<n))};addEventListener("scroll",v,{passive:true});addEventListener("resize",v);v()}}

/* a la medida: la frase se escribe con las respuestas */
const car=$("#carta");
if(car){const C={destino:"",fechas:"",personas:"",presupuesto:""},V={destino:"un lugar nuevo",fechas:"en tus fechas",personas:"los que vayan",presupuesto:"por definir"};
 const min=s=>s.trim().replace(/\s+/g," ").replace(/[.{}<>]+$/,"").slice(0,60);
 const lee=()=>{C.destino=min($("#m-destino").value);C.fechas=$("#m-fechas").value;C.personas=$("#m-personas").value;C.presupuesto=$("#m-presupuesto").value};
 /* la ultima palabra va pegada a su coma o punto */
 const escribe=(h,t)=>{const i=t.lastIndexOf(" ")+1,[a,b]=$$(".t",h),u=$(".ult",h);a.textContent=t.slice(0,i);b.textContent=t.slice(i);u.classList.toggle("larga",t.length-i>14)};
 $$("[data-hueco]").forEach(h=>h.dataset.dice=V[h.dataset.hueco]);
 const pinta=()=>{const antes={...C};lee();for(const k in C)$$(`[data-hueco=${k}]`).forEach(h=>{const t=C[k]||V[k];if(h.dataset.dice!==t){h.dataset.dice=t;escribe(h,t);if(antes[k]!==C[k]&&k!=="destino"){h.classList.remove("nuevo");h.offsetWidth;h.classList.add("nuevo")}}h.classList.toggle("falta",!C[k])});
  $$(".acor-item").forEach(l=>{const k=l.dataset.campo;$(".dicho",l).textContent=C[k]?C[k][0].toUpperCase()+C[k].slice(1):l.dataset.nombre})};
 $("#medida").addEventListener("input",pinta);$("#medida").addEventListener("submit",e=>{e.preventDefault();const a=$(".acor-item.abierto"),n=a?.nextElementSibling;n?$(".acor-b",n).click():car.scrollIntoView({behavior:quieto?"auto":"smooth",block:"center"})});
 $$("#medida select").forEach(s=>s.addEventListener("change",()=>{const n=s.closest(".acor-item").nextElementSibling;n&&setTimeout(()=>{if(!n.classList.contains("abierto"))$(".acor-b",n).click()},quieto?0:450)}));
 $$("[data-hueco]").forEach(h=>{h.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();h.click()}});h.addEventListener("click",()=>{const l=$(`.acor-item[data-campo=${h.dataset.hueco}]`);$(".acor").scrollIntoView({behavior:quieto?"auto":"smooth",block:"center"});if(!l.classList.contains("abierto"))$(".acor-b",l).click();else $("input,select",l).focus({preventScroll:true})})});
 $("#pide").addEventListener("click",()=>{lee();const p=[C.destino&&`Quiero viajar a ${C.destino}`,C.fechas,C.personas&&`somos ${C.personas}`,C.presupuesto&&`con un presupuesto por persona ${C.presupuesto}`].filter(Boolean);
  window.abreCita({tipo:"medida",pedido:p.length?(C.destino?"":"Quiero un viaje a mi medida: ")+p.join(", ")+".":""})});
 pinta()}

/* barra del viaje en movil: entra cuando la portada sale y se quita al llegar al pie */
const bar=$(".barra");
if(bar){const v=()=>{const c=$(".cara").getBoundingClientRect().bottom<80,p=$(".pie").getBoundingClientRect().top<innerHeight+40;bar.classList.toggle("ve",c&&!p);bar.inert=!(c&&!p)};addEventListener("scroll",v,{passive:true});v()}
})();
document.querySelectorAll("[data-wa-directo]").forEach(a=>a.href=`https://wa.me/${window.AJUSTES.WHATSAPP_VIAJES}?text=${encodeURIComponent("Hola, quiero viajar con ustedes.")}`);
if(new URLSearchParams(location.search).get("de")==="boda"){const a=document.querySelector(".corta .boton");if(a){a.href="bodas-en-playa.html";a.textContent="Volver a bodas"}}
