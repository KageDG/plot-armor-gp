# The Knells: bronze bells that woke up. Four foes built from lathes, one shared atlas, squash-and-stretch key poses.
from kb import *
from solve import spline,ypr,q2,Rz,Rx,Ry,B as AB
OUT=os.environ.get('KB_OUT','/tmp/kb'); os.makedirs(OUT,exist_ok=True)
A=Atlas(2048); BR,BR2,VE,VE2,IR,GO,PO=[hexc(c) for c in ('#9c6530','#4a2c1c','#5f8a7c','#2c4d4a','#2a2836','#e0ac4c','#efe7da')]; GL=hexc('#c77bff'); GL2=hexc('#ffd7ff'); COR=hexc('#c8432f')
def lathe(M,pr,rect,bone,o=(0,0,0),n=32,axis=(0,0,1),front=(0,1,0),sharp=38,capa=False,capb=False,sq=1.,w=None,flip=False,arc=None):
    """pr: (radius, height) along the axis. u=0 sits at the back, so u=.5 looks forward"""
    ax=norm(axis); a=norm(np.array(front,float)-ax*(np.array(front,float)@ax)); b=np.cross(ax,a); t=np.arange(n)/n*2*np.pi; P=np.array([[np.array(o)+ax*h+(a*math.cos(q)+b*math.sin(q)*sq)*r for q in t] for r,h in pr]); L=np.r_[0,np.cumsum(np.hypot(*np.diff(np.array(pr),axis=0).T))]; M.grid(P,rect,0,[(bone,np.ones(len(pr)))] if w is None else w,capa=capa,capb=capb,sharp=sharp,uvw=L/L[-1],flip=flip); return L/L[-1]
def smoothp(pr,k=3): return [tuple(p) for p in crom(np.array(pr,float),(len(pr)-1)*k+1)]
def bronze(U,V,seed=0,pat=1.):
    f=fbm(U*26,V*16,5,seed); g=fbm(U*16,V*4.5,5,seed+3); c=mixc(BR,BR2,ss(.30,.72,f)*.85); v=ss(.50,.66,g*.75+f*.35)*pat; c=mixc(c,mixc(VE,VE2,ss(.3,.7,f)),v*.62); return c,f*.5,np.clip(.26+.25*f+.42*v,0,1),1-v*.7,v
def bellpaint(eyes=None,bands=((.10,.16),(.52,.60),(.80,.84)),teeth=True,seed=0,runes=.36,inner=.78):
    def fn(U,V,P):
        c,h,r,m,v=bronze(U,V,seed); h=h*1.; e=np.zeros(U.shape+(3,),np.float32); th=(U*48)%1
        for i,(a,b) in enumerate(bands):
            bd=band(V,a,b,.003); c=mixc(c,GO*(.85+.2*fbm(U*30,V*30))[...,None],bd*.9); h+=bd*3; r=r*(1-bd)+.28*bd; m=np.maximum(m,bd); ln=line(V,a-.012,.006,.003)+line(V,b+.012,.006,.003); h+=ln*2; c=mixc(c,GO,np.clip(ln,0,1)*.7)
            pt=bd*(np.where(i%2==0,(np.hypot((th-.5)*1.0,(V-(a+b)/2)/(b-a)*1.4)<.33),(np.abs(th-.5)*2+np.abs((V-(a+b)/2)/(b-a))*2<.8))); h-=pt*2.5; c=c*(1-.55*pt)[...,None]
        if runes: # raised relief figures
            u=(U*16)%1-.5; w=(V-runes)/.075; g=np.clip(line(np.hypot(u*1.3,w*.8),.36,.10,.05)+line(u,0,.09,.05)*(np.abs(w)<.75)+line(np.abs(u)-w*.2,.18,.08,.05)*(np.abs(w)<.4),0,1); h+=g*2.2; c=mixc(c,GO*.9,g*.55)
        if eyes: x=(U-.5)*eyes['k']; y=V-eyes['v']; ey=eyes['f'](np.abs(x),y); gl=ss(0,.012,ey); ha=ss(-.05,.0,ey); c=c*(1-.8*ha*(1-gl))[...,None]; h-=ha*4; e+=mixc(GL,GL2,ss(.01,.05,ey))*gl[...,None]; c=mixc(c,GL,gl); m=m*(1-gl)
        ins=ss(inner,inner+.004,V) if inner<1 else 0*V; return c*(1-.82*ins)[...,None],h,r,m*(1-.4*ins),e
    return fn
def flat(name,col,rough,metal,w=64,h=64,emi=None,nz=.3):
    r=A.rect(name,w,h); A.paint(name,lambda U,V,P:(col*(1-nz/2+nz*fbm(U*6,V*6))[...,None],fbm(U*10,V*10)*.8,rough,metal,(np.broadcast_to(np.array(emi),U.shape+(3,)) if emi is not None else np.zeros(U.shape+(3,)))),scale=(.2,.2)); return r
for q in 'knightbell 1024 640,ding 768 448,gongbell 768 448,gong 512 512,mask 256 384,window 384 384,dome 512 256,pipe 256 384,cloth 256 384,shbell 512 256,hambell 512 256,fore 256 256,tube 128 256,wood 128 256'.split(','): n_,w_,h_=q.split(); A.rect(n_,int(w_),int(h_))
BELL=[(1.0,0),(.99,.035),(.90,.10),(.79,.22),(.70,.38),(.645,.56),(.62,.74),(.58,.86),(.47,.945),(.30,.985),(.12,1.0)]
def bell(M,R,Hh,o,rect,bone,n=36,axis=(0,0,1),thick=.06,front=(0,1,0),crown=True):
    out=smoothp([(r*R,z*Hh) for r,z in BELL]); ins=[(R*(1-thick)*.62,Hh*.62),(R*(1-thick)*.66,Hh*.42),(R*(1-thick)*.80,Hh*.16),(R*(1-thick)*.95,.0)]; lathe(M,[*out[::-1],*[(r,z) for r,z in ins[::-1]]][::-1] if False else [*ins,(R*.985,-.012*Hh),*out],rect,bone,o,n,axis,front)
    if crown: ax=norm(axis); f=norm(np.cross(ax,front)); c=np.array(o)+ax*Hh; t=np.linspace(-.15,math.pi+.15,12); P=np.array([c+f*math.cos(q)*R*.17+ax*(math.sin(q)*R*.22) for q in t]); T,a,b=frames(P,np.cross(f,ax)); k=8; g=ringgrid(P,a,b,np.full((12,2),R*.055),k); M.grid(g,flat('goldf',GO,.3,1.),0,[(bone,np.ones(12))])
# with the inside first, the outside starts at this v:
def paintbell(name,scale,**k):
    f=bellpaint(inner=2,**k)
    def g(U,V,P): s=.285; V2=1-(V-s)/(1-s); V2=np.clip(1-V2,0,1); c,h,r,m,e=f(U,V2,P); ins=1-ss(s-.004,s,V); return c*(1-.86*ins)[...,None],h*(1-ins),np.where(ins>.5,.9,r),m*(1-.6*ins),e*(1-ins)[...,None]
    A.paint(name,g,scale=scale)
