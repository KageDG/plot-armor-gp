// All GLSL. Page space: 10 x 14 units, origin in the middle. Scene space: page space turned with the screen, light always from the upper left.
const NOISE = `
uniform sampler2D uNoise; // r: soft fbm, g: paper fibres, b: fine grain, a: coarse fbm
float h11(float n){return fract(sin(n*127.1)*43758.5453);} vec2 h12(float n){return fract(sin(vec2(n*127.1,n*311.7))*43758.5453);}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
`;
export const QUAD_VS = `out vec2 v; void main(){ v=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(v*2.-1.,0,1);} `;

// ------------------------------------------------------------ ink
export const INK_STEP = `in vec2 v; uniform sampler2D uA,uB; ${NOISE} uniform vec2 uPx; uniform float uDry; layout(location=0) out vec4 A; layout(location=1) out vec4 B;
float th(vec2 q){ return .16+.34*texture(uNoise,q*vec2(2.1,2.94)).g+.24*texture(uNoise,q*vec2(3.2,4.5)).r; }
float fl(float a,float b,float t){ return .19*max(0.,a-b)*(b>.012?1.:smoothstep(t,t+.05,a)); }
void main(){ vec4 a=texture(uA,v), b=texture(uB,v); float w=a.a, t=th(v); vec3 p=a.rgb; float dw=0.; vec3 dp=vec3(0); float dry=0.;
 vec2 D[4]=vec2[4](vec2(1,0),vec2(-1,0),vec2(0,1),vec2(0,-1));
 for(int i=0;i<4;i++){ vec2 q=v+D[i]*uPx; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) continue; vec4 n=texture(uA,q); float in_=fl(n.a,w,t), ou=fl(w,n.a,th(q)); dw+=in_-ou; dp+=n.rgb*(in_/max(n.a,.01))-p*(ou/max(w,.01)); dry+=step(n.a,.012); }
 w+=dw; p=max(p+dp,0.); w=max(0.,w-uDry*(1.+dry*.6)); float dep=w<.012?1.:clamp(.004+.05*smoothstep(.3,.0,w)+dry*.035,0.,1.); b.rgb+=p*dep; p*=1.-dep; if(w<.012) w=0.;
 A=vec4(p,w); B=b; }`;
export const INK_PRINT = `in vec2 v; uniform sampler2D uA,uB; uniform vec3 uFold; layout(location=0) out vec4 A; layout(location=1) out vec4 B;
void main(){ vec2 p=(v-.5)*vec2(10,14); float s=dot(p,uFold.xy)-uFold.z; vec2 m=p-2.*s*uFold.xy; vec2 q=m/vec2(10,14)+.5; vec4 a=texture(uA,v), b=texture(uB,v);
 if(all(greaterThan(q,vec2(0)))&&all(lessThan(q,vec2(1)))){ vec4 n=texture(uA,q); float k=smoothstep(.03,.2,n.a); vec4 mx=max(a,mix(a,n*vec4(.8,.8,.8,.85),k)); a=mix(a,mx,.92); }
 b.rgb=min(b.rgb,vec3(2.6))*.79; A=a; B=b; }`;
export const STAMP_VS = `layout(location=0) in vec4 aP; layout(location=1) in vec4 aC; layout(location=2) in vec4 aD; uniform float uGrow; out vec2 q; flat out vec4 C; flat out vec4 D;
void main(){ vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.; q=k; C=aC; D=aD; float s=sin(aP.w),c=cos(aP.w); vec2 r=k*vec2(D.w,1.); r=mat2(c,s,-s,c)*r; vec2 p=aP.xy+r*aP.z; gl_Position=vec4(p/vec2(5,7),0,1);} `;
// One pressed drop: ragged rim, fine droplets around it and the river-delta veins that appear when wet paper is pulled apart.
export const STAMP_FS = `in vec2 q; flat in vec4 C; flat in vec4 D; ${NOISE} uniform vec4 uPig[9]; layout(location=0) out vec4 A; layout(location=1) out vec4 B;
void main(){ float sd=D.x, kind=D.y; vec2 p=q*1.0; float r=length(p), a=atan(p.y,p.x); vec2 o=h12(sd)*7.;
 if(kind>1.5){ float m=smoothstep(1.,.55,r+(texture(uNoise,p*.12+o).r-.5)*.5); A=vec4(uPig[int(C.x)].rgb*C.z*m*.5,m*.45*C.w); B=vec4(0); return; }
 vec2 wp=p+(vec2(texture(uNoise,p*.09+o).r,texture(uNoise,p*.09+o+.5).r)-.5)*.95; float rr=length(wp), wa=atan(wp.y,wp.x);
 float fing=pow(texture(uNoise,vec2(cos(wa),sin(wa))*.55+o).r,2.2), big=texture(uNoise,vec2(cos(wa),sin(wa))*.12+o.yx).r;
 float rim=.34+.3*big+.34*fing;
 float body=smoothstep(rim+.03,rim-.03,rr);
 vec2 vw=wp*.34+o; vw+=(vec2(texture(uNoise,wp*.55+o.yx).r,texture(uNoise,wp*.55+o+.3).r)-.5)*.16; float v1=abs(texture(uNoise,vw).r-.5)*2.; float v2=abs(texture(uNoise,vw*2.3+.37).r-.5)*2.; float v3=abs(texture(uNoise,vw*5.1+.11).b-.5)*2.;
 float vein=smoothstep(.0,.3,v1)*.55+smoothstep(.0,.34,v2)*.3+smoothstep(0.,.4,v3)*.15;
 float dens=body*(mix(1.55,.3,vein)+.75*smoothstep(rim-.13,rim-.01,rr));
 float dr=0.; vec2 g=p*(5.+3.*h11(sd)); vec2 id=floor(g); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 c=id+vec2(x,y); float h=h21(c+sd); vec2 ce=c+.5+(vec2(h,h21(c.yx+sd*2.))-.5)*.8; float R=length(ce)/(5.+3.*h11(sd)); float sz=.36*h*h*smoothstep(.98,.55,R)*step(.42,h21(c+sd*3.)); dr=max(dr,smoothstep(sz,sz-.1,length(g-ce))*step(.05,sz)); }
 float m=max(dens,dr*.85*step(rim-.05,r)); int i1=int(C.x), i2=int(C.y); float sw=smoothstep(.42,.58,texture(uNoise,wp*.24+o.yx*1.7).r+(wp.x)*.12); vec3 pig=mix(uPig[i1].rgb,uPig[i2].rgb,sw);
 A=vec4(pig*m*C.z*.8,min(m,1.)*C.w); B=vec4(pig*m*C.z*.3,D.z*smoothstep(.3,.7,m)*smoothstep(.5,.56,texture(uNoise,wp*.42+o.yx*2.3).r+.16*texture(uNoise,wp*1.3+o).b-.08)); }`;

