/* Configuración única: mientras estén vacías no se abre ningún chat ni agenda real. */
const AGENDA_URL='',WHATSAPP_GENERAL='';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,movil=matchMedia('(max-width:767px)');
const CAT=window.CATALOGO,por=Object.fromEntries(CAT.map(p=>[p.h,p]));
const mon=n=>'$'+n.toLocaleString('es-MX',{minimumFractionDigits:2,maximumFractionDigits:2});
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const url=h=>`equipo-${h.toLowerCase()}.html`,nom=f=>f.replace(' (punto de venta)','');
/* pasos: copias a los lados para que la vuelta no tenga fin */
{const u=$('.cinta ul');if(u){const o=[...u.children],c=()=>o.map(e=>{const n=e.cloneNode(true);n.setAttribute('aria-hidden','true');$('button',n).tabIndex=-1;return n});u.prepend(...c());u.append(...c())}}
/* cabecera */
const tapa=$('.tapa');let y0=0;
addEventListener('scroll',()=>{const y=scrollY;tapa.classList.toggle('pega',y>4);if(Math.abs(y-y0)>4){tapa.classList.toggle('baja',y>y0&&y>120);y0=y}},{passive:true});
/* avisos */
(()=>{const a=$('.aviso'),p=$$('p',a),b=$$('button',a);let i=0,t;
const ir=d=>{const v=p[i];i=(i+d+p.length)%p.length;const n=p[i];p.forEach(e=>e!==v&&e.classList.remove('sale'));n.style.transition='none';n.style.transform=`translateX(${d*110}%)`;n.offsetWidth;n.style.transition='';n.style.transform='';v.classList.remove('on');v.style.transform=`translateX(${-d*110}%)`;setTimeout(()=>{if(p[i]!==v)v.style.transform=''},520);n.classList.add('on')};
const par=()=>clearInterval(t),and=()=>{par();if(!quieto)t=setInterval(()=>ir(1),4000)};
b[0].onclick=()=>ir(-1);b[1].onclick=()=>ir(1);['mouseenter','focusin'].forEach(e=>a.addEventListener(e,par));['mouseleave','focusout'].forEach(e=>a.addEventListener(e,and));and()})();
/* menús de escritorio */
const velo=$('#velo');let mt;
const mega=id=>{$$('.mega').forEach(m=>m.classList.toggle('on',m.id===id));$$('[data-mega]').forEach(b=>b.setAttribute('aria-expanded',b.dataset.mega===id));$('.cab').classList.toggle('abre',!!id);if(!capa)velo.classList.toggle('on',!!id)};
$$('[data-mega]').forEach(b=>{b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(mt);mt=setTimeout(()=>mega(b.dataset.mega),90)}});b.addEventListener('click',e=>{clearTimeout(mt);mega(e.detail===0&&b.getAttribute('aria-expanded')==='true'?null:b.dataset.mega)})});
$('.cab').addEventListener('pointerleave',()=>{clearTimeout(mt);mt=setTimeout(()=>mega(null),160)});$$('.mega').forEach(m=>m.addEventListener('pointerenter',()=>clearTimeout(mt)));
$$('.nav>:not([data-mega]),.iconos>*').forEach(e=>e.addEventListener('pointerenter',()=>{clearTimeout(mt);mt=setTimeout(()=>mega(null),90)}));
$('.cab').addEventListener('focusout',e=>{if(e.relatedTarget&&!$('.cab').contains(e.relatedTarget))mega(null)});
/* paneles */
let capa=null,vuelve=null;
const abre=id=>{mega(null);if(capa)cierra(false);else vuelve=document.activeElement;capa=$('#'+id);capa.inert=false;capa.classList.add('on');if(id!=='busca')velo.classList.add('on','alto');document.body.classList.add('fijo');setTimeout(()=>(id==='busca'?$('input',capa):$('.x',capa)).focus({preventScroll:true}),40)};
const cierra=(f=true)=>{if(!capa)return;capa.classList.remove('on');capa.inert=true;capa=null;velo.classList.remove('on','alto');document.body.classList.remove('fijo');if(f&&vuelve)vuelve.focus({preventScroll:true})};
velo.onclick=()=>{cierra();mega(null)};
addEventListener('keydown',e=>{if(e.key==='Escape'){const m=$('.mega.on');if(m){const b=$(`[data-mega=${m.id}]`);mega(null);b.focus()}else cierra()}
if(e.key==='Tab'&&capa){const f=$$('button:not(:disabled),a[href],input',capa).filter(x=>x.offsetParent);const a=f[0],z=f.at(-1);if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
/* cotización */
let car={};try{car=JSON.parse(localStorage.getItem('naresa-v3')||'{}')}catch{}
for(const h in car)if(!por[h])delete car[h];
const pinta=(nuevo,salto)=>{const k=Object.keys(car),n=k.reduce((a,h)=>a+car[h],0);$$('.cuenta').forEach(c=>{c.hidden=!n;c.textContent=n;if(salto){c.classList.remove('salta2');c.offsetWidth;c.classList.add('salta2')}});
const t=mon(k.reduce((a,h)=>a+car[h]*por[h].p,0)),pg=$('.cot');$('#carro footer').hidden=!n;$('#tot').textContent=t;const h1=n?(nuevo?'<p class="listo" role="status">Listo, lo agregamos a tu cotización.</p>':'')+k.map(h=>{const p=por[h];return`<div class="item"><span class="marco rec"><img src="img/p/${h}.webp" alt=""></span><div><h3><a href="${url(h)}">${esc(p.n)}</a></h3><div class="fila"><div class="cant"><button type="button" data-q="-1" data-h="${h}" aria-label="Quitar uno">−</button><span>${car[h]}</span><button type="button" data-q="1" data-h="${h}" aria-label="Agregar uno">+</button></div><span>${mon(p.p*car[h])}</span></div></div></div>`}).join(''):'<div class="vacio"><p>Aún no agregas equipos. Empieza por tu giro.</p><a class="pill" href="index.html#giros" data-ira="#giros">Ver giros</a></div>';$('#carro .cuerpo').innerHTML=h1;if(pg){$('.lista',pg).innerHTML=n&&nuevo?h1.replace(/<p class="listo".*?<\/p>/,''):h1;$('aside',pg).hidden=!n;$('.tot2',pg).textContent=t}
try{localStorage.setItem('naresa-v3',JSON.stringify(car))}catch{}};pinta();
/* buscador */
let ff='',fg='';const lim=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),fams=[...new Set(CAT.map(p=>p.f))];
const lista=()=>{const q=lim($('#busca input').value.trim()),r=CAT.filter(p=>p.m!=='GPaniz'&&(!ff||p.f===ff)&&(!fg||p.g.includes(fg))&&q.split(/\s+/).every(t=>lim(p.n+' '+p.f+' '+p.s).includes(t)));
$('.filtros').innerHTML=['',...fams].map(f=>`<button type="button" data-ff="${f}" aria-pressed="${f===ff}">${f?nom(f):'Todo'}</button>`).join('');
$('.res2>p').textContent=r.length?(fg?fg+' · ':'')+r.length+(r.length===1?' equipo':' equipos')+'. Disponibilidad sujeta a sucursal.':'No encontramos ese equipo. Prueba con otra palabra o pregunta a un asesor.';
$('.malla').innerHTML=r.map(p=>`<li class="prod"><a class="marco rec" href="${url(p.h)}" tabindex="-1" aria-hidden="true"><img src="img/p/${p.h}.webp" alt="" loading="lazy" width="300" height="300"></a><h3 title="${esc(p.n)}"><a href="${url(p.h)}">${esc(p.n)}</a></h3><div><span>${mon(p.p)}</span><button type="button" class="agr" data-add="${p.h}" aria-label="Agregar a cotización: ${esc(p.n)}"><span>Agregar a cotización</span><em>Agregar</em></button></div></li>`).join('')};
const buscar=(f='',g='')=>{ff=f;fg=g;$('#busca input').value='';lista();$('.res2').scrollTop=0;abre('busca');const a=$('.filtros [aria-pressed=true]');a&&a.scrollIntoView({block:'nearest',inline:'center'})};
$('#busca input').addEventListener('input',lista);
/* clics */
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;const d=b.dataset;
if(d.add){car[d.add]=(car[d.add]||0)+1;pinta(1,1);abre('carro')}else if(d.q){car[d.h]+=+d.q;if(car[d.h]<1)delete car[d.h];pinta();const zo=b.closest('.cot')?'.cot':'#carro',s=$(`${zo} [data-h="${d.h}"][data-q="${d.q}"]`)||$(zo+' .x,'+zo+' a');s&&s.focus()}
else if('ff'in d){ff=d.ff;const x=$('.filtros').scrollLeft;lista();$('.filtros').scrollLeft=x;$(`.filtros [data-ff="${ff}"]`).focus({preventScroll:true})}
else if(d.fam)buscar(d.fam);else if(d.giro)buscar('',d.giro);else if('busca'in d)buscar();else if(d.abre)abre(d.abre);else if(d.pop)popup(d.pop,d.eq);
else if(d.ira){cierra(false);const z=$(d.ira);if(z){e.preventDefault();z.scrollIntoView()}}else if(b.matches('.cajon .x,.busca .x'))cierra();else if(b.matches('.cajon a'))cierra(false);else if(d.ciu)ciudad(d.ciu)});
/* popup de tres pasos */
const pop=$('#pop'),D={nombre:'',correo:'',tel:'',giro:'',ciudad:''};let eq='',tema='asesor',dia=null,hora='',psal=null;
const TX={cotizacion:['¿A quién le preparamos la cotización?','tu cotización'],asesor:['¿Con quién tenemos el gusto?','tu proyecto'],servicio:['Cuéntanos quién eres y revisamos tu equipo.','el servicio de tu equipo']};
const GIR=['Restaurante y bar','Abarrotes y súper','Cocina económica y comedor industrial','Repostería','Carnicería','Ganadería','Acuícola y agrícola'],CIU=['Nogales','Hermosillo','Guaymas','Cd. Obregón','Navojoa','Los Mochis','Guasave','Culiacán','Zapopan','Otra ciudad'];
const X=$('.x').innerHTML,arr=(n,t)=>`<div class="arriba"><span>Paso ${n} de 3 · ${t}</span><button type="button" class="x" data-c aria-label="Cerrar">${X}</button></div>`;
const cam=(k,l,t,ex)=>`<div class="campo"><label for="p-${k}">${l}</label><input id="p-${k}" name="${k}" type="${t}" ${ex} value="${esc(D[k])}" aria-describedby="e-${k}"><p class="err" id="e-${k}" hidden></p></div>`,sel=(k,l,o)=>`<div class="campo"><label for="p-${k}">${l}</label><select id="p-${k}" name="${k}"><option value="">Opcional</option>${o.map(v=>`<option${D[k]===v?' selected':''}>${v}</option>`).join('')}</select></div>`;
const dias=(()=>{const r=[],d=new Date;d.setHours(12,0,0,0);while(r.length<5){d.setDate(d.getDate()+1);if(d.getDay()%6&&!['11-25','0-1'].includes(d.getMonth()+'-'+d.getDate()))r.push(new Date(d))}return r})();
const fdia=d=>d.toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'}).replace(',',''),HOR=['10:00','11:00','12:00','13:00','16:00','17:00'];
const p1=()=>{pop.innerHTML=arr(1,'Tus datos')+`<form class="paso" novalidate><h2 id="t-pop">${TX[tema][0]}</h2><p>Déjanos tus datos y elige cuándo quieres hablar con un asesor.</p>${cam('nombre','Nombre','text','autocomplete="name"')}${cam('correo','Correo','email','autocomplete="email"')}${cam('tel','Teléfono a 10 dígitos','tel','autocomplete="tel-national" inputmode="numeric"')}<div class="par">${sel('giro','¿Qué negocio tienes?',GIR)}${sel('ciudad','¿En qué ciudad estás?',CIU)}</div><button class="pill">Elegir día y hora</button><small>Usamos tus datos solo para atender tu solicitud.</small></form>`;
$('form',pop).oninput=e=>{D[e.target.name]=e.target.value;const x=$('#e-'+e.target.name);if(x&&!x.hidden){x.hidden=true;e.target.removeAttribute('aria-invalid')}};
$('form',pop).onsubmit=e=>{e.preventDefault();const v={nombre:D.nombre.trim().length>1?'':'Escribe tu nombre.',correo:/^\S+@\S+\.\S{2,}$/.test(D.correo.trim())?'':'Revisa tu correo, parece incompleto.',tel:D.tel.replace(/\D/g,'').replace(/^52(?=\d{10}$)/,'').length===10?'':'Tu teléfono debe tener 10 dígitos.'};let z;for(const k in v){const i=$('#p-'+k),x=$('#e-'+k);x.textContent=v[k];x.hidden=!v[k];v[k]?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid');if(v[k]&&!z)z=i}z?z.focus():p2()};foco($('#p-nombre'))};
const nm=()=>esc(D.nombre.trim().split(/\s+/)[0]),foco=e=>setTimeout(()=>e&&e.focus({preventScroll:true}),30);
const p2=()=>{pop.innerHTML=arr(2,'Tu llamada')+`<div class="paso"><h2 id="t-pop" tabindex="-1">${nm()}, ¿cuándo te llamamos?</h2><p>Elige el día y la hora que te queden mejor. Un asesor revisa contigo ${TX[tema][1]}.<br><b>Calendario de ejemplo</b></p><div class="dias">${dias.map((d,i)=>`<button type="button" data-d="${i}" aria-pressed="${dia===i}" aria-label="${fdia(d)}"><small>${d.toLocaleDateString('es-MX',{weekday:'short'})}</small>${d.getDate()}</button>`).join('')}</div><div class="horas">${HOR.map(h=>`<button type="button" data-hr="${h}" aria-pressed="${hora===h}">${h}</button>`).join('')}</div><p class="err" style="color:#b3261e;margin:0 0 8px" role="alert" hidden>Elige un día y una hora.</p><button type="button" class="pill" data-ok>Confirmar y seguir en WhatsApp</button><div class="pie2"><button type="button" class="sub" data-at="1">Atrás</button><button type="button" class="sub" data-wa>Prefiero WhatsApp</button></div></div>`;foco($('h2',pop));pop.scrollTop=0};
const mensaje=()=>{const f=dia!==null&&hora?` Elegí el ${fdia(dias[dia])} a las ${hora}`:'',c=D.ciudad&&D.ciudad!=='Otra ciudad'?D.ciudad:'',n=D.nombre.trim();
if(tema==='cotizacion'){const l=Object.keys(car).map(h=>`${car[h]} × ${por[h].n}`).join(', ');return`Hola, soy ${n}. ${l?`Quiero cotizar: ${l}.`:'Quiero una cotización.'}${c?` Mi negocio está en ${c}.`:''}${f?f+' para hablar con un asesor.':''}`}
if(tema==='servicio')return`Hola, soy ${n}. Necesito servicio técnico o una refacción.${c?` Estoy en ${c}.`:''}${f?f+'.':''}`;
if(eq&&por[eq])return`Hola, soy ${n}. Quiero información de ${por[eq].n}.${c?` Mi negocio está en ${c}.`:''}${f?f+'.':''}`;
return`Hola, soy ${n}. Quiero asesoría para equipar mi negocio${D.giro?` (${D.giro})`:''}${c?` en ${c}`:''}.${f?f+'.':''}`};
const p3=()=>{const cf=dia!==null&&hora,m=mensaje();pop.innerHTML=arr(3,'WhatsApp')+`<div class="paso"><h2 id="t-pop" tabindex="-1">Listo, ${nm()}. ${cf?'Ya elegiste tu horario.':'Seguimos por WhatsApp.'}</h2><p>${cf?`${fdia(dias[dia]).replace(/^./,c=>c.toUpperCase())}, ${hora}. Horario de ejemplo, por confirmar.`:'Tu mensaje ya está escrito; solo toca enviar.'}</p><div class="msj">${esc(m)}</div>${WHATSAPP_GENERAL?`<a class="pill" target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP_GENERAL}?text=${encodeURIComponent(m)}">Abrir WhatsApp</a><small>¿No se abrió? Llámanos al <a class="sub" href="tel:+526444640014">(644) 464-0014</a>.</small>`:`<a class="pill" href="tel:+526444640014">Llamar al (644) 464-0014</a><small>Vista previa: el número de WhatsApp está por confirmar y no se envió nada.</small>`}<div class="pie2"><button type="button" class="sub" data-at="2">Atrás</button><a class="sub" href="gracias.html">Terminar</a></div></div>`;try{sessionStorage.setItem("naresa-v3-msj",m)}catch{}if(WHATSAPP_GENERAL)open($('a.pill',pop).href,'_blank','noopener');foco($('h2',pop));pop.scrollTop=0};
function popup(t,q){eq=q||'';if(!pop.open)psal=capa?vuelve:document.activeElement;tema=t;cierra(false);mega(null);if(!pop.open)pop.showModal();document.body.classList.add('fijo');p1()}
pop.addEventListener('close',()=>{document.body.classList.remove('fijo');psal&&psal.focus({preventScroll:true})});
pop.addEventListener('click',e=>{if(e.target===pop)return pop.close();const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('c'in d)pop.close();else if(d.d){dia=+d.d;$('.err',pop).hidden=true;$$('[data-d]',pop).forEach(x=>x.setAttribute('aria-pressed',x===b))}else if(d.hr){hora=d.hr;$('.err',pop).hidden=true;$$('[data-hr]',pop).forEach(x=>x.setAttribute('aria-pressed',x===b))}else if('ok'in d){if(dia===null||!hora)$('.err',pop).hidden=false;else p3()}else if('wa'in d){dia=null;hora='';p3()}else if(d.at)d.at==='1'?p1():p2()});
$('#f-pie')&&($('#f-pie').onsubmit=e=>{e.preventDefault();D.correo=$('#pc').value.trim();popup('asesor')});
/* rieles */
$$('.riel').forEach(r=>{const cs=$$(`[data-riel="${r.id}"]`),it=[...r.children];let n=0;
const paso=()=>it[1].offsetLeft-it[0].offsetLeft,est=()=>{const i=Math.min(n-1,Math.round(r.scrollLeft/paso())),fin=r.scrollLeft>=r.scrollWidth-r.clientWidth-2;cs.forEach(c=>{const b=$$('button',c);b[0].disabled=r.scrollLeft<2;b[1].disabled=fin;$$('i',c).forEach((d,k)=>d.classList.toggle('on',k===(fin?n-1:i)))})};
const mide=()=>{n=Math.max(1,Math.round((r.scrollWidth-r.clientWidth)/paso())+1);cs.forEach(c=>$('.puntos',c).innerHTML='<i></i>'.repeat(n));est()};
cs.forEach(c=>$$('button',c).forEach((b,k)=>b.onclick=()=>desliza(r,(k?1:-1)*paso())));r.addEventListener('scroll',est,{passive:true});addEventListener('resize',mide);mide()});
function desliza(r,d){if(r._m)return;const a=r.scrollLeft,b=Math.max(0,Math.min(r.scrollWidth-r.clientWidth,a+d));if(quieto){r.scrollLeft=b;return}r._m=1;r.style.scrollSnapType='none';let t0;const f=t=>{t0??=t;const k=Math.min(1,(t-t0)/420),e=1-Math.pow(1-k,3);r.scrollLeft=a+(b-a)*e;if(k<1)requestAnimationFrame(f);else{r.style.scrollSnapType='';r._m=0}};requestAnimationFrame(f)}
/* sucursales */
const S={nogales:['Nogales','Calle Torres, Fundo Legal, Centro',['(631) 312-12-02','6313121202']],hermosillo:['Hermosillo','Av. Veracruz 89, San Benito<br>Av. Luis Donaldo Colosio y Mariano Matamoros #17, Centro',['(662) 210-40-01','6622104001']],guaymas:['Guaymas','García López 701, Col. Burócrata',['(622) 222-86-80','6222228680']],obregon:['Cd. Obregón','Calle Veracruz 425, Centro',['(644) 414-49-22','6444144922']],navojoa:['Navojoa','Talamante 606, Juárez',['(642) 421-47-44','6424214744']],mochis:['Los Mochis','Blvd. Antonio Rosales #259 Sur, Centro',['(668) 818-47-47','6688184747']],guasave:['Guasave','Emiliano Zapata 904, Centro',['(687) 138-22-22','6871382222']],culiacan:['Culiacán','Pide la ubicación a un asesor',null],zapopan:['Zapopan','Calle Independencia 44, Sta. María del Pueblito',0]};
function ciudad(k){const[c,d,t]=S[k];$$('.pt').forEach(p=>p.setAttribute('aria-pressed',p.dataset.ciu===k));$$('.ficha').forEach(f=>f.innerHTML=`<b>${c}</b>${d}<br>`+(t?`<a href="tel:+52${t[1]}">${t[0]}</a>`:t===0?'<a href="https://maps.app.goo.gl/kxEwiM7CurE47ypz9" target="_blank" rel="noopener">Cómo llegar</a>':'<a href="tel:+526444640014">(644) 464-0014</a>'))}if($('.pt'))ciudad('obregon');
/* películas */
let parado=quieto;const pel=$$('.film');
const carga=v=>{const m=movil.matches,n=v.dataset.film,q=v.getBoundingClientRect(),k=m?'movil':(Math.max(q.width,q.height*16/9)*Math.min(devicePixelRatio,2)>1500?'2560':'1280');v.poster=`media/${n}-poster${m?'-movil':''}.jpg`;return`media/${n}-${k}.mp4`};
/* una pelicula anda solo si esta a la vista y, en los pasos, solo la del centro */
const anda=v=>{const p=v.closest('.paso1');if(v._ve&&!parado&&(!p||p.classList.contains('cen'))){if(!v.src)v.src=v._s;v.paused&&v.play().catch(()=>{})}else v.pause()};
pel.forEach(v=>v._s=carga(v));movil.addEventListener('change',()=>pel.forEach(v=>{v._s=carga(v);if(v.src){v.src=v._s;anda(v)}}));
const io=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:s})=>{v._ve=s;anda(v)}),{rootMargin:'100px'});pel.forEach(v=>io.observe(v));
/* lejos de la vista o al salir de la página, la película se suelta para no gastar memoria */
const suelta=v=>{if(v.getAttribute('src')){v.pause();v.removeAttribute('src');v.load()}},lejos=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting||suelta(e.target)),{rootMargin:'1200px'});pel.forEach(v=>lejos.observe(v));
addEventListener('pagehide',()=>pel.forEach(suelta));addEventListener('pageshow',e=>e.persisted&&pel.forEach(anda));document.addEventListener('visibilitychange',()=>pel.forEach(v=>document.hidden?v.pause():anda(v)));
$$('.pausa').forEach(q=>q.onclick=e=>{parado=!parado;const b=e.currentTarget;b.setAttribute('aria-label',parado?'Reproducir videos':'Pausar videos');$('path',b).setAttribute('d',parado?'M3 1l10 6-10 6z':'M2 1h3v12H2zM9 1h3v12H9z');pel.forEach(anda)});
/* aparición */
const oa=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('si');oa.unobserve(e.target)}}),{threshold:.2});$$('.ve,.equipos,.ver').forEach(e=>oa.observe(e));$$('.pt').forEach((p,i)=>p.style.transitionDelay=i*60+'ms');