eye_round=lambda x,y:np.minimum(.088-np.hypot((x-.17)*.80,(y+.005)*1.55),-(y-.030)+.62*(x-.17))*.9
eye_slit=lambda x,y:.055-np.hypot((x-.14)*.55,(y-.28*(x-.14))*2.4)
def gold(): return A.r.get('goldf') or flat('goldf',GO,.3,1.)
def iron(): return A.r.get('ironf') or flat('ironf',IR,.45,.9)
def glow(): return A.r.get('glowf') or flat('glowf',GL,.4,0,32,32,GL2*.55+GL*.45,.1)
def sph(M,o,r,rect,bone,n=16,m=8,sz=1.,axis=(0,0,1)): lathe(M,[(max(1e-4,math.sin(t)*r),-math.cos(t)*r*sz) for t in np.linspace(0,math.pi,m+1)],rect,bone,o,n,axis,sharp=None)
def flameb(M,o,s,bone): lathe(M,[(.001,-.05*s),(.055*s,.0),(.075*s,.05*s),(.06*s,.12*s),(.03*s,.2*s),(.001,.3*s)],glow(),bone,o,12,sharp=None)
def hand(M,o,s,side,bone,rect):
    """a chunky floating mitt: three fingers and a thumb, palm down, fingers forward"""
    o=np.array(o,float); lathe(M,[(.045*s,.10*s),(.075*s,.09*s),(.082*s,.03*s),(.07*s,-.04*s),(.05*s,-.085*s)],rect,bone,o,14,(0,1,0),(0,0,1),capa=True,capb=True,sq=1.)
    for k,x in enumerate((-.055,0,.055)): c=crom([o+V(x*s,-.06*s,.01*s),o+V(x*1.35*s,-.13*s,.028*s),o+V(x*1.5*s,-.20*s,-.01*s),o+V(x*1.45*s,-.235*s,-.06*s)],7); T,a,b=frames(c,(1,0,0)); M.grid(ringgrid(c,a,b,np.repeat(np.array([.03,.032,.031,.029,.026,.018,.004])[:,None]*s,2,1),9),rect,0,[(bone,np.ones(7))],capb=True)
    c=crom([o+V(-side*.06*s,.0,-.01*s),o+V(-side*.12*s,-.05*s,-.02*s),o+V(-side*.12*s,-.12*s,-.04*s)],6); T,a,b=frames(c,(0,0,1)); M.grid(ringgrid(c,a,b,np.repeat(np.array([.03,.031,.03,.027,.018,.004])[:,None]*s,2,1),9),rect,0,[(bone,np.ones(6))],capb=True)
    lathe(M,[(.06*s,-.012*s),(.095*s,-.01*s),(.098*s,.0),(.095*s,.012*s),(.06*s,.014*s)],gold(),bone,o+V(0,.09*s,0),16,(0,1,0),(0,0,1))
# ---------------------------------------------------------------- models
def dingling():
    M=Mesh(); J={'root':(None,(0,0,0)),'body':('root',(0,0,.50)),'clap':('body',(0,0,.55)),'hand_L':('root',(.47,-.10,.46)),'hand_R':('root',(-.47,-.10,.46)),'foot_L':('root',(.15,0,.10)),'foot_R':('root',(-.15,0,.10))}
    bell(M,.36,.56,(0,0,.24),A.r['ding'],'body',36); paintbell('ding',(2.2,.9),eyes=dict(k=2.2,v=.40,f=eye_round),bands=((.07,.13),(.74,.79)),runes=0,seed=1)
    flameb(M,(0,0,.93),.75,'body'); sph(M,(0,0,.27),.085,gold(),'clap'); lathe(M,[(.018,-.2),(.018,.06)],iron(),'clap',(0,0,.50),8)
    for s,n in ((1,'L'),(-1,'R')):
        o=V(.15*s,-.02,0); P=[]; lathe(M,[(.001,.0),(.075,.0),(.088,.02),(.085,.06),(.06,.115),(.035,.14),(.001,.15)],iron(),f'foot_{n}',o+V(0,-.02,0),16,sq=1.); lathe(M,[(.05,.0),(.062,.01),(.05,.025)],gold(),f'foot_{n}',o+V(0,-.02,.115),14); hand(M,J[f'hand_{n}'][1],1.0,s,f'hand_{n}',iron())
    return M,J
def chimer():
    M=Mesh(); J={'root':(None,(0,0,0)),'body':('root',(0,0,1.62)),'eye':('body',(0,0,1.50))}; lathe(M,[(.30,-.06),(.36,-.02),(.385,.0),(.37,.05),(.33,.13),(.24,.22),(.13,.27),(.06,.30),(.045,.36),(.07,.39),(.045,.42),(.001,.44)],A.r['dome'],'body',(0,0,1.60),36)
    f=bellpaint(bands=((.16,.22),(.42,.46),(.62,.65)),runes=.32,seed=5,inner=2); A.paint('dome',lambda U,V_,P:f(U,V_,P),scale=(2.2,.7)); lathe(M,[(.30,.0),(.02,.10)],iron(),'body',(0,0,1.55),24); sph(M,(0,0,1.45),.135,flat('ivory',PO,.25,.0),'eye',20,12)
    lathe(M,[(.072,.0),(.066,.012),(.03,.02),(.001,.022)],glow(),'eye',(0,-.122,1.45),18,(0,-1,0),(0,0,1)); lathe(M,[(.095,-.012),(.10,.0),(.084,.012),(.072,.006)],gold(),'eye',(0,-.105,1.45),20,(0,-1,0),(0,0,1))
    lathe(M,[(.40,-.012),(.425,-.012),(.43,.0),(.425,.012),(.40,.012),(.395,.0),(.40,-.012)],gold(),'body',(0,0,1.60),36); tb=A.r['tube']
    def tp(U,V_,P): c,h,r,m,v=bronze(U*2,V_*4,9,.9); g=band(V_,.0,.06)+band(V_,.93,1.01)+line(V_,.12,.012,.005); return mixc(c,GO,np.clip(g,0,1)),h+g*2,r,m,np.zeros(U.shape+(3,))+GL*(band(V_,.46,.50,.004))[...,None]
    A.paint('tube',tp,scale=(.2,.5))
    for i in range(8):
        a=(i+.5)/8*2*math.pi; x,y=math.sin(a)*.27,math.cos(a)*.27; L=.42+.16*math.cos(a)*1.+.05*(i%2); J[f't{i}']=('body',(x,y,1.55)); lathe(M,[(.006,0),(.006,-.12)],iron(),f't{i}',(x,y,1.55),6,flip=True); lathe(M,[(.02,-L),(.036,-L),(.036,-.0),(.022,.012),(.001,.014)],tb,f't{i}',(x,y,1.45),12)
    flameb(M,(0,0,2.04),.6,'body'); return M,J
