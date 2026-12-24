(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],C=window.BD||{};
const rm=matchMedia('(prefers-reduced-motion:reduce)'),quieto=()=>rm.matches;document.documentElement.classList.add('js');
if(C.LOGO)$$('[data-logo]').forEach(i=>{if(i.getAttribute('src')!==C.LOGO)i.src=C.LOGO});
const LS=C.LOGOS||{};$$('[data-logo-de]').forEach(e=>{e.hidden=LS[e.dataset.logoDe]===false});$$('.lgs').forEach(e=>{e.hidden=!$('li:not([hidden])',e)});if(C.PANEL_DQ)$$('.pan[hidden]').forEach(e=>{e.hidden=false});
const ve=(el,f,t=.35)=>new IntersectionObserver(x=>x.forEach(y=>f(y.isIntersecting)),{threshold:t}).observe(el);
// cabecera
const cab=$('.cab'),fij=()=>cab&&cab.classList.toggle('fija',scrollY>40);fij();addEventListener('scroll',fij,{passive:true});
if(!$('.pil'))return; // la página de gracias no lleva menú ni ventana
const ind=$('.ind');$$('.pil a').forEach(a=>{const f=()=>{ind.style.width=a.offsetWidth+'px';ind.style.transform=`translateX(${a.offsetLeft}px)`;ind.style.opacity=1};a.onmouseenter=f;a.onfocus=f});$('.pil').onmouseleave=()=>ind.style.opacity=0;
const mb=$('.menu-b'),mn=$('.menu'),men=v=>{mn.hidden=!v;mb.setAttribute('aria-expanded',v);mb.setAttribute('aria-label',v?'Cerrar menú':'Abrir menú');document.body.style.overflow=v?'hidden':''};mb.onclick=()=>men(mn.hidden);$$('a',mn).forEach(a=>a.onclick=()=>men(false));addEventListener('keydown',e=>{if(e.key==='Escape'&&!mn.hidden){men(false);mb.focus()}});
// serie
if($('.hero')){const h=$('.hero'),ps=$$('.pista'),pts=$$('.pt'),pb=$('.pausa');let k=0,n=0,t,vis=true,par=false,mov=false;
const pinta=()=>{ps.forEach((p,i)=>p.classList.toggle('on',i===k));pts.forEach((b,i)=>i===k?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))};
const paso=()=>{const p=ps[k],m=$$('.mod',p);mov=true;p.classList.add('mueve');m.forEach((x,i)=>{x.style.setProperty('--dx',-1);x.classList.toggle('act',i===3)});
 setTimeout(()=>{p.classList.add('seco');p.classList.remove('mueve');m.forEach((x,i)=>{x.style.setProperty('--dx',0);x.classList.toggle('act',i===2)});p.offsetWidth;p.classList.remove('seco');mov=false},1250)};
