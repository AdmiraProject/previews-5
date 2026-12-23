(() => {
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const quieto=matchMedia('(prefers-reduced-motion:reduce)');

/* menú */
const hamb=$('.hamb'), menu=$('#menu');
const cierraSub=(x)=>$$('.menu .m[aria-expanded=true]').forEach(b=>b!==x&&b.setAttribute('aria-expanded','false'));
const cierraMenu=()=>{menu.classList.remove('on');hamb.setAttribute('aria-expanded','false');document.body.classList.remove('fijo');cierraSub()};
hamb.onclick=()=>{const v=!menu.classList.contains('on');if(!v)return cierraMenu();menu.classList.add('on');hamb.setAttribute('aria-expanded','true');document.body.classList.add('fijo')};
$$('.menu button.m').forEach(b=>{
  const li=b.parentElement;
  b.onclick=()=>{const v=b.getAttribute('aria-expanded')!=='true';cierraSub(b);b.setAttribute('aria-expanded',v)};
  li.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&innerWidth>991){cierraSub(b);b.setAttribute('aria-expanded','true')}});
  li.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&innerWidth>991)b.setAttribute('aria-expanded','false')});
  li.addEventListener('focusout',e=>{if(innerWidth>991&&!li.contains(e.relatedTarget))b.setAttribute('aria-expanded','false')});
});
menu.addEventListener('click',e=>{if(e.target.closest('a'))cierraMenu()});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;const b=$('.menu .m[aria-expanded=true]');if(b){b.setAttribute('aria-expanded','false');b.focus()}else if(menu.classList.contains('on')){cierraMenu();hamb.focus()}});
matchMedia('(min-width:992px)').addEventListener('change',cierraMenu);

/* pestañas de módulos */
const tabs=$$('[role=tab]');
const abre=(t,foco)=>{tabs.forEach(b=>{const v=b===t;b.setAttribute('aria-selected',v);b.tabIndex=v?0:-1;$('#'+b.getAttribute('aria-controls')).classList.toggle('on',v)});
  const c=t.parentElement;if(c.scrollWidth>c.clientWidth)c.scrollTo({left:t.offsetLeft-c.offsetLeft-16,behavior:quieto.matches?'auto':'smooth'});if(foco)t.focus({preventScroll:true})};