def gongward():
    M=Mesh(); J={'root':(None,(0,0,0)),'body':('root',(0,.06,1.0)),'head':('body',(0,.0,1.62)),'shield':('root',(.10,-.80,1.02)),'mallet':('root',(-.92,-.12,1.10)),'foot_L':('root',(.30,.05,.16)),'foot_R':('root',(-.30,.05,.16))}
    bell(M,.70,1.22,(0,.06,.34),A.r['gongbell'],'body',40,crown=False); paintbell('gongbell',(4.4,1.8),bands=((.06,.11),(.40,.45),(.78,.82)),runes=.26,seed=2)
    lathe(M,[(.40,-.08),(.36,.02),(.33,.10),(.345,.13),(.33,.20),(.27,.30),(.16,.38),(.05,.41),(.04,.47),(.001,.5)],A.r['shbell'],'head',(0,.02,1.58),30); lathe(M,[(.348,-.028),(.352,.0),(.348,.028)],glow(),'head',(0,.02,1.665),30)
    # visor bars in front of the glow
    for a in np.linspace(-1.2,1.2,7): lathe(M,[(.018,-.05),(.018,.05)],gold(),'head',(math.sin(a)*.352,.02-math.cos(a)*.352,1.665),6)
    lathe(M,[(.30,-.05),(.365,-.045),(.375,.0),(.36,.03),(.32,.035)],gold(),'head',(0,.02,1.72),30)
    for s,n in ((1,'L'),(-1,'R')):
        bell(M,.27,.30,(.60*s,.04,1.30),A.r['shbell'],'body',26,norm((.55*s,0,1)),crown=False); lathe(M,[(.001,.0),(.17,.0),(.19,.03),(.18,.12),(.12,.24),(.07,.30),(.001,.32)],iron(),f'foot_{n}',(.30*s,.0,0),18); lathe(M,[(.12,0),(.145,.02),(.12,.045)],gold(),f'foot_{n}',(.30*s,.0,.24),16)
    f=bellpaint(bands=((.10,.18),(.44,.50)),runes=0,seed=6,inner=2); A.paint('shbell',lambda U,V_,P:f(U,V_,P),scale=(1.6,.5))
    # the gong
    g=A.r['gong']; lathe(M,smoothp([(.001,-.13),(.12,-.125),(.17,-.075),(.22,-.05),(.50,-.035),(.70,-.03),(.78,.0),(.79,.05)],2)+[(.76,.05),(.70,.0),(.001,.0)],g,'shield',(.10,-.80,1.02),44,(0,1,0),(0,0,-1),sharp=50)
    def gp(U,V_,P): c,h,r,m,v=bronze(U*3,V_*3,12,.45); rr=V_; rings=sum(line(rr,q,.006,.003) for q in (.16,.27,.33,.52,.565)); ray=band(rr,.34,.51,.003)*(np.cos(U*2*np.pi*24)>.0); w=band(rr,.28,.32,.002); h+=rings*2.5+ray*1.5+w*2; c=mixc(c,GO,np.clip(rings+w,0,1)*.9); c=mixc(c,VE2,ray*.75); hm=fbm(U*40,rr*20,2,3); h+=hm*1.4; bk=ss(.64,.645,rr); return c*(1-.5*bk)[...,None],h,np.clip(r+.1*ray,0,1),m,np.zeros(U.shape+(3,))
    A.paint('gong',gp,scale=(2.5,1.5)); wd=A.r['wood']; A.paint('wood',lambda U,V_,P:(mixc(hexc('#4a2a22'),hexc('#25151a'),fbm(U*20,V_*3)),fbm(U*20,V_*3)*1.5,.6,0*U,np.zeros(U.shape+(3,))),scale=(.2,1.))
    o=V(-.92,-.12,1.10); hand(M,o,1.7,-1,'mallet',iron()); lathe(M,[(.035,-.45),(.035,1.0)],wd,'mallet',o+V(0,-.18,0),10,(0,-.25,1),capa=True); ax=norm(V(0,-.25,1)); c=o+V(0,-.18,0)+ax*1.02; cl=A.r['cloth']; lathe(M,[(.02,-.30),(.17,-.30),(.21,-.27),(.225,-.12),(.225,.12),(.21,.27),(.17,.30),(.02,.30)],cl,'mallet',c,22,(0,-1,-.25),(0,0,1),capa=True,capb=True)
    for h in (-.2,.2): lathe(M,[(.21,-.03),(.238,-.03),(.238,.03),(.21,.03)],gold(),'mallet',c+norm(V(0,-1,-.25))*h,22,(0,-1,-.25),(0,0,1))
    hand(M,(.10,-.36,1.02),1.5,1,'shield',iron()); return M,J
