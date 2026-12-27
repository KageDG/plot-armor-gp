# Aven, the hero: body, clothes, hair, face and the sword. Everything is generated, nothing is imported.
from kb import *
import cairocffi as cairo
OUT=os.environ.get('KB_OUT','/tmp/kb'); os.makedirs(OUT,exist_ok=True)
H=V(0,-.002,1.572)                      # centre of the head
HP,HS=V(0,.012,1.452),1.10         # the head grows around the top of the neck
hs=lambda p:tuple(HP+(np.array(p,float)-HP)*HS)
XS=1.13                                  # hands a little larger than life
DA=norm(V(.64,0,-.768))                 # arm direction in the rest pose (left side)
SH=V(.142,.012,1.335); UA,FA=.250,.232; EL=SH+DA*UA; WR=EL+DA*FA; HN=norm(V(.768,0,.64))
FD=DA; KN=WR+FD*.092*XS; GRIP=WR+(FD*.082-HN*.03)*XS
BONES={'root':(None,(0,0,0)),'hips':('root',(0,0,.915)),'spine':('hips',(0,.004,1.02)),'chest':('spine',(0,.008,1.155)),'neck':('chest',(0,.016,1.385)),'head':('neck',(0,.008,1.465))}
for s,n in ((1,'L'),(-1,'R')):
    m=lambda v:(v[0]*s,v[1],v[2])
    BONES|={f'shoulder_{n}':('chest',m((.03,.008,1.335))),f'upperarm_{n}':(f'shoulder_{n}',m(SH)),f'forearm_{n}':(f'upperarm_{n}',m(EL)),f'hand_{n}':(f'forearm_{n}',m(WR)),
      f'finA_{n}':(f'hand_{n}',m(KN-HN*.004)),f'finB_{n}':(f'finA_{n}',m(KN+(FD*.036-HN*.006)*XS)),f'thumb_{n}':(f'hand_{n}',m(WR+(FD*.03+V(0,-.03,0)-HN*.008)*XS)),f'weapon_{n}':(f'hand_{n}',m(GRIP)),
      f'thigh_{n}':('hips',(.082*s,.002,.885)),f'shin_{n}':(f'thigh_{n}',(.092*s,-.006,.485)),f'foot_{n}':(f'shin_{n}',(.098*s,.014,.088)),f'toe_{n}':(f'foot_{n}',(.102*s,-.112,.028)),
      f'tail1_{n}':('hips',(.075*s,.088,1.0)),f'tail2_{n}':(f'tail1_{n}',(.09*s,.125,.86)),f'tail3_{n}':(f'tail2_{n}',(.1*s,.155,.71)),
      f'lock1_{n}':('head',hs((.066*s,-.075,1.625))),f'lock2_{n}':(f'lock1_{n}',hs((.08*s,-.082,1.55)))}
SC={'A':[(.045,.085,1.40),(.062,.15,1.33),(.075,.185,1.21),(.085,.205,1.08),(.092,.22,.95),(.098,.232,.82)],'B':[(-.01,.09,1.40),(-.02,.16,1.345),(-.028,.205,1.235),(-.034,.23,1.115),(-.038,.248,.995),(-.042,.262,.88)]}
for k,p in SC.items():
    for i in range(5): BONES[f'scarf{k}{i+1}']=('chest' if i==0 else f'scarf{k}{i}',p[i])
PT=[(0,.098,1.545),(0,.14,1.525),(0,.17,1.46),(0,.185,1.385),(0,.192,1.30)]
for i in range(4): BONES[f'pony{i+1}']=('head' if i==0 else f'pony{i}',hs(PT[i]))
BONES|={'bang1':('head',hs((.0,-.085,1.68))),'bang2':('bang1',hs((.01,-.112,1.63))),'crest1':('head',hs((0,.05,1.69))),'crest2':('crest1',hs((0,.12,1.69)))}
C=dict(ivory=hexc('#efe6d2'),ivory2=hexc('#d9cbb0'),navy=hexc('#22304f'),navy2=hexc('#141d36'),gold=hexc('#d9a441'),coral=hexc('#e8553a'),coral2=hexc('#b5312c'),saff=hexc('#f7a63c'),skin=hexc('#f4c9a8'),leather=hexc('#5b3a29'),leather2=hexc('#38241c'),teal=hexc('#29b3a6'),slate=hexc('#343b52'),slate2=hexc('#232940'),steel=hexc('#c9d2dd'),hair=hexc('#1c2547'),hair2=hexc('#2fa7b5'),rubber=hexc('#20222b'))
M=Mesh(); A=Atlas(2048)
for q in 'jacket 1024 768,leg 512 768,boot 512 768,head 768 512,scarftail 384 512,arm 384 384,coattail 512 384,sleeve 512 256,pelvis 512 192,glove 384 192,bracer 384 192,palm 256 160,pauldron 384 192,scarfwrap 512 128,finger 128 128,pouch 128 96,cuff 512 96,strap 256 32,collar 512 64,waist 256 64,neck 256 64,ear 64 64,belt1 512 48,belt2 512 48,goldA 32 32,goldB 32 32'.split(','): n_,w_,h_=q.split(); A.rect(n_,int(w_),int(h_))
BODY,HAIR,FACE=0,1,2
weave=lambda U,V,n,s=0: .5+.25*np.sin(U*n*6.283)+.25*np.sin(V*n*6.283)
# ------------------------------------------------ torso: ivory jacket
def torso_sdf(p):
    q=p.copy(); q[...,0]=np.abs(q[...,0])
    d=smin(ell(p,(0,.004,1.215),(.132,.094,.165)),cap(p,(-.122,.013,1.318),(.122,.013,1.318),.0585),.07); d=smin(d,ell(p,(0,.0,1.03),(.112,.084,.12)),.06); return smin(d,cap(p,(0,.02,1.34),(0,.018,1.44),.062,.052),.045)
def jacket():
    z=np.concatenate([[1.045,1.0,.985,.982],np.linspace(.99,1.40,26)]); n=48; C_=np.array([(0,.008,q) for q in z]); T=np.tile([0,0,1.],(len(z),1)); Ax=np.tile([0,1.,0],(len(z),1)); B=np.cross(T,Ax)
    a=np.arange(n)/n*2*np.pi; fr=np.exp(-((a-np.pi)/.16)**2)
    g=.014+.016*(1-ss(.98,1.08,z)); g[0:3]-=(.02,.014,.006); G=np.repeat(g[:,None],n,1)
    nz=fbm(np.cos(a)[None]*2.2+z[:,None]*3+5,np.sin(a)[None]*2.2+z[:,None]*11,3,3)-.5; G+=nz*.013*ss(1.0,1.03,z)[:,None]*(1-ss(1.25,1.33,z))[:,None]
    P=sdfgrid(C_,Ax,B,torso_sdf,n,grow=G); x=np.abs(P[...,0]); zz=P[...,2]
    wh=1-ss(.95,1.05,zz); wc=ss(1.05,1.19,zz); sh=ss(.085,.165,x)*ss(1.21,1.31,zz)*.65; sl=np.where(P[...,0]>0,sh,0); sr=np.where(P[...,0]<0,sh,0); k=1-sl-sr
    M.grid(P,A.rect('jacket',1024,768),BODY,[('hips',wh*k),('spine',(1-wh-wc)*k),('chest',wc*k),('shoulder_L',sl),('shoulder_R',sr)],name='jacket')
    def paint(U,Vv,P):
        z=P[...,2]; x=P[...,0]; front=P[...,1]<0; f=fbm(U*14,Vv*10,5,2); c=mixc(C['ivory'],C['ivory2'],f*.55)*(1+.03*(weave(U,Vv,240)-.5))[...,None]
        hem=band(z,.97,1.012,.0015); edge=x+.018*np.sin((z-1.0)*7)-.012; op=line(edge,0,.007,.003)*front; tr=(np.abs(edge)<.030)&front
        yoke=band(z,1.262-.10*np.abs(x),1.272-.10*np.abs(x),.002)
        c=mixc(c,C['navy'],tr*1.); c=mixc(c,C['navy'],hem); tl=np.maximum(line(np.abs(edge),.031,.0035,.0015)*front,line(z,1.0135,.0035,.0015)); tl=np.maximum(tl,yoke*.0)
        # shoulder panel in navy, gold piping
        sp=ss(1.268,1.271,z-.10*np.abs(x)+.022)*(1-tr); c=mixc(c,C['navy'],sp); tl=np.maximum(tl,line(z-.10*np.abs(x)+.022,1.2695,.004,.0015)*(1-tr)); c=mixc(c,C['gold'],tl)
        c=c*(1-.35*op)[...,None]; st=line(np.abs(edge),.024,.0012,.0008)*front*(np.sin(z*2600)>-.2)*.7; c=mixc(c,C['gold'],st*.6)
        # side pockets
        pk=band(np.abs(x),.052,.098,.0015)*band(z,1.075,1.082,.001)*front; c=mixc(c,C['navy'],pk)
        # sunburst crest on the back
        r=np.hypot(x,(z-1.165)); th=np.arctan2(z-1.165,x); b=~front; ring=line(r,.047,.0035,.0012)+line(r,.027,.0025,.0012); ray=(r>.031)&(r<.043)&(np.cos(th*12)>.35); bell=(np.abs(x)<(.0085+.0095*ss(.014,-.013,z-1.165)))&(np.abs(z-1.165)<.0135); em=np.clip(ring+ray+bell,0,1)*b; c=mixc(c,C['coral'],em)
        h=(f-.5)*1.6+.25*weave(U,Vv,240)*.3+1.2*tl+.8*hem+.7*sp-1.5*op+pk*1.2+em*.35+.9*tr
        fold=fbm(U*9+Vv*3,Vv*16-U*5,4,8); h+=fold*3.2*(1-ss(1.2,1.3,z)); c=c*(1-.13*ss(.55,.3,fold)*(1-ss(1.2,1.3,z)))[...,None]
        me=tl*.9; return c,h,.86-.5*tl,me
    A.paint('jacket',paint,M.grids['jacket'],(.75,.42))
    # standing collar
    n=40; z=np.array([1.372,1.39,1.41,1.428,1.434,1.43,1.41,1.385]); r=np.array([.076,.079,.084,.090,.089,.084,.077,.07]); a=np.arange(n)/n*2*np.pi; dip=np.exp(-((a-np.pi)/.5)**2)
    P=ringgrid([(0,.014,q) for q in z],np.tile([0,1.,0],(8,1)),np.tile([-1.,0,0],(8,1)),np.c_[r*.94,r*1.0],n); P[...,2]-=(dip[None]*np.linspace(.0,.035,8)[None].T*np.array([0,.5,1,1.2,1.2,1.2,1,.5])[:,None]); 
    M.grid(P,A.rect('collar',512,64),BODY,[('chest',np.full(8,.75)),('neck',np.full(8,.25))]); A.paint('collar',lambda U,Vv,P:(mixc(mixc(C['ivory'],C['ivory2'],fbm(U*20,Vv*3)*.5),C['gold'],line(Vv,.5,.10,.03)),line(Vv,.5,.10)*1.,.8,line(Vv,.5,.1)*.9),scale=(.5,.08))
