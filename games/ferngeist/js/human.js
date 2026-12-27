// Reisende und Gegner: extravagante Leute mit breiten Schultern
import {rng,lerp} from './rng.js';
import {ramp,hsl,rgb,Raster} from './pix.js';
import {POSES,starPts} from './spirit.js';
const INK=rgb(24,10,38),IK=[INK,INK,INK,INK,INK,INK];
const SK=[[24,.62,.76],[22,.5,.66],[20,.45,.5],[18,.45,.36],[30,.45,.8]];
export function newHuman(seed,o={}){const r=rng(seed),h=r.i(0,359);return{skin:r.pick(SK),hair:[r.pick([h+160,40,12,330,200,280]),r.f(.35,.8),r.f(.25,.65)],coat:[h,r.f(.45,.75),r.f(.38,.6)],pant:[h+r.pick([150,180,210,40]),r.f(.25,.5),r.f(.28,.5)],acc:[h+r.pick([60,120,190]),.75,.6],
  hs:r.i(0,7),coatL:r.f(.2,1),em:r.i(0,3),pat:r.i(0,4),sh:r.f(5.4,6.8),H:r.f(33,37),brow:r.i(0,2),hat:r.chance(.25)?r.i(1,3):0,ear:r.chance(.5),...o}}
export const HERO={skin:[24,.55,.72],hair:[228,.45,.3],coat:[48,.85,.56],pant:[262,.42,.38],acc:[332,.8,.58],hs:0,coatL:.95,em:1,pat:0,sh:6.4,H:35.5,brow:1,hat:0,ear:true};
const pt=(p,a,l)=>[p[0]+Math.sin(a*Math.PI/180)*l,p[1]+Math.cos(a*Math.PI/180)*l];
export function drawHuman(R,g,pose,t,o={}){const SKI=ramp(...g.skin),HA=ramp(...g.hair),CO=ramp(...g.coat),PA=ramp(...g.pant),AC=ramp(...g.acc),s=Math.sin,S=R.S,big=S>1.7;
  const H=g.H,leg=H*.47,k=1.75,br=s(t*2)*.3,hip=[pose.hip*.7,-leg+pose.cr*.6],ch=[hip[0]+pose.lean*.45,hip[1]-H*.2+br],nk=[hip[0]+pose.lean*.62,hip[1]-H*.315+br],hd=[nk[0]+.7+pose.hd*.3,nk[1]-2.7],r=3.15;
  const pat=g.pat===1?((h,q)=>Math.floor(h*4)%2?AC:undefined):g.pat===2?((h,q)=>Math.abs(q)<.3?AC:undefined):undefined;
  const arm=(sp,a1,a2,near)=>{const e=pt(sp,a1,H*.155),h=pt(e,a2,H*.15);R.cap(...sp,...e,k*1.12,k*.95,CO,{b:near?0:-.2,pat});R.cap(...e,...h,k*.95,k*.9,CO,{b:near?0:-.2,noedge:1,pat:h=>h>.68?AC:undefined});R.ell(...pt(h,a2,1),1.5,1.5,SKI)};
  const lg=(x,a1,a2,near)=>{const p=[hip[0]+x,hip[1]],n=pt(p,a1*.8,leg*.5),f=pt(n,a2*.8,leg*.45);R.cap(...p,...n,k*1.3,k*1.02,PA,{b:near?0:-.22});R.cap(...n,...f,k*1.02,k*.8,PA,{b:near?0:-.22,noedge:1});R.poly([[f[0]-1.5,f[1]-1],[f[0]+1.2,f[1]-1],[f[0]+3.2,f[1]+1.4],[f[0]-1.6,f[1]+1.4]],near?AC:AC,{l:near?.3:-.1})};
  // Mantelschöße hinten
  const cl=g.coatL*leg*.86,w=s(t*1.9)*1.2+(o.wind||0);if(g.coatL>.35)R.poly([[ch[0]-g.sh*.8,ch[1]],[ch[0]+g.sh*.7,ch[1]],[hip[0]+g.sh*.8-w,hip[1]+cl*.8],[hip[0]-g.sh*1.15-w*1.6,hip[1]+cl]],CO,{b:-.45});
  if(g.hs===3||g.hs===6)R.cap(hd[0]-1.2,hd[1],hd[0]-3-w,hd[1]+(g.hs===3?11:7),2.4,1.1,HA,{b:-.1});
  arm([ch[0]+g.sh*.8,ch[1]-2],pose.fa,pose.ff,false);
  lg(1.6,pose.ft,pose.fs,false);lg(-1.6,pose.nt,pose.ns,true);
  R.cap(hip[0],hip[1]-.5,ch[0],ch[1]+1,2.6,2.9,PA);R.cap(ch[0]-g.sh*.36,ch[1]-.6,ch[0]+g.sh*.36,ch[1]-.8,g.sh*.52,g.sh*.5,CO,{pat});
  R.poly([[ch[0]-.6,ch[1]-3],[ch[0]+2.6,ch[1]-3],[ch[0]+1.6,ch[1]+3.4]],g.em===3?SKI:AC,{l:.4});
  R.poly([[hip[0]-3,hip[1]-1.4],[hip[0]+3,hip[1]-1.4],[hip[0]+3,hip[1]+.6],[hip[0]-3,hip[1]+.6]],AC,{l:.2});
  if(g.coatL>.35)R.poly([[ch[0]-g.sh*.85,ch[1]+1],[ch[0]-1.4,ch[1]+2],[hip[0]-2-w*.4,hip[1]+cl*.66],[hip[0]-g.sh*.95-w,hip[1]+cl*.8]],CO,{l:.25});
  if(g.em===1&&big)R.poly(starPts(ch[0]-g.sh*.42,ch[1]+.4,1.5,5),AC,{l:.8});if(g.em===2)R.poly(starPts(ch[0]-g.sh*.4,ch[1]+.2,1.5,4),AC,{l:.8});
  R.cap(nk[0],nk[1]+1,hd[0],hd[1]+1,1.5,1.5,SKI,{b:-.3});
  const[x,y]=hd;R.ell(x,y,r*.94,r*1.02,SKI);R.poly([[x-r*.6,y+.3],[x+r*.92,y],[x+r*.8,y+r*.75],[x+r*.3,y+r*1.15],[x-r*.25,y+r*.95]],SKI,{l:.3,noedge:1});
  face(R,g,x,y,r,t,{SKI,HA,AC,big,mood:o.mood});hair(R,g,x,y,r,t,HA,AC);
  if(o.guard){}arm([ch[0]-g.sh*.84,ch[1]-1.8],pose.na,pose.nf,true);
}
function face(R,g,x,y,r,t,{SKI,HA,AC,big,mood}){const bl=(t%3.3)<.1;
  if(!big){R.px(x+.2,y+.2,INK,1,bl?.6:1.4);R.px(x+2.2,y+.2,INK,1,bl?.6:1.4);return}
  const w=rgb(255,250,240);for(const[q,z]of[[-.05,1.5],[1.95,1.15]]){R.px(x+q,y-.05,INK,z+.35,.95);if(!bl){R.px(x+q,y+.05,w,z,.6);R.px(x+q+.2,y+.05,AC[2],.55,.65)}R.line(x+q-z*.6,y-.95-(g.brow===1?.3:0),x+q+z*.6,y-.75+(g.brow===2?-.3:.2),HA[1],.45)}
  R.line(x+1.15,y-.1,x+1.6,y+1.05,SKI[2],.35);R.px(x+1.4,y+1.15,SKI[1],.7,.3);R.line(x+.5,y+2,x+2,y+1.95-(mood==='smile'?.3:0),INK,.3);R.px(x+1.2,y+2.35,SKI[2],1,.3);
  for(let i=0;i<3;i++)R.line(x-1.5+i*.55,y+.9,x-1.9+i*.55,y+2,SKI[2],.22);if(g.ear)R.px(x-r*.85,y+1.5,AC[4],.7,.7)}