def knight():
    M=Mesh(); J={'root':(None,(0,0,0)),'body':('root',(0,0,2.6)),'head':('body',(0,-.05,3.85)),'skirt':('body',(0,0,1.95)),'arm_L':('root',(1.75,-.45,2.35)),'arm_R':('root',(-1.75,-.45,2.35)),'hammer':('arm_R',(-1.75,-.95,2.30)),'cape1':('body',(0,.62,3.45)),'cape2':('cape1',(0,.95,2.5)),'cape3':('cape2',(0,1.05,1.6))}
    bell(M,1.22,1.95,(0,0,1.75),A.r['knightbell'],'body',52,crown=False); paintbell('knightbell',(7.6,3.0),bands=((.05,.095),(.115,.13),(.66,.70),(.80,.83)),runes=.21,seed=3)
    # rose window in the chest
    ax=norm(V(0,-1,.16)); o=V(0,-.86,2.62); lathe(M,smoothp([(.001,.03),(.30,.03),(.46,.02)],2)+[(.47,.07),(.53,.08),(.56,.04),(.56,-.10)],A.r['window'],'body',o,40,ax,(0,0,1),sharp=45,flip=True)
    def wp(U,V_,P):
        a=U*2*np.pi; r=V_/.72; pet=np.zeros(U.shape)
        for n,r0,w,l in ((8,.36,.42,.17),(16,.78,.34,.13)): t=((U*n)%1-.5)*2; pet=np.maximum(pet,ss(0,.12,1-np.hypot(t*1.35,(r-r0)/l)))
        pet=np.maximum(pet,ss(.12,.09,r)); rim=ss(.72,.725,V_); g=pet*(1-rim); f=fbm(U*20,V_*20); c=mixc(np.broadcast_to(IR,U.shape+(3,)),GO,.55+rim*.4); hue=mixc(GL,hexc('#ff9ad8'),ss(.3,.8,.5+.5*np.sin(a*8+r*6))); return mixc(c,hue,g),(1-g)*5+rim*2,np.where(g>.5,.2,.35),1-g,mixc(hue,GL2,ss(.5,1,g)*.45)*g[...,None]
    A.paint('window',wp,scale=(2.6,.8))
    lathe(M,[(.62,-.10),(.66,.0),(.56,.12),(.34,.22),(.20,.30),(.18,.45)],A.r['shbell'],'body',(0,0,3.62),36)
    k0=len(M.v)
    # head: porcelain mask in an iron hood, crown of spikes
    lathe(M,[(.18,-.05),(.36,.05),(.42,.25),(.40,.48),(.28,.68),(.10,.78),(.001,.80)],iron(),'head',(0,.02,3.88),28,sq=.92); mk=A.r['mask']; g=[]
    for t in np.linspace(0,1,16): z=3.90+t*.72; w=np.interp(t,[0,.12,.35,.6,.85,1],[.05,.16,.27,.31,.27,.16]); d=np.interp(t,[0,.15,.5,.8,1],[.40,.45,.46,.44,.36]); g.append([(math.sin(a)*w,-d*math.cos(a*.62)-.02*math.cos(a)*np.exp(-((t-.42)/.12)**2)*3*np.exp(-(a/.25)**2),z) for a in np.linspace(-1.5,1.5,17)][::1])
    M.grid(np.array(g),mk,0,[('head',np.ones(16))],closed=False,flip=False)
    def mp(U,V_,P):
        x=np.abs(U-.5); f=fbm(U*8,V_*8,4,3); c=mixc(PO,PO*.82,f); ey=np.minimum(.075-np.hypot((x-.20)*.62,(V_-.55)*1.25),-(V_-.575)+.42*(x-.20)); g=ss(0,.008,ey); tear=band(x,.185,.215,.004)*band(V_,.12,.5,.01); crk=ss(.024,.0,np.abs(fbm(U*3+2,V_*4,3,8)-.5))*ss(.4,.6,fbm(U*2,V_*2,2,5)); br=line(x,.0,.02,.006)*band(V_,.62,.98); lip=line(V_,.24-.3*x*x,.012,.005)*(x<.12); ed=ss(.455,.46,x)+ss(.965,.97,V_)+ss(.03,.025,V_); go=np.clip(tear+br+ed,0,1); c=mixc(c,GO,go); c=c*(1-.6*np.clip(lip+crk*.6,0,1))[...,None]; c=c*(1-.92*ss(-.05,-.004,ey)*(1-g))[...,None]; c=mixc(c,GL,g); return c,go*2-crk*2-ss(-.02,0,ey)*3,np.where(go>.5,.3,.22),go,mixc(GL,GL2,ss(.008,.03,ey))*g[...,None]
    A.paint('mask',mp,scale=(.6,.75))
    for i in range(9): a=(i-4)*.36; b_=V(math.sin(a)*.36,-math.cos(a)*.33+.05,4.50); tp=b_+V(math.sin(a)*.16,-math.cos(a)*.08,.50+.28*math.cos(a)); c=crom([b_,b_*.5+tp*.5+V(math.sin(a)*.05,0,0),tp],7); T,p,q=frames(c,(0,1,0)); M.grid(ringgrid(c,p,q,np.linspace(.055,.004,7)[:,None]*np.array([1,1.]),8),gold(),0,[('head',np.ones(7))])
    lathe(M,[(.36,-.05),(.42,-.05),(.435,.0),(.42,.05),(.36,.05)],gold(),'head',(0,.04,4.50),28,sq=.92); flameb(M,(0,.05,4.75),2.3,'head')
    for i in range(k0,len(M.v)): M.v[i]=V(0,-.10,3.85)+(M.v[i]-V(0,-.05,3.85))*1.32
    # skirt of organ pipes
    pp=A.r['pipe']
    def ppf(U,V_,P): c,h,r,m,v=bronze(U*3,V_*6,14,.7); lp=band(V_,.24,.30,.003)*(np.abs(U-.5)<.16); g=line(V_,.22,.01,.004)+line(V_,.33,.01,.004)+band(V_,.95,1.01,.003); c=c*(1-.9*lp)[...,None]; return mixc(c,GO,np.clip(g,0,1)),h+g*2-lp*4,r,m*(1-lp),lp[...,None]*GL*.9
    A.paint('pipe',ppf,scale=(.7,1.2))
    for i in range(16): a=(i+.5)/16*2*math.pi; r=.82; L=.75+.45*abs(math.cos(a))+.16*(i%2); p=V(math.sin(a)*r,math.cos(a)*r,2.0); d=norm(V(math.sin(a)*-.10,math.cos(a)*-.10,-1)); lathe(M,[(.02,L+.22),(.05,L+.12),(.13,L),(.145,.0)],pp,'skirt',p,14,d,(-math.sin(a),-math.cos(a),0),flip=False) 
    lathe(M,[(.92,-.07),(1.02,-.06),(1.05,.0),(1.02,.06),(.92,.07)],gold(),'body',(0,0,1.86),44)
    for s,n in ((1,'L'),(-1,'R')):
        bell(M,.62,.70,(1.02*s,.02,3.06),A.r['shbell'],'body',34,norm((.62*s,0,1)),crown=True); o=V(1.75*s,-.45,2.35); lathe(M,[(.10,-.85),(.24,-.82),(.34,-.6),(.30,-.2),(.24,.10),(.27,.14),(.27,.20),(.20,.22)][::-1] if False else [(.20,-.22),(.27,-.20),(.27,-.14),(.24,-.10),(.30,.2),(.36,.62),(.30,.84),(.12,.88)],A.r['fore'],f'arm_{n}',o,24,norm(V(.25*s,.75,.55)),(0,0,1),capb=True); hand(M,o+V(-.03*s,-.32,-.12),3.3,s,f'arm_{n}',iron())
        k=norm(V(.25*s,.75,.55)); 
        for t in (.30,.52): sp=o+k*t; lathe(M,[(.10,0),(.07,.10),(.001,.30)],gold(),f'arm_{n}',sp+V(.28*s,-.06,.18),8,norm(V(.8*s,-.1,.6)))
    f=bellpaint(bands=((.0,.10),(.30,.36),(.86,.98)),runes=.62,seed=8,inner=2); A.paint('fore',lambda U,V_,P:f(U,V_,P),scale=(1.8,1.2))
    # hammer: a bell on a pole
    h=V(-1.75,-.95,2.30); wd=A.r['wood']; up=norm(V(0,-.35,1)); lathe(M,[(.055,-1.2),(.055,2.0)],wd,'hammer',h,12,up,capa=True); lathe(M,[(.001,-.12),(.09,-.08),(.11,.0),(.07,.08),(.055,.10)],gold(),'hammer',h-up*1.2,14,up); c=h+up*1.95; hb=A.r['hambell']; fw=norm(V(0,-1,-.35))
    bell(M,.62,.72,c+fw*.92,hb,'hammer',34,-fw,crown=False,front=(1,0,0)); bell(M,.44,.52,c-fw*.60,hb,'hammer',30,fw,crown=False,front=(1,0,0)); lathe(M,[(.34,-.16),(.40,-.12),(.40,.12),(.34,.16)],gold(),'hammer',c,24,fw,(1,0,0)); sph(M,c+fw*.90,.20,gold(),'hammer',16,8)
    f2=bellpaint(bands=((.03,.10),(.45,.51)),runes=.26,seed=11,inner=2); paintbell('hambell',(3.8,1.1),bands=((.05,.12),(.55,.61)),runes=.3,seed=11)
    # cloak
    R,C=16,14; g=[]
    for t in np.linspace(0,1,R): w=lerp(.55,1.15,t); z=3.55-2.75*t; y=.45+.62*math.sin(min(1,t*1.25)*1.57); g.append([(x*w,y+.07*math.sin(x*9+t*2)*t-.35*x*x*(1-t),z+.10*math.sin(x*7)*t*t) for x in np.linspace(-1,1,C)])
    g=np.array(g); g=np.concatenate([g[:,::-1],g+[0,-.03,0]],1); t=np.linspace(0,1,R); M.grid(g,A.r['cloth'],0,[('body',1-ss(0,.12,t)),('cape1',ss(0,.12,t)*(1-ss(.28,.42,t))),('cape2',ss(.28,.42,t)*(1-ss(.62,.78,t))),('cape3',ss(.62,.78,t))],flip=True)
    A.paint('cloth',lambda U,V_,P:(mixc(mixc(COR,hexc('#6d1c2c'),ss(.3,.8,fbm(U*4,V_*5,4))*.8+.2*V_),GO,np.clip(band(V_,.90,.925,.002)+band(V_,.95,.96,.002)+ss(.035,.03,np.abs(((U*2)%1)-.5)*0+np.minimum((U*2)%1,1-(U*2)%1)),0,1)),fbm(U*12,V_*4)*5,.85,0*U,np.zeros(U.shape+(3,))),scale=(2.,2.8)); return M,J