# ------------------------------------------------ shirt/waist, belts, trousers
def waist():
    z=np.linspace(.90,1.05,8); n=36; P=ringgrid([(0,.004,q) for q in z],np.tile([0,1.,0],(8,1)),np.tile([-1.,0,0],(8,1)),np.c_[np.linspace(.093,.084,8),np.linspace(.122,.112,8)],n,sq=2.2)
    w=ss(.94,1.03,z); M.grid(P,A.rect('waist',256,64),BODY,[('hips',1-w),('spine',w)]); A.paint('waist',lambda U,Vv,P:(np.broadcast_to(C['navy2'],U.shape+(3,)),fbm(U*20,Vv*8)*1.,.9,0*U))
def belt(z0,tilt,r,wd,rect,col,roll=0,buckle=True):
    n=44; a=np.arange(n)/n*2*np.pi; prof=[(-.003,-wd/2),(.004,-wd/2),(.006,0),(.004,wd/2),(-.003,wd/2)]
    P=np.array([[(-np.sin(t)*(r[0]+d),.004+np.cos(t)*(r[1]+d),z0+h+tilt*np.sin(t)+roll*np.cos(t)) for t in a] for d,h in prof]); M.grid(P,A.rect(rect,512,48),BODY,[('hips',np.ones(5))],sharp=60)
    A.paint(rect,lambda U,Vv,P:(mixc(mixc(col,col*.55,fbm(U*60,Vv*4)),C['gold'],((np.abs((U*26)%1-.5)<.12)&(np.abs(Vv-.5)<.09))*1.),fbm(U*60,Vv*4)*.6-line(np.abs(Vv-.5),.34,.03)*.6,.55,((np.abs((U*26)%1-.5)<.12)&(np.abs(Vv-.5)<.09))*.9),scale=(.75,wd))
def box(c,ax,ay,az,half,rect,mat,bone,bev=.25,sharp=35):
    """bevelled box; az points outward"""
    c,ax,ay,az=map(lambda q:np.asarray(q,float),(c,ax,ay,az)); hx,hy,hz=half; b=min(hx,hy)*bev; n=16; pts=[]
    a=(np.arange(n)+.5)/n*2*np.pi; sx=np.clip(np.cos(a)*1.6,-1,1); sy=np.clip(np.sin(a)*1.6,-1,1)
    rows=[(1,-1),(1,.4),(.86,1),(.0,1)]
    P=np.array([[c+ax*(hx*k*x)+ay*(hy*k*y)+az*(hz*z) for x,y in zip(sx,sy)] for k,z in rows]); M.grid(P,rect,mat,[(bone,np.ones(4))],sharp=sharp)
def solid(name,col,rough,metal,w=32,h=32,emi=None):
    r=A.rect(name,w,h); A.paint(name,lambda U,Vv,P:(np.broadcast_to(col,U.shape+(3,)),0*U,rough,metal)); return r
def trousers():
    # pelvis
    def sdf(p):
        q=p.copy(); q[...,0]=np.abs(q[...,0]); return smin(ell(p,(0,.006,.915),(.128,.1,.085)),cap(q,(.078,.004,.88),(.09,.0,.70),.088,.08),.05)
    z=np.linspace(.832,.985,10); n=44; P=sdfgrid([(0,.004,q) for q in z],np.tile([0,1.,0],(10,1)),np.tile([-1.,0,0],(10,1)),sdf,n); x=P[...,0]; k=(1-ss(.84,.93,P[...,2]))*.8; l=k*ss(-.02,.05,x);r=k*ss(-.02,.05,-x)
    cr=(1-ss(.832,.87,P[...,2])); P[...,1]*=(1-.25*cr*np.exp(-(x/.03)**2))
    M.grid(P,A.rect('pelvis',512,192),BODY,[('hips',1-l-r),('thigh_L',l),('thigh_R',r)],name='pelvis',capa=True)
    def pt(U,Vv,P,leg=False):
        f=fbm(U*10,Vv*12,5,5); fo=fbm(U*7+Vv*4,Vv*22,4,9); c=mixc(C['slate'],C['slate2'],ss(.3,.75,f))*(1+.05*(weave(U,Vv*2,200)-.5))[...,None]; h=fo*3.5+weave(U,Vv*2,200)*.12
        if leg:
            sm=line(U,.5 if False else .25,.012,.004); c=mixc(c,C['coral'],band(U,.215,.285,.002)*.95); c=mixc(c,C['gold'],(line(U,.212,.006,.002)+line(U,.288,.006,.002))*.9); h+=band(U,.215,.285,.003)*.8
            kn=band(Vv,.44,.60,.004)*band(U,.36,.64,.004); c=mixc(c,C['navy2'],kn*.8); h+=kn*1.; st=(line(np.abs(Vv-.52),.072,.005,.002)*band(U,.37,.63)+line(np.abs(U-.5),.128,.004,.002)*band(Vv,.45,.59))*(np.sin(U*900+Vv*900)>0); c=mixc(c,C['gold'],np.clip(st,0,1)*.6)
        return c*(1-.22*ss(.5,.25,fo))[...,None],h,.9,0*U
    A.paint('pelvis',pt,M.grids['pelvis'],(.75,.15))
    # legs with folds, blousing over the boots
    TH,KE,AN=V(.082,.002,.885),V(.092,-.006,.485),V(.098,.014,.088); d=np.concatenate([np.linspace(0,.40,17),np.linspace(.42,.555,9),[.566,.567,.555,.53]]); pc=lambda t:TH+(KE-TH)*(t/.40) if t<=.40 else KE+(AN-KE)*((t-.40)/.397)
    Cn=np.array([pc(t) for t in d]); rx=np.interp(d,[0,.08,.25,.38,.44,.50,.545,.567],[.074,.083,.077,.066,.070,.075,.074,.060]); ry=rx*np.interp(d,[0,.1,.4,.55],[1.14,1.12,1.02,1.06]); n=36
    rx[-3:]=(.052,.045,.044);ry[-3:]=(.055,.046,.044); a=np.arange(n)/n*2*np.pi
    kfold=np.exp(-((d-.385)/.05)**2)*.5+ss(.40,.54,d)*1.1+np.exp(-((d-.05)/.06)**2)*.4
    nz=(np.sin(d[:,None]*165+2.6*np.sin(a[None]+.6)+1.2*np.sin(2*a[None]))*.55+(fbm(np.cos(a)[None]*1.4+3,d[:,None]*26+np.sin(a)[None]*1.6,3,4)-.5)*1.4)*kfold[:,None]*.0068; nz[-3:]=0
    T=np.tile([0,0,-1.],(len(d),1)); Ax=np.tile([0,1.,0],(len(d),1)); B=np.cross(T,Ax)
    ang=a; R=1/np.sqrt((np.cos(ang)/ry[:,None])**2+(np.sin(ang)/rx[:,None])**2)+nz; P=Cn[:,None]+Ax[:,None]*(R*np.cos(ang))[...,None]+B[:,None]*(R*np.sin(ang))[...,None]
    ws=ss(.40-.06,.40+.06,d); wh=(1-ss(-.02,.09,d))*.55; r=A.rect('leg',512,768)
    for s,nn in ((1,'L'),(-1,'R')): Q=P*[s,1,1]; M.grid(Q,r,BODY,[('hips',wh),(f'thigh_{nn}',(1-ws)*(1-wh)),(f'shin_{nn}',ws)],flip=s<0,name='leg' if s>0 else None)
    A.paint('leg',lambda U,Vv,P:pt(U,Vv,P,True),M.grids['leg'],(.48,.6))
