// Bühne: Kamera, Szene, Sortierung, Nachbearbeitung per WebGL
import * as W from './world.js';import {SpiritSprite,POSES,lerpPose,glow} from './spirit.js';import {HumanSprite,HPOSE} from './human.js';import {Pix,rgb,hsl,css,un} from './pix.js';import {clamp,lerp} from './rng.js';
export const V={K:3,w:426,h:240,ox:0,oy:0,cx:0,cy:0,port:false,cssK:3,W:800,H:400,rot:false};
const disp=document.getElementById('g'),cv=document.createElement('canvas');export const ctx=cv.getContext('2d');
let gl=null,U={},tex;export const post={shift:0,shiftR:9,sx:.5,sy:.5,still:0,zoom:1,zx:.5,zy:.5,flash:0,fc:[1,1,1],shake:0,lines:0,lc:[1,1,1],rip:0,ripA:0,rx:.5,ry:.5,dark:0};
const FS=`precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 r,sc,zc,rc,sh;uniform float hue,shiftR,shift,still,zoom,flash,lines,rip,ripA,time,dark;uniform vec3 fc,lc;
vec3 hr(vec3 c,float a){float C=cos(a),S=sin(a);mat3 m=mat3(.299+.701*C+.168*S,.587-.587*C+.330*S,.114-.114*C-.497*S,.299-.299*C-.328*S,.587+.413*C+.035*S,.114-.114*C+.292*S,.299-.3*C+1.25*S,.587-.588*C-1.05*S,.114+.886*C-.203*S);return clamp(c*m,0.,1.);}
float h(float n){return fract(sin(n*127.1)*43758.5453);}
void main(){vec2 u=(v-zc)/zoom+zc+sh/r;vec2 a=(u-rc)*vec2(r.x/r.y,1.);float d=length(a);if(ripA>0.){float w=exp(-pow((d-rip)*9.,2.));u+=normalize(a+.0001)*w*ripA*.05;}
u=(floor(u*r)+.5)/r;vec3 c=texture2D(t,clamp(u,.002,.998)).rgb;float ds=length((u-sc)*vec2(r.x/r.y,1.));
if(shift>0.&&ds<shiftR){vec3 q=hr(c,hue);q=floor(q*7.+.5)/7.;q=mix(q,q*q*(3.-2.*q),.6);c=mix(c,q,shift);if(ds>shiftR-.03)c=vec3(1.);}
if(still>0.&&ds<shiftR){float l=smoothstep(.04,.9,dot(c,vec3(.3,.59,.11)));vec3 q=vec3(l*.62+.03,l*.8+.05,l*.95+.16);c=mix(c,q,still);}
c*=1.-dark*.62;
if(lines>0.){vec2 e=(u-zc)*vec2(r.x/r.y,1.);float an=atan(e.y,e.x),n=floor(an*22.),k=h(n+floor(time*14.)*3.);float m=step(.62,k)*smoothstep(.34+k*.25,.62+k*.3,length(e));c=mix(c,lc,m*lines);}
c=mix(c,fc,flash);gl_FragColor=vec4(c,1.);}`;
(function init(){try{gl=disp.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:false});if(!gl)return;const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};const p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p);
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const l=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  for(const n of['r','sc','zc','rc','sh','hue','shiftR','shift','still','zoom','flash','lines','rip','ripA','time','fc','lc','dark'])U[n]=gl.getUniformLocation(p,n)}catch(e){console.warn('WebGL off',e);gl=null}})();
let d2=null;if(!gl)d2=disp.getContext('2d');
export const scene={map:null,sky:null,ground:null,ents:[],fx:[],over:[],hue:.42,clouds:0};
export function resize(){const dpr=window.devicePixelRatio||1;let w=innerWidth,h=innerHeight;const touch=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0&&Math.min(w,h)<600;V.rot=touch&&h>w;if(V.rot)[w,h]=[h,w];V.W=w;V.H=h;const B=document.body,S=document.documentElement.style;B.classList.toggle('rot',V.rot);B.classList.toggle('low',h<460);S.setProperty('--W',w+'px');S.setProperty('--H',h+'px');S.setProperty('--vw',w/100+'px');S.setProperty('--vm',Math.min(w,h)/100+'px');disp.width=Math.round(w*dpr);disp.height=Math.round(h*dpr);V.port=w/h<1.12;const DW=disp.width,DH=disp.height;
  V.K=V.port?Math.max(1,Math.min(Math.floor(DW/290),Math.floor(DH*.56/196))):Math.max(1,Math.min(Math.floor(DH/206),Math.floor(DW/424)));if(!V.port&&w<700*1)V.K=Math.max(1,Math.min(V.K,Math.floor(DW/ (290+350*dpr/V.K))));V.cssK=V.K/dpr;V.w=Math.ceil(DW/V.K);V.h=Math.ceil(DH/V.K);cv.width=V.w;cv.height=V.h;ctx.imageSmoothingEnabled=false;
  V.ox=Math.round(V.w/2-W.OX);const top=46/V.cssK;V.oy=V.port?Math.round(Math.max(top-30,(V.h*.56-205)/2)-18+top*.3):Math.round(Math.min(V.h-(W.OY+161),(V.h-206)/2-14+(V.h-206)*.14));if(scene.map)bg()}
