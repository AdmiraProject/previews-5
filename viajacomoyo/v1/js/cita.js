(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],A=window.AJUSTES;
const D=$("#cita"),f=$("#cita-datos"),sel=$("#c-viaje"),pasos=$$("[data-paso]",D);
const S={paso:1,tipo:"general",nombre:"",fecha:"",hora:""};
const grupales=window.VIAJES||[];
const TIT={viaje:v=>v?`${grupales.find(g=>g.v===v)?.p?"Aparta tu lugar en":"Pregunta por"} ${v}`:"Aparta tu lugar",pro:v=>v?`Cotiza ${v}`:"Cotiza tu Viaje Pro",boda:()=>"Cotiza tu boda",medida:()=>"Cuéntanos tu viaje",contacto:()=>"Hablemos de tu viaje",general:()=>"Aparta tu lugar"};
const ETQ={viaje:"Viaje",general:"Viaje",pro:"Destino",boda:"Playa"};
const OPC={pro:["Islandia","Bali","India","Polinesia"],boda:["Cancún","Puerto Vallarta","Nuevo Vallarta"]};
const llena=(tipo,elige)=>{const o=OPC[tipo]||grupales.map(g=>g.v);sel.innerHTML="";for(const t of ["Todavía no sé",...o]){const n=document.createElement("option");n.value=t==="Todavía no sé"?"":t;n.textContent=t;sel.append(n)}sel.value=elige&&o.includes(elige)?elige:"";$("#c-viaje-etq").textContent=ETQ[tipo]||"Viaje";$("#c-viaje-campo").hidden=tipo==="medida"};
const titulo=()=>$("#cita-t1").textContent=S.titulo||(TIT[S.tipo]||TIT.general)(S.tipo==="viaje"||S.tipo==="pro"?sel.value:"");
const ve=n=>{S.paso=n;pasos.forEach(p=>p.hidden=+p.dataset.paso!==n);$("#cita-cuenta").textContent=`Paso ${n} de 3`;D.setAttribute("aria-labelledby","cita-t"+n);D.scrollTop=0;if(D.open)$("#cita-t"+n).focus({preventScroll:true})};
let origen;
window.abreCita=(o={})=>{origen=document.activeElement;S.tipo=o.tipo||"general";S.titulo=o.titulo||"";S.fecha=S.hora="";$$("input[type=radio]",D).forEach(r=>r.checked=false);llena(S.tipo,o.viaje);titulo();S.pedido=o.pedido||"";for(const k of ["nombre","correo","telefono"])if(o[k])f[k].value=o[k];limpia();ve(1);const salta=o.paso===2&&revisa();D.showModal();document.body.classList.add("fijo");setTimeout(()=>salta?aHorario():f.nombre.focus({preventScroll:true}),30)};
sel.addEventListener("change",titulo);
D.addEventListener("close",()=>{document.body.classList.remove("fijo");origen?.focus({preventScroll:true})});
$(".cita-cerrar").onclick=()=>D.close();
D.addEventListener("mousedown",e=>{if(e.target===D)D.close()});
document.addEventListener("click",e=>{const b=e.target.closest("[data-cita]");if(b&&!e.defaultPrevented){e.preventDefault();window.abreCita({tipo:b.dataset.cita,viaje:b.dataset.viaje,titulo:b.dataset.titulo})}});
document.addEventListener("submit",e=>{const c=e.target;if(!c.matches(".contacto form"))return;e.preventDefault();let malo;for(const k in REGLA){const i=c[k],ok=REGLA[k][0](i.value);i.setAttribute("aria-invalid",!ok);c.querySelector("[data-mal="+k+"]").textContent=ok?"":REGLA[k][1];if(!ok&&!malo)malo=i}malo?malo.focus():window.abreCita({tipo:"contacto",paso:2,nombre:c.nombre.value,correo:c.correo.value,telefono:c.telefono.value})});
const correoOk=c=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.trim());
const REGLA={nombre:[v=>v.trim().length>1,"Escribe tu nombre."],correo:[correoOk,"Revisa tu correo."],telefono:[v=>v.replace(/\D/g,"").replace(/^52(?=\d{10}$)/,"").length===10,"Escribe un teléfono de 10 dígitos."]};
const marca=(k,m)=>{const i=f[k];i.setAttribute("aria-invalid",!!m);$("#mal-"+k).textContent=m};
const limpia=()=>Object.keys(REGLA).forEach(k=>marca(k,""));
const revisa=()=>{let malo;for(const k in REGLA){const ok=REGLA[k][0](f[k].value);marca(k,ok?"":REGLA[k][1]);if(!ok&&!malo)malo=f[k]}malo?.focus();if(!malo)S.nombre=f.nombre.value.trim().replace(/\s+/g," ").replace(/[{}]/g,"");return !malo};
Object.keys(REGLA).forEach(k=>f[k].addEventListener("input",()=>f[k].getAttribute("aria-invalid")==="true"&&REGLA[k][0](f[k].value)&&marca(k,"")));
const mensaje=conHora=>{const n=S.nombre,v=sel.value,g=grupales.find(g=>g.v===v),h=conHora&&S.fecha&&S.hora;let m=`Hola, soy ${n}. `;
 const cola=h?` Elegí el ${S.fecha} a las ${S.hora}`:"";
 if(S.tipo==="boda")return m+`Quiero cotizar mi boda${v?` en ${v}`:" en la playa"}.${h?cola+".":""}`;
 if(S.tipo==="pro")return m+`Quiero cotizar ${v?`un Viaje Pro a ${v}`:"un Viaje Pro"}.${h?cola+".":""}`;
 if(S.tipo==="medida")return m+`${S.pedido||"Quiero cotizar un viaje a mi medida."}${h?cola+".":""}`;
 if(v)return m+`${g?.p?"Quiero apartar mi lugar en":"Me interesa"} el viaje grupal ${v}${g?.s?` (${g.s})`:""}.${h?cola+" para la llamada.":""}`;
 return m+`Quiero viajar con ustedes.${h?cola+".":""}`};
