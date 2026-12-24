(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],D=window.VCY,C=window.CONFIG;
const chico=matchMedia('(max-width:1023px)'),quieto=matchMedia('(prefers-reduced-motion:reduce)');
/* pestañas con teclado */
const pestanas=(l,f)=>{const b=$$('[role=tab]',l);const ir=x=>{b.forEach(y=>{const s=y===x;y.setAttribute('aria-selected',s);y.tabIndex=s?0:-1});f(x)};
 b.forEach((x,i)=>{x.onclick=()=>ir(x);x.onkeydown=e=>{const n={ArrowRight:i+1,ArrowDown:i+1,ArrowLeft:i-1,ArrowUp:i-1}[e.key];if(n===undefined)return;e.preventDefault();const y=b[(n+b.length)%b.length];y.focus();ir(y)}});return ir};

window.VC={$,$$,chico,quieto,pestanas};
pestanas($('.pest'),t=>$$('.ligas ul').forEach(u=>u.classList.toggle('on',u.id===t.getAttribute('aria-controls'))));

/* reseñas */
if($('.cita')){const citas=$$('.cita'),av=$$('.avan button');let q=0;const cita=n=>{q=(n+citas.length)%citas.length;citas.forEach((c,i)=>{c.classList.toggle('on',i===q);i===q?c.removeAttribute('aria-hidden'):c.setAttribute('aria-hidden','true')});av.forEach((b,i)=>b.setAttribute('aria-current',i===q));alto()};const cj=$('.citas'),alto=()=>{cj.style.height=chico.matches?citas[q].offsetHeight+'px':''};alto();document.fonts.ready.then(alto);addEventListener('resize',alto);
$('.fl.i').onclick=()=>cita(q-1);$('.fl.d').onclick=()=>cita(q+1);av.forEach((b,i)=>b.onclick=()=>cita(i));let tx=0,ty=0;cj.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});cj.addEventListener('touchend',e=>{const x=e.changedTouches[0].clientX-tx,y=e.changedTouches[0].clientY-ty;if(Math.abs(x)>40&&Math.abs(x)>Math.abs(y))cita(q+(x<0?1:-1))},{passive:true})}

/* entradas y película */
const io=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ya');io.unobserve(e.target)}}),{threshold:.2});$$('.rev').forEach(r=>io.observe(r));
$$('video[data-g]').forEach(pel=>{if(innerWidth<768)pel.poster=pel.poster.replace(/\.jpg$/,'-m.jpg')});
$$('video[data-g]').forEach(pel=>new IntersectionObserver(([e])=>{if(quieto.matches)return;if(e.isIntersecting){if(!pel.src)pel.src=innerWidth<768?pel.dataset.m:pel.dataset.g;pel.play().catch(()=>{})}else pel.pause()},{rootMargin:'200px'}).observe(pel));

/* botón al pie en teléfono: solo cuando no se ve otro botón de la página ni el pie */
const flo=$('.flota');if(flo){const ve=new Set,pon=()=>flo.classList.toggle('si',!ve.size);const o=new IntersectionObserver(E=>{E.forEach(e=>e.isIntersecting?ve.add(e.target):ve.delete(e.target));pon()});$$('main [data-pide]').filter(b=>!flo.contains(b)).concat($('.pie')).forEach(b=>o.observe(b))}

/* menú */
const ham=$('.ham'),menu=$('.menu'),abre=s=>{menu.classList.toggle('on',s);ham.setAttribute('aria-expanded',s);document.body.style.overflow=s?'hidden':''};
ham.onclick=()=>abre(!menu.classList.contains('on'));menu.onclick=e=>{if(e.target.closest('a,button'))abre(false)};addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('on')){abre(false);ham.focus()}});chico.addEventListener('change',()=>abre(false));