# ---------------------------------------------------------------- motion
def rsolve(J,keys,dur,loop,post=None,fps=60,lag={}):
    n=int(round(dur*fps))+1; T=np.arange(n)/fps; tr={}
    for b,(p,h) in J.items():
        k=[(t,d[b]) for t,d in keys if b in d]
        if not k: k=[(0,(0,0,0,0,0,0))]
        if loop and len(k)>1 and k[-1][0]>=dur-1e-6: k=k[:-1]
        v=spline([a for a,_ in k],[tuple(x)+(0,)*(6-min(6,len(x)))+((1,1,1) if len(x)<7 else ()) if len(x)<7 else tuple(x)+(tuple(x[6:7])*2 if len(x)==7 else ()) for _,x in k],(T-lag.get(b,0))%dur if loop else np.clip(T-lag.get(b,0),0,dur),dur if loop else None)
        if post: v=post(b,T,v,dur)
        q=np.array([q2(ypr(r[3:6])) for r in v])
        for i in range(1,n):
            if q[i]@q[i-1]<0: q[i]*=-1
        l=np.array([AB(r[:3]) for r in v]); s=np.array([(r[6],r[7],r[8]) for r in v]); tr[b]=(q,l,s if np.ptp(s)+abs(s-1).max()>1e-3 else None)
    return n,tr
def sq(z): return (1/math.sqrt(z),1/math.sqrt(z),z)   # squash and stretch that keeps the volume
Z=(0,0,0,0,0,0)
def P_(x=0,f=0,u=0,yaw=0,pitch=0,roll=0,s=1.): return (x,f,u,yaw,pitch,roll,*sq(s))
def clips_dingling():
    C={}; H=lambda l,r:dict(hand_L=P_(*l),hand_R=P_(*r))
    C['idle']=([(0,dict(body=P_(0,0,0,0,4,-4,.97),clap=P_(0,0,0,0,0,14),**H((-.0,0,0),(0,0,.05)),foot_L=Z,foot_R=Z)),(.3,dict(body=P_(0,0,.05,0,4,0,1.05))),(.6,dict(body=P_(0,0,0,0,4,4,.97),clap=P_(0,0,0,0,0,-14),**H((0,0,.05),(0,0,0)))),(.9,dict(body=P_(0,0,.05,0,4,0,1.05)))],1.2,True)
    C['walk']=([(0,dict(body=P_(0,0,-.05,0,14,-7,.86),foot_L=P_(0,.12,0),foot_R=P_(0,-.12,0),clap=P_(0,0,0,0,10,18),**H((0,.10,-.04),(0,-.14,-.04)))),(.13,dict(body=P_(0,0,.20,0,8,0,1.10),foot_L=P_(0,-.02,.14,0,18),foot_R=P_(0,.05,.16,0,18))),(.26,dict(body=P_(0,0,-.05,0,14,7,.86),foot_L=P_(0,-.12,0),foot_R=P_(0,.12,0),clap=P_(0,0,0,0,10,-18),**H((0,-.14,-.04),(0,.10,-.04)))),(.39,dict(body=P_(0,0,.20,0,8,0,1.10),foot_L=P_(0,.05,.16,0,18),foot_R=P_(0,-.02,.14,0,18)))],.52,True)
    C['tell']=([(0,dict(body=P_(s=1),**H(Z[:3],Z[:3]),clap=Z)),(.22,dict(body=P_(0,-.18,-.08,0,-26,0,.80),foot_L=P_(0,.06,0),foot_R=P_(0,.06,0),clap=P_(0,0,0,0,30),**H((-.12,-.25,.42),(.12,-.25,.42)))),(.45,dict(body=P_(0,-.22,-.10,6,-30,0,.76),**H((-.10,-.30,.48),(.10,-.30,.48))))],.45,False)
    C['lunge']=([(0,dict(body=P_(0,-.22,-.10,6,-30,0,.76),**H((-.10,-.30,.48),(.10,-.30,.48)),clap=P_(0,0,0,0,30))),(.10,dict(body=P_(0,.20,.10,0,38,0,1.22),foot_L=P_(0,-.25,.18,0,50),foot_R=P_(0,-.18,.12,0,50),clap=P_(0,0,0,0,-40),**H((.14,.42,-.05),(-.14,.42,-.05)))),(.22,dict(body=P_(0,.18,-.02,0,46,0,1.0),**H((.16,.46,-.16),(-.16,.46,-.16)))),(.36,dict(body=P_(0,.05,-.06,0,20,0,.84),foot_L=Z,foot_R=Z)),(.60,dict(body=P_(s=1),**H(Z[:3],Z[:3]),clap=Z))],.60,False)
    C['hit']=([(0,dict(body=P_(0,-.10,.03,0,-34,8,.84),clap=P_(0,0,0,0,50),**H((-.0,.22,.18),(0,.22,.14)),foot_L=P_(0,.10,.05,0,-20),foot_R=P_(0,.06,0))),(.10,dict(body=P_(0,-.12,.02,0,-22,-6,1.08),clap=P_(0,0,0,0,-40))),(.20,dict(body=P_(0,-.05,0,0,10,4,.96),foot_L=Z,clap=P_(0,0,0,0,24))),(.36,dict(body=P_(s=1),**H(Z[:3],Z[:3]),foot_R=Z,clap=Z))],.36,False)
    C['air']=([(0,dict(body=P_(0,0,.05,0,-70,8,1.05),clap=P_(0,0,0,0,40),**H((.0,.20,.36),(0,.10,.40)),foot_L=P_(0,.38,.40,0,-60),foot_R=P_(0,.30,.32,0,-60))),(.25,dict(body=P_(0,0,.05,0,-86,-8,.97),clap=P_(0,0,0,0,-20),**H((.0,.10,.42),(0,.22,.34)),foot_L=P_(0,.32,.34,0,-70),foot_R=P_(0,.40,.42,0,-70)))],.5,True)
    C['dizzy']=([(i*.25,dict(body=P_(0,0,-.03,0,14*math.cos(i*1.571),14*math.sin(i*1.571),.95),clap=P_(0,0,0,0,30*math.sin(i*1.571),30*math.cos(i*1.571)),**H((0,.10,-.18+.03*(i%2)),(0,.10,-.18+.03*(i%2))))) for i in range(4)],1.0,True)
    C['spawn']=([(0,dict(body=(0,0,1.9,0,0,0,.6,.6,1.5),**H((0,0,1.6),(0,0,1.6)),foot_L=P_(0,0,1.5),foot_R=P_(0,0,1.5))),(.20,dict(body=(0,0,-.02,0,0,0,1.0,1.0,1.0),foot_L=Z,foot_R=Z)),(.27,dict(body=P_(0,0,-.16,0,0,0,.62),**H((.12,0,-.10),(-.12,0,-.10)))),(.40,dict(body=P_(0,0,.12,0,0,0,1.18),**H((0,0,.20),(0,0,.20)))),(.54,dict(body=P_(0,0,-.03,0,0,0,.92))),(.70,dict(body=P_(s=1),**H(Z[:3],Z[:3])))],.70,False)
    return C