tabs.forEach((b,i)=>{b.onclick=()=>abre(b);b.onkeydown=e=>{const n={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tabs.length-1}[e.key];if(n===undefined)return;e.preventDefault();abre(tabs[(n+tabs.length)%tabs.length],true)}});
const desdeHash=()=>{const t=location.hash.startsWith('#modulo-')&&document.getElementById(location.hash.slice(1));if(t){abre(t);$('#modulos').scrollIntoView()}};
addEventListener('hashchange',desdeHash);desdeHash();
$$('a[href^="#modulo-"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();history.replaceState(null,'',a.hash);desdeHash()}));

/* filtro de órdenes */
$$('.fil button').forEach(b=>b.onclick=()=>{$$('.fil button').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('[data-e]').forEach(r=>r.hidden=!!b.dataset.f&&r.dataset.e!==b.dataset.f)});

const pildora={};$$('.vent .pil,.pant .pil').forEach(p=>pildora[p.textContent.trim()]??=p.outerHTML);
if(pildora['En progreso'])pildora.Autorizada=pildora['En progreso'].replace('En progreso','Autorizada');
/* recorrido de la orden: tres actos, ocho pasos */
const esc=$('.esc');if(esc){
const actos=$$('.acto'), barras=actos.map(a=>$('.pr i',a)), ot=$('.ot'), pasosLi=$$('.lin li');
const INICIO=860, DURA=13100, CICLO=INICIO+DURA;
const PASO={1:[[0,1],[.22,2],[.46,3],[.7,4]],2:[[0,5],[.3,6]],3:[[0,7],[.36,8]]};
/* paso: [pantalla del celular, líneas completas, folio, estado] */
const EST={1:[1,0,'Solicitud nueva','Urgente'],2:[2,1,'Solicitud S-018','Urgente'],3:[2,2,'Solicitud S-018','Autorizada'],4:[3,3,'OT 000128','Abierto'],5:[3,4,'OT 000128','En progreso'],6:[4,4,'OT 000128','En progreso'],7:[5,4,'OT 000128','En progreso'],8:[6,5,'OT 000128','Cerrado']};
let acto=0,paso=0,t0=0,corre=false,visto=false,pausa=false,llevo=0;
const ponPaso=n=>{if(n===paso)return;paso=n;esc.dataset.paso=n;const[p,l,f,e]=EST[n];
  $$('.pant',esc).forEach(x=>x.classList.toggle('on',+x.dataset.p===p));
  pasosLi.forEach((x,i)=>x.classList.toggle('ok',i<l));ot.style.setProperty('--av',Math.max(0,l-1)/4);
  $('#ot-f').textContent=f;$('#ot-e').innerHTML=pildora[e];ot.classList.toggle('fin',n===8);$('#ot-c').textContent=n===8?'$2,285 MXN':'Al cerrar';
  const u=pasosLi[l-1];$('.ya').classList.toggle('nada',!u);if(u){$('#ya-h').textContent=$('time',u).textContent;$('#ya-t').textContent=$('span',u).textContent}else{$('#ya-h').textContent='08:12';$('#ya-t').textContent='Reportando la falla'}
  const s=$('.firma',esc);s.classList.remove('dib-f');if(n===7){void s.getBoundingClientRect();s.classList.add('dib-f')}};
const ponActo=(n,final)=>{acto=n;llevo=0;t0=performance.now();esc.dataset.acto=n;actos.forEach((a,i)=>a.setAttribute('aria-pressed',i+1===n));barras.forEach((b,i)=>b.style.width=final&&i+1===n?'100%':0);ponPaso(final?PASO[n].at(-1)[1]:PASO[n][0][1])};
const quad=x=>x<.5?2*x*x:1-(2-2*x)**2/2;
const cuadro=t=>{if(!corre)return;llevo+=Math.min(t-t0,100);t0=t;const x=Math.max(0,Math.min(1,(llevo-INICIO)/DURA));
  barras[acto-1].style.width=quad(x)*100+'%';for(const[u,n]of PASO[acto])if(llevo/CICLO>=u&&n>paso)ponPaso(n);
  if(llevo>=CICLO)ponActo(acto%3+1);requestAnimationFrame(cuadro)};
const revisa=()=>{const v=visto&&!pausa&&!quieto.matches&&!document.hidden;if(v&&!corre){corre=true;t0=performance.now();requestAnimationFrame(cuadro)}else if(!v)corre=false};
const bp=$('.pausa');bp.onclick=()=>{pausa=!pausa;bp.setAttribute('aria-pressed',pausa);$('span',bp).textContent=pausa?'Reproducir':'Pausar';$('path',bp).setAttribute('d',pausa?'M8 5l11 7-11 7z':'M8 5v14M16 5v14');revisa()};
actos.forEach((a,i)=>a.onclick=()=>ponActo(i+1,quieto.matches||pausa));
ponActo(quieto.matches?3:1,quieto.matches);
new IntersectionObserver(([e])=>{visto=e.isIntersecting;revisa()},{threshold:.35}).observe(esc);
document.addEventListener('visibilitychange',revisa);addEventListener('resize',revisa);quieto.addEventListener('change',()=>{ponActo(quieto.matches?3:1,quieto.matches);revisa()});
}

/* bandas: copias suficientes para cubrir ventanas muy anchas durante todo el ciclo */
$$('.pista,.pista2').forEach(p=>{const llena=()=>{const w=p.firstElementChild.getBoundingClientRect().width;if(!w)return;const n=Math.max(3,Math.ceil(innerWidth/w)+1);while(p.children.length<n){const c=p.firstElementChild.cloneNode(true);c.setAttribute('aria-hidden','true');p.append(c)}p.style.setProperty('--n',p.children.length)};llena();document.fonts?.ready.then(llena);addEventListener('resize',llena)});

/* banda de industrias a velocidad constante */
const pista=$('.pista');if(pista){const mideBanda=()=>{pista.style.animationDuration=pista.firstElementChild.getBoundingClientRect().width/(innerWidth>991?33:18.6)+'s'};
mideBanda();document.fonts?.ready.then(mideBanda);addEventListener('resize',mideBanda)}

/* la orden avanza en la portada */
const av=$('#av'), AV=['Abierto','En progreso','Cerrado'];let k=0;
if(av&&!quieto.matches)setInterval(()=>{if(document.hidden||scrollY>900)return;k=(k+1)%3;const d=document.createElement('i');d.innerHTML=pildora[AV[k]];const n=d.firstChild;av.className=n.className;av.innerHTML=n.innerHTML},3200);

/* agenda: datos, horario, WhatsApp */
const dlg=$('#agenda'), cuerpo=$('.cuerpo',dlg), cfg=window.SVISION_CONFIG||{};
const d={nombre:'',correo:'',tel:'',dia:null,hora:null,tema:''};let origen=null;
const esc0=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const corto=()=>d.nombre.trim().split(/\s+/)[0]||'';
const fecha=x=>new Intl.DateTimeFormat('es-MX',{weekday:'long',day:'numeric',month:'long'}).format(x).replace(',','');
const dias=()=>{const o=[],x=new Date();x.setHours(12,0,0,0);while(o.length<10){x.setDate(x.getDate()+1);if(x.getDay()%6&&!/^(11-25|0-1)$/.test(x.getMonth()+'-'+x.getDate()))o.push(new Date(x))}return o};
const pinta=(h,foco)=>{cuerpo.innerHTML=h;dlg.scrollTop=0;const f=foco&&$(foco,cuerpo)||$('h2',cuerpo);f.tabIndex=f.tagName==='H2'?-1:f.tabIndex;f.focus()};
const campo=(id,t,tipo,ac)=>`<label for="${id}">${t}</label><input id="${id}" name="${id}" type="${tipo}" autocomplete="${ac}" value="${esc0(d[id])}" aria-describedby="e-${id}"><p class="err" id="e-${id}" role="alert"></p>`;
const valida=()=>{const r={nombre:d.nombre.trim().length>1?'':'Escribe tu nombre.',correo:/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.correo.trim())?'':'Revisa tu correo.',tel:d.tel.replace(/\D/g,'').replace(/^52(?=\d{10}$)/,'').length===10?'':'Escribe un teléfono de 10 dígitos.'};
  let malo=null;for(const c in r){$('#e-'+c,cuerpo).textContent=r[c];$('#'+c,cuerpo).setAttribute('aria-invalid',!!r[c]);if(r[c]&&!malo)malo=$('#'+c,cuerpo)}malo?.focus();return!malo};
