// Tusche-Look: Shader für Figuren und Kulissen. Farben sind direkt sRGB.
import * as T from '../lib/three.js';
export const U = { uDot: { value: 5 }, uTime: { value: 0 }, uSun: { value: new T.Vector3(.45, .75, .55) }, uShade: { value: new T.Vector3(.35, .12, .5) }, uInk: { value: new T.Vector3(.08, .03, .14) }, uFogC: { value: new T.Vector3(1, .8, .3) }, uFogR: { value: new T.Vector2(9, 30) }, uMono: { value: 0 } };

const INKF = `
uniform float uDot,uTime,uMono; uniform vec3 uSun,uShade,uInk,uFogC; uniform vec2 uFogR;
float dots(float d){ mat2 r=mat2(.7071,-.7071,.7071,.7071); vec2 p=r*gl_FragCoord.xy/uDot; vec2 q=fract(p)-.5; return smoothstep(-.12,.12,length(q)-d); }
vec3 mono(vec3 c){ float l=dot(c,vec3(.3,.6,.1)); return mix(c,vec3(smoothstep(.18,.5,l)),uMono); }
vec3 cel(vec3 base,float ndl,float soft){
  vec3 sh=mix(base*vec3(.62,.5,.8),uShade,.34);
  float t=clamp((ndl-soft)/.42+.5,0.,1.);
  float lit = t>.98?1.: t<.02?0.: dots(.72*(1.-t));
  return mix(sh,base,lit);
}`;

const FV = `
#include <common>
#include <skinning_pars_vertex>
attribute vec4 reg; attribute float cav; varying vec4 vR; varying float vC; varying vec3 vN,vW,vP,vBN,vV; uniform float uWob,uTime,uSeed;
void main(){
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  vBN=normal; vP=position; vR=reg; vC=cav;
  #include <begin_vertex>
  transformed += normal*uWob*(sin(position.y*13.+uTime*3.1+uSeed)*.5+sin(position.x*17.-uTime*2.3+position.z*11.)*.5);
  #include <skinning_vertex>
  vec4 w=modelMatrix*vec4(transformed,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*objectNormal); vV=normalize(cameraPosition-w.xyz);
  gl_Position=projectionMatrix*viewMatrix*w;
}`;
const FF = INKF + `
varying vec4 vR; varying float vC; varying vec3 vN,vW,vP,vBN,vV;
uniform vec3 uPal[4]; uniform sampler2D uDecal; uniform vec4 uFace,uEmb; uniform vec4 uPat; uniform float uFlash,uGhost,uForm; uniform vec3 uGhostC;
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float pat(vec3 p){ float t=uPat.x,s=uPat.y; vec2 q=vec2(p.x*sign(p.x+.0001),p.y);
  if(t<.5) return 0.;
  if(t<1.5) return step(.62,fract((p.y+abs(p.x)*.8)*9.*s));
  if(t<2.5){ vec2 g=q*17.*s; g.x+=mod(floor(g.y),2.)*.5; return 1.-smoothstep(.2,.26,length(fract(g)-.5)); }
  if(t<3.5) return step(.5,fract(p.y*8.*s+abs(fract(p.x*9.*s)-.5)*1.4));
  if(t<4.5){ vec2 g=q*9.*s,i=floor(g); float a=9.,b=9.; for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ vec2 o=vec2(float(x),float(y)); vec2 c=o+vec2(h21(i+o),h21(i+o+7.))-fract(g); float d=dot(c,c); if(d<a){b=a;a=d;}else if(d<b)b=d; } return 1.-smoothstep(.03,.07,sqrt(b)-sqrt(a)); }
  vec2 g=q*11.*s; float r=step(.86,fract(g.x))*step(.3,fract(g.y*.5+floor(g.x)*.37)); return max(r,step(.9,fract(g.y*.5+floor(g.x)*.37)));
}
void main(){
  vec3 N=normalize(vN); float a=vR.x,b=9.; int id=0;
  if(vR.y<a){b=a;a=vR.y;id=1;}else b=min(b,vR.y); if(vR.z<a){b=a;a=vR.z;id=2;}else b=min(b,vR.z); if(vR.w<a){b=a;a=vR.w;id=3;}else b=min(b,vR.w);
  vec3 c=id==0?uPal[0]:id==1?uPal[1]:id==2?uPal[2]:uPal[3];
  if((id==int(uPat.w)) && uPat.z>0.){ float m=pat(vP)*uPat.z; vec3 pc=id==1?mix(c,uPal[2],.75):mix(c,uPal[1],.7); if(uPat.x>3.5&&uPat.x<4.5) pc=mix(c,uInk,.75); c=mix(c,pc,m); }
  float ndl=dot(N,normalize(uSun)); vec3 o=cel(c,ndl,.12);
  float glow=0.;
  if(uFace.z>0. && vBN.z>.05){ vec2 u=(vP.xy-uFace.xy)/uFace.zw+.5; if(vP.z>0.&&u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){ vec4 t=texture2D(uDecal,vec2(u.x*.5,u.y)); o=mix(o,t.rgb,t.a); glow=t.a; } }
  if(uEmb.z>0. && vBN.z>.2){ vec2 u=(vP.xy-uEmb.xy)/uEmb.zw+.5; if(vP.z>0.&&u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){ vec4 t=texture2D(uDecal,vec2(.5+u.x*.5,u.y)); o=mix(o,t.rgb*(ndl>.0?1.:.72),t.a); } }
  float f=1.-max(0.,dot(N,normalize(vV)));
  if(id==1&&ndl>.0){ float sp=pow(max(0.,dot(reflect(-normalize(uSun),N),normalize(vV))),18.); o=mix(o,vec3(1.),step(.55,sp)*.85); }
  o=mix(o,mix(c,vec3(1.),.6),step(.74,f)*step(.0,-ndl)*.8);
  if(glow<.3){ float fw=.006; if(b-a<fw&&uForm>.5) o=uInk; if(vC<.5&&uForm>.5) o=mix(o,mix(c*vec3(.45,.3,.55),uInk,.6),smoothstep(.5,.36,vC)*.95); }
  if(uForm<.5&&glow<.3){ float s1=dot(N,normalize(vec3(.3,.55,.75))); float sh=dots(.62*smoothstep(.95,.55,s1)); if(id==0) o=mix(c,uPal[1],sh*step(.45,s1)); float sp=pow(max(0.,dot(reflect(-normalize(uSun),N),normalize(vV))),26.); o=mix(o,vec3(1.),step(.5,sp)); o=mix(o,uPal[2],step(.7,f)*step(.0,-ndl)*.9); }
  if(uGhost>0.) o=mix(o,uGhostC,uGhost);
  o=mix(o,vec3(1.),uFlash); gl_FragColor=vec4(mono(o),1.);
}`;
const OV = `
#include <common>
#include <skinning_pars_vertex>
attribute vec3 sn; uniform float uW,uWob,uTime,uSeed,uAura; varying float vY; varying vec3 vP;
void main(){
  vec3 objectNormal=sn;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  transformed += normal*uWob*(sin(position.y*13.+uTime*3.1+uSeed)*.5+sin(position.x*17.-uTime*2.3+position.z*11.)*.5);
  #include <skinning_vertex>
  vec4 w=modelMatrix*vec4(transformed,1.); vec3 n=normalize(mat3(modelMatrix)*objectNormal); vP=position;
  float d=length(cameraPosition-w.xyz);
  float k=uW*(.55+.12*d)*(1.+.45*sin(position.y*37.+position.x*29.+uSeed));
  if(uAura>0.){ float fl=.5+.5*sin(w.y*9.-uTime*7.+position.x*8.+uSeed); k=uAura*(.035+.06*fl*fl); w.y+=uAura*.05*fl*max(0.,n.y+.4); }
  w.xyz+=n*k; vY=w.y; gl_Position=projectionMatrix*viewMatrix*w; if(uAura>0.) gl_Position.z+=.004*gl_Position.w;
}`;
const OF = `uniform vec3 uCol; uniform float uMono,uAura; void main(){ gl_FragColor=vec4(mix(uCol,vec3(step(.5,uAura)),uMono),1.); }`;