function hair(R,g,x,y,r,t,H,AC){const h=g.hs,s=Math.sin;
  if(g.hat===1){R.ell(x,y-r*.62,r*1.75,.95,AC);R.cap(x,y-r*.8,x,y-r*1.45,r*.95,r*.85,AC,{box:1});return}
  if(g.hat===2){R.cap(x-.5,y-r*.55,x-.3,y-r*.95,r*1.08,r*.95,AC);R.poly([[x+r*.2,y-r*.75],[x+r*1.7,y-r*.45],[x+r*1.6,y-r*.15],[x+r*.2,y-r*.35]],AC,{l:0});return}
  R.ell(x-.75,y-r*.62,r*1.0,r*.66,H);R.cap(x-r*.82,y-.8,x-r*.86,y+1.4,1,.6,H,{noedge:1});
  if(h===0){for(let i=0;i<5;i++){const a=-1.25+i*.48;R.poly([[x+s(a)*r*.5-1.2,y-r*.45],[x+s(a)*r*.6+1.2,y-r*.55],[x+s(a)*r*1.9+.5,y-r*.5-Math.cos(a)*r*1.55]],H,{l:.6-i*.2})}}
  else if(h===1){R.cap(x-1,y-r*.95,x+r*.9,y-r*1.12,1.9,2.2,H,{b:.1});R.cap(x-1,y-r*.5,x+r*.4,y-r*.7,1.6,1.5,H,{noedge:1})}
  else if(h===2){R.cap(x-.4,y-r*.9,x-.8,y-r*2.4,r*.92,r*.7,H,{pat:(q,z)=>Math.abs(z+.2)<.14?AC:undefined})}
  else if(h===3){R.poly([[x-r*.3,y-r*1.1],[x+r*.9,y-r*.8],[x+r*1.05,y-r*.25],[x+r*.4,y-r*.5]],H,{l:.4})}
  else if(h===4){for(const d of[-1,1])R.ell(x+d*r*.95-.3,y-r*.85,1.9,1.9,H);R.poly([[x-r*.6,y-r*.7],[x+r*.8,y-r*.7],[x+r*.3,y-r*.34]],H,{l:.4})}
  else if(h===5){for(let i=0;i<4;i++)R.ell(x-1.9+i*1.35,y-r*1.02+(i%2)*.3,1.35,1.35,H,{noedge:1})}
  else if(h===6){R.ell(x-r*.5,y-r*1.3,1.7,1.5,AC);R.poly([[x,y-r*.95],[x+r,y-r*.55],[x+r*.98,y-r*.2],[x+r*.5,y-r*.45]],H,{l:.4})}
  else{R.poly([[x-r*.9,y-r*.6],[x-r*.2,y-r*2],[x+r*.4,y-r*1.25],[x+r*1.5,y-r*1.75],[x+r*.95,y-r*.45]],H,{l:.4})}}