def clips_chimer():
    def post(b,T,v,dur):
        if b[0]=='t' and b[1:].isdigit(): i=int(b[1:]); a=(i+.5)/8*6.283; w=2*np.pi*max(1,round(dur/1.2))/dur; k=np.sin(T*w-i*.9); amp=8; v=v.copy(); v[:,4]+=amp*k*math.cos(a)+(-v[:,4])*0; v[:,5]+=amp*k*math.sin(a)
        return v
    t=lambda p,r=0:{f't{i}':P_(0,0,0,0,p+(math.cos((i+.5)/8*6.283)*-r),math.sin((i+.5)/8*6.283)*r) for i in range(8)}; C={}
    C['idle']=([(0,dict(body=P_(0,0,0,0,4,-3),eye=P_())),(.6,dict(body=P_(0,0,.12,0,4,0))),(1.2,dict(body=P_(0,0,0,0,4,3))),(1.8,dict(body=P_(0,0,.12,0,4,0)))],2.4,True,post); C['walk']=([(0,dict(body=P_(0,0,0,0,16,-4),**t(26))),(.6,dict(body=P_(0,0,.10,0,16,4)))],1.2,True,post)
    C['cast']=([(0,dict(body=P_(),eye=P_(),**t(0))),(.30,dict(body=P_(0,-.12,.18,0,-20,0,.88),eye=P_(0,.02,0,0,0,0,1.0),**t(0,42))),(.52,dict(body=P_(0,-.16,.22,0,-24,0,.84),**t(0,55))),(.60,dict(body=P_(0,.22,.0,0,26,0,1.16),eye=P_(0,.10,-.02),**t(-20,-10))),(.78,dict(body=P_(0,.10,.0,0,12,0,.97))),(1.05,dict(body=P_(),eye=P_(),**t(0)))],1.05,False,None)
    C['hit']=([(0,dict(body=P_(0,-.12,.02,20,-30,14,.86),**t(-40))),(.12,dict(body=P_(0,-.10,.02,-10,-14,-10,1.06),**t(26))),(.36,dict(body=P_(),**t(0)))],.36,False,None); C['air']=([(0,dict(body=P_(0,0,-.2,0,-60,10),**t(30))),(.25,dict(body=P_(0,0,-.2,0,-74,-10),**t(10)))],.5,True,None)
    C['dizzy']=([(i*.25,dict(body=P_(0,0,-.55,0,16*math.cos(i*1.571),16*math.sin(i*1.571)),**t(10*math.sin(i*1.571)))) for i in range(4)],1.0,True,None); C['spawn']=([(0,dict(body=(0,0,2.2,180,0,0,.2,.2,1.6),**t(0,-6))),(.34,dict(body=(0,0,-.18,360,0,0,1.15,1.15,.8),**t(0,40))),(.52,dict(body=P_(0,0,.10,360,0,0,1.08),**t(0,-6))),(.75,dict(body=P_(0,0,0,360),**t(0)))],.75,False,None); return C
def clips_gong():
    C={}; W=dict(body=P_(0,0,0,0,4,0),head=P_(),shield=P_(),mallet=P_(),foot_L=Z,foot_R=Z); w=lambda **k:{**W,**k}
    C['idle']=([(0,w()),(.8,dict(body=P_(0,0,-.05,0,6,0,.97),head=P_(0,0,-.02,0,4),shield=P_(0,0,-.05),mallet=P_(0,0,-.06,0,4)))],1.6,True)
    C['walk']=([(0,w(body=P_(0,0,-.04,4,6,-6,.96),foot_L=P_(0,.22,0),foot_R=P_(0,-.22,0),shield=P_(0,.04,-.05,4),mallet=P_(0,-.10,-.04,0,8))),(.24,dict(body=P_(0,0,.07,0,4,0,1.03),foot_L=P_(0,0,0),foot_R=P_(0,0,.20,0,16))),(.48,dict(body=P_(0,0,-.04,-4,6,6,.96),foot_L=P_(0,-.22,0),foot_R=P_(0,.22,0),shield=P_(0,-.02,-.05,-4),mallet=P_(0,.12,-.04,0,-4))),(.72,dict(body=P_(0,0,.07,0,4,0,1.03),foot_L=P_(0,0,.20,0,16),foot_R=P_(0,0,0)))],.96,True)
    C['slam']=([(0,w()),(.30,dict(body=P_(0,-.18,.04,-24,-14,0,1.03),head=P_(0,0,0,18,8),shield=P_(.30,.0,-.10,-30),mallet=P_(.10,-.30,1.05,0,-62),foot_L=P_(0,.12,0),foot_R=P_(0,-.18,0))),(.58,dict(body=P_(0,-.24,.06,-28,-18,0,1.05),mallet=P_(.12,-.38,1.12,0,-72))),(.68,dict(body=P_(0,.22,-.12,20,30,0,.88),head=P_(0,0,-.05,-10,-10),shield=P_(.40,-.10,-.10,-40),mallet=P_(.50,1.05,-.42,0,88),foot_R=P_(0,.24,0))),(.72,dict(body=P_(0,.22,-.18,20,34,0,.82),mallet=P_(.50,1.08,-.50,0,94))),(.98,dict(body=P_(0,.18,-.12,18,28,0,.90),mallet=P_(.50,1.05,-.48,0,92))),(1.35,w())],1.35,False)
    C['charge']=([(0,w(body=P_(0,.12,-.08,0,22,-5,.95),shield=P_(-.08,-.12,-.05,0,-6),mallet=P_(0,-.40,-.10,0,-30),foot_L=P_(0,.26,0),foot_R=P_(0,-.26,.05))),(.10,dict(body=P_(0,.12,.05,0,22,0,1.04),foot_L=P_(0,0,0),foot_R=P_(0,0,.18))),(.20,dict(body=P_(0,.12,-.08,0,22,5,.95),foot_L=P_(0,-.26,.05),foot_R=P_(0,.26,0))),(.30,dict(body=P_(0,.12,.05,0,22,0,1.04),foot_L=P_(0,0,.18),foot_R=P_(0,0,0)))],.40,True)
    C['tell']=([(0,w()),(.25,dict(body=P_(0,-.25,-.12,0,-10,0,.90),shield=P_(-.08,.12,.05,0,8),mallet=P_(0,-.45,.10,0,-34),foot_L=P_(0,.14,0),foot_R=P_(0,-.24,0))),(.60,dict(body=P_(0,-.30,-.16,0,-12,0,.86),shield=P_(-.08,.15,.05,0,10)))],.60,False)
    C['block']=([(0,w(body=P_(0,-.10,-.06,0,-4,0,.95),shield=P_(-.06,-.16,.0,0,-12))),(.10,dict(shield=P_(-.06,.08,.02,0,6))),(.30,w())],.30,False)
    C['hit']=([(0,w(body=P_(0,-.08,0,10,-14,6,.95),head=P_(0,0,.04,-14,-16,8),shield=P_(.25,.0,.05,-20,0,8),mallet=P_(-.10,-.10,.1,0,-20))),(.34,w())],.34,False)
    C['dizzy']=([(i*.3,dict(body=P_(0,0,-.10,0,12*math.cos(i*1.571),10*math.sin(i*1.571),.94),head=P_(0,0,-.03,0,10*math.sin(i*1.571),14*math.cos(i*1.571)),shield=P_(.55,.25,-.40,-50,-20,20),mallet=P_(-.05,.10,-.55,0,60),foot_L=P_(.0,.1,0),foot_R=P_(0,-.1,0))) for i in range(4)],1.2,True)
    C['air']=([(0,w(body=P_(0,0,0,0,-40,8),shield=P_(.3,-.1,.3,-30,-30),mallet=P_(-.1,.1,.5,0,-50),foot_L=P_(0,.4,.3,0,-40),foot_R=P_(0,.3,.24,0,-40))),(.3,dict(body=P_(0,0,0,0,-50,-8),foot_L=P_(0,.3,.24,0,-40),foot_R=P_(0,.4,.3,0,-40)))],.6,True)
    C['spawn']=([(0,{k:(0,0,3.2,0,0,0,.7,.7,1.3) for k in W}),(.24,{k:P_() for k in W}),(.32,dict(body=P_(0,0,-.24,0,8,0,.74),head=P_(0,0,-.10),shield=P_(0,-.1,-.16,0,-10),mallet=P_(0,.1,-.2,0,16))),(.52,dict(body=P_(0,0,.06,0,0,0,1.05),head=P_(0,0,.05))),(.85,w())],.85,False); return C
