# Pose solver: clips are written as a few key poses in "actor space" (right, forward, up) and solved to bones at 60 fps.
from kb import *
from hero import BONES,DA,HN,SH,EL,WR,GRIP,UA,FA
FPS=60; J={k:np.array(v[1],float) for k,v in BONES.items()}; PAR={k:v[0] for k,v in BONES.items()}
B=lambda a: np.array([-a[0],-a[1],a[2]],float)          # actor space -> Blender space
Rx=lambda a:rotm((1,0,0),math.radians(a)); Ry=lambda a:rotm((0,1,0),math.radians(a)); Rz=lambda a:rotm((0,0,1),math.radians(a))
ypr=lambda v:Rz(v[0])@Rx(v[1])@Ry(-v[2])
def basis(a,b): a=norm(a); b=norm(b-a*(a@b)); return np.array([a,b,np.cross(a,b)]).T
def q2(R):
    t=np.trace(R)
    if t>0: s=math.sqrt(t+1)*2; q=(.25*s,(R[2,1]-R[1,2])/s,(R[0,2]-R[2,0])/s,(R[1,0]-R[0,1])/s)
    else:
        i=int(np.argmax(np.diag(R))); j,k=(i+1)%3,(i+2)%3; s=math.sqrt(max(1e-12,1+R[i,i]-R[j,j]-R[k,k]))*2; q=[0]*4; q[0]=(R[k,j]-R[j,k])/s; q[1+i]=.25*s; q[1+j]=(R[j,i]+R[i,j])/s; q[1+k]=(R[k,i]+R[i,k])/s
    return np.array(q)
def m3(q): w,x,y,z=q/np.linalg.norm(q); return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def slerp(a,b,t):
    d=a@b; b=b if d>=0 else -b; d=min(1,abs(d))
    if d>.9995: q=a+(b-a)*t; return q/np.linalg.norm(q)
    o=math.acos(d); return (a*math.sin((1-t)*o)+b*math.sin(t*o))/math.sin(o)
def spline(ts,vs,T,loop=None):
    """Hermite curve with auto-clamped tangents: smooth through the keys, flat at extremes, never overshoots by itself"""
    ts=np.array(ts,float); vs=np.array(vs,float).reshape(len(ts),-1)
    if len(ts)==1: return np.repeat(vs,len(T),0)
    if loop: ts=np.concatenate([ts-loop,ts,ts+loop]); vs=np.vstack([vs]*3)
    d=np.diff(ts)[:,None]; s=np.diff(vs,axis=0)/d; m=np.zeros_like(vs); a,b=s[:-1],s[1:]; w1,w2=2*d[1:]+d[:-1],d[1:]+2*d[:-1]
    with np.errstate(all='ignore'): h=np.where(a*b>0,(w1+w2)/(w1/a+w2/b),0)
    c=(a*d[1:]+b*d[:-1])/(d[1:]+d[:-1]); m[1:-1]=np.where(a*b>0,np.sign(c)*np.minimum(np.abs(c),3*np.minimum(np.abs(a),np.abs(b)))*.65+h*.35,0)
    T=np.clip(T,ts[0],ts[-1]); i=np.clip(np.searchsorted(ts,T,'right')-1,0,len(ts)-2); D=d[i]; u=((T-ts[i])[:,None])/D; u2,u3=u*u,u*u*u
    return (2*u3-3*u2+1)*vs[i]+(u3-2*u2+u)*D*m[i]+(-2*u3+3*u2)*vs[i+1]+(u3-u2)*D*m[i+1]
def qspline(ts,qs,T,loop=None):
    q=[qs[0]]
    for k in qs[1:]: q.append(k if k@q[-1]>=0 else -k)
    if loop and q[0]@q[-1]<0: pass
    o=spline(ts,np.array(q),T,loop); return o/np.linalg.norm(o,axis=1,keepdims=True)