/* página de gracias */
if($('#wa')&&WHATSAPP_GENERAL){const a=$('#wa');let m='';try{m=sessionStorage.getItem('naresa-v3-msj')||''}catch{}a.href=`https://wa.me/${WHATSAPP_GENERAL}?text=${encodeURIComponent(m)}`;a.textContent='Abrir WhatsApp';a.target='_blank';a.rel='noopener';$('.previa').remove()}
/* filtro de la parrilla: cada equipo viaja a su nuevo lugar */
const EA='cubic-bezier(.25,.46,.45,.94)';
$$('.pa').forEach(pa=>{const ul=$('.cuad',pa),it=[...ul.children],eqs=it.filter(e=>e.matches('.eq')),bs=$$('.fil button',pa),cat='cat'in pa.dataset,h=$('.ca h1');let mar='';
const pone=(f,sin)=>{const b=bs.find(x=>x.dataset.f===f)||bs[0];f=b.dataset.f;bs.forEach(x=>x.setAttribute('aria-pressed',x===b));b.scrollIntoView&&!sin&&b.parentNode.scrollTo({left:b.offsetLeft-40,behavior:quieto?'auto':'smooth'});
const vh=innerHeight,cer=e=>{const q=e.getBoundingClientRect();return q.width&&q.bottom>-300&&q.top<vh+300?q:null},A=new Map(it.map(e=>[e,cer(e)]));
eqs.forEach(e=>e.hidden=!!(f&&e.dataset.e!==f)||!!(mar&&e.dataset.m!==mar));
it.filter(e=>e.matches('.ancha')).forEach(e=>e.hidden=!!f);const n=eqs.filter(e=>!e.hidden).length;$('.num',pa).textContent=n;$('.barra2 p',pa).lastChild.textContent=n===1?' equipo':' equipos';
const al=$('.alta',pa);al&&al.classList.toggle('fuego',f==='fuego');
if(cat){h.textContent=mar?$('.eq:not([hidden]) small',pa).textContent:(f?b.textContent:h.dataset.t);$('.ca p').textContent=mar?'Equipos de esta marca en el catálogo.':b.dataset.l}
if(sin||quieto)return;it.forEach(e=>{if(e.hidden)return;const a=A.get(e),z=cer(e);if(!z)return;if(a){const zo=e.currentCSSZoom||1,x=(a.left-z.left)/zo,y=(a.top-z.top)/zo;if(x||y)e.animate([{transform:`translate(${x}px,${y}px)`},{transform:'none'}],{duration:450,easing:EA})}else e.animate([{opacity:0,transform:'scale(.96)'},{opacity:1,transform:'none'}],{duration:350,easing:EA,delay:100,fill:'backwards'})})};
bs.forEach(b=>b.onclick=()=>{mar='';pone(b.dataset.f);if(cat)history.replaceState(null,'',b.dataset.f?'?familia='+b.dataset.f:location.pathname)});
if(cat){const u=new URLSearchParams(location.search);mar=u.get('marca')||'';if(mar&&!eqs.some(e=>e.dataset.m===mar))mar='';if(mar||u.get('familia'))pone(u.get('familia')||'',1)}});
/* báscula: el peso sube cuando la mano pone la fruta */
const ps=$('.peso');if(ps){ps.closest('.teja').classList.add('pesa');const b=$('b',ps),v=$('video',ps.parentNode);if(!quieto){let u='';const f=()=>{const t=v.currentTime,k=Math.max(0,Math.min(1,(t-.6)/1.9)),e=1-Math.pow(1-k,4),os=k>0&&k<1?Math.sin(t*16)*.02*(1-k):0,fin=v.duration?Math.max(0,Math.min(1,(v.duration-t)/.5)):1,s=(Math.max(0,Math.round((1.25*e+os)*fin*200)/200)).toFixed(3);if(s!==u)b.textContent=u=s;if(!v.paused)requestAnimationFrame(f);else v._r=0};v.addEventListener('playing',()=>{if(!v._r){v._r=1;requestAnimationFrame(f)}})}}
/* el corte */
const co=$('.corte');if(co){const l=()=>co.classList.add('va');quieto?co.remove():setTimeout(l,150)}
/* pasos */
const cp=$('.pasos');if(cp){const ul=$('.cinta ul',cp),li=[...ul.children],N=li.length/3;let i=N+2;const pz=()=>li[1].offsetLeft-li[0].offsetLeft;
const va=(n,d)=>{i=n;ul.style.transition=d&&!quieto?'transform .93s linear(0,0.253 1.7%,0.438 6.9%,0.592 12.2%,0.711 17.5%,0.797 23.0%,0.859 28.4%,0.903 33.7%,0.933 39.1%,0.954 44.4%,0.969 49.8%,0.979 55.2%,0.985 60.5%,0.99 66.0%,0.995 76.8%,1)':'none';ul.style.transform=`translateX(${-i*pz()}px)`;li.forEach((e,k)=>{e.classList.toggle('cen',k===i);$('button',e).setAttribute('aria-pressed',k===i)});$$('video',ul).forEach(anda)};
/* vuelta sin fin: antes de avanzar vuelve al bloque central, sin que se note */
const pasa=d=>{let j=i;if(i+d>2*N)j=i-N;else if(i+d<N-1)j=i+N;if(j!==i){const y=new DOMMatrix(getComputedStyle(ul).transform).e-(j-i)*pz();cp.classList.add('seco');va(j);ul.style.transform=`translateX(${y}px)`;ul.offsetWidth;cp.classList.remove('seco')}va(j+d,1)};
li.forEach((e,k)=>$('button',e).onclick=()=>{const d=k-i;d&&pasa(d)});$$('.ctrl button',cp).forEach((b,k)=>b.onclick=()=>pasa(k?1:-1));addEventListener('resize',()=>va(i));va(i);
let x0=null;ul.addEventListener('pointerdown',e=>x0=e.clientX);addEventListener('pointerup',e=>{if(x0!==null&&Math.abs(e.clientX-x0)>40)pasa(e.clientX<x0?1:-1);x0=null})}
/* visor */
const vi=$('.visor');if(vi)$$('.li button',vi).forEach(b=>b.onclick=()=>{const p=por[b.dataset.v],a=$('.esce',vi),m=$('img',a);$$('.li button',vi).forEach(x=>x.setAttribute('aria-pressed',x===b));m.src=`img/p/${p.h}.webp`;m.alt=p.n;m.classList.remove('entra');m.offsetWidth;m.classList.add('entra');a.href=url(p.h);$('.esc h3',vi).textContent=$('b',b).textContent;$('.esc p',vi).textContent=$('small',b).textContent;if(movil.matches)a.scrollIntoView({block:'center',behavior:quieto?'auto':'smooth'})});
/* puntos en teléfono */
$$('.pts').forEach(d=>{const u=d.previousElementSibling,n=u.children.length;d.innerHTML='<i></i>'.repeat(n);const f=()=>{const w=u.children[1].offsetLeft-u.children[0].offsetLeft,i=u.scrollLeft>=u.scrollWidth-u.clientWidth-2&&u.scrollLeft>0?n-1:Math.round(u.scrollLeft/w);[...d.children].forEach((x,k)=>x.classList.toggle('on',k===i))};u.addEventListener('scroll',f,{passive:true});f()});