// ------------------------------------------------------------ creatures: every blot is a small formula, drawn into a layer that lies on the paper
export const BLOT_VS = `layout(location=0) in vec4 aP; layout(location=1) in vec4 aC; layout(location=2) in vec4 aD; layout(location=3) in vec4 aE; out vec2 q; flat out vec4 C; flat out vec4 D; flat out vec4 E; flat out float ang;
void main(){ vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.; q=k*1.5; C=aC; D=aD; E=aE; ang=aP.w; float s=sin(aP.w),c=cos(aP.w); vec2 r=mat2(c,s,-s,c)*q; gl_Position=vec4((aP.xy+r*aP.z)/vec2(5,7),0,1);} `;
export const BLOT_FS = `in vec2 q; flat in vec4 C; flat in vec4 D; flat in vec4 E; flat in float ang; ${NOISE} uniform vec4 uPig[9]; uniform float uT; layout(location=0) out vec4 A; layout(location=1) out vec4 B;
// C: kind, pigment, gold, seed   D: born, walk, fear, extra   E: look x, look y, dead, 0
float el(vec2 p,vec2 c,vec2 r){ vec2 d=(p-c)/r; float k=length(d); return (k-1.)*min(r.x,r.y)*(k>1.?1.4:1.); }
float er(vec2 p,vec2 c,vec2 r,float a){ float s=sin(a),o=cos(a); p-=c; p=mat2(o,-s,s,o)*p; return el(p,vec2(0),r); }
float cp(vec2 p,vec2 a,vec2 b,float r1,float r2){ vec2 d=b-a; float h=clamp(dot(p-a,d)/dot(d,d),0.,1.); return length(p-a-d*h)-mix(r1,r2,h); }
float sm(float a,float b,float k){ float h=clamp(.5+.5*(b-a)/k,0.,1.); return mix(b,a,h)-k*h*(1.-h); }
float ln(float d,float w){ return smoothstep(w,w*.35,abs(d)); }
float body,wash,dark,light,ey,pu; vec2 lk;
void eye(vec2 p,vec2 c,float r){ float d=length(p-c); ey=max(ey,smoothstep(r,r-.025,d)); pu=max(pu,smoothstep(r*.55,r*.55-.025,length(p-c-lk*r*.42))); }
void leg(inout float b,vec2 p,vec2 a,float ang,float l1,float l2,float bend,float ph,float w){ float sw=sin(uT*13.+ph)*.26*D.y+sin(uT*1.3+ph)*.03; vec2 m=a+vec2(cos(ang+sw),sin(ang+sw))*l1, e=m+vec2(cos(ang+sw+bend),sin(ang+sw+bend))*l2; b=min(b,min(cp(p,a,m,w,w*.8),cp(p,m,e,w*.8,w*.35))); }
void main(){ int K=int(C.x+.5); float sd=C.w, t=uT+sd*9.; vec2 p=q; lk=E.xy;
 float wob=(texture(uNoise,p*.16+vec2(sd,uT*.012)).r-.5); p+=vec2(wob,texture(uNoise,p.yx*.16+vec2(uT*.011,sd)).r-.5)*.07; float br=1.+.025*sin(t*2.1); p/=br; float fear=D.z; p.x+=sin(uT*47.)*.02*fear;
 body=9.; wash=9.; dark=0.; light=0.; ey=0.; pu=0.; vec2 P=p; float sx=sign(p.x); p.x=abs(p.x);
 if(K==0){ // beetle
  body=sm(el(p,vec2(0,-.16),vec2(.44,.56)),el(p,vec2(0,.42),vec2(.31,.2)),.05); body=sm(body,el(p,vec2(0,.66),vec2(.17,.13)),.04); float L=9.; float g=sx>0.?0.:3.14; leg(L,p,vec2(.25,.36),.75,.3,.26,.55,g,.04); leg(L,p,vec2(.36,.02),-.05,.32,.28,-.55,g+2.1,.04); leg(L,p,vec2(.3,-.36),-.7,.32,.3,-.5,g+4.2,.04); L=min(L,cp(p,vec2(.07,.74),vec2(.2,.92),.035,.03)); L=min(L,cp(p,vec2(.2,.92),vec2(.1,1.08),.03,.012)); body=min(body,L);
  light=ln(P.x,.022)*step(P.y,.2)*step(-.68,P.y); light=max(light,ln(P.y-.25+p.x*p.x*.5,.02)*step(p.x,.36)); dark=smoothstep(.1,.06,length(p-vec2(.2,-.05)))+smoothstep(.085,.05,length(p-vec2(.17,-.36))); eye(p,vec2(.1,.7),.06); }
 else if(K==1){ // moth
  float f=.86+.14*sin(t*3.2)+(D.y*.3*sin(uT*24.)); vec2 w=vec2(p.x/f,p.y); body=sm(el(p,vec2(0,-.12),vec2(.1,.42)),el(p,vec2(0,.32),vec2(.13,.15)),.08); body=sm(body,el(p,vec2(0,.5),vec2(.09,.08)),.03);
  float u=er(w,vec2(.5,.3),vec2(.54,.29),.5), l=er(w,vec2(.36,-.3),vec2(.4,.27),-.62); u=sm(u,er(w,vec2(.86,.6),vec2(.2,.15),.9),.16); u=sm(u,el(w,vec2(.12,.1),vec2(.2,.16)),.1); l=sm(l,el(w,vec2(.1,-.12),vec2(.18,.16)),.1); l+=.02*sin(atan(w.y+.3,w.x-.36)*11.); wash=min(u,l); float e1=length((w-vec2(.62,.36))), e2=length(w-vec2(.42,-.34)); dark=smoothstep(.15,.12,e1)*smoothstep(.06,.085,e1)+smoothstep(.12,.095,e2)*smoothstep(.045,.065,e2)+.8*smoothstep(-.1,-.03,wash)*step(wash,.0)+.5*ln(u+.16,.018)+.5*ln(l+.14,.018); light=smoothstep(.06,.04,e1)+smoothstep(.045,.03,e2);
  float an=atan(w.y-.1,w.x); dark+=.35*ln(sin(an*16.),.3)*smoothstep(.2,.7,length(w)); float A1=cp(p,vec2(.04,.56),vec2(.2,.8),.02,.018); A1=min(A1,cp(p,vec2(.2,.8),vec2(.4,.9),.018,.008)); body=min(body,A1); eye(p,vec2(.075,.52),.05); }
 else if(K==2){ // carp
  float sy=sin(P.y*2.6-t*2.2-D.y*uT*6.)*.13*(.75-P.y)*.8; P.x+=sy; p.x=abs(P.x); body=sm(el(p,vec2(0,.28),vec2(.3,.52)),el(p,vec2(0,-.28),vec2(.15,.46)),.16); wash=er(p,vec2(.15,-.9),vec2(.12,.36),.36); wash=sm(wash,cp(p,vec2(0,-.5),vec2(.04,-.75),.09,.06),.08); wash=min(wash,er(p,vec2(.4,.28+.02*sin(t*3.)),vec2(.28,.12),-.5+.16*sin(t*2.6))); wash=min(wash,er(p,vec2(.2,-.24),vec2(.17,.07),-.65));
  vec2 g=vec2(P.x*7.,P.y*7.); g.x+=mod(floor(g.y),2.)*.5; vec2 c=fract(g)-.5; dark=.55*ln(length(c-vec2(0,.35))-.52,.12)*step(P.y,.45)*step(-.65,P.y)*step(body,-.03); dark+=.6*ln(sin(p.x*60.),.4)*step(wash,-.02)*step(.02,body)*.5; dark+=smoothstep(.34,.3,length((P-vec2(.05,-.1+.1*sin(sd*9.)))*vec2(1.1,.7)))*.45; eye(p,vec2(.17,.58),.07); body=min(body,cp(p,vec2(.1,.76),vec2(.24,.94),.018,.008)); }
 else if(K==3){ // snail
  float st=sin(t*1.6)*.05; vec2 b2=P; b2.x-=.12*sin(P.y*2.+t)*.4; float bx=abs(b2.x); body=sm(cp(b2,vec2(0,-.78),vec2(0,.42),.07,.17),el(b2,vec2(0,.52),vec2(.17,.16)),.08); body=min(body,cp(vec2(bx,b2.y),vec2(.08,.6),vec2(.17,.9+st),.035,.022)); body=min(body,length(vec2(bx,b2.y)-vec2(.17,.92+st))-.05); vec2 s=P-vec2(.05,-.16); float r=length(s),a=atan(s.y,s.x); float sh=r-.48-.012*sin(a*9.); body=min(body,sh); if(sh<0.){ float sp=fract(a/6.2832+r*4.2); light=smoothstep(.12,.04,abs(sp-.5))*step(r,.42); dark=.5*smoothstep(.5,1.,sp); } vec2 pe=vec2(bx,b2.y); eye(pe,vec2(.17,.92+st),.045); }
 else if(K==4){ // spider
  body=sm(el(p,vec2(0,-.34),vec2(.33,.38)),el(p,vec2(0,.2),vec2(.21,.23)),.07); float g=sx>0.?0.:2.6; float L=9.; leg(L,p,vec2(.14,.3),1.0,.46,.5,.55,g,.032); leg(L,p,vec2(.18,.24),.42,.48,.5,.75,g+1.7,.032); leg(L,p,vec2(.18,.14),-.3,.46,.5,-.65,g+3.3,.032); leg(L,p,vec2(.14,.06),-.85,.48,.52,-.6,g+4.9,.032); body=min(body,L); dark=.3; float hg=max(abs(P.x)-.02-abs(P.y+.36)*.7,abs(P.y+.36)-.17); light=smoothstep(.02,-.01,hg); eye(p,vec2(.07,.34),.05); eye(p,vec2(.15,.27),.035); }
 else if(K==5){ // toad
  float pf=.03*sin(t*4.); body=sm(el(p,vec2(0,-.14),vec2(.52+pf,.5)),el(p,vec2(0,.36),vec2(.42,.28)),.14); body=min(body,length(p-vec2(.27,.56))-.15); float L=cp(p,vec2(.4,-.36),vec2(.72,-.12),.13,.1); L=min(L,cp(p,vec2(.72,-.12),vec2(.56,-.62),.09,.06)); for(int i=0;i<3;i++) L=min(L,cp(p,vec2(.56,-.62),vec2(.5+float(i)*.12,-.86+float(i)*.04),.035,.025)); L=min(L,cp(p,vec2(.4,.18),vec2(.66,.36),.075,.05)); for(int i=0;i<3;i++) L=min(L,cp(p,vec2(.66,.36),vec2(.68+float(i)*.07,.54-float(i)*.08),.028,.02)); body=sm(body,L,.05); vec2 g=p*5.; vec2 c=floor(g); float h=h21(c+floor(sd*50.)); dark=.7*smoothstep(.3*h+.05,.3*h,length(fract(g)-.5))*step(.3,h)*step(P.y,.42); light=ln(P.y-.3-.12*cos(P.x*4.),.018)*step(p.x,.32)*.7; eye(p,vec2(.27,.57),.105); }
 else if(K==6){ // jellyfish
  float pu_=sin(t*2.4); vec2 b=p; b.x/=1.+.07*pu_; b.y=(b.y-.2)/(1.-.07*pu_)+.2; float bell=max(el(b,vec2(0,.16),vec2(.62,.62)),-(b.y+.02+.05*cos(b.x*17.))); wash=bell; float T=9.; for(int i=0;i<4;i++){ float x=.07+float(i)*.15; float xx=P.x-sx*x+sin(P.y*5.+t*2.6+float(i)*1.3)*.07*(.2-P.y); float d=max(abs(xx)-.03*smoothstep(-1.3,.1,P.y),max(P.y-.05,-P.y-1.2+.12*float(i))); T=min(T,d); } body=min(T,el(b,vec2(0,.3),vec2(.2,.17))); body=min(body,er(b,vec2(.2,.16),vec2(.06,.12),-.4)); dark=.5*ln(sin(atan(b.x,b.y+.5)*17.),.34)*step(bell,-.03); eye(p,vec2(.1,.28),.055); }
 else if(K==7){ // crow
  float f=.94+.06*sin(t*2.)+.24*D.y*sin(uT*17.); vec2 w=vec2(p.x/f,p.y); body=sm(el(p,vec2(0,-.05),vec2(.25,.5)),el(p,vec2(0,.52),vec2(.18,.2)),.1); body=min(body,cp(P,vec2(0,.66),vec2(0,.98),.085,.012)); float wi=er(w,vec2(.5,.14),vec2(.5,.2),-.3); for(int i=0;i<5;i++){ float a=float(i); wi=min(wi,cp(w,vec2(.35+a*.13,.1+a*.04),vec2(.5+a*.15,-.38+a*.1),.075,.03)); } body=sm(body,wi,.04); for(int i=0;i<3;i++) body=min(body,cp(p,vec2(0,-.4),vec2(float(i)*.11,-.95+float(i)*.04),.07,.045)); dark=.7; light=.35*ln(sin((w.x*1.4-w.y)*13.),.16)*step(.24,w.x); eye(p,vec2(.1,.6),.05); }
 else if(K==8){ // hare
  float tw=.1*sin(t*1.7+sx)*step(.4,sin(t*.7)); body=sm(el(p,vec2(0,-.24),vec2(.35,.44)),el(p,vec2(0,.32),vec2(.21,.24)),.12); body=sm(body,cp(p,vec2(.09,.46),vec2(.17+tw*.8,1.02),.075,.05)-.035*smoothstep(.45,.75,p.y)*smoothstep(1.1,.8,p.y),.05); body=sm(body,er(p,vec2(.32,-.5),vec2(.14,.27),.25),.05); body=min(body,cp(p,vec2(.18,.02),vec2(.26,.2),.07,.05)); light=smoothstep(.13,.09,length(P-vec2(0,-.62))); light=max(light,.7*smoothstep(.0,-.03,cp(p,vec2(.11,.62),vec2(.16+tw*.8,.95),.035,.02))); dark=.4*smoothstep(.45,.75,texture(uNoise,P*.3+sd).r); eye(p,vec2(.13,.38),.055); body=min(body,cp(p,vec2(.03,.22),vec2(.24,.16),.008,.004)); }
 else if(K==9){ // mask
  float f=sm(el(p,vec2(0,.1),vec2(.6,.62)),el(p,vec2(0,-.4),vec2(.36,.44)),.16); f=sm(f,er(p,vec2(.42,.82),vec2(.1,.3),-.35),.08); float e=er(p,vec2(.26,.16),vec2(.18,.1),.32+.07*sin(t)); float m=max(el(p,vec2(0,-.36),vec2(.3,.2)),-el(P,vec2(0,-.2),vec2(.36,.2))); body=max(f,-min(e,m)); dark=.55*ln(e-.06,.022)+.5*ln(f+.08,.018)+.6*smoothstep(.09,.05,length(P-vec2(0,.52)))+.5*ln(length(p-vec2(.4,-.14))-.1,.022); light=.0; ey=smoothstep(.055,.03,length(p-vec2(.26,.16)-lk*.05)); }
 else if(K==10){ // heron
  float s=sin(t*.9)*.05; body=sm(el(p,vec2(0,-.3),vec2(.23,.42)),cp(P,vec2(0,.05),vec2(.06+s,.42),.09,.06),.1); body=min(body,cp(P,vec2(.06+s,.42),vec2(-.02+s,.66),.06,.055)); body=sm(body,el(P,vec2(-.02+s,.72),vec2(.09,.1)),.04); body=min(body,cp(P,vec2(-.02+s,.78),vec2(-.01+s,1.28),.04,.006)); body=min(body,cp(p,vec2(.03,.66),vec2(.13,.42),.018,.006)); float f=.95+.05*sin(t*1.8)+.2*D.y*sin(uT*14.); vec2 hw=vec2(p.x/f,p.y); wash=er(hw,vec2(.26,-.2),vec2(.24,.46),.3); for(int i=0;i<4;i++) wash=min(wash,cp(hw,vec2(.2+float(i)*.06,-.1),vec2(.2+float(i)*.14,-.86+float(i)*.15),.1,.025)); body=min(body,cp(p,vec2(.06,-.66),vec2(.1,-1.2),.022,.016)); dark=.5*ln(sin((p.x-p.y*.35)*26.),.3)*step(.14,p.x); eye(P,vec2(.035+s,.75),.04); eye(P,vec2(-.075+s,.75),.04); }
 else if(K==11){ // firefly
  float f=.85+.15*sin(uT*30.)*(.3+D.y); body=sm(el(p,vec2(0,.24),vec2(.17,.24)),el(p,vec2(0,.52),vec2(.12,.1)),.04); float g=el(p,vec2(0,-.24),vec2(.24,.36)); body=min(body,g); wash=er(vec2(p.x/f,p.y),vec2(.42,.06),vec2(.36,.15),-.7); wash=min(wash,er(vec2(p.x/f,p.y),vec2(.34,-.2),vec2(.3,.11),-1.05)); float L=9.; leg(L,p,vec2(.1,.36),.6,.22,.2,.6,1.,.022); leg(L,p,vec2(.12,.18),.0,.24,.2,-.6,3.,.022); body=min(body,L); body=min(body,cp(p,vec2(.05,.6),vec2(.2,.86),.018,.01)); light=smoothstep(.0,-.12,g)*(.75+.25*sin(t*3.)); eye(p,vec2(.08,.55),.045); }
 else if(K==12){ // blind spot
  float r=length(P),a=atan(P.y,P.x); float n=texture(uNoise,vec2(cos(a),sin(a))*.17+vec2(uT*.02,sd)).r-.5, n2=texture(uNoise,vec2(cos(a),sin(a))*.5+vec2(sd,-uT*.03)).b-.5; body=r-.6-n*.55-n2*.22-.03*sin(t*2.); float lid=P.y-.0-.12*cos(P.x*4.5)*1.; light=ln(P.y+.12*cos(P.x*4.),.02)*step(p.x,.3); for(int i=0;i<3;i++){ float x=float(i)*.11; light=max(light,smoothstep(.02,.006,cp(p,vec2(x,-.12+x*x*1.),vec2(x*1.35,-.24+x*x*1.),.004,.002))); } }
 else { // eye
  float op=.62+.05*sin(t*.8)-.6*pow(max(0.,sin(t*.43+sd)),60.); vec2 e=P; float a1=length(e-vec2(0,-.72+op*.62-.2))-1.06, a2=length(e-vec2(0,.72-op*.62+.2))-1.06; float al=max(a1,a2); body=abs(al)-.045; for(int i=0;i<6;i++){ float x=float(i)*.17; vec2 b0=vec2(x,.44*sqrt(max(0.,1.-x*x*1.05))+.02); body=min(body,cp(p,b0,b0+vec2(.05+x*.22,.24-x*.06),.03,.006)); } ey=smoothstep(.0,-.03,al); float ir=length(e-lk*.16); wash=max(ir-.37,al); dark=smoothstep(.17,.14,ir)*1.6+.5*ln(ir-.34,.04)+.5*ln(sin(atan(e.y,e.x)*24.),.3)*smoothstep(.36,.2,ir); if(ir<.37&&al<0.) ey=smoothstep(.05,.03,length(e-lk*.16-vec2(-.09,.1))); }
 // a drop turns into an animal
 float bo=D.x; if(bo<1.){ float d=length(q)-.42; float k=smoothstep(.15,1.,bo); body=mix(d,body,k); wash=mix(d+.12,wash,k); dark*=k; light*=k; ey*=smoothstep(.75,1.,bo); }
 float n=texture(uNoise,q*.33+sd).r, gr=texture(uNoise,q*.9+sd).b; float rg=(n-.5)*.03+(gr-.5)*.022; float bs=smoothstep(.012,-.018,body+rg), ws=smoothstep(.012,-.018,wash+rg);
 vec3 pig=uPig[int(C.y+.5)].rgb; if(K==9){ float h=texture(uNoise,q*.11+vec2(uT*.015,sd)).r+q.y*.1; pig=mix(uPig[1].rgb,mix(uPig[4].rgb,uPig[2].rgb,smoothstep(.5,.56,h)),smoothstep(.42,.48,h)); }
 float n3=texture(uNoise,q*.74+sd*3.).r; float wd=(.42+.45*smoothstep(-.07,.0,wash)+.55*(n-.5)*2.+.3*(n3-.5))*ws, bd=(.95+1.0*smoothstep(.0,.32,-body)+.55*smoothstep(-.035,-.004,body)+.9*(n-.5))*bs; float dn=max(max(bd,wd),0.); pig=mix(pig,pig+vec3(.55,.35,.3),smoothstep(.1,.34,-body)*.55);
 vec3 ab=pig*dn; ab+=vec3(1.6,1.5,1.35)*dark*.95*max(bs,ws*.8); ab*=1.-.82*light*max(bs,ws); float cov=max(bs,ws*.9); ab=mix(ab,vec3(.02,.03,.05),ey); ab=mix(ab,vec3(3.2,3.2,3.1),pu*ey+pu*step(12.5,float(K))*0.);
 float hgt=max(bs*(1.-exp(min(body,0.)*8.)),ws*.16)*(1.-.3*light); hgt=max(hgt,ey*.75); hgt=mix(hgt,.12,smoothstep(.0,1.,E.z)*.8);
 cov=max(cov,ey); float halo=max(cov,smoothstep(.2,.02,min(min(body,wash),length(q)-.35)+(n-.5)*.12)*smoothstep(.2,.7,D.x)); A=vec4(ab*cov,cov); B=vec4(hgt*cov,ey*(1.-pu)*cov,C.z*cov*(1.-ey),halo); }`;

