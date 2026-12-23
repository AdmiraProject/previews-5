/* Ola de color del inicio. WebGL puro: dos mallas que se tuercen y un tono que fluye. */
(function(){
var VS=`
attribute vec2 a; uniform vec2 R; uniform float T,K,M; uniform vec4 P; varying vec2 q; varying float s; varying float d;
vec2 bz(vec2 a,vec2 b,vec2 c,vec2 e,float t){float n=1.-t;return n*n*n*a+3.*n*n*t*b+3.*n*t*t*c+t*t*t*e;}
void main(){
  float u=a.x,v=a.y; vec2 L,D; float t=T;
  if(K<.5){ /* hoja principal */
    L=bz(vec2(560.,-60.),vec2(745.,330.),vec2(1010.,560.),vec2(1392.,790.),u);
    D=bz(vec2(1215.,-60.),vec2(1420.,180.),vec2(1300.,470.),vec2(1402.,930.),u);
    L+=vec2(sin(t*.42+u*3.)*20.,cos(t*.33+u*2.4)*13.);
    D+=vec2(sin(t*.31+u*2.6+1.)*13.,cos(t*.27+u*3.)*11.);
  } else if(K<1.5){ /* listón que baja al frente */
    L=bz(vec2(1010.,-70.),vec2(1330.,120.),vec2(1330.,430.),vec2(1328.,850.),u);
    D=bz(vec2(1120.,-70.),vec2(1420.,150.),vec2(1400.,470.),vec2(1432.,850.),u);
    L+=vec2(sin(t*.36+u*3.4)*11.,0.); D+=vec2(sin(t*.36+u*3.4+.7)*14.,0.);
  } else { /* hoja de fondo a la derecha */
    L=bz(vec2(1090.,-70.),vec2(1290.,150.),vec2(1370.,320.),vec2(1385.,860.),u);
    D=bz(vec2(1330.,-70.),vec2(1330.,190.),vec2(1500.,260.),vec2(1720.,860.),u);
    L+=vec2(0.,sin(t*.3+u*2.)*10.); D+=vec2(sin(t*.29+u*2.2+2.)*22.,cos(t*.25)*12.);
  }
  float f=sin(v*3.14159);
  vec2 p=mix(L,D,v);
  float z=sin(u*3.6+v*2.6+t*.34)*.5+sin(u*2.1-v*4.2-t*.26)*.5;
  vec2 n=normalize(vec2(-(D-L).y,(D-L).x)+vec2(.001));
  p+=n*f*z*(K<.5?34.:12.);
  q=a; s=z; d=length(D-L);
  p=(p-vec2(720.,0.))*P.z+P.xy;
  gl_Position=vec4(p.x/R.x*2.-1.,1.-p.y/R.y*2.,0.,1.);
}`;
var FS=`
precision highp float; uniform float T,K,M; varying vec2 q; varying float s; varying float d;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec3 C(float r,float g,float b){return vec3(r,g,b)/255.;}
void main(){
  float u=q.x,v=q.y,t=T;
  vec3 hielo=C(225.,246.,252.),cian=C(0.,193.,222.),cielo=C(124.,221.,240.),azul=C(0.,154.,222.),indigo=C(66.,92.,199.),marino=C(15.,32.,108.),sol=C(254.,209.,32.);
  float fl=n(vec2(u*2.2-t*.05,v*2.4+t*.03))-.5, w=v+fl*.22+s*.05;
  float hilo=n(vec2(v*d*.42,u*3.))*.6+n(vec2(v*d*.13,u*2.+7.))*.4;
  vec3 c; float a=1.;
  if(K<.5){
    float b=smoothstep(.0,1.,u);
    c=mix(hielo,cielo,smoothstep(.0,.30,w));
    c=mix(c,cian,smoothstep(.20,.50,w+b*.16));
    c=mix(c,azul,smoothstep(.46,.68,w-b*.02));
    c=mix(c,indigo,smoothstep(.62,.84,w+b*.05));
    c=mix(c,marino,smoothstep(.80,1.02,w)*.9);
    /* reflejo: una franja clara que recorre la hoja */
    float r=exp(-pow((w-.60-.10*sin(t*.22+u*2.))/.055,2.));
    c=mix(c,hielo,r*.38*smoothstep(.05,.4,u)*(1.-smoothstep(.72,1.,u)));
    c+=(hilo-.5)*.13*smoothstep(.12,.5,v);
    a=smoothstep(0.,.10+.12*(1.-u),v)*(1.-smoothstep(1.-2./d,1.,v));
    a*=mix(.82,1.,smoothstep(.1,.45,v));
  } else if(K<1.5){
    c=mix(cielo,cian,smoothstep(.0,.35,w)); c=mix(c,azul,smoothstep(.35,.7,w)); c=mix(c,hielo,smoothstep(.62,.80,w)*.75);
    float y=exp(-pow((v-.84)/.10,2.)); c=mix(c,sol,y*(.80+.18*sin(u*3.+t*.3))*smoothstep(.0,.22,u));
    c+=(hilo-.5)*.16; c*=.985+.045*s;
    a=smoothstep(0.,2./d,v)*(1.-smoothstep(1.-2./d,1.,v));
  } else {
    c=mix(azul,indigo,smoothstep(.05,.45,w)); c=mix(c,marino,smoothstep(.0,.35,u*.6+.35-v)*.55); c=mix(c,cian,smoothstep(.5,.85,w)); c=mix(c,hielo,smoothstep(.8,1.05,w));
    c+=(hilo-.5)*.12;
    a=smoothstep(0.,2./d,v)*(1.-smoothstep(1.-(1.5+60.*u)/d,1.,v));
  }
  c+=(h(gl_FragCoord.xy)-.5)*.028; c=clamp(c,0.,1.);
  a*=M; gl_FragColor=vec4(c*a,a);
}`;
window.OlaDatos=function(cv,op){
  op=op||{};
  var gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'low-power',preserveDrawingBuffer:!!op.foto});
  if(!gl)return null;
  function sh(t,x){var o=gl.createShader(t);gl.shaderSource(o,x);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){return null}return o}
  var p=gl.createProgram(),a=sh(gl.VERTEX_SHADER,VS),b=sh(gl.FRAGMENT_SHADER,FS); if(!a||!b)return null;
  gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p); if(!gl.getProgramParameter(p,gl.LINK_STATUS))return null; gl.useProgram(p);
  var NX=120,NY=26,V=[],I=[];
  for(var i=0;i<=NX;i++)for(var j=0;j<=NY;j++)V.push(i/NX,j/NY);
  for(i=0;i<NX;i++)for(j=0;j<NY;j++){var k=i*(NY+1)+j;I.push(k,k+1,k+NY+1,k+1,k+NY+2,k+NY+1)}
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);
  var l=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  var U={};['R','T','K','M','P'].forEach(function(n){U[n]=gl.getUniformLocation(p,n)});
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  var W,H;
  return {
    mide:function(){var r=cv.getBoundingClientRect();W=r.width;H=r.height;var e=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(W*e);cv.height=Math.round(H*e);gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.R,W,H)},
    pinta:function(t){var q=op.pos?op.pos(W,H):[W/2,0,1];gl.uniform4f(U.P,q[0],q[1],q[2],0);gl.uniform1f(U.T,t);gl.uniform1f(U.M,1);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
      [2,0,1].forEach(function(k){gl.uniform1f(U.K,k);gl.drawElements(gl.TRIANGLES,I.length,gl.UNSIGNED_SHORT,0)})}
  };
};
})();
/* encuadre: el dibujo vive en 1440x761 y crece hacia la derecha en pantallas anchas */
window.OlaPos=function(W,H){if(W<640)return[W/2-86,-44,.70];if(W<1024)return[W-520*.86,0,.86];if(W<1200)return[W-560,0,.96];if(W<=1440)return[W-720,0,1];var s=1+(W-1440)*.00042;return[W/2+(W-1440)*.20+720*(s-1)*.2,-(s-1)*60,s]};