def clips_knight():
    C={}; W=dict(body=P_(),head=P_(0,0,0,0,6),skirt=P_(),arm_L=P_(),arm_R=P_(),hammer=P_(),cape1=P_(0,0,0,0,6),cape2=P_(0,0,0,0,4),cape3=P_(0,0,0,0,2)); w=lambda **k:{**W,**k}
    def post(b,T,v,dur):
        if b[:4]=='cape': i=int(b[4]); k=2*np.pi*max(1,round(dur/1.6))/dur; v=v.copy(); v[:,4]+=(4+3*i)*np.sin(T*k-i*1.1); v[:,5]+=(2+2*i)*np.sin(T*k-i*1.3+1)
        return v
    C['idle']=([(0,w(body=P_(0,0,.10,-3,3),arm_L=P_(0,0,.05,0,0),arm_R=P_(0,0,-.05))),(1.3,dict(body=P_(0,0,-.06,3,5),head=P_(0,0,-.03,-4,9),skirt=P_(0,0,.03,14),arm_L=P_(-.05,.05,-.10,0,4),arm_R=P_(.05,.02,.08,0,-3),hammer=P_(0,0,0,0,5)))],2.6,True,post)
    C['move']=([(0,w(body=P_(0,.1,.10,-4,16,-3),head=P_(0,0,0,0,-4),skirt=P_(0,0,0,0,18),arm_L=P_(0,-.35,.05,0,-14),arm_R=P_(0,-.30,-.05,0,-16),cape1=P_(0,0,0,0,30),cape2=P_(0,0,0,0,16))),(.6,dict(body=P_(0,.1,-.04,4,18,3),arm_L=P_(0,-.25,-.05,0,-8),arm_R=P_(0,-.40,.05,0,-20)))],1.2,True,post)
    C['sweep']=([(0,w()),(.45,dict(body=P_(0,-.15,-.05,-46,-4,-4),head=P_(0,0,0,40,4),arm_R=P_(.70,-.95,.45,-86,-12,0),hammer=P_(0,0,0,0,62),arm_L=P_(.45,.75,.35,-40,10))),(.78,dict(body=P_(0,-.18,-.08,-56,-6,-5),head=P_(0,0,0,48,4),arm_R=P_(.78,-1.1,.50,-98,-12,0),hammer=P_(0,0,0,0,70))),(.92,dict(body=P_(0,.25,-.12,8,10,2),head=P_(0,0,0,-4,2),arm_R=P_(-1.0,1.35,-.35,8,10,0),hammer=P_(0,0,0,0,84),arm_L=P_(-.2,-.2,.2,20,-6))),(1.04,dict(body=P_(0,.25,-.10,62,8,5),head=P_(0,0,0,-46,2),arm_R=P_(-3.4,.55,-.05,96,6,0),hammer=P_(0,0,0,0,76),arm_L=P_(-.5,-.75,.35,40,-14),cape1=P_(0,0,0,30,20))),(1.24,dict(body=P_(0,.2,-.06,72,6,5),head=P_(0,0,0,-54,4),arm_R=P_(-3.55,-.05,.10,122,4,0))),(1.75,w())],1.75,False,post)
    C['slam']=([(0,w()),(.45,dict(body=P_(0,-.35,.50,-12,-18,0),head=P_(0,0,0,8,14),arm_R=P_(1.10,-.10,2.05,10,-70,0),hammer=P_(0,0,0,0,-20),arm_L=P_(-.70,.30,2.0,-10,-60),skirt=P_(0,0,0,0,-16),cape1=P_(0,0,0,0,-4))),(.80,dict(body=P_(0,-.40,.62,-12,-22,0),arm_R=P_(1.10,-.20,2.20,10,-80,0),arm_L=P_(-.70,.2,2.15,-10,-68))),(.93,dict(body=P_(0,.55,-.55,4,36,0),head=P_(0,0,0,0,-18),arm_R=P_(1.35,1.65,-1.10,4,34,0),hammer=P_(0,0,0,0,40),arm_L=P_(-.95,1.5,-.95,-4,40),skirt=P_(0,0,.10,0,26),cape1=P_(0,0,0,0,44),cape2=P_(0,0,0,0,20))),(1.05,dict(body=P_(0,.55,-.62,4,40,0),arm_R=P_(1.35,1.65,-1.20,4,36,0),hammer=P_(0,0,0,0,47))),(1.40,dict(body=P_(0,.55,-.58,4,37,0),arm_R=P_(1.35,1.65,-1.18,4,36,0),hammer=P_(0,0,0,0,47),cape1=P_(0,0,0,0,30)))],1.40,False)
    St=dict(body=P_(0,.55,-.58,4,37,0),head=P_(0,0,0,0,-18),arm_R=P_(1.35,1.65,-1.18,4,36,0),hammer=P_(0,0,0,0,47),arm_L=P_(-.95,1.5,-.95,-4,40),skirt=P_(0,0,.10,0,26),cape1=P_(0,0,0,0,30),cape2=P_(0,0,0,0,10),cape3=P_(0,0,0,0,4))
    C['stuck']=([(0,St),(.18,{**St,**dict(body=P_(0,.40,-.50,8,30,4),head=P_(0,0,0,10,-10,6),arm_L=P_(-.95,1.45,-.90,-4,36))}),(.36,{**St,**dict(body=P_(0,.52,-.58,0,37,-4),head=P_(0,0,0,-10,-20,-6))}),(.54,{**St,**dict(body=P_(0,.38,-.48,2,29,-3))})],.72,True)
    C['recover']=([(0,St),(.35,dict(body=P_(0,-.10,.15,-6,-6,0),arm_R=P_(.4,.4,.6,0,-10),hammer=P_(0,0,0,0,30),arm_L=P_(-.3,.2,.3,0,-6),head=P_(0,0,0,0,10),skirt=P_(0,0,0,0,-8))),(.80,w())],.80,False,post)
    C['toll']=([(0,w()),(.50,dict(body=P_(0,-.2,.35,0,-20,0,1.04),head=P_(0,0,.08,0,-24),arm_L=P_(-1.0,-.35,1.1,-30,-40),arm_R=P_(1.0,-.35,1.1,30,-40),hammer=P_(0,0,0,0,-40),skirt=P_(0,0,0,40))),(.85,dict(body=P_(0,-.25,.45,0,-24,0,1.07),skirt=P_(0,0,0,80))),(.97,dict(body=P_(0,.10,-.25,0,16,0,.86),head=P_(0,0,-.05,0,14),arm_L=P_(-.5,.1,-.2,-10,10),arm_R=P_(.5,.1,-.2,10,10),skirt=P_(0,0,.12,120,0,0,.8))),(1.12,dict(body=P_(0,0,.10,0,-4,0,1.09))),(1.27,dict(body=P_(0,0,-.05,0,3,0,.95))),(1.42,dict(body=P_(0,0,.03,0,0,0,1.03))),(1.9,w(skirt=P_(0,0,0,120)))],1.9,False,post)
    C['spin']=([(0,w()),(.45,dict(body=P_(0,-.1,-.10,-60,0,-6),arm_R=P_(.6,-.9,.3,-90,0),hammer=P_(0,0,0,0,70),arm_L=P_(.4,.7,.2,-60,0))),(.60,dict(body=P_(0,0,-.05,-50,4,0),arm_R=P_(.2,-.2,.1,-20,0),hammer=P_(0,0,0,0,47),arm_L=P_(-.2,.2,.1,-20,0))),(2.2,dict(body=P_(0,0,.0,-40,4,0),hammer=P_(0,0,0,0,47),arm_R=P_(.2,-.2,.1,-20,0),arm_L=P_(-.2,.2,.1,-20,0))),(2.7,w())],2.7,False,post)
    C['stagger']=([(0,w(body=P_(0,-.35,-.20,8,-22,8),head=P_(0,0,0,-20,-26,10),arm_L=P_(-.5,-.2,.4,-20,-40),arm_R=P_(.4,-.2,-.9,20,30),hammer=P_(0,0,0,0,40),skirt=P_(0,0,0,0,20))),(.45,dict(body=P_(0,-.25,-.70,-6,14,-8),head=P_(0,0,0,14,28,-10),arm_L=P_(-.3,.2,-1.5,0,20),arm_R=P_(.3,.2,-1.5,0,20),hammer=P_(0,0,0,0,60),skirt=P_(0,0,.45,0,-10,0,.8))),(1.2,dict(body=P_(0,-.22,-.78,4,18,6),head=P_(0,0,0,-14,32,10))),(1.9,dict(body=P_(0,-.25,-.74,-4,15,-6),head=P_(0,0,0,12,28,-8))),(2.6,dict(body=P_(0,-.22,-.78,4,18,4),head=P_(0,0,0,-10,32,8)))],2.6,False)
    C['spawn']=([(0,{k:P_(0,0,9) if k in('body','arm_L','arm_R') else P_() for k in W}),(.55,{k:P_(0,0,1.5) if k in('body','arm_L','arm_R') else P_() for k in W}),(.72,dict(body=P_(0,0,-.75,0,12,0,.86),head=P_(0,0,-.1,0,24),arm_L=P_(-.3,0,-.9),arm_R=P_(.3,0,-.9),skirt=P_(0,0,.5,0,0,0,.75),cape1=P_(0,0,0,0,40))),(1.0,dict(body=P_(0,0,-.55,0,14,0,.95),head=P_(0,0,-.05,0,26))),(1.55,dict(body=P_(0,-.2,.45,0,-18,0,1.05),head=P_(0,0,.08,0,-26),arm_L=P_(-1.2,-.2,1.0,-40,-30),arm_R=P_(1.2,-.2,1.0,40,-30),skirt=P_(0,0,0,60),hammer=P_(0,0,0,0,-30),cape1=P_(0,0,0,0,4))),(2.05,dict(body=P_(0,-.2,.42,0,-16,0,1.05),skirt=P_(0,0,0,100))),(2.6,w(skirt=P_(0,0,0,120)))],2.6,False)
    C['death']=([(0,w(body=P_(0,-.35,-.10,8,-24,8),head=P_(0,0,0,-20,-30,10),arm_L=P_(-.8,-.2,.8,-20,-50),arm_R=P_(.8,-.2,.8,20,-50),hammer=P_(0,0,0,0,-40))),(.9,dict(body=P_(0,-.2,.10,-8,-14,-8),head=P_(0,0,0,20,-10,-10))),(1.8,dict(body=P_(0,0,-.80,0,20,0,.9),head=P_(0,0,0,0,34),arm_L=P_(-.3,.3,-1.7,0,24),arm_R=P_(.3,.3,-1.7,0,24),hammer=P_(0,0,0,0,70),skirt=P_(0,0,.6,0,0,0,.6))),(3.0,dict(body=P_(0,0,-.90,0,24,0,.88)))],3.0,False); return C