def boots():
    def sdf(p): d=smin(cap(p,(.098,.016,.42),(.098,.016,.10),.058,.051),cap(p,(.098,.034,.048),(.101,-.10,.044),.048,.054),.045); d=smin(d,cap(p,(.101,-.10,.042),(.103,-.166,.040),.054,.046),.02); return smax(d,-(p[...,2]-.0),.006)
    path=[((.098,.016,z),(0,0,-1)) for z in (.40,.385,.36,.33,.29,.25,.21,.175,.145,.12)]
    for t in np.linspace(.12,1,7): an=t*math.pi/2; path.append(((.099,-.012-.02*t,.115-.055*t),(0,-math.sin(an),-math.cos(an))))
    for y in (-.05,-.07,-.09,-.11,-.13,-.15,-.168,-.185,-.200,-.209): path.append(((.1015,y,.042),(0,-1,0)))
    Cn=np.array([p[0] for p in path]);T=np.array([p[1] for p in path],float); Ax=np.array([norm(np.cross([1,0,0],t)) for t in T])*-1; B=np.cross(T,Ax); n=32
    P=sdfgrid(Cn,Ax,B,sdf,n,rmax=.3); g=np.zeros(len(Cn)); g[:2]=(-.012,.0); cuff=[(.40,.05),(.408,.066),(.40,.072),(.36,.071),(.335,.068),(.333,.058)]
    z=P[...,2]; y=P[...,1]; wf=1-ss(.085,.16,z); wt=ss(-.085,-.135,y)*wf; r=A.rect('boot',512,768)
    for s,nn in ((1,'L'),(-1,'R')): M.grid(P*[s,1,1],r,BODY,[(f'shin_{nn}',1-wf),(f'foot_{nn}',wf-wt),(f'toe_{nn}',wt)],flip=s<0,capb=True,name='boot' if s>0 else None)
    def paint(U,Vv,P):
        x,y,z=P[...,0]-.1,P[...,1],P[...,2]; f=fbm(U*12,Vv*16,5,11); c=mixc(C['leather'],C['leather2'],ss(.3,.8,f)); so=1-ss(.021,.0235,z); cap_=ss(-.128,-.131,y+.25*np.abs(x)**1.2)*(1-so); welt=line(z,.0255,.004,.0015); c=mixc(c,C['rubber'],so); h=f*1.4+so*1.8+cap_*1.2
        tongue=band(x,-.017,.017,.001)*ss(-.02,-.03,y)*ss(.05,.056,z)*(1-ss(.30,.31,z)); c=mixc(c,C['navy2'],tongue*(1-cap_)); lace=tongue*(1-cap_)*(line((z*42+np.abs(x)*9)%1,.5,.32,.08)); c=mixc(c,C['coral'],lace); h+=lace*1.6-tongue*.6
        c=mixc(c,C['gold'],line(-y-.25*np.abs(x)**1.2,.1295,.003,.001)*(1-so)); c=mixc(c,C['steel']*.8,cap_); tread=so*(np.sin(y*260)>.2)*.8; h-=tread; c=mixc(c,C['gold']*.8,welt*(1-cap_)*.5); mt=np.clip(cap_*.95+line(-y-.25*np.abs(x)**1.2,.1295,.003,.001),0,1)*(1-so); return c,h,np.where(so>.5,.95,.52-.2*cap_+.25*f*(1-cap_)),mt
    A.paint('boot',paint,M.grids['boot'],(.36,.6))
    n=32; P=ringgrid([(.098,.016,q[0]) for q in cuff],np.tile([0,1.,0],(6,1)),np.tile([-1.,0,0],(6,1)),[(q[1]*1.03,q[1]) for q in cuff],n)[:,::-1]; r=A.rect('cuff',512,96)
    P[...,2]+=.012*np.cos(np.arange(n)/n*2*np.pi)[None]*np.array([0,.4,1,1,1,1])[:,None]
    for s,nn in ((1,'L'),(-1,'R')): M.grid(P*[s,1,1],r,BODY,[(f'shin_{nn}',np.ones(6))],flip=s<0,sharp=75)
    A.paint('cuff',lambda U,Vv,P:(mixc(mixc(C['ivory2']*.75,C['leather'],fbm(U*20,Vv*4)*.6),C['gold'],line(Vv,.72,.05,.02)),fbm(U*30,Vv*6)*1.5+line(Vv,.72,.05)*1.,.8,line(Vv,.72,.05,.02)*.9),scale=(.44,.1))
    # straps with buckles
    lea=A.rect('strap',256,32); A.paint('strap',lambda U,Vv,P:(np.broadcast_to(C['leather2'],U.shape+(3,))*(1+.4*(fbm(U*30,Vv*4)-.5))[...,None],1*band(Vv,.15,.85,.05),.5,0*U),scale=(.35,.03)); go=solid('goldA',C['gold'],.32,1.)
    for z0,rr in ((.15,.0535),(.245,.0585)):
        pr=[(-.004,-.011),(.0035,-.011),(.0035,.011),(-.004,.011)]; P=ringgrid([(.098,.0165,z0+h) for d,h in pr],np.tile([0,1.,0],(4,1)),np.tile([-1.,0,0],(4,1)),[((rr+d)*1.0,rr+d) for d,h in pr],28)
        if z0<.2: P[...,1]-=.0; 
        for s,nn in ((1,'L'),(-1,'R')):
            M.grid(P*[s,1,1],lea,BODY,[(f'shin_{nn}',np.full(4,1.))],flip=s<0,sharp=50); box(((.098+rr+.004)*s,.0,z0),(0,1,0),(0,0,1),(s,0,0),(.013,.014,.004),go,BODY,f'shin_{nn}')