function bg(){const m=scene.map;scene.sky=W.paintSky(m.biome,V.w,V.h,m.seed%97).canvas()}
export function setMap(m){scene.map=m;scene.ground=W.paintGround(m).canvas();scene.hue=[2.3,2.9,1.9][['hafen','duene','bahn'].indexOf(m.biome)];scene.ents=[];scene.fx=[];scene.over=[];bg();
  for(const p of m.props)scene.ents.push({t:'prop',x:p.x,y:p.y,k:p.k,ref:p});for(const p of m.pois)addPoi(p);if(!m.battle)for(const e of m.exits)scene.ents.push({t:'prop',x:e.x,y:e.y,k:'ausgang',exit:e})}
export function addPoi(p){if(p.gone&&p.prop==='npc')return;scene.ents.push({t:'prop',x:p.x,y:p.y,k:p.prop==='npc'?null:p.prop,poi:p,human:p.human})}
export const toScr=(x,y)=>{const[a,b]=W.iso(x,y);return[a+V.ox,b+V.oy]};
export const toCss=(x,y,up=0)=>{const[a,b]=toScr(x,y);return[a*V.cssK,(b-up)*V.cssK]};
export const local=(x,y)=>V.rot?[y,innerWidth-x]:[x,y];
export const pick=(px,py)=>{const[cx,cy]=local(px,py);const X=cx/V.cssK-V.ox,Y=cy/V.cssK-V.oy;const[u,v]=W.unIso(X,Y);return[Math.floor(u),Math.floor(v),X+V.ox,Y+V.oy]};

// ---------- Figuren ----------
export class Actor{constructor(o){Object.assign(this,{t:o.g?'spirit':'human',x:0,y:0,z:0,flip:1,alpha:1,pose:'idle',shadow:true,ph:Math.random()*6,wob:0},o);this.spr=this.g?new SpiritSprite(1):new HumanSprite(1);this.cur={...(this.g?POSES:HPOSE).idle};this.tk=-1}
  set(p,hold=0){this.pose=p;this.hold=hold?performance.now()+hold:0;return this}
  face(x,y){const d=(x-this.x)-(y-this.y);if(d)this.flip=d>0?1:-1}
  draw(c,now,dt){const PS=this.g?POSES:HPOSE;if(this.hold&&now>this.hold){this.pose='idle';this.hold=0}let tg=PS[this.pose]||PS.idle;if(this.walk&&!this.g)tg=PS[Math.floor(now/110)%2?'walk1':'walk2'];
    const k=1-Math.exp(-dt*(this.fast||16));for(const q in tg)this.cur[q]+=(tg[q]-this.cur[q])*k;const tk=Math.floor(now/80);if(tk!==this.tk){this.tk=tk;this.spr.render(this.g||this.human,this.cur,now/1000+this.ph,this.flip,{rim:this.rim})}
    const[X,Y]=toScr(this.x,this.y),sx=Math.round(X),sy=Math.round(Y-this.z);
    if(this.shadow&&this.alpha>.3){c.globalAlpha=.34*this.alpha;c.fillStyle='#200a38';const w=this.g?11:8;for(let i=-3;i<=3;i++){const q=Math.round(w*Math.sqrt(1-(i/3.6)**2));c.fillRect(sx-q,Math.round(Y)+i,q*2,1)}}
    c.globalAlpha=this.alpha;const j=this.jit?Math.round(Math.sin(now*.09)*this.jit):0;c.drawImage(this.spr.cv,sx-this.spr.ox+j,sy-this.spr.oy);if(this.white){c.globalAlpha=1;c.globalCompositeOperation='source-over';c.drawImage(tint(this.spr.cv,this.whiteC||'#fff'),sx-this.spr.ox+j,sy-this.spr.oy)}c.globalAlpha=1}}