// ------------------------------------------------------------ scene
export const LAYER_FS = `in vec2 v; out vec4 o; uniform sampler2D uC0,uC1; void main(){ vec4 a=texture(uC0,v), b=texture(uC1,v); float c=max(a.a,.001); vec2 e=vec2(.0016,0.); float dx=texture(uC1,v+e).r-texture(uC1,v-e).r, dy=texture(uC1,v+e.yx).r-texture(uC1,v-e.yx).r; vec3 k=vec3(.93,.9,.83)*exp(-a.rgb/c); k=mix(k,vec3(.97,.95,.9),clamp(b.g/c,0.,1.)); k*=1.+(-dx+dy)*.5; k+=pow(max(0.,(-dx+dy)*1.6),3.)*.7; o=vec4(pow(clamp(k,0.,1.),vec3(1./2.2)),a.a); }`;
const SCENE = `
uniform mat4 uM; uniform vec2 uRot; // page -> scene rotation (cos, sin)
uniform vec4 uFold; uniform vec4 uBend; // nx, ny, c, on | angle, radius, sag, lift
uniform vec3 uGrade; uniform float uT;
vec2 toS(vec2 p){ return vec2(p.x*uRot.x-p.y*uRot.y,p.x*uRot.y+p.y*uRot.x); } vec2 toP(vec2 p){ return vec2(p.x*uRot.x+p.y*uRot.y,-p.x*uRot.y+p.y*uRot.x); }
`;
const LIGHT = `
const vec3 LP=vec3(-9.,11.,17.);
float sdPage(vec2 p){ vec2 d=abs(p)-vec2(5,7); return length(max(d,0.))+min(max(d.x,d.y),0.); }
// Shadow of the lifted flap on whatever lies at page point p.
float flapShadow(vec2 p){ if(uFold.w<.5) return 1.; float ph=uBend.x; float on=smoothstep(1.2,2.6,ph)*uFold.w; if(on<=0.) return 1.; vec2 L=toP(normalize(LP.xy))*length(LP.xy)/LP.z; float e=-(dot(p,uFold.xy)-uFold.z); float c=max(-cos(ph),.2); float h=2.*uBend.y+max(e,0.)/c*sin(ph)+uBend.z*e*e*.5; h=clamp(h,0.,9.); vec2 q=p+L*h; float s=-(dot(q,uFold.xy)-uFold.z); float u=s/c; vec2 m=q+uFold.xy*(s+u); float pen=.05+h*.34; float cv=smoothstep(pen,-pen,sdPage(m))*smoothstep(-pen*.5,pen*.7,s); float s0=-(dot(p,uFold.xy)-uFold.z); vec2 m0=p+uFold.xy*(s0+s0/c); float w=.25+h*.55; float amb=smoothstep(w,-w,sdPage(m0))*smoothstep(-w,w*.6,s0); return 1.-on*(1.-(1.-cv*mix(.8,.42,clamp(h*.16,0.,1.)))*(1.-amb*.5)); }
float pool(vec2 s){ float d=length((s-vec2(-2.6,3.4))*vec2(1.,.84)); return .3+.7*smoothstep(15.5,1.,d); }
vec3 env(vec3 r,float ro){ vec3 c=vec3(.05,.055,.07)*(1.+r.y); if(r.z<.02) return c*.4; vec2 q=r.xy/r.z; vec2 w=abs(q-vec2(.62,.7))-vec2(.34,.27); float win=smoothstep(.03+ro,-.02-ro,max(w.x,w.y)); vec2 b=abs(q-vec2(.62,.7)); win*=1.-.8*smoothstep(.03+ro,.012,min(b.x,abs(q.y-.76))); c+=vec3(.55,.75,1.)*win*1.5; float la=smoothstep(.24+ro,.17-ro*.5,length(q-vec2(-.55,.66))); c+=vec3(1.,.78,.5)*la*3.2; return c; }
vec3 tone(vec3 c){ c=max(c,0.); c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); return pow(clamp(c,0.,1.),vec3(1./2.2)); }
`;
export const DESK_VS = `${SCENE} uniform vec4 uArea; out vec2 s; void main(){ vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.; s=k*uArea.xy; gl_Position=uM*vec4(s,-.02,1); }`;
export const DESK_FS = `in vec2 s; out vec4 o; ${SCENE} ${LIGHT} uniform sampler2D uDesk; uniform vec4 uBake; uniform float uHasDesk; uniform vec4 uSheet; uniform float uDim; uniform vec2 uScr;
// uBake: focal x, focal y, centre x, centre y of the camera used in Blender
void main(){ const float D=34., S=.2419, C=.9703; float dp=D+s.y*S; vec2 uv=vec2(.5)+vec2(uBake.x*s.x/dp,uBake.y*(s.y*C/dp-uBake.w)); vec3 c=vec3(.0045,.003,.0022); if(uHasDesk>.5){ vec2 e=min(uv,1.-uv); vec3 t=texture(uDesk,vec2(uv.x,1.-uv.y)).rgb; t=pow(t,vec3(2.2)); c=mix(c,t,smoothstep(0.,.1,min(e.x,e.y))); } else c*=pool(s)*2.; 
 vec2 q=toP(s-uSheet.xy); float f=flapShadow(q); vec2 q1=q-toP(vec2(.16,-.2)*(1.+uSheet.z*2.)); float sb=max(sdPage(q1),uFold.w>.5?(dot(q1,uFold.xy)-uFold.z)*smoothstep(.5,1.6,uBend.x)-(1.-smoothstep(.5,1.6,uBend.x))*9.:-99.); f*=mix(.42,1.,smoothstep(-.12,.62+uSheet.z*.4,sb)); c*=mix(.3,1.,f)*uGrade*uDim; o=vec4(pow(c,vec3(1./2.2)),1); }`;