# ------------------------------------------------ arms, gloves, hands
def arms():
    n=24; HA=norm(np.cross(HN,DA)); fr=lambda k:(np.tile(DA,(k,1)),np.tile(HN,(k,1)),np.tile(np.cross(DA,HN),(k,1)))   # angle 0 = back of the hand
    a=np.arange(n)/n*2*np.pi
    # short jacket sleeve with rolled cuff
    d=np.array([-.045,-.02,.005,.03,.055,.08,.105,.128,.13,.158,.162,.157,.135]); r=np.array([.028,.046,.0545,.0565,.057,.057,.058,.060,.0655,.0675,.064,.055,.05]); T,Ax,B=fr(len(d)); Cn=SH+DA*d[:,None]
    nz=(fbm(np.cos(a)[None]*1.5+9,d[:,None]*40+np.sin(a)[None]*2,3,6)-.5)*.012*band(d,.0,.12,.03)[:,None]; P=ringgrid(Cn,Ax,B,np.c_[r,r*1.06],n); P+=norm(P-Cn[:,None])*nz[...,None]
    w=ss(-.035,.05,d); rc=A.rect('sleeve',512,256)
    for s,nn in ((1,'L'),(-1,'R')): M.grid(P*[s,1,1],rc,BODY,[(f'shoulder_{nn}',1-w),(f'upperarm_{nn}',w)],flip=s<0)
    def ps(U,Vv,P): cu=ss(.60,.605,Vv); f=fbm(U*10,Vv*9,4,3); c=mixc(mixc(C['ivory'],C['ivory2'],f*.6),C['navy'],np.maximum(cu,1-ss(.2,.205,Vv))); t=line(Vv,.635,.02,.008)+line(Vv,.205,.016,.006)+line(Vv,.80,.02,.008); return mixc(c,C['gold'],np.clip(t,0,1)),f*2.5+cu*1.2+t*.8,.85-.4*t,np.clip(t,0,1)*.9
    A.paint('sleeve',ps,scale=(.36,.2))
    # arm in a dark ribbed shirt
    L=UA+FA; d=np.linspace(.09,L+.004,22); r=np.interp(d,[.09,.2,UA,UA+.06,L-.05,L+.01],[.043,.040,.0365,.0385,.030,.027]); T,Ax,B=fr(len(d)); P=ringgrid(SH+DA*d[:,None],Ax,B,np.c_[r*.96,r*1.05],n)
    P+=norm(P-(SH+DA*d[:,None])[:,None])*(np.sin(d[:,None]*210+np.cos(a)[None]*1.7)*.0022*np.exp(-((d-UA)/.06)**2)[:,None])[...,None]
    w=ss(UA-.05,UA+.05,d); rc=A.rect('arm',384,384)
    for s,nn in ((1,'L'),(-1,'R')): M.grid(P*[s,1,1],rc,BODY,[(f'upperarm_{nn}',1-w),(f'forearm_{nn}',w)],flip=s<0)
    A.paint('arm',lambda U,Vv,P:(mixc(C['navy2'],C['navy'],.35+.4*(np.sin(U*6.283*40)*.5+.5)),np.sin(U*6.283*40)*.5+fbm(U*8,Vv*14)*2,.9,0*U),scale=(.24,.4))
    # right: wrapped leather glove cuff. left: steel bracer
    d0=UA+.075; d=np.array([0,.0,.02,.05,.08,.11,.135,.15,.15])+d0; r=np.array([.036,.0425,.043,.041,.0385,.0365,.0355,.036,.028]); T,Ax,B=fr(9); P=ringgrid(SH+DA*d[:,None],Ax,B,np.c_[r*.98,r*1.06],n); wh=ss(L-.045,L-.0,d)*.45
    P[0:4]+=(DA*-.018)[None,None]*np.maximum(0,np.cos(a))[None,:,None]
    rc=A.rect('glove',384,192); M.grid(P*[-1,1,1],rc,BODY,[('forearm_R',1-wh),('hand_R',wh)],flip=True,sharp=70)
    A.paint('glove',lambda U,Vv,P:(mixc(mixc(C['leather'],C['leather2'],fbm(U*12,Vv*8)),C['ivory2'],line((Vv*5+.35*np.sin(U*6.283))%1,.5,.12,.03)*band(Vv,.25,.9)),fbm(U*12,Vv*8)*1.2+line((Vv*5+.35*np.sin(U*6.283))%1,.5,.5,.1)*1.5,.6,0*U),scale=(.26,.15))
    rc=A.rect('bracer',384,192); M.grid(P,rc,BODY,[('forearm_L',1-wh),('hand_L',wh)],sharp=50)
    def pb(U,Vv,P):
        u=np.abs((U+.5)%1-.5); pl=1-ss(.30,.304,u); ed=line(u,.30,.018,.005)+pl*(line(Vv,.16,.05,.01)+line(Vv,.86,.05,.01)); sg=pl*(line((Vv-.2)*1.0-u*1.6,.18,.03,.01)+line((Vv-.2)*1.0-u*1.6,.38,.03,.01)); f=fbm(U*30,Vv*14,4); c=mixc(C['leather2'],C['steel']*(.72+.3*f)[...,None],pl); g=np.clip(ed+sg,0,1); return mixc(c,C['gold'],g),pl*2+g*1.4+f*.3,np.where(pl>.5,.36+.2*f,.7),np.maximum(pl,g)*.96
    A.paint('bracer',pb,scale=(.26,.15))
    # hand: palm + four fingers + thumb
    k0=len(M.v)
    n=20; d=np.array([-.012,.0,.02,.045,.07,.088,.098]); wx=np.array([.0255,.026,.030,.036,.040,.040,.034]); th=np.array([.022,.021,.021,.0205,.019,.0165,.012]); ofs=np.array([0,0,.001,.002,.002,.002,.002]); T,Ax,B=fr(7)
    P=ringgrid(WR+FD*d[:,None]-HN*(ofs[:,None]+.004),Ax,B,np.c_[th,wx],n,sq=2.7); rc=A.rect('palm',256,160)
    for s,nn in ((1,'L'),(-1,'R')): M.grid(P*[s,1,1],rc,BODY,[(f'forearm_{nn}',(1-ss(-.02,.02,d))*.5),(f'hand_{nn}',1-(1-ss(-.02,.02,d))*.5)],flip=s<0,capb=True)
    A.paint('palm',lambda U,Vv,P:(mixc(mixc(C['leather'],C['leather2'],fbm(U*10,Vv*8)*.9),C['gold'],line(Vv,.90,.03,.01)*0+0*U),fbm(U*14,Vv*10)*1.2+line(np.abs((U+.5)%1-.5),.12,.02)*.5,.62,0*U),scale=(.2,.12))
    rf=A.rect('finger',128,128); A.paint('finger',lambda U,Vv,P:(mixc(C['skin'],C['leather'],1-ss(.40,.42,Vv)),(1-ss(.40,.42,Vv))*2.2-line(Vv,.62,.015)*.8,.62,0*U),scale=(.055,.08)); m=12
    def digit(o,dirs,lens,r0,bones,fingers=True):
        pts=[o]; 
        for q,l in zip(dirs,lens): pts.append(pts[-1]+norm(q)*l)
        c=crom(pts,11); T,Ax,B=frames(c,B_up); t=np.linspace(0,1,11); r=r0*np.array([1.02,1.04,1.02,1.0,1.02,.98,.95,.95,.9,.72,.3]); P=ringgrid(c,Ax,B,np.c_[r,r*1.02],m); return P,t
    BA=np.cross(DA,HN)   # points along +/-Y: spread axis
    B_up=-HN
    for k,(off,ln,r0) in enumerate(((-.0285,.074,.0098),(-.0095,.083,.0103),(.0095,.077,.0098),(.0275,.062,.0088))):
        o=WR+FD*(.086-abs(off)*.12)+V(0,off,0)-HN*.006; P,t=digit(o,(FD-HN*.10,FD-HN*.32,FD-HN*.62),(ln*.42,ln*.32,ln*.30),r0,None); w2=ss(.34,.52,t); w0=(1-ss(-.02,.12,t))*.5
        for s,nn in ((1,'L'),(-1,'R')): M.grid(P*[s,1,1],rf,BODY,[(f'hand_{nn}',w0),(f'finA_{nn}',(1-w0)*(1-w2)),(f'finB_{nn}',(1-w0)*w2)],flip=s<0,capb=True)
    o=WR+FD*.018+V(0,-.024,0)-HN*.008; P,t=digit(o,(FD*.75+V(0,-.7,0)-HN*.35,FD+V(0,-.35,0)-HN*.4,FD+V(0,-.05,0)-HN*.35),(.034,.028,.024),.0122,None)
    for s,nn in ((1,'L'),(-1,'R')): M.grid(P*[s,1,1],rf,BODY,[(f'hand_{nn}',1-ss(.1,.35,t)),(f'thumb_{nn}',ss(.1,.35,t))],flip=s<0,capb=True)
    grow(k0,WR,XS,True)
    # round shoulder guard on the left
    n=28; ax=norm(V(.80,-.05,.60)); u=norm(np.cross(V(0,0,1),ax));v=np.cross(ax,u); c0=SH+V(.004,-.002,.006); pr=[(.050,.018),(.078,.020),(.080,.026),(.074,.040),(.058,.056),(.036,.068),(.014,.074),(.012,.080),(.006,.084),(.001,.085)]
    P=np.array([[c0+ax*h+(u*math.cos(t)+v*math.sin(t)*1.0)*r for t in np.arange(n)/n*2*np.pi] for r,h in pr]); rc=A.rect('pauldron',384,192); M.grid(P,rc,BODY,[('shoulder_L',np.full(10,.45)),('upperarm_L',np.full(10,.55))],sharp=40)
    def pp(U,Vv,P): f=fbm(U*24,Vv*8,4); g=np.clip(band(Vv,.12,.36,.01)+band(Vv,.72,1.01,.01)+line(np.abs(((U*8)%1)-.5)*.5+.0,.0,.05,.01)*band(Vv,.36,.72),0,1); return mixc(C['steel']*(.7+.35*f)[...,None],C['gold'],g),g*1.8+f*.3,.34+.2*f,np.full(U.shape,.97)
    A.paint('pauldron',pp,scale=(.45,.12))
# ------------------------------------------------ scarf and coat tails
def scarf():
    n=28
    def wrap(z,r,tr,tilt,rect,ph):
        m=40; a=np.arange(m)/m*2*np.pi; c=np.c_[np.sin(a)*r[0],.016-np.cos(a)*r[1],z+tilt*np.cos(a)+.006*np.sin(2*a+ph)]; T=norm(np.roll(c,-1,0)-np.roll(c,1,0)); out=norm(c-[0,.016,z]); out=norm(out-T*(out*T).sum(1)[:,None]); up=np.cross(T,out)
        b=np.arange(n)/n*2*np.pi; R=1+.13*np.sin(b*4+a[:,None]*1.0+ph+.5*np.sin(a[:,None]*2))+.07*np.sin(b*7-a[:,None]*1.0+ph); P=c[:,None]+out[:,None]*(np.cos(b)*tr[0]*R)[...,None]+up[:,None]*(np.sin(b)*tr[1]*R)[...,None]; P=np.concatenate([P,P[:1]]); M.grid(P,A.rect('scarfwrap',512,128),BODY,[('chest',np.full(m+1,.55)),('neck',np.full(m+1,.45))])
    wrap(1.386,(.090,.086),(.024,.032),-.012,'w1',0); wrap(1.424,(.076,.073),(.021,.027),.004,'w2',2)
    def ps(U,Vv,P): f=fbm(U*4,Vv*14,4,2); return mixc(C['coral'],C['coral2'],ss(.35,.75,f)),f*4+weave(U*2,Vv,60)*.3,.88,0*U
    A.paint('scarfwrap',ps,scale=(.5,.18))
    for k,p in SC.items():
        c=crom(p,22); T,_,_=frames(c,(0,1,0)); side=norm(np.cross(T,[0,1,0])); side=norm(side*[1,1,0]); nn=np.cross(side,T); t=np.linspace(0,1,22); wd=np.interp(t,[0,.12,.5,1],[.030,.040,.050,.062]); a=np.arange(18)/18*2*np.pi
        x=np.sign(np.cos(a))*np.abs(np.cos(a))**.55; y=np.sin(a); cu=np.sin(x[None]*4.0+t[:,None]*3)*.0055*(1-t[:,None]*.3); P=c[:,None]+side[:,None]*(x[None]*wd[:,None])[...,None]+nn[:,None]*(y[None]*.0042+cu)[...,None]; P[-1]+=T[-1]*.0
        B=[]; ks=np.linspace(0,1,6)
        for i in range(5):
            lo,hi=ks[i],ks[i+1]; up=1. if i==0 else ss(lo-.09,lo+.09,t); dn=0. if i==4 else ss(hi-.09,hi+.09,t); w=up*(1-dn); B.append((f'scarf{k}{i+1}',w*np.ones(22)))
        w0=1-ss(0,.07,t); B=[(b,w*(1-w0*(.6))) for b,w in B]+[('chest',w0*.6)]; M.grid(P,A.rect('scarftail',384,512),BODY,B,capb=True,capa=True)
    def pt(U,Vv,P): u=np.abs(((U*2)%1)-.5)*2; f=fbm(U*5,Vv*9,4,7); c=mixc(C['coral'],C['coral2'],ss(.3,.8,f)*.8+.25*(1-Vv)); s1=band(Vv,.80,.835,.002)+band(Vv,.855,.87,.002)+band(Vv,.955,1.02,.002); return mixc(mixc(c,C['saff'],np.clip(s1,0,1)),C['coral2']*.8,line(u,.93,.03,.02)*.6),f*2.5+weave(U*2,Vv*2,70)*.35+s1*.5,.86,0*U
    A.paint('scarftail',pt,scale=(.22,.62))