const liga=conHora=>`https://wa.me/${S.tipo==="boda"?A.WHATSAPP_BODAS:A.WHATSAPP_VIAJES}?text=${encodeURIComponent(mensaje(conHora))}`;
const primer=()=>S.nombre.split(" ")[0];
const aHorario=()=>{$("#cita-t2").textContent=`Elige tu horario, ${primer()}`;ve(2)};
/* WhatsApp se abre con el clic; la pagina pasa a gracias */
const gracias=()=>setTimeout(()=>location.href="gracias.html"+(S.tipo==="boda"?"?de=boda":""),700);
f.addEventListener("submit",e=>{e.preventDefault();if(revisa())aHorario()});
$$("[data-wa]",D).forEach(b=>b.addEventListener("click",()=>{if(S.paso===1&&!revisa())return;window.open(liga(false),"_blank","noopener");gracias()}));
$("#abre-wa").addEventListener("click",gracias);
/* calendario: la liga real o uno de ejemplo */
const real=!!A.CALENDAR_URL;$("#cal-ejemplo").hidden=real;$("#cal-real").hidden=!real;$("#hora-ejemplo").hidden=real;
if(real){const i=document.createElement("iframe");i.src=A.CALENDAR_URL;i.title="Calendario";i.loading="lazy";$("#cal-real").append(i)}
else{const dias=$(".dias",D),horas=$(".horas",D),h=new Date();h.setHours(12,0,0,0);let c=0;
 while(c<5){h.setDate(h.getDate()+1);if(h.getDay()%6===0||h.getMonth()===11&&h.getDate()===25||!h.getMonth()&&h.getDate()===1)continue;c++;const l=document.createElement("label"),r=document.createElement("input");r.type="radio";r.name="dia";r.value=h.toLocaleDateString("es-MX",{weekday:"long",day:"numeric",month:"long"}).replace(",","");const s=document.createElement("small");s.textContent=h.toLocaleDateString("es-MX",{weekday:"short"}).replace(".","");l.append(r,s,h.toLocaleDateString("es-MX",{day:"numeric",month:"short"}).replace(".","").replace("-"," "));r.setAttribute("aria-label",r.value);dias.append(l)}
 for(let m=660;m<1080;m+=20){const l=document.createElement("label"),r=document.createElement("input");r.type="radio";r.name="hora";r.value=`${Math.floor(m/60)}:${String(m%60).padStart(2,"0")}`;l.append(r,r.value);horas.append(l)}
 D.addEventListener("change",e=>{if(e.target.name==="dia")S.fecha=e.target.value;if(e.target.name==="hora")S.hora=e.target.value;if(S.fecha&&S.hora)$("#mal-hora").textContent=""})}
$("#confirma").onclick=()=>{if(!real&&!(S.fecha&&S.hora)){$("#mal-hora").textContent="Elige un horario para seguir.";return}$("#cita-t3").textContent=`Listo, ${primer()}`;$("#cita-resumen").textContent=real?"Envíanos el mensaje para confirmar tu horario.":`Tu horario: ${S.fecha}, ${S.hora}. Envíanos el mensaje para confirmarlo.`;$("#abre-wa").href=liga(true);ve(3)};
$("#regresa").onclick=()=>ve(1);$("#cambia").onclick=()=>ve(2);
/* banda final */
const p=$("#llama");p?.addEventListener("submit",e=>{e.preventDefault();const i=p.correo,ok=correoOk(i.value);i.setAttribute("aria-invalid",!ok);$("#mal-llama").textContent=ok?"":"Revisa tu correo.";ok?window.abreCita({tipo:"general",titulo:"¿A dónde vamos?",correo:i.value.trim()}):i.focus()});
})();