export const PAGE_VS = `layout(location=0) in vec2 aP; ${SCENE} uniform vec4 uSheet; out vec2 pg; out vec3 ps; out vec3 nr; out float sd; out float hh;
vec3 bend(vec2 p){ float s=dot(p,uFold.xy)-uFold.z; if(uFold.w<.5) return vec3(p,0.); float ph=uBend.x, R=max(uBend.y,.004), k=uBend.z; float t=s+ph*R*.5; float X,Z; if(t<=0.){ X=s; Z=0.; } else if(t<ph*R){ float a=t/R; X=-ph*R*.5+R*sin(a); Z=R*(1.-cos(a)); } else { float u=t-ph*R; if(abs(k)<.0005){ X=-ph*R*.5+R*sin(ph)+u*cos(ph); Z=R*(1.-cos(ph))+u*sin(ph); } else { X=-ph*R*.5+R*sin(ph)+(sin(ph)-sin(ph-k*u))/k; Z=R*(1.-cos(ph))+(cos(ph-k*u)-cos(ph))/k; } } return vec3(p+uFold.xy*(X-s),max(Z,0.)); }
vec3 at(vec2 p){ vec3 q=bend(p); float s=max(0.,dot(p,uFold.xy)-uFold.z)*uFold.w; float b=clamp(sin(uBend.x)*1.4+uBend.w,0.,1.); q.z+=b*.09*min(s,1.5)*sin(dot(p,vec2(uFold.y,-uFold.x))*.8+uT*1.9+s*.5); q.z+=uSheet.w*(.12*sin(p.y*.9+uT*3.)+.1*sin(p.x*1.3)); return q; }
void main(){ pg=aP; sd=dot(aP,uFold.xy)-uFold.z; if(uFold.w<.5) sd=-99.; vec3 q=at(aP), qx=at(aP+vec2(.03,0))-q, qy=at(aP+vec2(0,.03))-q; vec3 n=normalize(cross(qx,qy)); hh=q.z; ps=vec3(toS(q.xy)+uSheet.xy,q.z+uSheet.z); nr=vec3(toS(n.xy),n.z); gl_Position=uM*vec4(ps,1); }`;
export const PAGE_FS = `in vec2 pg; in vec3 ps; in vec3 nr; in float sd; in float hh; out vec4 o; ${SCENE} ${NOISE} ${LIGHT}
uniform sampler2D uA,uB,uC0,uC1,uPrint; uniform int uPart; uniform float uPaper; uniform vec3 uEye; uniform vec4 uCrease[14]; uniform int uNc; uniform float uKin; uniform vec4 uHole[3]; uniform float uBurn; uniform vec4 uFlash[8]; uniform vec3 uFlashC[8]; uniform float uPressed; uniform float uFlat; uniform float uFlood; uniform vec4 uGaze; uniform float uXray;
vec2 U(vec2 p){ return p/vec2(10,14)+.5; }
float grid(vec2 p,float s,float w){ vec2 g=abs(fract(p/s+.5)-.5)*s; vec2 a=smoothstep(w+.012,w,g); return max(a.x,a.y); }
// Base colour and print of each kind of paper. a: how much inks lie on top like gouache instead of soaking in.
vec4 stock(vec2 p,out float bump){ vec2 u=p*.1; vec4 n=texture(uNoise,u*1.7), n2=texture(uNoise,u*.43+.3); float fi=n.g, gr=texture(uNoise,u*5.3).b; bump=fi*.5+gr*.32; vec3 c; float d=0.; float e=min(5.-abs(p.x),7.-abs(p.y));
 if(uPaper<.5){ c=vec3(.905,.845,.735); c*=.93+.1*n2.r; c-=vec3(.1,.13,.17)*smoothstep(.62,.95,fi)*.55; float pl=smoothstep(.03,.0,abs(e-.42)); c*=1.-.05*pl; bump+=smoothstep(.38,.46,e)*-.5; }
 else if(uPaper<1.5){ c=vec3(.045,.135,.31)*(.8+.45*n2.r); float g=max(grid(p,.5,.004)*.3,grid(p,2.5,.012)*.55); g=max(g,smoothstep(.02,.008,abs(e-.35))*.9); c=mix(c,vec3(.62,.78,.92),g*(.55+.45*gr)); d=1.; }
 else if(uPaper<2.5){ c=vec3(.89,.85,.75)*(.93+.1*n2.r); float y=mod(p.y+.35,2.); float st=0.; for(int i=0;i<5;i++) st=max(st,smoothstep(.017,.006,abs(y-.5-float(i)*.24))); st*=step(.6,e); st=max(st,smoothstep(.02,.008,abs(abs(p.x)-4.4))*step(.5,y)*step(y,1.46)*step(.6,e)); c=mix(c,vec3(.2,.16,.13),st*.75); }
 else if(uPaper<3.5){ c=vec3(.87,.89,.86)*(.95+.07*n2.r); float g=max(grid(p,.25,.0035)*.28,max(grid(p,1.,.006)*.4,grid(p,5.,.014)*.7)); c=mix(c,vec3(.23,.5,.52),g*.8); }
 else if(uPaper<4.5){ c=vec3(.72,.68,.6)*(.9+.16*n2.r); c-=.12*smoothstep(.5,.9,fi); vec2 q=p; float col=fract((q.x+5.)/3.2)*3.2; float ln=fract(q.y*4.6); float wd=step(.28,texture(uNoise,vec2(floor(q.x*3.4)*.137+floor((q.x+5.)/3.2)*.31,floor(q.y*4.6)*.083)).r); float tx=smoothstep(.55,.45,abs(ln-.5)*1.7)*wd*step(.14,col)*step(col,3.06)*step(.5,e); tx*=.5+.5*texture(uNoise,q*vec2(1.6,.2)).b; c=mix(c,vec3(.2,.19,.2),tx*.34); vec2 h=fract(mat2(.7,.7,-.7,.7)*p*9.)-.5; float im=smoothstep(3.1,2.9,abs(p.x-1.6))*smoothstep(1.7,1.55,abs(p.y-3.4)); c=mix(c,mix(vec3(.72,.68,.6),vec3(.24),smoothstep(.02,-.02,length(h)-.5*n2.a)),im*.55); }
 else if(uPaper<5.5){ c=vec3(.019,.019,.026)*(.7+.7*n2.r); c+=vec3(.5,.48,.4)*pow(gr,14.)*.9; c+=.012*fi; d=1.; float pl=smoothstep(.025,.008,abs(e-.36)); c=mix(c,vec3(.4,.31,.16),pl*.6); }
 else { c=vec3(.77,.66,.46)*(.82+.32*n2.r); float hf=texture(uNoise,p*.043+.17).a+texture(uNoise,p*.09).a*.35; float ct=abs(fract(hf*9.)-.5); float land=smoothstep(.66,.67,hf); c=mix(c,vec3(.55,.62,.55),(1.-land)*.38); c=mix(c,vec3(.33,.2,.1),smoothstep(.07,.03,ct)*land*.42+smoothstep(.012,.004,abs(hf-.665))*.9); c=mix(c,vec3(.35,.2,.12),grid(p+.5,2.,.006)*.35); vec2 k=p-vec2(3.1,-4.9); float a=atan(k.y,k.x),r=length(k); float ro=smoothstep(.02,-.02,r-.95*pow(abs(cos(a*2.)),7.)-.16)+smoothstep(.02,.006,abs(r-.8)); c=mix(c,vec3(.4,.13,.08),clamp(ro,0.,1.)*.7); c*=.8+.2*smoothstep(0.,1.6,e+n2.r); }
 return vec4(c,d); }
vec3 inkOn(vec3 base,vec3 ab,float over){ vec3 a=base*exp(-ab); float d=dot(ab,vec3(.3333)); float m=max(ab.r,max(ab.g,ab.b))+.0001; vec3 g=exp(-ab/m*2.5)*.93+.045; vec3 b=mix(base,g,1.-exp(-d*1.9)); return mix(a,b,over); }
float hc(vec2 u){ return texture(uC1,u).r; }
void main(){
 if(uPart==0&&sd>0.) discard; if(uPart==1&&sd<=0.) discard;
 vec2 p=pg,u=U(p); vec4 nz=texture(uNoise,p*.13); float e=min(5.-abs(p.x),7.-abs(p.y)); float al=smoothstep(0.,max(fwidth(e)*1.4,.004),e-.03*nz.r-.02*texture(uNoise,p*.7).b); float glow=0.,charr=0.;
 for(int i=0;i<3;i++) if(uHole[i].z>0.){ float d=length(p-uHole[i].xy)-uHole[i].z*uHole[i].w+(nz.r-.5)*.7+(texture(uNoise,p*.5).b-.5)*.16; al*=smoothstep(0.,.03,d); charr=max(charr,smoothstep(.3,.0,d)*.75); }
 if(uBurn>.001){ float d=e-uBurn+(nz.r-.5)*.62+(texture(uNoise,p*.45).b-.5)*.22; al*=smoothstep(0.,.03,d); charr=max(charr,smoothstep(.75,.0,d)); glow=smoothstep(.13,.0,d)*(.55+.45*sin(uT*7.+nz.a*40.+p.x*3.)); }
 if(al<.01) discard;
 vec3 N=normalize(nr); vec3 V=normalize(uEye-ps); bool back=dot(N,V)<0.; if(uFlat>.5) back=false; if(back) N=-N; float bump; vec4 st=stock(p,bump); vec3 base=st.rgb; float over=st.a;
 vec3 pr=texture(uPrint,vec2(u.x,1.-u.y)).rgb; pr=pow(pr,vec3(1.5)); base=mix(base*mix(vec3(1),pr,back?.35:1.),mix(base,vec3(.8,.85,.9),(1.-pr.r)*(back?.25:.8)),over);
 vec4 a=texture(uA,u), b=texture(uB,u), c0=texture(uC0,u), c1=texture(uC1,u); float wet=smoothstep(.02,.3,a.a), gold=b.a; float moat=clamp(c1.a,0.,1.)*.86; gold*=1.-moat; wet*=1.-moat; vec3 ab=(a.rgb+b.rgb)*(1.-moat); float gran=.82+.36*texture(uNoise,p*.36).b; ab*=mix(gran,1.,wet);
 // creases
 vec3 T=vec3(1,0,0); vec2 dn=vec2(0); float worn=0.,kin=0.; for(int i=0;i<uNc;i++){ float d=dot(p,uCrease[i].xy)-uCrease[i].z; float j=d+(nz.r-.5)*.03; float k=exp(-j*j*900.)*uCrease[i].w, k2=exp(-j*j*26.)*uCrease[i].w; dn+=uCrease[i].xy*sign(d)*(k*.55+k2*.1); worn=max(worn,k*(.5+.5*nz.g)); float w=.022+.045*texture(uNoise,p*.8+float(i)).r; kin=max(kin,smoothstep(w,w-.025,abs(j))*uCrease[i].w*uKin); }
 base=mix(base,mix(vec3(.97,.95,.9),vec3(.5),over*.6),worn*.35);
 vec3 L=normalize(LP-ps); vec2 lp=toP(L.xy);
 vec3 al2; float spec=0.; float cov=c0.a, H=c1.r; vec2 px=vec2(.011,0.);
 if(!back){
  float hx=hc(u+vec2(px.x/10.*1.6,0))-hc(u-vec2(px.x/10.*1.6,0)), hy=hc(u+vec2(0,px.x/14.*1.6))-hc(u-vec2(0,px.x/14.*1.6)); dn-=vec2(hx,hy)*3.1*(1.-.55*over*0.); if(wet>.01||gold>.01){ vec2 q=vec2(1./640.,1./896.); float wx=texture(uA,u+vec2(q.x,0)).a-texture(uA,u-vec2(q.x,0)).a, wy=texture(uA,u+vec2(0,q.y)).a-texture(uA,u-vec2(0,q.y)).a; dn-=vec2(wx,wy)*.8; dn+=wet*vec2(texture(uNoise,p*.07).a-texture(uNoise,p*.07+vec2(.012,0)).a,texture(uNoise,p*.07).a-texture(uNoise,p*.07+vec2(0,.012)).a)*2.4; }
  float csh=0.; for(int i=1;i<4;i++) csh=max(csh,texture(uC1,u+lp/vec2(10,14)*.075*float(i)).r-float(i)*.17); csh=clamp(csh*1.7-H*2.6,0.,1.); 
  al2=inkOn(base,ab*(1.-cov*.35)+c0.rgb*0.,over); vec3 cb=c0.rgb/max(cov,.001); vec3 cc=inkOn(mix(base,vec3(.9,.88,.8),.25*(1.-over)),cb,over); cc=mix(cc,vec3(.95,.93,.88),clamp(c1.g/max(cov,.001),0.,1.)); al2=mix(al2,cc,cov); al2*=1.-.55*csh*(1.-cov);
 } else { vec3 rb=mix(base,vec3(dot(base,vec3(.33))),.12)*(over>.5?1.15:1.02); vec3 cb=c0.rgb; al2=inkOn(rb,(ab*.42+cb*.62)*(1.-.4*over),over);
  if(uXray>.01){ vec2 q=p-2.*sd*uFold.xy; vec2 m=U(q); if(all(greaterThan(m,vec2(0)))&&all(lessThan(m,vec2(1)))){ vec4 k0=texture(uC0,m); vec3 w0=texture(uA,m).rgb+texture(uB,m).rgb; float ed=smoothstep(.02,.4,k0.a)*(1.-smoothstep(.6,1.,k0.a)); al2=inkOn(al2,(k0.rgb*.33+w0*.13)*uXray,over); al2*=1.-.35*ed*uXray*(1.-over); } } wet*=.0; cov*=.0; gold*=0.; H=0.; }
 dn+=(vec2(texture(uNoise,p*.53+vec2(.006,0)).b-texture(uNoise,p*.53).b,texture(uNoise,p*.53+vec2(0,.006)).b-texture(uNoise,p*.53).b)*.3+vec2(texture(uNoise,p*.17+vec2(.003,0)).g-texture(uNoise,p*.17).g,texture(uNoise,p*.17+vec2(0,.003)).g-texture(uNoise,p*.17).g)*.2)*(1.-wet*.8)*(1.-cov*.85);
 vec3 Nt=normalize(N+vec3(toS(dn),0.)*(back?-.4:1.));
 float nl=dot(Nt,L), sh=(uPart==0||sd<0.)?flapShadow(p):1.; float dif=max(0.,nl*.9+.1); float at=pool(ps.xy); vec3 lamp=vec3(1.,.86,.66)*2.2; vec3 sky=vec3(.3,.38,.54)*.36*(.6+.4*Nt.z);
 vec3 c=al2*(lamp*dif*at*sh+sky*mix(.55,1.,sh));
 // light through the lifted paper
 float tr=max(0.,-dot(N,L))*smoothstep(.0,.6,hh); c+=al2*al2*vec3(1.,.72,.4)*tr*1.7*at*(1.-over*.8); if(back) c+=al2*vec3(1.,.8,.55)*.12*smoothstep(.1,2.,hh)*(1.-over);
 // wet gloss and metal
 vec3 R=reflect(-V,Nt); float gls=max(wet*.42,cov*smoothstep(.03,.3,H)); float fr=.05+.95*pow(1.-max(dot(Nt,V),0.),5.); vec3 E=env(R,.04); c+=E*gls*(fr*3.2+.09)*mix(.4,1.,sh)*uGrade;
 float mg=clamp(max(gold,c1.b/max(cov,.001)*cov),0.,1.)*(back?0.:1.); mg=max(mg,back?0.:kin); if(mg>.01){ vec3 Ng=normalize(N+vec3(toS(dn*.8+(vec2(texture(uNoise,p*.9).b,texture(uNoise,p*.9+.4).b)-.5)*.55),0.)); vec3 Rg=reflect(-V,Ng); vec3 g=vec3(1.,.63,.19)*(env(Rg,.2)*1.25+.1+.7*pow(max(dot(normalize(L+V),Ng),0.),18.)*at+.24*dif*at); g*=.75+.5*texture(uNoise,p*.6).b; c=mix(c,g*mix(.4,1.,sh),mg*.94); }
 c*=1.-.4*smoothstep(.12,.0,e)*(1.-over)*.4;
 // drowned plate: a thin sheet of water
 if(uFlood>.01&&!back){ vec2 w=vec2(texture(uNoise,p*.05+vec2(uT*.012,uT*.02)).a-texture(uNoise,p*.05+vec2(uT*.012+.01,uT*.02)).a,texture(uNoise,p*.06+vec2(-uT*.01,uT*.024)).a-texture(uNoise,p*.06+vec2(-uT*.01,uT*.024+.01)).a)*3.4; vec3 Nw=normalize(N+vec3(toS(w),0.)); vec3 Rw=reflect(-V,Nw); float ca=pow(max(0.,1.-abs(texture(uNoise,p*.045+w*.12+vec2(0,uT*.016)).r-texture(uNoise,p*.05-w*.1+vec2(.4,uT*.013)).r)*2.),7.); c=mix(c,c*vec3(.72,.9,1.02),uFlood*.8)+uFlood*(env(Rw,.1)*.22+vec3(.5,.75,.85)*ca*.16*at); }
 // burning edge
 c=mix(c,vec3(.02,.012,.008),charr*.93); c+=vec3(1.,.32,.05)*glow*3.4+vec3(1.,.2,.02)*smoothstep(.95,.5,charr)*charr*glow*.5;
 // meetings light up under the pressed page
 for(int i=0;i<8;i++) if(uFlash[i].z>0.){ float d=length(p-uFlash[i].xy); float r=uFlash[i].w; float g=exp(-d*d/(r*r*.5)); c+=uFlashC[i]*g*uFlash[i].z*(.25+al2*1.4); }
 c*=uGrade; if(uFlat>.5) c=al2*1.02+(mg>.01?c*mg*.6:vec3(0)); o=vec4(uFlat>.5?pow(c,vec3(1./2.2)):tone(c*.7),1.)*al; }`;