def tails():
    R,Cc=14,12; t=np.linspace(0,1,R); s_=np.linspace(0,1,Cc)
    for s,nn in ((1,'L'),(-1,'R')):
        L=.47 if s>0 else .47; ang=lerp(math.radians(4),math.radians(104),s_)  # 0 = straight back
        def surf(off):
            rr=np.interp(t,[0,.12,.5,1],[.0,.012,.05,.085]); X=np.sin(ang)[None]*(.128+rr[:,None]*.9+off); Y=np.cos(ang)[None]*(.102+rr[:,None]*1.0+off); z=1.018-t[:,None]*L*(1-.42*s_[None]**1.6)-0*X; wv=.010*np.sin(s_*11+1)[None]*t[:,None]
            return np.dstack([X+np.sin(ang)[None]*wv,Y+np.cos(ang)[None]*wv+.004,z])
        o=surf(.004); i=surf(-.003)[:,::-1]; P=np.concatenate([o,i],1)*[s,1,1]; w1=ss(.02,.25,t);w2=ss(.27,.40,t);w3=ss(.57,.72,t); k=0
        M.grid(P,A.rect('coattail',512,384),BODY,[('hips',(1-w1)),(f'tail1_{nn}',w1*(1-w2)),(f'tail2_{nn}',w2*(1-w3)),(f'tail3_{nn}',w3)],flip=s>0,capb=False,name='coattail' if s>0 else None)
        # close the hem
        e=P[-1]; n=len(e); M.add(e,[[j,j+1,n-2-j,n-1-j] if s<0 else [n-1-j,n-2-j,j+1,j] for j in range(Cc-1)],[[(0.001,.001)]*4]*(Cc-1),BODY,[(f'tail3_{nn}',np.ones(n))])
    def pt(U,Vv,P):
        out=U<.5; u=np.where(out,U*2,2-U*2); f=fbm(U*8,Vv*10,4,3); c=mixc(C['ivory'],C['ivory2'],f*.55); c=np.where(out[...,None],c,mixc(C['navy'],C['navy2'],f)); e=np.maximum(np.maximum(ss(.955,.96,Vv),ss(.94,.945,u)),1-ss(.05,.055,u)); g=np.maximum(np.maximum(line(Vv,.945,.010,.004),line(u,.925,.012,.005)),line(u,.068,.012,.005)); c=mixc(c,C['navy'],e*out); g=g*out*(Vv<.96); fold=fbm(u*7,Vv*3,3,5); return mixc(c*(1-.15*ss(.5,.25,fold))[...,None],C['gold'],g),f*1.2+fold*4+g*1.+e*.8,.85-.4*g,g*.9
    A.paint('coattail',pt,scale=(.5,.5))
# ------------------------------------------------ head
def head_sdf(p):
    q=p-H; q=q.copy(); q[...,0]=np.abs(q[...,0])
    d=ell(q,(0,.014,.028),(.0835,.098,.092)); d=smin(d,ell(q,(0,-.024,-.030),(.0625,.066,.062)),.03); d=smin(d,ell(q,(0,-.052,-.068),(.031,.037,.0385)),.045)
    d=smin(d,ell(q,(.030,-.050,-.028),(.030,.030,.034)),.03); d=smin(d,cap(q,(.030,-.066,.032),(0,-.070,.034),.026,.028),.03)      # cheeks, brow
    d=smax(d,-ell(q,(.036,-.122,-.001),(.027,.030,.021)),.02)                                                                        # sockets
    d=smin(d,cap(q,(0,-.090,.004),(0,-.1005,-.0255),.0042,.0055),.016); return smin(d,ell(q,(0,-.0800,-.0555),(.015,.0085,.0060)),.014)
def head():
    n,R=80,60; a=np.arange(n)/n*2*np.pi; th=a+.42*np.sin(a); el=np.linspace(-1.35,1.5708-.02,R); el=el-.10*np.sin((el+1.35)/2.92*2*np.pi); D=np.dstack([-np.sin(th)[None]*np.cos(el)[:,None],np.cos(th)[None]*np.cos(el)[:,None],np.repeat(np.sin(el)[:,None],n,1)]); r=np.full((R,n),.01); c=H+V(0,0,.0)
    for _ in range(70): r=np.clip(r-head_sdf(c+D*r[...,None])*.75,.005,.2)
    P=c+D*r[...,None]; M.grid(P,A.rect('head',768,512),BODY,[('head',np.ones(R))],name='head',capb=True)
    def pf(U,Vv,P):
        q=P-H; x,y,z=np.abs(q[...,0]),q[...,1],q[...,2]; fr=y<0; c=np.broadcast_to(C['skin'],U.shape+(3,)).copy(); bl=np.exp(-((x-.045)/.017)**2-((z+.030)/.013)**2)*fr; c=mixc(c,hexc('#ea8f78'),bl*.42); c=mixc(c,hexc('#e39a80'),np.exp(-(x/.011)**2-((z+.030)/.008)**2)*fr*.35); c=mixc(c,hexc('#d9826f'),np.exp(-(x/.017)**4-((z+.057)/.005)**2)*fr*.25); c=mixc(c,hexc('#d99a7c'),(1-ss(-.115,-.075,z))*.55); c=mixc(c,hexc('#e2a88a'),np.exp(-((x-.036)/.024)**2-((z-.004)/.017)**2)*fr*.35)
        sc=ss(.045,.075,z+.25*np.abs(y+.02)*(y>-.02)); c=mixc(c,C['hair'],np.where(y>.02,1,0)*ss(-.05,-.02,z)); return c,0*U,.55,0*U
    A.paint('head',pf,M.grids['head'],(.55,.3)); z=np.linspace(1.36,1.50,8); P=ringgrid([(0,.014-.03*(q-1.36),q) for q in z],np.tile([0,1.,0],(8,1)),np.tile([-1.,0,0],(8,1)),np.c_[np.interp(z,[1.36,1.42,1.5],[.049,.041,.043]),np.interp(z,[1.36,1.42,1.5],[.053,.042,.043])],28); w=ss(1.40,1.49,z); M.grid(P,A.rect('neck',256,64),BODY,[('neck',1-w),('head',w)]); A.paint('neck',lambda U,Vv,P:(mixc(C['skin'],hexc('#d99a7c'),.35+.3*Vv),0*U,.6,0*U))
    # ears
    for s in (1,-1):
        c=H+V(.0815*s,.012,-.008); m=14; a=np.arange(m)/m*2*np.pi; rows=[]
        for k,(sc,o) in enumerate(((.7,-.004),(1,.002),(1.06,.008),(.92,.012),(.62,.007),(.0,.004))): rows.append([c+V((o+.006*math.cos(t)*(k>0))*s,math.cos(t)*.017*sc+.003,math.sin(t)*.027*sc+.004*math.cos(t)) for t in a])
        r=A.rect('ear',64,64); M.grid(np.array(rows),r,BODY,[('head',np.ones(6))],flip=s<0)
    A.paint('ear',lambda U,Vv,P:(mixc(C['skin'],hexc('#dd8d74'),ss(.5,.95,Vv)*.7),0*U,.6,0*U))
def patch(cx,cz,w,h,cell,bone='head',s=1,lift=.0007,mat=FACE,nx=14,ny=12):
    """a decal that hugs the face. cell: uv rect in the face sheet"""
    X=np.linspace(-.5,.5,nx);Z=np.linspace(-.5,.5,ny); gx,gz=np.meshgrid(cx*s+X*w,cz+Z*h); P=np.dstack([H[0]+gx,np.full(gx.shape,-.17+H[1]),H[2]+gz])
    for _ in range(60): P[...,1]+=head_sdf(P)*.8
    P[...,1]-=lift; x,y,W,Hh=cell; F=[];T=[]
    for i in range(ny-1):
        for j in range(nx-1):
            F.append([i*nx+j,i*nx+j+1,(i+1)*nx+j+1,(i+1)*nx+j]); q=lambda a,b:(x+W*((b/(nx-1)) if s>0 else 1-b/(nx-1)),y+Hh*a/(ny-1)); T.append([q(i,j),q(i,j+1),q(i+1,j+1),q(i+1,j)])
    M.add(P.reshape(-1,3),F,T,mat,[(bone,np.ones(nx*ny))])
