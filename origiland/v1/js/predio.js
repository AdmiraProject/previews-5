// Del predio al edificio: isométrico 30°, dibujado en SVG. 7 px por metro.
(function(){
const NS='http://www.w3.org/2000/svg',S=7;
const TAM={450:15,600:20,900:30,1200:40};
const f=n=>n.toLocaleString('es-MX');
function datos(m2,niv){const libre=m2*.3,des=m2-libre,con=des*niv,hab=con*.8;return{m2,niv,libre,des,con,hab,dep:Math.floor(hab/84+1e-6)}}
function el(t,a,p){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e}
function dibuja(svg,{m2=600,niv=4,ox=660,oy=440,casa=false}={}){
  svg.textContent='';const w=TAM[m2],D=30,d=21;
  const P=(x,y,z=0)=>[(ox+(x-y)*.8660254*S).toFixed(1),(oy+(x+y)*.5*S-z*S).toFixed(1)].join(' ');
  const pol=(pts,a,g)=>el('path',Object.assign({d:'M'+pts.join('L')+'Z','stroke-linejoin':'round'},a),g);
  const tinta={stroke:'#3B2A6B','stroke-width':1.1};
  const g=n=>{const x=el('g',{class:n},svg);return x};
  const lote=g('p-lote');pol([P(-w,-D),P(0,-D),P(0,0),P(-w,0)],{fill:'#D6BDFF','fill-opacity':.62,stroke:'#52369C','stroke-width':2.4},lote);
  const cg=g('p-casa');if(casa){const cw=Math.min(w-4,14),x0=-w+2,y1=-4,y0=-20,h=5.4;const x1=x0+cw,mx=(x0+x1)/2;
    pol([P(x0,y1),P(x1,y1),P(x1,y1,h),P(mx,y1,h+3),P(x0,y1,h)],{fill:'#F4E9D8',...tinta},cg);pol([P(x1,y0),P(x1,y1),P(x1,y1,h),P(x1,y0,h)],{fill:'#DCC8AE',...tinta},cg);
    pol([P(x0-.6,y1+.5,h-.3),P(mx,y1+.5,h+3.2),P(mx,y0,h+3.2),P(x0-.6,y0,h-.3)],{fill:'#DFAE8C',...tinta},cg);pol([P(x1+.6,y1+.5,h-.3),P(mx,y1+.5,h+3.2),P(mx,y0,h+3.2),P(x1+.6,y0,h-.3)],{fill:'#CF916D',...tinta},cg);
    pol([P(mx-1,y1),P(mx+1,y1),P(mx+1,y1,3),P(mx-1,y1,3)],{fill:'#52369C',...tinta},cg);for(const q of[x0+1.6,x1-3.6])pol([P(q,y1,1.4),P(q+2,y1,1.4),P(q+2,y1,3.4),P(q,y1,3.4)],{fill:'#A9BABD',...tinta},cg);for(const q of[-17,-11])pol([P(x1,q,1.4),P(x1,q+3.4,1.4),P(x1,q+3.4,3.4),P(x1,q,3.4)],{fill:'#8FA0A5',...tinta},cg)}
  const lib=g('p-libre');pol([P(-w,-D),P(0,-D),P(0,-D+9),P(-w,-D+9)],{fill:'#C9D6A2',stroke:'#7D9460','stroke-width':1.2},lib);
  for(let x=-w+2.6;x<-1;x+=5){const[c,b]=P(x,-D+4.4,1.6).split(' ').map(Number);el('ellipse',{cx:c,cy:b,rx:11,ry:12,fill:'#8E9F63',stroke:'#4F5B3C','stroke-width':1},lib);el('ellipse',{cx:c-3,cy:b-4,rx:5,ry:5,fill:'#A9B07A'},lib)}
  const des=g('p-des');pol([P(-w,-d),P(0,-d),P(0,0),P(-w,0)],{fill:'#B79CF5','fill-opacity':.85,stroke:'#52369C','stroke-width':1.6},des);
  for(let l=0;l<niv;l++){const n=el('g',{class:'p-niv'},svg);const a=l*3,b=a+3;
    pol([P(-w,0,a),P(0,0,a),P(0,0,b),P(-w,0,b)],{fill:'#EEE6FE',...tinta},n);pol([P(0,-d,a),P(0,0,a),P(0,0,b),P(0,-d,b)],{fill:'#C6B0F3',...tinta},n);
    const nc=w/5;for(let c=0;c<nc;c++){const x=-w+c*5+1;pol([P(x,0,a+.55),P(x+3,0,a+.55),P(x+3,0,b-.5),P(x,0,b-.5)],{fill:l||c!==Math.floor(nc/2)?'#A9BFD0':'#52369C',stroke:'#3B2A6B','stroke-width':.8},n);if(l){pol([P(x-.3,.5,a+.3),P(x+3.3,.5,a+.3),P(x+3.3,.5,a+1.2),P(x-.3,.5,a+1.2)],{fill:'#fff','fill-opacity':.75,stroke:'#3B2A6B','stroke-width':.7},n)}}
    for(let c=0;c<4;c++){const y=-d+c*5.1+1.4;pol([P(0,y,a+.7),P(0,y+3,a+.7),P(0,y+3,b-.6),P(0,y,b-.6)],{fill:'#8296AE',stroke:'#3B2A6B','stroke-width':.8},n)}
    pol([P(-w,-d,b),P(0,-d,b),P(0,0,b),P(-w,0,b)],{fill:'#F6F1FF',...tinta},n);
    if(l===niv-1){pol([P(-w+1,-d+1,b),P(-1,-d+1,b),P(-1,-1,b),P(-w+1,-1,b)],{fill:'#D9E0BD',stroke:'#3B2A6B','stroke-width':.7},n);for(const[x,y]of[[-w+3,-d+4],[-3,-d+5],[-w+3.4,-3.4],[-3.4,-3.4]]){const[c,e]=P(x,y,b+.8).split(' ').map(Number);el('ellipse',{cx:c,cy:e,rx:7,ry:7.5,fill:'#8E9F63',stroke:'#4F5B3C','stroke-width':.9},n)}}}
  return datos(m2,niv)}
window.Predio={datos,dibuja,f};
})();