export const PART_VS = `layout(location=0) in vec4 aP; layout(location=1) in vec4 aC; layout(location=2) in vec4 aD; ${SCENE} out vec2 q; flat out vec4 C; flat out vec4 D;
void main(){ vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.; q=k; C=aC; D=aD; float s=sin(aD.y),c=cos(aD.y); vec2 r=mat2(c,s,-s,c)*(k*vec2(1.,aD.z)); vec4 a=uM*vec4(toS(aP.xy),aP.z,1); if(aD.x<2.5&&aD.x>1.5||aD.x>3.5){ a=uM*vec4(toS(aP.xy+r*aP.w),aP.z,1); } else { vec4 b=uM*vec4(toS(aP.xy)+r*aP.w,aP.z,1); a=b; } gl_Position=a; }`;
export const PART_FS = `in vec2 q; flat in vec4 C; flat in vec4 D; out vec4 o; ${NOISE} uniform float uT;
void main(){ float r=length(q); int k=int(D.x+.5); vec4 c=vec4(0);
 if(k==0){ if(r>1.) discard; vec3 n=vec3(q,sqrt(1.-r*r)); float d=.35+.65*max(0.,dot(n,normalize(vec3(-.5,.6,.7)))); float s=smoothstep(.2,.1,length(q-vec2(-.35,.42)))+.5*smoothstep(.16,.08,length(q-vec2(.4,.45))); c=vec4(C.rgb*d+s*.8,1.)*smoothstep(1.,.86,r)*C.a; }
 else if(k==1){ float g=exp(-r*r*4.)*C.a; c=vec4(C.rgb*g,0.); }
 else if(k==2){ float w=D.w; float g=smoothstep(w,w*.45,abs(r-.82)); float gl=smoothstep(.4,.0,abs(r-.82))*.22; c=vec4(C.rgb*(g+gl)*C.a,(g*.95+gl*.4)*C.a); }
 else if(k==3){ float a=smoothstep(1.,.7,max(abs(q.x),abs(q.y))); float f=.5+.5*sin(uT*9.+D.w*30.); c=vec4(C.rgb*(.45+f),1.)*a*C.a; }
 else if(k==4){ float g=smoothstep(1.,.4,abs(q.y))*smoothstep(1.,.9,abs(q.x)); float ds=smoothstep(.35,.5,abs(fract(q.x*D.w-uT*.9)-.5)); c=vec4(C.rgb,.25)*g*ds*C.a; }
 else if(k==5){ float n=texture(uNoise,q*.18+D.w).r; float g=smoothstep(1.,.1,r+(n-.5)*.9)*C.a; c=vec4(C.rgb*g,g); }
 else { float a=atan(q.y,q.x); float st=pow(max(0.,cos(a*4.)),24.)*smoothstep(1.,.0,r)+exp(-r*r*26.)*1.4; c=vec4(C.rgb*st*C.a,0.); }
 if(c.a<=0.&&c.r+c.g+c.b<=.002) discard; o=c; }`;