const tc=document.createElement('canvas'),tx=tc.getContext('2d');function tint(s,col){tc.width=s.width;tc.height=s.height;tx.drawImage(s,0,0);tx.globalCompositeOperation='source-in';tx.fillStyle=col;tx.fillRect(0,0,tc.width,tc.height);tx.globalCompositeOperation='source-over';return tc}

// ---------- Feldmarkierungen ----------
const tcache=new Map();
export function tileTex(col,style,ph=0){const k=col+style+ph;let c=tcache.get(k);if(c)return c;const p=new Pix(32,16),m=W.tileMask(),[r,g,b]=[1,3,5].map(i=>parseInt(col.slice(i,i+2),16));const inn=(x,y)=>Math.abs(x+.5-16)/16+Math.abs(y+.5-8)/8;
  for(let y=0;y<16;y++)for(let x=0;x<32;x++){const d=inn(x,y);if(d>1)continue;let a=0;if(style==='hatch')a=d>.86?255:(x+y*2+ph)%8<3?200:70;if(style==='soft')a=d>.86?210:(x+y)%2?0:90;if(style==='fill')a=d>.86?255:120;if(style==='ring')a=d>.8?255:0;if(style==='dots')a=d>.9?120:((x+ph)%4===0&&y%2===0)?170:0;if(style==='solid')a=d>.9?255:190;if(a)p.set(x,y,rgb(r,g,b,a))}
  c=p.canvas();tcache.set(k,c);return c}
export function drawTile(c,x,y,col,style,ph=0){const[X,Y]=toScr(x,y);c.drawImage(tileTex(col,style,ph),X-16,Y-8)}

// ---------- Bild ----------
let last=0;export const stats={fps:60};
export function frame(now){const dt=Math.min(.06,(now-last)/1000||.016);last=now;const c=ctx;if(!scene.map)return;c.globalAlpha=1;c.drawImage(scene.sky,0,0);const m=scene.map;
  if(m.biome==='hafen'){c.fillStyle='#ffe9a8';const hz=Math.round(V.h*.66);for(let i=0;i<14;i++){const y=hz+3+((i*37)%Math.max(8,V.h-hz)),x=((i*97+Math.floor(now/160)*((i%3)+1))%(V.w+40))-20;c.globalAlpha=.35+.3*Math.sin(now/300+i);c.fillRect(x,y,4+i%6,1)}c.globalAlpha=1}
  if(m.biome==='duene'){c.fillStyle='#fff4c8';c.globalAlpha=.5;for(let i=0;i<10;i++){const x=((now/(18+i*3)+i*83)%(V.w+30))-15,y=(i*41+Math.sin(now/900+i)*8)%V.h;c.fillRect(x|0,y|0,3,1)}c.globalAlpha=1}
  c.drawImage(scene.ground,V.ox,V.oy);for(const f of scene.over)f(c,now);
  const L=scene.ents.filter(e=>!e.hide);L.sort((a,b)=>(a.x+a.y+(a.bias||0))-(b.x+b.y+(b.bias||0)));const act=L.filter(e=>e.t!=='prop');
  for(const e of L){if(e.t!=='prop'){e.draw(c,now,dt);continue}const[X,Y]=toScr(e.x,e.y);if(e.human){if(!e.act)e.act=new Actor({human:e.human,x:e.x,y:e.y,flip:-1});e.act.draw(c,now,dt)}else{
    let a=1;for(const u of act){if(u.x+u.y<e.x+e.y-.2){const[ux,uy]=toScr(u.x,u.y);if(Math.abs(ux-X)<20&&Y-uy<50&&Y-uy>2)a=.42}}
    c.globalAlpha=.3;c.fillStyle='#200a38';for(let i=-4;i<=4;i++){const q=Math.round(13*Math.sqrt(1-(i/4.6)**2));c.fillRect(X-q+3,Y+i+1,q*2,1)}c.globalAlpha=a;const im=W.propCanvas(e.k,e.poi&&e.poi.gone&&e.k==='truhe'?1:0);const sh=e.shake>now?Math.round(Math.sin(now*.08)*2):0;c.drawImage(im,X-W.PROP.ox+sh,Y-W.PROP.oy);c.globalAlpha=1;
    const li=W.LIGHT[e.k];if(li){c.globalCompositeOperation='lighter';const fl=1+Math.sin(now/90+e.x*9)*.04;c.fillStyle=`hsl(${li[2]} 90% 55%)`;for(const[q,al]of[[1,.05],[.7,.06],[.42,.09]]){c.globalAlpha=al;circ(c,X+li[0],Y+li[1],li[3]*q*fl)}c.globalCompositeOperation='source-over';c.globalAlpha=1}}
    if(e.poi&&!e.poi.gone&&!m.battle)bubble(c,X,Y-(e.human?46:TOP[e.k]||34)+Math.round(Math.sin(now/260+e.x)*2),e.poi.t==='ev'?'!':e.poi.t==='shop'?'$':e.poi.t==='bett'?'Z':'*');if(e.exit){if(m.done)bubble(c,X,Y-44+Math.round(Math.sin(now/260)*2),'>');}}
  for(let i=scene.fx.length-1;i>=0;i--){const f=scene.fx[i],p=(now-f.t0)/f.dur;if(p>=1){scene.fx.splice(i,1);f.end&&f.end();continue}if(p>=0)f.draw(c,p,now)}
  c.globalAlpha=1;c.globalCompositeOperation='source-over';scene.top&&scene.top();present(now)}