function uno(){pinta(`<h2 id="ag-t">Agenda tu demo</h2><p class="baj">Una hora por videollamada. Sin compromiso.</p><form novalidate>${campo('nombre','Nombre','text','name')}${campo('correo','Correo de trabajo','email','email')}${campo('tel','Teléfono','tel','tel')}<button class="btn btn-n">Elegir horario</button><button type="button" class="otra" data-wa>Prefiero WhatsApp</button><p class="leyenda">Al continuar aceptas el <a href="https://svisioncmms.com/es/privacy" target="_blank" rel="noopener">aviso de privacidad</a>.</p></form>`,'#nombre');
  const f=$('form',cuerpo);f.oninput=e=>{d[e.target.name]=e.target.value};f.onsubmit=e=>{e.preventDefault();if(valida())dos()};$('[data-wa]',f).onclick=()=>{if(valida()){d.dia=d.hora=null;tres()}}}
function dos(){const real=/^https:\/\//.test(cfg.CALENDAR_URL||''),D=dias();
  pinta(`<h2 id="ag-t">Elige tu horario, ${esc0(corto())}</h2><p class="baj">Hora del centro de México.</p>${real?`<iframe title="Calendario" src="${esc0(cfg.CALENDAR_URL)}"></iframe>`:`<span class="ej">Calendario de ejemplo</span><div class="dias" role="group" aria-label="Día">${D.map((x,i)=>`<button type="button" data-d="${i}" aria-label="${fecha(x)}" aria-pressed="${d.dia?.toDateString()===x.toDateString()}">${new Intl.DateTimeFormat('es-MX',{weekday:'short'}).format(x).replace('.','')}<b>${x.getDate()}</b></button>`).join('')}</div><div class="horas" role="group" aria-label="Hora">${[9,10,11,12,13,14,15,16].map(h=>`<button type="button" data-h="${h}:00" aria-pressed="${d.hora===h+':00'}">${h}:00</button>`).join('')}</div>`}<p class="err" role="alert" id="e-h"></p><button type="button" class="btn btn-n" data-ok>${real?'Continuar':'Confirmar horario'}</button><div class="fila"><button type="button" class="otra" style="margin-left:0" data-r>Regresar</button><button type="button" class="otra" style="margin-right:0" data-wa>Prefiero WhatsApp</button></div>`);
  cuerpo.onclick=e=>{const b=e.target.closest('[data-d],[data-h]');if(!b)return;const g=b.parentElement;$$('button',g).forEach(x=>x.setAttribute('aria-pressed',x===b));if(b.dataset.d)d.dia=D[b.dataset.d];else d.hora=b.dataset.h;$('#e-h',cuerpo).textContent=''};
  $('[data-ok]',cuerpo).onclick=()=>{if(real||(d.dia&&d.hora))return tres();$('#e-h',cuerpo).textContent='Elige un horario para seguir.'};
  $('[data-r]',cuerpo).onclick=uno;$('[data-wa]',cuerpo).onclick=()=>{d.dia=d.hora=null;tres()}}