# The face sheet: 4 x 4 cells. row 0 eyes (open, soft, closed, fierce), row 1 brows (calm, up, sad, fierce), row 2 mouths (calm, smile, open, grit)
def facesheet(path,N=256):
    S=cairo.ImageSurface(cairo.FORMAT_ARGB32,N*4,N*4); x=cairo.Context(S)
    def cell(c,r,fn): x.save(); x.rectangle(c*N,r*N,N,N); x.clip(); x.translate(c*N+N/2,r*N+N/2); x.scale(N/100,N/100); fn(); x.restore()
    lash=(.10,.09,.16)
    def eye(o):   # drawn as the character's left eye: outer corner to the right
        def f():
            up,lo=(-30*o['u'],20*o['l']); sl=o.get('s',0)
            def shape(): x.move_to(-33,6+sl*.6); x.curve_to(-26,up*.9+sl*8,-4,up*1.18+sl*3,14,up*.98); x.curve_to(26,up*.72,33,-6,35,-4); x.curve_to(30,lo*.8,10,lo*1.12,-6,lo*.98); x.curve_to(-20,lo*.86,-29,12,-33,6+sl*.6); x.close_path()
            if o['u']<.06:
                x.set_source_rgba(*lash,1); x.set_line_width(5.2); x.set_line_cap(1); x.move_to(-31,5); x.curve_to(-18,15,14,17,35,3); x.stroke(); x.set_line_width(2.4)
                for a,b in ((35,3),(30,8),(23,11)): x.move_to(a,b); x.line_to(a+7,b+5.5); x.stroke()
                return
            shape(); g=cairo.LinearGradient(0,-30,0,20); g.add_color_stop_rgb(0,.72,.75,.86); g.add_color_stop_rgb(.45,.97,.97,1); g.add_color_stop_rgb(1,1,1,1); x.set_source(g); x.fill(); x.save(); shape(); x.clip()
            ix,iy,ir=1.5,-3,20.5; g=cairo.LinearGradient(0,iy-ir,0,iy+ir); g.add_color_stop_rgb(0,.38,.16,.04); g.add_color_stop_rgb(.45,.83,.43,.07); g.add_color_stop_rgb(1,1,.83,.33); x.save(); x.translate(ix,iy); x.scale(.86,1.1); x.arc(0,0,ir,0,6.2832); x.restore(); x.set_source(g); x.fill_preserve(); x.set_source_rgba(.22,.08,.03,1); x.set_line_width(2.6); x.stroke()
            x.set_source_rgba(1,.93,.6,.55); x.save(); x.translate(ix,iy+9); x.scale(1,.55); x.arc(0,0,11,0,6.2832); x.restore(); x.fill(); x.set_source_rgba(.10,.04,.04,1); x.save(); x.translate(ix,iy); x.scale(.8,1.1); x.arc(0,0,8.2,0,6.2832); x.restore(); x.fill()
            g=cairo.LinearGradient(0,up,0,up+22); g.add_color_stop_rgba(0,.08,.06,.16,.75); g.add_color_stop_rgba(1,.08,.06,.16,0); x.set_source(g); x.paint(); x.set_source_rgba(1,1,1,.97); x.save(); x.translate(ix-6.5,iy-10); x.scale(1,1.25); x.arc(0,0,5.3,0,6.2832); x.restore(); x.fill(); x.arc(ix+7.5,iy+8,2.7,0,6.2832); x.fill(); x.restore()
            x.set_source_rgba(*lash,1); x.move_to(-35,8+sl*.6); x.curve_to(-27,up*.9-1+sl*8,-4,up*1.18-4+sl*3,14,up*.98-4); x.curve_to(27,up*.72-4,35,-11,43,-12); x.curve_to(39,-6,36,-3,35,-1); x.curve_to(31,-5,25,up*.72+4,13,up*.98+3); x.curve_to(-4,up*1.18+3+sl*3,-24,up*.85+4+sl*8,-33,8+sl*.6); x.close_path(); x.fill()
            x.set_line_width(1.7); x.set_line_cap(1); x.set_source_rgba(.35,.18,.17,.85); x.move_to(33,2); x.curve_to(27,lo*.85,10,lo*1.14,-8,lo*1.02); x.stroke(); x.set_source_rgba(.62,.33,.27,.6); x.set_line_width(1.8); x.move_to(-24,up*1.0-7+sl*8); x.curve_to(-6,up*1.3-6+sl*3,18,up*1.12-6,33,-19); x.stroke()
        return f
    for i,o in enumerate((dict(u=1,l=1),dict(u=.62,l=.9),dict(u=0,l=0),dict(u=.80,l=.86,s=1.1))): cell(i,0,eye(o))
    def brow(y0,y1,y2,w):
        def f(): x.set_source_rgba(.10,.13,.26,1); x.move_to(-36,y0+w); x.curve_to(-20,y1-w*.6,8,y1-w,40,y2); x.curve_to(8,y1+w*.5,-18,y1+w,-34,y0+w*2.2); x.close_path(); x.fill()
        return f
    for i,o in enumerate(((4,-8,-2,6),(-6,-20,-8,6),(-14,-10,6,6),(20,-4,-20,7))): cell(i,1,brow(*o))
    def mouth(k):
        def f():
            x.set_line_cap(1); x.set_source_rgba(.48,.18,.17,1); x.set_line_width(4)
            if k==0: x.move_to(-20,0); x.curve_to(-8,3,8,3,20,-1); x.stroke()
            if k==1: x.move_to(-26,-6); x.curve_to(-12,9,12,9,28,-9); x.stroke()
            if k==2:
                x.move_to(-24,-16); x.curve_to(-8,-22,8,-22,24,-16); x.curve_to(24,10,12,30,0,30); x.curve_to(-12,30,-24,10,-24,-16); x.close_path(); x.set_source_rgb(.36,.09,.11); x.fill_preserve(); x.save(); x.clip(); x.set_source_rgb(1,1,1); x.rectangle(-30,-24,60,12); x.fill(); x.set_source_rgb(.88,.42,.42); x.arc(0,34,16,0,6.2832); x.fill(); x.restore()
            if k==3:
                x.move_to(-28,-9); x.curve_to(-10,-13,10,-13,28,-10); x.curve_to(27,8,18,12,0,12); x.curve_to(-18,12,-28,8,-28,-9); x.close_path(); x.set_source_rgb(1,1,1); x.fill_preserve(); x.set_source_rgb(.42,.13,.13); x.set_line_width(3.4); x.stroke(); x.set_line_width(1.6); x.move_to(-25,1); x.line_to(25,1); x.stroke()
        return f
    for i in range(4): cell(i,2,mouth(i))
    a=np.ndarray((N*4,N*4,4),np.uint8,S.get_data()).astype(np.float32)[...,[2,1,0,3]]; al=np.maximum(a[...,3:],1); rgb=np.clip(a[...,:3]/al*255,0,255); e=a[...,3]<2
    for r in range(3):   # bleed colour into the transparent area so mip maps stay clean
        for c in range(4): sl=(slice(r*N,(r+1)*N),slice(c*N,(c+1)*N)); m=e[sl]; col=np.array((30,28,44) if r==0 else (26,33,66) if r==1 else (122,46,43)); rgb[sl][m]=col
    Image.fromarray(np.dstack([rgb,a[...,3]]).astype(np.uint8)).save(path)
def face():
    q=.25; patch(.0358,-.002,.0640,.0625,(0,.75,q,q)); patch(.0358,-.002,.0640,.0625,(0,.75,q,q),s=-1); face.eye=M.n
    patch(.0370,.0330,.050,.026,(0,.5,q,q),mat=FACE+1,lift=.0012); patch(.0370,.0330,.050,.026,(0,.5,q,q),s=-1,mat=FACE+1,lift=.0012); patch(0,-.0560,.040,.027,(0,.25,q,q),mat=FACE+2,lift=.0009)