const cic=()=>{clearTimeout(t);if(quieto()||par||!vis||document.hidden)return;t=setTimeout(()=>{if(n<1){n++;paso();t=setTimeout(cic,1200)}else{n=0;k=(k+1)%ps.length;pinta();cic()}},3000)};
pts.forEach((b,i)=>b.onclick=()=>{k=i;n=0;pinta();cic()});pb.onclick=()=>{par=!par;pb.setAttribute('aria-pressed',par);pb.setAttribute('aria-label',par?'Reanudar la animación':'Pausar la animación');cic()};if(quieto())pb.hidden=true;
ve(h,v=>{vis=v;cic()},.2);document.addEventListener('visibilitychange',cic);cic()}
// carruseles
const centro=(c,el,s)=>c.scrollTo({left:el.offsetLeft-c.offsetLeft-(c.clientWidth-el.offsetWidth)/2,behavior:s&&!quieto()?'smooth':'auto'});
const cerca=(c,es)=>{const m=c.scrollLeft+c.clientWidth/2;let b=0,d=1e9;es.forEach((e,i)=>{const x=Math.abs(e.offsetLeft-c.offsetLeft+e.offsetWidth/2-m);if(x<d){d=x;b=i}});return b};
if($('.esp')){const s=$('.esp'),c=$('.cinta'),re=$$('.dia'),N=re.length,cl=e=>{const k=e.cloneNode(true);k.setAttribute('aria-hidden','true');k.removeAttribute('aria-label');$('img',k).alt='';return k};c.prepend(cl(re[N-1]));c.append(cl(re[0]));const ds=$$('.dia'),pl=$('.pill'),dat=JSON.parse($('#d-esp').textContent),pr=$('.prog');let i=0,an,vis=false,toc=false;
const pon=q=>{const j=(q-1+N)%N;if(j===i)return;i=j;const a=pl.offsetWidth;pl.style.width='auto';$('b',pl).textContent=dat[i][0];$('span',pl).textContent=dat[i][1];const b=pl.offsetWidth;pl.style.width=a+'px';pl.offsetWidth;pl.style.width=b+'px';arr()};
const salta=()=>{const q=cerca(c,ds);if(q===0)centro(c,ds[N]);else if(q===N+1)centro(c,ds[1])};const ir=j=>{salta();centro(c,ds[j+1],true)};
const arr=()=>{an&&an.cancel();an=null;if(quieto()||!vis||toc)return;an=pr.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:6000,fill:'forwards'});an.onfinish=()=>ir(i+1)};
let r,ft;c.addEventListener('scroll',()=>{cancelAnimationFrame(r);r=requestAnimationFrame(()=>pon(cerca(c,ds)));clearTimeout(ft);ft=setTimeout(salta,160)},{passive:true});centro(c,ds[1]);
$('.ant',s).onclick=()=>ir(i-1);$('.sig',s).onclick=()=>ir(i+1);c.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();ir(i+(e.key==='ArrowRight'?1:-1))}};
s.addEventListener('pointerenter',()=>{an&&an.pause()});s.addEventListener('pointerleave',()=>{an?an.play():arr()});s.addEventListener('focusin',()=>{an&&an.pause()});s.addEventListener('focusout',()=>{an&&an.play()});
ve(s,v=>{vis=v;v?arr():an&&an.cancel()},.4);addEventListener('resize',()=>{pl.style.width='';centro(c,ds[i+1])})}
if($('.pcin')){const c=$('.pcin'),es=$$('.pan:not([hidden])'),bs=$$('.pag button');$('.pag').hidden=es.length<2;bs.forEach((b,i)=>b.onclick=()=>centro(c,es[i],true));c.addEventListener('scroll',()=>{const k=cerca(c,es);bs.forEach((b,i)=>i===k?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))},{passive:true})}
if($('.tk')){const c=$('.tk');let x,l,on=false;c.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;on=true;x=e.clientX;l=c.scrollLeft;c.classList.add('ar')});addEventListener('pointermove',e=>{if(on)c.scrollLeft=l-(e.clientX-x)});addEventListener('pointerup',()=>{on=false;c.classList.remove('ar')});c.ondragstart=()=>false}
// ventana
const D=$('.pop'),F=$('form.ps'),S={nombre:'',dia:null,hora:null,espacio:'',n:''},Bd=document.body.dataset,uni=Bd.n==='unidades';let ult;
if(Bd.espacio){S.espacio=Bd.espacio;$$('fieldset[data-g=espacio] .ch').forEach(b=>b.setAttribute('aria-pressed',b.textContent===Bd.espacio))}
if(uni){const f=$('fieldset[data-g=n]');$('legend',f).textContent='Unidades (opcional)';['1 a 20','21 a 50','51 a 150','Más de 150'].forEach((t,i)=>$$('.ch',f)[i].textContent=t)}
const ver=n=>{$$('.ps',D).forEach(p=>{const on=+p.dataset.p===n;p.hidden=!on;p.classList.toggle('on',on)});$('.pn').textContent=`Paso ${n} de 3`+(!uni&&/^\d+$/.test(S.n)?` · ${S.n} ${S.n==='1'?'sucursal':'sucursales'}`:'');$('.pg i').style.width=n*100/3+'%';$$('[data-nom]').forEach(e=>e.textContent=S.nombre);D.scrollTop=0;D.setAttribute('aria-labelledby','');const h=$('.ps.on h2',D);h.id||(h.id='pt'+n);D.setAttribute('aria-labelledby',h.id);n===1?$('#f-nombre').focus():h.focus();if(n===2)cal();if(n===3)msj()};
const RN=k=>k===1?'1':k<6?'2 a 5':k<21?'6 a 20':'Más de 20',pone=k=>{if(uni||!k)return;S.n=String(k);$$('fieldset[data-g=n] .ch').forEach(b=>b.setAttribute('aria-pressed',b.textContent===RN(k)))};const su=$('.suc');su&&su.addEventListener('sucursales',e=>pone(e.detail));
const abre=c=>{ult=document.activeElement;men(false);document.body.style.overflow='hidden';D.showModal();if(c)$('#f-correo').value=c;ver(1)};
D.addEventListener('close',()=>{document.body.style.overflow='';ult&&ult.focus()});$('.x').onclick=()=>D.close();D.addEventListener('click',e=>{if(e.target===D)D.close()});
D.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=$$('button,a[href],input,iframe',D).filter(x=>x.offsetParent);const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
$$('[data-abrir]').forEach(b=>b.onclick=()=>{pone(+b.dataset.suc||0);abre()});$('.mini').onsubmit=e=>{e.preventDefault();abre($('#mc').value.trim())};
const err=(k,m)=>{$('#e-'+k).textContent=m;$('#f-'+k).setAttribute('aria-invalid',!!m);return!m};
const val=()=>{const v=k=>$('#f-'+k).value.trim();const r=[['nombre',err('nombre',v('nombre')?'':'Escribe tu nombre.')],['correo',err('correo',/^\S+@\S+\.\S{2,}$/.test(v('correo'))?'':'Revisa tu correo.')],['tel',err('tel',v('tel').replace(/\D/g,'').replace(/^52(?=\d{10}$)/,'').length===10?'':'Escribe un teléfono de 10 dígitos.')]];const m=r.find(x=>!x[1]);if(m){$('#f-'+m[0]).focus();return false}S.nombre=v('nombre').split(/\s+/)[0];return true};
F.onsubmit=e=>{e.preventDefault();if(val())ver(2)};
$$('[data-wa]').forEach(b=>b.onclick=()=>{if(b.closest('[data-p="1"]')&&!val())return;S.dia=S.hora=null;ver(3)});$('[data-reg]').onclick=()=>ver(1);$('[data-cam]').onclick=()=>ver(2);
const cal=()=>{const c=$('.cal');$('#e-hora').textContent='';if(C.CALENDAR_URL){$('[data-conf]').textContent='Ya elegí mi horario';const u=new URL(C.CALENDAR_URL);u.searchParams.set('name',$('#f-nombre').value);u.searchParams.set('email',$('#f-correo').value);c.innerHTML='<iframe title="Calendario"></iframe>';$('iframe',c).src=u;return}
 const ds=[],d=new Date;while(ds.length<5){d.setDate(d.getDate()+1);if(d.getDay()%6&&!['11-25','0-1'].includes(d.getMonth()+'-'+d.getDate()))ds.push(new Date(d))}
 c.innerHTML='<div class="av"><span>Calendario de ejemplo</span><span>Hora del centro de México</span></div><div class="ds" role="group" aria-label="Día"></div><div class="hs" role="group" aria-label="Hora"></div>';
 const mk=(g,t,l,k)=>{const b=document.createElement('button');b.type='button';b.innerHTML=t;const s=S[k]===l;b.setAttribute('aria-pressed',s);b.onclick=()=>{S[k]=l;$$('button',g).forEach(x=>x.setAttribute('aria-pressed',x===b));$('#e-hora').textContent=''};g.append(b)};
 ds.forEach(x=>{const f=o=>x.toLocaleDateString('es-MX',o);mk($('.ds',c),`<small>${f({weekday:'short'})}</small>${f({day:'numeric',month:'short'})}`,f({weekday:'long',day:'numeric',month:'long'}).replace(',',''),'dia')});['10:00','11:00','12:00','13:00','16:00','17:00'].forEach(x=>mk($('.hs',c),x,x,'hora'))};