# body channels: default value and how much they run ahead (+) or drag behind (-) in seconds. That offset is what makes the motion overlap.
CH=dict(hip=((0,0,0),.012),hr=((0,0,0),.022),sp=((0,0,0),.008),hd=((0,0,0),.0),RH=((.36,-.02,-.36),0),LH=((-.34,.12,-.30),-.012),RE=((.7,-.45,-.6),0),LE=((-.7,-.45,-.6),0),FR=((.13,-.2,0,-25,0),.01),FL=((-.12,.16,0,12,0),.01),KR=((.25,1,0),0),KL=((-.25,1,0),0),turn=((0,),.01),flip=((0,),.0),lift=((0,0,0),0),fl=((.35,),0),two=((0,),0),LT=((0,0,0),-.02),off=((0,),0))
AUTH_DEF_R=((.45,-.62,-.35),(.3,.3,-.9))
def solve(keys,dur,loop=False,drag=.012,post=None):
    """keys: list of (time, {channel:value}); R/L = (blade direction, edge direction)"""
    n=int(round(dur*FPS))+1; T=np.arange(n)/FPS; P=dur if loop else None; c={}
    for ch,(dv,lead) in CH.items():
        k=[(t,p[ch]) for t,p in keys if ch in p]
        if not k: k=[(0,dv)]
        k=[(t,(v,) if np.isscalar(v) else v) for t,v in k]
        if loop and k[-1][0]>=dur-1e-6 and len(k)>1: k=k[:-1]
        c[ch]=spline([a for a,_ in k],[b for _,b in k],(T+lead)%dur if loop else np.clip(T+lead,0,dur),P)
    REST=basis(V(0,-1,0),DA*[-1,1,1]); RESTL=basis(V(0,-1,0),DA)
    for ch,rest in (('R',REST),('L',RESTL)):
        k=[(t,p[ch]) for t,p in keys if ch in p]
        if not k:
            if ch=='L': c['L']=None; continue
            k=[(0,AUTH_DEF_R)]
        if loop and k[-1][0]>=dur-1e-6 and len(k)>1: k=k[:-1]
        c[ch]=qspline([a for a,_ in k],[q2(basis(B(b[0]),B(b[1]))@rest.T) for _,b in k],(T-drag)%dur if loop else np.clip(T-drag,0,dur),P)
    if post: post(T,c)
    out={b:([],[]) for b in BONES}; tips=[]
    for i in range(n):
        D={};X={}; g=lambda ch:c[ch][i]
        piv=V(0,0,.95)+B(g('hip')); Dr=Rz(g('turn')[0])@Rx(g('flip')[0]); lift=B(g('lift')); D['root']=Dr; X['root']=lift+Rz(0)@(piv-Dr@piv) if abs(g('flip')[0])>.01 else lift+V(0,0,0)
        # solve in the unturned frame, the root bone carries turn and flip
        D['hips']=ypr(g('hr')); X['hips']=J['hips']+B(g('hip')); sp=g('sp'); D['spine']=D['hips']@ypr(sp*.45); D['chest']=D['spine']@ypr(sp*.55)
        for b,p in (('spine','hips'),('chest','spine'),('neck','chest')): X[b]=X[p]+D[p]@(J[b]-J[p])
        hd=ypr(g('hd')); qc=q2(D['chest']); D['neck']=m3(slerp(qc,q2(hd),.45)); X['head']=X['neck']+D['neck']@(J['head']-J['neck']); D['head']=hd
        S0=X['chest']+D['chest']@(V(0,.01,1.335)-J['chest'])
        HR=m3(c['R'][i]); two=g('two')[0]
        for s,nn in ((-1,'R'),(1,'L')):
            mr=V(s,1,1); sh='shoulder_'+nn; tgt=S0+B(g(nn+'H')); Hq=HR if nn=='R' else (m3(c['L'][i]) if c['L'] is not None else None); gl=(GRIP-WR)*mr
            if nn=='L' and two>.001:
                HL=basis(HR@V(0,-1,0),HR@(DA*[-1,1,1]))@basis(V(0,-1,0),DA).T; t2=(X['_gripR']+HR@V(0,.105,0)); tgt=tgt*(1-two)+t2*two; Hq=HL if Hq is None or two>.5 else Hq
            d0=J['upperarm_'+nn]-J[sh]; X[sh]=X['chest']+D['chest']@(J[sh]-J['chest'])
            # collar bone follows the hand
            v=D['chest'].T@(tgt-X[sh]); v0=norm(d0); v=norm(v); e=math.degrees(math.asin(np.clip(v[2],-1,1))); f=math.degrees(math.atan2(-v[1],abs(v[0])+.35)); lft=np.clip((e+20)*.32,-4,24); D[sh]=D['chest']@Rz(s*np.clip(-f*.22 if s>0 else -f*.22,-16,16)*1.0)@Ry(-s*lft)
            Sx=X[sh]+D[sh]@d0; X['upperarm_'+nn]=Sx
            for it in range(2 if Hq is None else 1):
                Hw=Hq if Hq is not None else (D['forearm_'+nn] if it else np.eye(3))
                W=tgt-Hw@gl if (Hq is not None or it) else tgt; dv=W-Sx; L=np.linalg.norm(dv); Lm=(UA+FA)*.9985; 
                if L>Lm: dv*=Lm/L; L=Lm
                L=max(L,.12); u=norm(dv); pole=B(g(nn+'E')); pole=norm(pole-u*(u@pole)); ca=(UA*UA+L*L-FA*FA)/(2*UA*L); ca=np.clip(ca,-1,1); E=Sx+u*UA*ca+pole*UA*math.sqrt(1-ca*ca); W=Sx+u*L
                u1=norm(E-Sx);u2=norm(W-E); hg=norm(np.cross(pole,u)); F0=basis(DA*mr,V(0,-1,0)); h0=F0[:,2]
                # hinge: rest bends towards the front, so hinge = d x front
                D['upperarm_'+nn]=np.array([u1,np.cross(hg,u1),hg]).T@np.array([DA*mr,np.cross(h0,DA*mr),h0]).T.T; D['forearm_'+nn]=np.array([u2,np.cross(hg,u2),hg]).T@np.array([DA*mr,np.cross(h0,DA*mr),h0]).T.T
                if Hq is None:
                    lt=g('LT'); D['hand_'+nn]=D['forearm_'+nn]@Ry(s*lt[0])@rotm(DA*mr,math.radians(lt[1]))@Rz(lt[2]); D['forearm_'+nn]=D['forearm_'+nn]@rotm(DA*mr,math.radians(lt[1]*.5))
            X['forearm_'+nn]=E; X['hand_'+nn]=W
            if Hq is not None:
                D['hand_'+nn]=Hq; r=D['forearm_'+nn].T@Hq; ax=DA*mr; q=q2(r); tw=2*math.atan2(q[1:]@ax,q[0]); tw=(tw+math.pi)%(2*math.pi)-math.pi; tw=np.clip(tw,-2.6,2.6); D['forearm_'+nn]=D['forearm_'+nn]@rotm(ax,tw*.6); D['upperarm_'+nn]=D['upperarm_'+nn]@rotm(ax,tw*.12)
            if nn=='R': X['_gripR']=W+Hq@gl
            f=.96 if nn=='R' or (c['L'] is not None or two>.5) else g('fl')[0]; D['finA_'+nn]=D['hand_'+nn]@Ry(s*(6+66*f)); D['finB_'+nn]=D['finA_'+nn]@Ry(s*(4+88*f)); D['thumb_'+nn]=D['hand_'+nn]@Ry(s*(4+30*f))@Rz(-s*18*f); D['weapon_'+nn]=D['hand_'+nn]
        for s,nn in ((-1,'R'),(1,'L')):
            fk=g('F'+nn); r,f,u,yaw,pit=fk; Fy=Rz(yaw); th,sn,ft,to='thigh_'+nn,'shin_'+nn,'foot_'+nn,'toe_'+nn; X[th]=X['hips']+D['hips']@(J[th]-J['hips']); an=J[ft]; ball=J[to]; base=B((r,f,u)); relb=Fy@V(0,ball[1]-an[1],0); bp=V(base[0],base[1],base[2]+ball[2])+relb
            Fd=Fy@Rx(pit); W=bp+Fd@(an-ball)*1.0 if pit>0 else V(base[0],base[1],base[2]+an[2]); l1=np.linalg.norm(J[sn]-J[th]);l2=np.linalg.norm(an-J[sn]); dv=W-X[th]; L=np.linalg.norm(dv); Lm=(l1+l2)*.9985
            if L>Lm: dv*=Lm/L; L=Lm
            L=max(L,.2); uu=norm(dv); pole=Rz(yaw*.35+g('hr')[0]*.5)@B(g('K'+nn)); pole=norm(pole-uu*(uu@pole)); ca=np.clip((l1*l1+L*L-l2*l2)/(2*l1*L),-1,1); K=X[th]+uu*l1*ca+pole*l1*math.sqrt(1-ca*ca); W=X[th]+uu*L; hg=norm(np.cross(uu,pole))
            for b,a0,a1,p0,p1 in ((th,J[th],J[sn],X[th],K),(sn,J[sn],an,K,W)):
                r0=norm(a1-a0); h0=norm(np.cross(r0,V(0,-1,0))); r1=norm(p1-p0); D[b]=np.array([r1,np.cross(hg,r1),hg]).T@np.array([r0,np.cross(h0,r0),h0])
            X[sn]=K; X[ft]=W; D[ft]=Fd; air=ss(.0,.09,u); D[to]=Fy@Rx(pit*air+(0 if pit>0 else pit)*(1-air)+18*air)
        tips.append((X['root']+D['root']@(X['_gripR']+HR@V(0,-.10,0)),X['root']+D['root']@(X['_gripR']+HR@V(0,-1.0,0))))
        for b in BONES:
            p=PAR[b]
            if b in D: q=q2(D[b] if p in (None,'root') else D[p].T@D[b]); 
            else: continue
            Q=out[b][0]
            if Q and q@Q[-1]<0: q=-q
            Q.append(q)
            if b=='root': out[b][1].append(X['root'])
            if b=='hips': out[b][1].append(X['hips']-J['hips'])
    tr={b:(np.array(q),np.array(l) if len(l) else None) for b,(q,l) in out.items() if len(q)}
    # a final small gaussian makes every curve smooth in velocity
    if loop:
        for b,(q,l) in tr.items(): q[-1]=q[0] if q[0]@q[-1]>0 else -q[0]
    def sm(a,w=(.2,.6,.2)):
        p=np.vstack([a[-2] if loop else a[0],a,a[1] if loop else a[-1]]); o=p[:-2]*w[0]+p[1:-1]*w[1]+p[2:]*w[2]; return o
    for b,(q,l) in tr.items(): q=sm(q); tr[b]=(q/np.linalg.norm(q,axis=1,keepdims=True),None if l is None else sm(l))
    tr['weapon_R']=tr['weapon_L']=None; tr={k:v for k,v in tr.items() if v is not None}
    return n,tr,np.array(tips)