export const HPOSE={idle:{...POSES.idle,na:-14,nf:20,fa:14,ff:26,nt:-10,ns:-2,ft:12,fs:2,lean:0},walk1:{...POSES.idle,na:32,nf:52,fa:-30,ff:-6,nt:-26,ns:-34,ft:26,fs:8,lean:3},walk2:{...POSES.idle,na:-30,nf:-4,fa:32,ff:54,nt:26,ns:8,ft:-24,fs:-32,lean:3},cmd:{...POSES.point,lean:-3},hurt:POSES.hurt,posA:POSES.posA,posB:POSES.posB,posC:POSES.posC,posD:POSES.posD,down:{...POSES.low,lean:9,cr:9,na:30,nf:10,fa:40,ff:20},cross:POSES.cross};
export class HumanSprite{constructor(S=1,w=60,h=56){this.S=S;this.w=Math.round(w*S);this.h=Math.round(h*S);this.ox=Math.round(this.w/2);this.oy=Math.round(this.h-5*S);this.R=new Raster(this.w,this.h,this.ox,this.oy,S)}
  render(g,pose,t,flip=1,o={}){this.R.reset(flip);drawHuman(this.R,g,pose,t,o);this.cv=this.R.finish({rim:o.rim,out:o.out}).canvas(this.cv);return this}}