# ------------------------------------------------ hair
def hair():
    rng=np.random.default_rng(5); c0=H+V(0,.013,.029); R0=V(.0895,.104,.0985)
    dirv=lambda az,el:V(math.sin(az)*math.cos(el),-math.cos(az)*math.cos(el),math.sin(el)); r=math.radians
    rect=(0,0,1,1)
    # scalp
    n,Rr=40,16; a=np.arange(n)/n*2*np.pi; el=np.linspace(-.75,1.56,Rr); P=[]
    for i,e in enumerate(el):
        row=[]
        for t in a:
            d=V(-math.sin(t)*math.cos(e),math.cos(t)*math.cos(e),math.sin(e)); f=ss(.25,.75,-d[1]); lim=lerp(-.75,.62,f); e2=max(e,lim); d=V(-math.sin(t)*math.cos(e2),math.cos(t)*math.cos(e2),math.sin(e2)); row.append(c0+d*(R0-.004))
        P.append(row)
    M.grid(np.array(P),(0.02,.0,.96,.35),HAIR,[('head',np.ones(Rr))])
    def clump(az,el,tip,W,bulge=.03,th=.36,chain=None,twist=0,mid=None,rows=9,lift=-.006,start=.0,out=None):
        """az/el in degrees on the scalp, tip relative to the head centre, bulge pushes the middle outwards"""
        d=dirv(r(az),r(el)); p0=c0+d*(R0+lift); p3=H+np.array(tip,float); o=norm(p0-c0) if out is None else norm(np.array(out,float)); L=np.linalg.norm(p3-p0); p1=p0+(o*.55+norm(p3-p0)*.45)*L*.33+o*bulge*.6; p2=(p3*.68+p0*.32)+norm(p3*.68+p0*.32-c0)*bulge if mid is None else H+np.array(mid,float)
        t=np.linspace(0,1,rows); c=((1-t)**3)[:,None]*p0+(3*t*(1-t)**2)[:,None]*p1+(3*t*t*(1-t))[:,None]*p2+(t**3)[:,None]*p3; T=norm(np.gradient(c,axis=0)); N=norm(c-c0); N=norm(N-T*(N*T).sum(1)[:,None]); S=np.cross(T,N)
        if twist: ca,sa=np.cos(t*twist)[:,None],np.sin(t*twist)[:,None]; N,S=N*ca+S*sa,S*ca-N*sa
        w=W*np.interp(t,[0,.15,.4,.7,.88,1],[.62,.86,1,.72,.36,.02]); a=np.array([0,.6,1.25,1.571,1.9,2.55,3.1416,4.0,4.712,5.4]); X=np.cos(a);Y=np.where(np.sin(a)>0,np.sin(a),np.sin(a)*.35); ridge=1+.0*a; P=c[:,None]+S[:,None]*(X[None]*w[:,None])[...,None]+N[:,None]*(Y[None]*w[:,None]*th)[...,None]
        u0=rng.random()*.5; uw=.42
        if chain:
            b1,b2=chain; k1=ss(.12,.45,t); k2=ss(.5,.85,t); B=[('head',1-k1),(b1,k1*(1-k2)),(b2,k1*k2)]
        else: B=[('head',np.ones(rows))]
        M.grid(P,(u0,0,uw,1),HAIR,B,capb=True)
    j=lambda s:rng.uniform(-s,s)
    F=('bang1','bang2'); K=('crest1','crest2')
    # fringe: parted on the right, swept to the left
    for az,el,tip,W,b,ch in ((-30,60,(-.070,-.098,.004),.024,.026,F),(-24,52,(-.052,-.112,.026),.020,.018,F),(-14,64,(-.020,-.128,.012),.024,.032,F),(-8,60,(.004,-.132,-.006),.021,.026,F),(-6,70,(.036,-.136,.016),.028,.040,F),(4,64,(.062,-.120,-.002),.027,.036,F),(12,70,(.086,-.104,.020),.029,.040,F),(26,60,(.092,-.082,.000),.026,.026,F),(-38,54,(-.082,-.082,.024),.024,.022,F),(-20,74,(-.044,-.124,.050),.024,.034,F),(20,56,(.050,-.118,.030),.020,.020,F)): clump(az,el,tip,W,b,chain=ch,th=.42)
    # locks framing the face, in front of the ears
    for s,n in ((1,'L'),(-1,'R')):
        L=(f'lock1_{n}',f'lock2_{n}')
        for az,el,tip,W,b in ((58,40,(.090,-.070,-.070),.0165,.016),(64,46,(.104,-.052,-.030),.021,.020),(74,34,(.094,-.036,-.100),.0155,.012)): clump(az*s,el,(tip[0]*s,*tip[1:]),W,b,chain=L,th=.45)
        for az,el,tip,W,b in ((80,50,(.128,.004,.006),.027,.018),(96,40,(.122,.050,-.044),.028,.014),(100,56,(.138,.058,.030),.031,.022),(116,34,(.106,.098,-.072),.028,.012),(122,50,(.128,.116,-.006),.031,.018),(84,62,(.130,-.012,.052),.029,.022)): clump(az*s+j(4),el+j(3),(tip[0]*s+j(.005),tip[1]+j(.008),tip[2]+j(.010)),W,b,th=.44)
    # crown: big blades thrown back
    for az,el,tip,W,b in ((-40,76,(-.082,-.006,.146),.034,.030),(-8,80,(-.010,-.010,.166),.033,.034),(30,76,(.064,.0,.156),.034,.032),(62,72,(.116,.018,.116),.033,.026),(-72,70,(-.122,.030,.108),.034,.024),(-130,84,(-.040,.080,.172),.035,.030),(70,86,(.040,.094,.166),.036,.030),(-105,66,(-.128,.096,.084),.036,.022),(112,68,(.122,.110,.082),.036,.022),(175,80,(.004,.156,.146),.037,.028),(-150,72,(-.074,.162,.108),.037,.024),(148,70,(.076,.168,.104),.037,.024),(180,62,(.0,.190,.070),.036,.020),(-20,86,(-.030,.040,.172),.032,.030)): clump(az,el,(tip[0]+j(.004),tip[1]+j(.006),tip[2]+j(.006)),W,b,chain=K if tip[1]>.03 else None,th=.44)
    # back layers, flicked outwards
    for az in (-160,-136,-114,116,138,162,182): clump(az+j(4),40+j(3),(math.sin(r(az))*.142,.02-math.cos(r(az))*.156,-.006+j(.016)),.033,.014,th=.42)
    for az in (-166,-146,-124,-104,104,126,150,172): clump(az+j(4),18+j(3),(math.sin(r(az))*.112,.02-math.cos(r(az))*.128,-.078+j(.014)),.030,.006,th=.4)
    for az in (-156,-128,130,158): clump(az+j(4),0+j(3),(math.sin(r(az))*.076,.012-math.cos(r(az))*.100,-.120+j(.010)),.024,.002,th=.4)
    # small ponytail with its own bones, tied with a coral band
    c=crom([H+np.array(p)-H for p in PT],14); t=np.linspace(0,1,14)
    for k in range(9):
        a=k/9*6.283; rr=.017 if k<8 else 0; o=V(math.cos(a),0,0)*rr+V(0,math.sin(a)*.7,0)*rr*.9; ln=.72+.28*((k*5)%9)/9; tt=t*ln; cc=crom([np.array(p) for p in PT],200)[(tt*199).astype(int)]; flare=np.interp(t,[0,.12,.5,1],[.55,.5,1.15,1.5]); cc=cc+o[None]*flare[:,None]; T=norm(np.gradient(cc,axis=0)); N=norm(np.cross(T,[1,0,0]))*-1; N=norm(N*.6+o/max(rr,1e-6)*.8) if rr else N; N=norm(N-T*(N*T).sum(1)[:,None]); S=np.cross(T,N)
        w=.021*np.interp(t,[0,.1,.45,.8,1],[.6,.55,1,.62,.02]); aa=np.array([0,.6,1.25,1.571,1.9,2.55,3.1416,4.0,4.712,5.4]); X=np.cos(aa);Y=np.where(np.sin(aa)>0,np.sin(aa),np.sin(aa)*.4); P=cc[:,None]+S[:,None]*(X[None]*w[:,None])[...,None]+N[:,None]*(Y[None]*w[:,None]*.45)[...,None]; ks=[0,.25,.5,.75]; B=[]
        for i in range(4): up=1. if i==0 else ss(ks[i]-.1,ks[i]+.1,tt); dn=0. if i==3 else ss(ks[i+1]-.1,ks[i+1]+.1,tt); B.append((f'pony{i+1}',up*(1-dn)*np.ones(14)))
        M.grid(P,(rng.random()*.5,.0,.42,1),HAIR,B,capb=True)
    n=16; a=np.arange(n)/n*2*np.pi; p=V(*PT[0])+V(0,.018,-.004); T=norm(V(0,.9,-.42)); Ax=V(1,0,0);B=np.cross(T,Ax); P=np.array([[p+T*h+(Ax*math.cos(q)+B*math.sin(q))*rr for q in a] for h,rr in ((-.010,.012),(-.009,.0185),(0,.021),(.009,.0185),(.010,.012))]); M.grid(P,A.rect('scarfwrap',512,128),BODY,[('pony1',np.ones(5))])
def hairtex(base,N=512):
    U,Vv=np.meshgrid((np.arange(N)+.5)/N,(np.arange(N)+.5)/N); s=fbm(U*70,Vv*1.6,3,4,px=70); s2=fbm(U*22,Vv*1.2,3,9,px=22); c=mixc(C['hair'],C['hair']*1.7,s*.6); c=mixc(c,C['hair2'],ss(.52,1.05,Vv+(s2-.5)*.5)*.92); c=c*(.72+.5*s2)[...,None]; c=mixc(c,hexc('#6f86c9'),np.exp(-((Vv-.34+(s-.5)*.10)/.055)**2)*.30*(1-ss(.5,.8,Vv))); h=(s*.7+s2)*1.1e-3; gy,gx=np.gradient(h); n=norm(np.dstack([-gx*N/.10,-gy*N/.4,np.ones_like(gx)])); f=lambda a:Image.fromarray((np.clip(a[::-1],0,1)*255).astype(np.uint8)); f(c).save(base+'_color.png'); f(n*.5+.5).save(base+'_normal.png'); f(np.dstack([np.ones_like(s),.42+.25*s,0*s])).save(base+'_orm.png')