const TOP={telefon:52,spiegel:52,katze:36,grammophon:48,brunnen:46,altar:48,laterne:60,zapf:48,fels:30,automat:48,uhr:60,pfeiler:64,stall:48,bett:24,truhe:28};
export function circ(c,x,y,r){r=Math.round(r);x=Math.round(x);y=Math.round(y);for(let i=-r;i<=r;i++){const q=Math.round(Math.sqrt(r*r-i*i));c.fillRect(x-q,y+i,q*2,1)}}
const G={'!':['11','11','11','11','00','11'],'$':['0110','1100','0110','0011','1110','0100'],'Z':['1111','0011','0110','1100','1111','0000'],'*':['0100','1110','0100','0000','0000','0000'],'>':['1000','1100','1110','1100','1000','0000']};
function bubble(c,x,y,g){x=Math.round(x);y=Math.round(y);c.fillStyle='#1a0a2e';c.fillRect(x-7,y-7,14,13);c.fillRect(x-2,y+6,4,3);c.fillStyle=g==='>'?'#ffd23f':'#fff1d0';c.fillRect(x-6,y-6,12,11);c.fillRect(x-1,y+5,2,2);c.fillStyle=g==='>'?'#1a0a2e':'#ef2d7a';const b=G[g],w=b[0].length;b.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='1')c.fillRect(x-Math.floor(w/2)+i+(w%2?0:0),y-4+j+(b.length<6?1:0),1,1)}))}
function present(now){const p=post;const sx=p.shake?Math.round((Math.random()-.5)*p.shake):0,sy=p.shake?Math.round((Math.random()-.5)*p.shake):0;if(!gl){d2.imageSmoothingEnabled=false;d2.drawImage(cv,sx*V.K,sy*V.K,V.w*V.K,V.h*V.K);return}
  gl.viewport(0,0,disp.width,disp.height);gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cv);
  gl.uniform2f(U.r,V.w,V.h);gl.uniform2f(U.sc,p.sx,p.sy);gl.uniform2f(U.zc,p.zx,p.zy);gl.uniform2f(U.rc,p.rx,p.ry);gl.uniform2f(U.sh,sx,sy);gl.uniform1f(U.hue,scene.hue);for(const k of['shiftR','shift','still','zoom','flash','lines','rip','ripA','dark'])gl.uniform1f(U[k],p[k]);gl.uniform1f(U.time,now/1000);gl.uniform3fv(U.fc,p.fc);gl.uniform3fv(U.lc,p.lc);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