function tres(){cuerpo.onclick=null;const num=(cfg.WHATSAPP_NUMBER||'').replace(/\D/g,''),con=d.dia&&d.hora,cuando=con?`${fecha(d.dia)}, ${d.hora}`:'';
  const msj=`Hola, soy ${d.nombre.trim()}. Quiero una demo de SVISION${d.tema?` sobre ${d.tema}`:''}.${con?` Elegí el ${fecha(d.dia)} a las ${d.hora}.`:''}`;
  pinta(`<h2 id="ag-t">Listo, ${esc0(corto())}</h2><p class="baj">${con?`Elegiste ${cuando}. `:''}${num?'Envíanos el mensaje para confirmar.':'Es una demostración: aquí se abrirá WhatsApp con este mensaje.'}</p><p class="globo">${esc0(msj)}</p>${num?`<a class="btn btn-n" target="_blank" rel="noopener" href="https://wa.me/${num}?text=${encodeURIComponent(msj)}">Abrir WhatsApp</a><div class="fila"><button type="button" class="otra" style="margin-left:0" data-c>${con?'Cambiar horario':'Elegir horario'}</button><button type="button" class="otra" style="margin-right:0" data-i>Volver al sitio</button></div>`:`<a class="btn btn-n" href="gracias.html" data-g>Terminar</a><button type="button" class="otra" data-c>${con?'Cambiar horario':'Elegir horario'}</button>`}`);
  $('[data-c]',cuerpo).onclick=dos;const i=$('[data-i]',cuerpo),g=$('[data-g]',cuerpo);if(i)i.onclick=()=>dlg.close();if(g)g.onclick=()=>{try{sessionStorage.setItem('sv-nombre',corto())}catch{}}}
$$('[data-agenda]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();origen=a;d.tema=a.dataset.agenda||'mantenimiento para mi planta';cierraMenu();dlg.showModal();document.body.classList.add('fijo');uno()}));
$('.x',dlg).onclick=()=>dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
dlg.addEventListener('close',()=>{document.body.classList.remove('fijo');origen?.focus({preventScroll:true})});
dlg.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=$$('button,a[href],input,iframe',dlg).filter(x=>x.offsetParent);const a=f[0],z=f.at(-1);if(e.shiftKey&&(document.activeElement===a||document.activeElement.tagName==='H2')){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
})();