def prefix(M,J,cl,p):
    M.w=[(p+b,o,w) for b,o,w in M.w]; J={p+b:(p+q if q else None,h) for b,(q,h) in J.items()}
    return M,J,{p+k:([(t,{p+b:v for b,v in d.items()}) for t,d in c[0]],c[1],c[2],(lambda f:(lambda b,T,v,dur:f(b[len(p):],T,v,dur)))(c[3]) if len(c)>3 and c[3] else None) for k,c in cl.items()}
if __name__=='__main__':
    import sys; reset(); final='final' in sys.argv; data={}; b=OUT+'/foes'
    for nm,p,mk,cl in (('Dingling','d_',dingling,clips_dingling),('Chimer','c_',chimer,clips_chimer),('Gongward','g_',gongward,clips_gong),('Carillon','k_',knight,clips_knight)): data[nm]=prefix(*mk(),cl(),p)
    if final:
        ao=np.zeros((1024,1024),np.float32)
        for nm,(M,J,_) in data.items(): ob=M.build('ao_'+nm,[bpy.data.materials.new('x')]); ao=np.maximum(ao,bake_ao(ob,1024,40,1.2 if nm=='Carillon' else .5)); bpy.data.objects.remove(ob)
        ao[ao<=.001]=1; ao=np.asarray(Image.fromarray((np.clip(ao*1.1,0,1)*255).astype(np.uint8)).resize((A.S,A.S),Image.BICUBIC),np.float32)/255; A.alb*=(.55+.45*ao)[...,None]; A.save(b,ao=ao,emi=True)
    else: A.save(b,emi=True)
    m=material('foes',b,emi=True); out=[]; pv={}
    for i,(nm,(M,J,cl)) in enumerate(data.items()):
        arm=armature(nm+'Rig',J); ob=M.build(nm,[m],arm); print(nm,'tris',sum(len(p.vertices)-2 for p in ob.data.polygons),'bones',len(J)); C={}
        for k,(keys,dur,loop,post) in cl.items(): n,tr=rsolve(J,keys,dur,loop,post); C[k]=(n,tr)
        actions(arm,C); out+=[arm,ob]; pv[nm]={k:n for k,(n,_) in C.items()}
    export(OUT+'/foes.glb',out); print(pv,os.path.getsize(OUT+'/foes.glb')//1024,'KB'); bpy.ops.wm.save_as_mainfile(filepath=OUT+'/foes.blend')