/* ventana: datos, calendario, WhatsApp */
const dlg=$('#ventana'),v=$('.vent');let e={},vuelve=null;
const TX='<button class="x" type="button" aria-label="Cerrar" data-x><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 5l14 14M19 5 5 19"/></svg></button>';
const nombre=t=>D.viajes[t]?.n||D.pro[t]||'';
const titulo=()=>{const t=e.tema;if(t==='boda')return'Cotiza tu boda';if(t==='medida')return'Cuéntanos tu viaje';if(t==='pro')return'Cotiza un Viaje Pro';if(D.pro[t])return'Cotiza '+D.pro[t];if(D.viajes[t])return'Aparta tu lugar en '+D.viajes[t].n;return'Aparta tu lugar'};
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mensaje=()=>{const t=e.tema,n=e.nombre,cita=e.fecha&&e.hora?` Elegí el ${e.fecha} a las ${e.hora}`:'';let m;
 if(t==='boda')m=`Hola, soy ${n}. Quiero cotizar mi boda en playa.`;
 else if(D.pro[t])m=`Hola, soy ${n}. Quiero cotizar ${D.pro[t]}.`;
 else if(t==='pro')m=`Hola, soy ${n}. Quiero cotizar un Viaje Pro.`;
 else if(D.viajes[t]){const c=D.viajes[t].c,s=/\d{4}$/.test(c)&&!/^Varias/.test(c)?` (${c})`:'';m=`Hola, soy ${n}. Quiero apartar mi lugar en el viaje grupal ${D.viajes[t].n}${s}.`;return m+(cita?cita+' para la llamada.':'')}
 else if(t==='medida'){const p=e.plan||{};m=`Hola, soy ${n}. Quiero un viaje a la medida${p.destino?' a '+p.destino:''}.`+(p.fechas?` Fechas: ${p.fechas}.`:'')+(p.personas?` Personas: ${p.personas}.`:'')+(p.presupuesto?` Presupuesto por persona: ${p.presupuesto}.`:'')}
 else m=`Hola, soy ${n}. Quiero viajar con ustedes.`;
 return m+(cita?cita+'.':'')};
const liga=()=>`https://wa.me/${e.tema==='boda'?C.WHATSAPP_BODAS:C.WHATSAPP_VIAJES}?text=${encodeURIComponent(mensaje())}`;
const foco=()=>{const h=$('h2',v);h.tabIndex=-1;h.style.outline='none';h.focus()};
const valida=(f,id)=>{const d={};for(const k of['nombre','correo','tel'])d[k]=f[k].value.trim();const er={nombre:d.nombre.length>1?'':'Escribe tu nombre.',correo:/^\S+@\S+\.\S{2,}$/.test(d.correo)?'':'Revisa tu correo.',tel:d.tel.replace(/\D/g,'').replace(/^52(?=\d{10}$)/,'').length===10?'':'Escribe un teléfono de 10 dígitos.'};let p=null;
  for(const k in er){f[k].setAttribute('aria-invalid',!!er[k]);f[k].setAttribute('aria-describedby',id+k);$('#'+id+k).textContent=er[k];if(er[k]&&!p)p=f[k]}if(p){p.focus();return null}return d};
const paso1=()=>{const op=(k,t)=>`<option value="${k}"${e.tema===k?' selected':''}>${t}</option>`;
 v.innerHTML=TX+`<h2 id="vt">${titulo()}</h2><p>Te llamamos y resolvemos tus dudas.</p><form novalidate>
 <label>Nombre<input name="nombre" autocomplete="name" value="${esc(e.nombre||'')}"><span class="err" id="e-nombre"></span></label><label>Correo<input name="correo" type="email" autocomplete="email" value="${esc(e.correo||'')}"><span class="err" id="e-correo"></span></label><label>Teléfono<input name="tel" type="tel" inputmode="tel" autocomplete="tel-national" value="${esc(e.tel||'')}"><span class="err" id="e-tel"></span></label>
 <label>Viaje<select name="tema">${op('','Todavía no sé')}<optgroup label="Viajes grupales">${Object.entries(D.viajes).map(([k,t])=>op(k,t.n)).join('')}</optgroup><optgroup label="Viajes Pro">${op('pro','Todavía no sé cuál')}${Object.entries(D.pro).map(([k,t])=>op(k,t)).join('')}</optgroup><optgroup label="A tu manera">${op('boda','Boda en playa')}${op('medida','Viaje a la medida')}</optgroup></select></label>
 <button class="b p" type="submit">Elegir horario</button><div class="sec"><button type="button" class="enlace" data-wa>Prefiero WhatsApp</button></div><p class="av">Al continuar aceptas el <a href="${document.documentElement.dataset.r||''}privacidad/" target="_blank">aviso de privacidad</a>.</p></form>`;
 const f=$('form',v),lee=()=>{e.tema=f.tema.value;const d=valida(f,'e-');if(d)Object.assign(e,d);return!!d};
 f.tema.onchange=()=>{e.tema=f.tema.value;$('h2',v).textContent=titulo()};
 f.onsubmit=x=>{x.preventDefault();if(lee())paso2()};$('[data-wa]',v).onclick=()=>{if(lee()){e.fecha=e.hora='';paso3()}}};