$('[data-conf]').onclick=()=>{if(!C.CALENDAR_URL&&!(S.dia&&S.hora)){$('#e-hora').textContent='Elige un horario para seguir.';return}ver(3)};
$$('.ch').forEach(b=>b.onclick=()=>{const g=b.closest('fieldset'),on=b.getAttribute('aria-pressed')!=='true';$$('.ch',g).forEach(x=>x.setAttribute('aria-pressed',x===b&&on));S[g.dataset.g]=on?b.textContent:'';msj()});
const msj=()=>{const h=S.dia&&S.hora;$('[data-res]').textContent=h?`Tu horario de ejemplo: ${S.dia}, ${S.hora}. Envíanos estos datos por WhatsApp.`:'Envíanos estos datos por WhatsApp.';$('[data-cam]').textContent=h?'Cambiar horario':'Elegir horario';
 const e={'Otro':'otro tipo de espacio'}[S.espacio]||S.espacio.toLowerCase();const t=`Hola Bulldog Design, soy ${S.nombre}. Quiero mobiliario${e?' para '+e:''}.`+(S.n?` Número de ${uni?'unidades':'sucursales'}: ${S.n.toLowerCase()}.`:'')+(h?` Elegí el ${S.dia} a las ${S.hora}.`:'')+` Mi correo es ${$('#f-correo').value.trim()} y mi teléfono, ${$('#f-tel').value.trim()}.`;$('.msj').textContent=t;$('[data-ir]').href=`https://wa.me/${C.WHATSAPP}?text=${encodeURIComponent(t)}`};
$('[data-ir]').addEventListener('click',()=>setTimeout(()=>location.href='gracias.html',400));
})();