# ------------------------------------------------ the sword: blade along -Y, edge along DA (mirrored for the left hand at runtime)
def sword():
    S=Mesh(); T=Atlas(512); e=FD; nn=HN; b=V(0,-1,0); o=GRIP*[-1,1,1]; e=e*[-1,1,1]; nn=nn*[-1,1,1]
    P3=lambda x,y,z:o+e*x+nn*z+b*y     # x edge direction, y along the blade, z thickness
    L0,L=.085,.93; t=np.array([0,.03,.1,.25,.45,.65,.80,.89,.95,.985,1.]); w=np.interp(t,[0,.03,.12,.65,.89,1],[.0315,.0285,.0275,.0245,.019,.0005]); th=np.interp(t,[0,.65,1],[.0062,.0042,.0008]); rows=[]
    for q,wi,h in zip(t,w,th): y=L0+q*L; f=1-ss(.60,.74,q); g=.30*f; rows.append([P3(x*wi,y,z*h) for x,z in ((1,0),(.72,.62),(.34,1),(.20,1-g),(0,1-g*1.25),(-.20,1-g),(-.34,1),(-.72,.62),(-1,0),(-.72,-.62),(-.34,-1),(-.20,-1+g),(0,-1+g*1.25),(.20,-1+g),(.34,-1),(.72,-.62))])
    S.grid(np.array(rows),T.rect('blade',256,512),0,[],sharp=18,flip=False)
    def pb(U,Vv,P): f=fbm(U*60,Vv*8,4); u=(U*16)%16; ed=np.minimum(np.minimum(u,16-u),np.abs(u-8)); eg=1-ss(.7,1.05,ed); ful=np.minimum(np.abs(u-4),np.abs(u-12)); fu=(1-ss(.8,1.1,ful))*(1-ss(.62,.72,Vv)); c=np.broadcast_to(hexc('#b9c3d2'),U.shape+(3,))*(.88+.2*f)[...,None]; c=mixc(c,hexc('#f2f6fb'),eg*.9); c=mixc(c,hexc('#5b6b8c'),fu*.75); ru=fu*(np.abs((Vv*34)%1-.5)<.28)*(np.abs(ful)<.35)*band(Vv,.06,.36,.004); c=mixc(c,C['gold'],ru); return c,f*.1,np.clip(.26+.12*f-.1*eg+.1*fu,.1,1),np.ones_like(U)
    T.paint('blade',pb,scale=(.12,.93))
    go=T.rect('gold',64,64); T.paint('gold',lambda U,Vv,P:(C['gold']*(.8+.35*fbm(U*6,Vv*6))[...,None],0*U,.3+.15*fbm(U*9,Vv*9),1+0*U)); gr=T.rect('grip',128,128); T.paint('grip',lambda U,Vv,P:(mixc(C['navy'],C['navy2'],ss(.2,.5,np.abs((Vv*7+U*1)%1-.5)))*1.1,np.sin((Vv*7+U)*6.283)*1.2,.6,0*U),scale=(.1,.17)); gem=T.rect('gem',32,32); T.paint('gem',lambda U,Vv,P:(np.broadcast_to(hexc('#29c7d6'),U.shape+(3,)),0*U,.08,.1))
    # crossguard: swept towards the blade
    s=np.linspace(-1,1,17); rows=[]
    for q in s: x=q*.098; y=.066+.030*abs(q)**2.2; r=.0092*(1.15-.35*abs(q))+(.004 if abs(q)>.93 else 0); rr=r*(1.35 if abs(q)<.25 else 1); rows.append([P3(x,y+math.cos(a)*rr*1.15,math.sin(a)*rr*1.1) for a in np.arange(12)/12*2*np.pi])
    S.grid(np.array(rows),go,0,[],capa=True,capb=True,flip=False,sharp=50)
    lathe=lambda pr,rc,k=16,sx=1.,sh=50:S.grid(np.array([[P3(math.cos(a)*r*sx,y,math.sin(a)*r) for a in np.arange(k)/k*2*np.pi] for y,r in pr]),rc,0,[],sharp=sh,capa=True,capb=True)
    lathe([(-.088,.0125),(-.06,.0150),(-.02,.0145),(.02,.0150),(.06,.0135)],gr,16,1.15); lathe([(.052,.014),(.054,.019),(.062,.019),(.066,.014)],go,16,1.3); lathe([(-.094,.013),(-.092,.018),(-.086,.018),(-.084,.013)],go,16,1.1); lathe([(-.134,.004),(-.131,.013),(-.120,.021),(-.108,.021),(-.097,.013),(-.092,.010)],go,20,1.); 
    for z in (1,-1): S.grid(np.array([[o+e*(math.cos(a)*r)+b*(-.114+math.sin(a)*r)+nn*z*h for a in np.arange(12)/12*2*np.pi*z] for r,h in ((.011,.017),(.0095,.0225),(.004,.0255),(.0,.0258))]),gem,0,[],sharp=30)
    for z in (1,-1): S.grid(np.array([[o+e*(math.cos(a)*r)+b*(.070+math.sin(a)*r)+nn*z*h for a in np.arange(12)/12*2*np.pi*z] for r,h in ((.0095,.010),(.008,.0155),(.004,.018),(.0,.0182))]),gem,0,[],sharp=30)
    T.save(OUT+'/sword'); ob=S.build('Sword',[material('sword',OUT+'/sword')]); return ob
def grow(k,p,f,side=False):
    for i in range(k,len(M.v)): c=np.array(p)*([-1,1,1] if side and M.v[i][:,0].mean()<0 else [1,1,1]); M.v[i]=c+(M.v[i]-c)*f
def build():
    jacket(); waist(); belt(.978,.006,(.129,.103),.030,'belt1',C['leather'],-.004); belt(.945,-.020,(.139,.110),.022,'belt2',C['leather2'],.004); go=solid('goldB',C['gold'],.3,1.)
    box((.004,-.1115,.982),(1,0,0),(0,0,1),(0,-1,0),(.021,.018,.005),go,BODY,'hips'); trousers(); boots(); arms(); scarf(); tails(); k=len(M.v); head(); face(); hair(); grow(k,HP,HS)
    # side pouch
    pc=A.rect('pouch',128,96); A.paint('pouch',lambda U,Vv,P:(mixc(C['leather'],C['leather2'],fbm(U*8,Vv*6)),fbm(U*8,Vv*6)*1.5,.6,0*U)); a=math.radians(28); box((.150,-.028,.922),(math.sin(-a)*1.,-math.cos(a),0),(0,0,1),(math.cos(a),-math.sin(a)*1.,0),(.036,.040,.026),pc,BODY,'hips'); box((.1745,-.040,.925),(math.sin(-a)*1.,-math.cos(a),0),(0,0,1),(math.cos(a),-math.sin(a)*1.,0),(.010,.010,.006),go,BODY,'hips')
def bake_and_save(name='hero',size=1024,samples=48):
    """bake ambient occlusion with hair and face as blockers, then write the atlas"""
    import copy
    full=M; keep=[i for i,m in enumerate(full.m) if m==BODY]; rest=[i for i,m in enumerate(full.m) if m==HAIR]; obs=[]
    for ids,nm in ((keep,'ao_body'),(rest,'ao_rest')):
        me=bpy.data.meshes.new(nm); me.from_pydata(np.vstack(full.v).tolist(),[],[full.f[i] for i in ids]); uv=me.uv_layers.new(name='UVMap'); uv.data.foreach_set('uv',np.array([c for i in ids for t in full.uv[i] for c in t],np.float32)); me.materials.append(bpy.data.materials.new(nm)); me.polygons.foreach_set('use_smooth',[True]*len(ids)); o=bpy.data.objects.new(nm,me); bpy.context.collection.objects.link(o); obs.append(o)
    ao=bake_ao(obs[0],size,samples); [bpy.data.objects.remove(o) for o in obs]
    ao=np.asarray(Image.fromarray((np.clip(ao,0,1)*255).astype(np.uint8)).resize((A.S,A.S),Image.BICUBIC),np.float32)/255; ao=np.clip(ao*1.15,0,1); A.alb*=(.62+.38*ao)[...,None]; A.save(OUT+'/'+name,ao=ao)
def animate(arm,ob,sw):
    import clips; actions(arm,clips.solved()); export(OUT+'/hero.glb',[arm,ob,sw]); print('hero.glb',os.path.getsize(OUT+'/hero.glb')//1024,'KB')
if __name__=="__main__" and 'clips' in __import__('sys').argv: # only the animations changed: reuse the finished character
    import addon_utils; bpy.ops.wm.open_mainfile(filepath=OUT+'/hero.blend'); addon_utils.enable('io_scene_gltf2'); arm=bpy.data.objects['Aven']; arm.animation_data_clear()
    for a in list(bpy.data.actions): bpy.data.actions.remove(a)
    animate(arm,bpy.data.objects['Hero'],bpy.data.objects['Sword']); bpy.ops.wm.save_as_mainfile(filepath=OUT+'/hero.blend')
elif __name__=="__main__":
    import sys; reset(); build(); b=OUT+'/hero'; final='final' in sys.argv
    if final: bake_and_save()
    else: A.save(b)
    hairtex(OUT+'/hair'); facesheet(OUT+'/face_color.png'); arm=armature('Aven',BONES)
    ob=M.build('Hero',[material('body',b),material('hair',OUT+'/hair',double=True)]+[material(n,OUT+'/face',rough=.35,alpha=True) for n in ('eyes','brows','mouth')],arm); print('verts',len(ob.data.vertices),'tris',sum(len(p.vertices)-2 for p in ob.data.polygons)); sw=sword()
    if final:
        animate(arm,ob,sw)
    bpy.ops.wm.save_as_mainfile(filepath=OUT+('/hero.blend' if final else '/hero_raw.blend'))