const paso2=()=>{if(C.CALENDAR_URL){v.innerHTML=TX+`<h2 id="vt">Elige tu horario, ${esc(e.nombre.split(' ')[0])}</h2><p>Una llamada de 20 minutos con una persona del equipo.</p><iframe title="Calendario" src="${C.CALENDAR_URL}" style="width:100%;height:480px;border:0"></iframe><button class="b p" type="button" data-s>Ya elegí mi horario</button>`;$('[data-s]',v).onclick=paso3;return foco()}
 const ds=[];for(let d=new Date,i=0;ds.length<5;i++){const x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+i+1);if(x.getDay()%6&&!['11-25','0-1'].includes(x.getMonth()+'-'+x.getDate()))ds.push(x)}
 const hs=[];for(let m=660;m<1080;m+=20)hs.push(`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`);const F=(d,o)=>d.toLocaleDateString('es-MX',o);
 v.innerHTML=TX+`<h2 id="vt">Elige tu horario, ${esc(e.nombre.split(' ')[0])}</h2><p>Una llamada de 20 minutos con una persona del equipo.</p><span class="ej">Calendario de ejemplo</span><div class="dias" role="group" aria-label="Día">${ds.map((d,i)=>`<button type="button" aria-pressed="false" data-d="${i}" aria-label="${F(d,{weekday:'long',day:'numeric',month:'long'})}"><span>${F(d,{weekday:'short'}).replace('.','')}</span>${d.getDate()} ${F(d,{month:'short'}).replace('.','')}</button>`).join('')}</div><div class="horas" role="group" aria-label="Hora">${hs.map(h=>`<button type="button" aria-pressed="false" data-h="${h}">${h}</button>`).join('')}</div><small>Hora del centro de México</small><span class="err" role="alert"></span><button class="b p" type="button" data-s style="margin-top:14px">Confirmar horario</button><div class="sec"><button type="button" class="enlace" data-r>Regresar</button><button type="button" class="enlace" data-wa>Prefiero WhatsApp</button></div>`;
 e.fecha=e.hora='';const uno=(b,s)=>{$('.err',v).textContent='';$$(s,v).forEach(x=>x.setAttribute('aria-pressed',x===b))};
 $$('[data-d]',v).forEach(b=>b.onclick=()=>{uno(b,'[data-d]');e.fecha=F(ds[b.dataset.d],{weekday:'long',day:'numeric',month:'long'}).replace(',','')});$$('[data-h]',v).forEach(b=>b.onclick=()=>{uno(b,'[data-h]');e.hora=b.dataset.h});
 $('[data-s]',v).onclick=()=>{if(e.fecha&&e.hora)paso3();else $('.err',v).textContent='Elige un horario para seguir.'};$('[data-r]',v).onclick=()=>{paso1();foco()};$('[data-wa]',v).onclick=()=>{e.fecha=e.hora='';paso3()};foco()};
const paso3=()=>{const h=e.fecha&&e.hora;v.innerHTML=TX+`<h2 id="vt">Listo, ${esc(e.nombre.split(' ')[0])}</h2><p>${h?`Tu horario: ${e.fecha}, ${e.hora}. Envíanos el mensaje para confirmarlo.`:'Tu mensaje está listo. Solo falta enviarlo.'}</p>${h&&!C.CALENDAR_URL?'<span class="ej">Horario de ejemplo</span>':''}<p class="msj">${esc(mensaje())}</p><a class="b p" target="_blank" rel="noopener" href="${liga()}">Abrir WhatsApp</a><div class="sec"><button type="button" class="enlace" data-r>${h?'Cambiar horario':'Elegir horario'}</button></div>`;
 $('[data-r]',v).onclick=paso2;$('a.p',v).onclick=()=>setTimeout(gracias,400);foco()};
const gracias=()=>{location.href=(document.documentElement.dataset.r||'')+'gracias/'};
const abrir=(t,d,b)=>{vuelve=b;e={...e,plan:null,...d,tema:t,fecha:'',hora:''};dlg.showModal();document.documentElement.style.overflow='hidden';if(e.paso===2){e.paso=0;return paso2()}paso1();if(!chico.matches)$('input',v).focus()};
Object.assign(window.VC,{abrir,valida});
document.addEventListener('click',x=>{const b=x.target.closest('[data-pide]');
 if(b)abrir(b.dataset.pide,{},b)
  if(x.target.closest('[data-x]')||x.target===dlg)dlg.close()});
dlg.addEventListener('close',()=>{document.documentElement.style.overflow='';if(vuelve&&vuelve.isConnected)vuelve.focus({preventScroll:true})});
})();