export function figureMats(n) {
  const u = { ...U, uWob: { value: 0 }, uSeed: { value: n }, uPal: { value: [0, 1, 2, 3].map(() => new T.Vector3()) }, uDecal: { value: null }, uFace: { value: new T.Vector4() }, uEmb: { value: new T.Vector4() }, uPat: { value: new T.Vector4() }, uFlash: { value: 0 }, uGhost: { value: 0 }, uGhostC: { value: new T.Vector3(1, 1, 1) }, uForm: { value: 1 } };
  const body = new T.ShaderMaterial({ uniforms: u, vertexShader: FV, fragmentShader: FF });
  const line = new T.ShaderMaterial({ uniforms: { ...U, uWob: u.uWob, uSeed: u.uSeed, uW: { value: .0085 }, uAura: { value: 0 }, uCol: U.uInk }, vertexShader: OV, fragmentShader: OF, side: T.BackSide });
  const aura = new T.ShaderMaterial({ uniforms: { ...U, uWob: u.uWob, uSeed: u.uSeed, uW: { value: 0 }, uAura: { value: 1 }, uCol: { value: new T.Vector3(1, 0, 1) } }, vertexShader: OV, fragmentShader: OF, side: T.BackSide });
  return { u, body, line, aura };
}

// Kulissen: Vertexfarben, Halbton, Tuschekante
const SV = `attribute vec3 col; attribute vec3 sn; varying vec3 vN,vCol,vW; uniform float uW; uniform float uTime;
#ifdef USE_INSTANCING
#define IM instanceMatrix
#else
#define IM mat4(1.)
#endif
void main(){ mat4 m=modelMatrix*IM; vec4 w=m*vec4(position,1.); vN=normalize(mat3(m)*normal); vCol=col; vec3 s=normalize(mat3(m)*sn);
 #ifdef USE_INSTANCING_COLOR
 vCol*=instanceColor;
 #endif
 if(uW>0.){ float d=length(cameraPosition-w.xyz); w.xyz+=s*uW*(.5+.13*d); } vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
const SF = INKF + `varying vec3 vN,vCol,vW; uniform float uW,uFlat; void main(){ vec3 N=normalize(vN); vec3 o; if(uW>0.) o=uInk; else if(uFlat>.5) o=vCol; else { o=cel(vCol,dot(N,normalize(uSun)),.18); }
 float d=length(cameraPosition-vW); float f=clamp((d-uFogR.x)/(uFogR.y-uFogR.x),0.,1.); o=mix(o,uFogC,uFlat>.5?0.:f*f*.9); gl_FragColor=vec4(mono(o),1.); }`;
export const stageMat = (flat = 0, side = T.FrontSide) => new T.ShaderMaterial({ uniforms: { ...U, uW: { value: 0 }, uFlat: { value: flat } }, vertexShader: SV, fragmentShader: SF, side });
export const stageLine = (w = .008) => new T.ShaderMaterial({ uniforms: { ...U, uW: { value: w }, uFlat: { value: 0 } }, vertexShader: SV, fragmentShader: SF, side: T.BackSide });
export { INKF };
