# Original score and sound effects. The music is written as notes here and played by FluidSynth with the free FluidR3 GM sound font (MIT).
import mido,subprocess,os,re,json,numpy as np,sys
OUT=os.environ.get('KB_OUT','/tmp/kb')+'/audio'; os.makedirs(OUT,exist_ok=True); SF='/usr/share/sounds/sf2/FluidR3_GM.sf2'; HERE=os.path.dirname(os.path.abspath(__file__))
N={k:i for i,k in enumerate(['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'])}; N|={'Db':1,'Eb':3,'Gb':6,'Ab':8,'Bb':10}
def nn(s): m=re.match(r'([A-G][#b]?)(-?\d)',s); return N[m[1]]+12*(int(m[2])+1)
CH={'':(0,4,7),'m':(0,3,7),'dim':(0,3,6),'sus':(0,5,7),'7':(0,4,7,10),'m7':(0,3,7,10),'M7':(0,4,7,11),'aug':(0,4,8)}
def chord(c,lo=48): m=re.match(r'([A-G][#b]?)(.*)',c); r=N[m[1]]; b=lo+((r-lo)%12); return [b+i for i in CH[m[2]]]
class Song:
    def __init__(s,bpm): s.bpm=bpm; s.tr={}; s.rng=np.random.default_rng(3)
    def inst(s,name,prog,ch,vol=100,pan=64,rev=60): s.tr[name]=dict(p=prog,c=ch,v=vol,pan=pan,rev=rev,n=[])
    def note(s,t,b,d,p,v=90,hum=.008): s.tr[t]['n'].append((b+s.rng.normal(0,hum),max(.05,d),int(p),int(np.clip(v+s.rng.normal(0,4),1,127))))
    def mel(s,t,b,txt,v=95,tr=0,leg=.96):
        for q in txt.split(): 
            p,d=q.split(':'); d=float(d)
            if p!='r': s.note(t,b,d*leg,nn(p)+tr,v)
            b+=d
        return b
    def save(s,path):
        m=mido.MidiFile(ticks_per_beat=480)
        for name,t in s.tr.items():
            k=mido.MidiTrack(); m.tracks.append(k); ev=[(0,0,mido.MetaMessage('set_tempo',tempo=int(6e7/s.bpm)))]; c=t['c']
            if c!=9 or t['p']: ev.append((0,1,mido.Message('program_change',program=t['p'],channel=c)))
            for cc,v in ((7,t['v']),(10,t['pan']),(91,t['rev'])): ev.append((0,1,mido.Message('control_change',control=cc,value=v,channel=c)))
            for b,d,p,v in t['n']: b=max(0,b); ev.append((int(b*480),3,mido.Message('note_on',note=p,velocity=v,channel=c))); ev.append((int((b+d)*480),2,mido.Message('note_off',note=p,velocity=0,channel=c)))
            ev.sort(key=lambda e:(e[0],e[1])); q=0
            for a,_,x in ev: x.time=a-q; q=a; k.append(x)
        m.save(path)
def render(song,name,dur,gain=.24,eq='',fade=None):
    song.save(f'{OUT}/{name}.mid'); subprocess.run(['fluidsynth','-ni','-q','-g',str(gain),'-r','44100','-o','synth.polyphony=512','-o','synth.reverb.room-size=0.82','-o','synth.reverb.level=0.55','-o','synth.reverb.width=1.0','-o','synth.reverb.damp=0.25','-o','synth.chorus.active=0','-F',f'{OUT}/{name}.wav',SF,f'{OUT}/{name}.mid'],check=True)
    f=f'atrim=0:{dur},highpass=f=28,equalizer=f=250:t=q:w=1:g=-2,equalizer=f=3500:t=q:w=1:g=1.5,highshelf=f=9000:g=2.5,acompressor=threshold=-22dB:ratio=2.2:attack=14:release=180:makeup=3,loudnorm=I=-15:TP=-1.5:LRA=9'+(f',afade=t=out:st={dur-fade}:d={fade}' if fade else '')+eq
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{OUT}/{name}.wav','-af',f,'-ar','44100','-c:a','libmp3lame','-b:a','128k',f'{HERE}/../audio/{name}.mp3'],check=True); print(name,round(dur,2),'s',os.path.getsize(f'{HERE}/../audio/{name}.mp3')//1024,'KB')
META={}
def orchestra(s):
    s.inst('vln',48,0,104,50,70); s.inst('lead',40,1,88,58,72); s.inst('stac',48,2,96,42,55); s.inst('bass',43,3,112,74,45); s.inst('cel',42,4,100,80,55); s.inst('brass',61,5,92,84,65); s.inst('horn',60,6,98,44,75); s.inst('piano',0,7,104,60,50); s.inst('choir',52,8,92,64,85); s.inst('drum',48,9,108,64,55); s.inst('timp',47,10,112,64,60); s.inst('bell',14,11,84,90,85); s.inst('tpt',56,12,84,76,65); s.inst('harp',46,13,92,34,75); s.inst('flute',73,14,88,40,75); s.inst('trem',44,15,88,52,65)
def kit(s,b,bars,lvl=1,fill=True):
    for i in range(bars):
        o=b+i*4
        for q in (0,1.5,2.5) if i%2==0 else (0,1.5,2,3.5): s.note('drum',o+q,.3,36,104*lvl)
        for q in (1,3): s.note('drum',o+q,.3,38,96*lvl)
        for q in np.arange(0,4,.25):
            if q%1: s.note('drum',o+q,.12,38,(34 if q%.5 else 46)*lvl)
        for q in np.arange(0,4,.5): s.note('drum',o+q,.2,42,(58 if q%1==0 else 44)*lvl)
        if fill and i==bars-1:
            for k in range(8): s.note('drum',o+2+k*.25,.2,38,56+k*8); s.note('timp',o+2+k*.25,.24,45 if k<4 else 38,60+k*7)
def battle():
    s=Song(152); orchestra(s); 
    def bed(b,ch,style,lvl=1.):
        for i,c in enumerate(ch):
            o=b+i*4; q=chord(c,50); r=q[0]; lo=chord(c,36)[0]; lo=lo if lo<46 else lo-12
            if style in('drive','peak'):
                pat=[0,0,12,0,7,0,12,7]; 
                for k in range(8): s.note('bass',o+k*.5,.42,lo+(pat[k] if style=='peak' else (0 if k%4 else 0)+(12 if k in(3,6) else 0)),(100 if k%2==0 else 84)*lvl); s.note('cel',o+k*.5,.40,lo+12+(7 if k in (2,5) else 0),(90 if k%2==0 else 74)*lvl)
                up=[q[0],q[1],q[2],q[0]+12]
                for k in range(16): s.note('stac',o+k*.25,.20,[up[0],up[2],up[1],up[2],up[3],up[2],up[1],up[2]][k%8]+12,(88 if k%4==0 else 62)*lvl)
                for k,w in ((0,1),(1.5,.8),(3,.9)) if style=='drive' else ((0,1),(.75,.7),(1.5,.95),(2.5,.8),(3,.9)):
                    for p in q: s.note('brass',o+k,.34,p,(92*w)*lvl)
                s.note('timp',o,.6,lo+12 if lo+12<50 else lo,100*lvl); s.note('timp',o+2.5,.4,lo+12 if lo+12<50 else lo,78*lvl)
            if style=='flow':
                s.note('bass',o,3.8,lo,84); s.note('cel',o,1.9,lo+12,80); s.note('cel',o+2,1.9,lo+19,74); a=[q[0]-12,q[2]-12,q[0],q[1],q[2],q[1],q[0],q[2]-12]
                for k in range(8): s.note('piano',o+k*.5,.55,a[k]+12,84-6*(k%2)); s.note('harp',o+k*.5,.6,a[(k+2)%8]+24,58)
                for p in q: s.note('trem',o,3.9,p+12,56)
            if style in ('drive','peak'):
                a=[q[0]+12,q[2]+12,q[0]+24,q[1]+24,q[2]+12,q[0]+24,q[1]+12,q[2]+12]
                for k in range(8): s.note('piano',o+k*.5,.4,a[k],(94 if k%4==0 else 76)*lvl)
                s.note('piano',o,1.5,lo,90*lvl); s.note('piano',o,1.5,lo+12,86*lvl)
    b=0  # intro
    for i,c in enumerate(['Dm','Dm','Bb','A']):
        o=i*4; q=chord(c,50); a=[q[0]+12,q[2]+12,q[0]+24,q[1]+24,q[2]+24,q[1]+24,q[0]+24,q[2]+12]; lo=chord(c,36)[0]
        for k in range(8): s.note('piano',o+k*.5,.5,a[k],70+i*8); 
        for k in range(16): s.note('stac',o+k*.25,.2,q[k%3]+12,40+i*13+k)
        s.note('bass',o,3.9,lo if lo<46 else lo-12,80+i*8); s.note('bell',o,3,q[0]+12,92); 
        for k in range(8 if i==3 else 2): s.note('timp',o+(k*.5 if i==3 else k*2),.4,38,64+k*7)
    s.note('drum',12,4,49,70); s.note('drum',16,2,49,118); s.note('drum',16,2,57,100)
    I=16; A=['Dm','Bb','C','F','Gm','Dm','Bb','A']; mA='A4:1.5 D5:.5 E5:.5 F5:1 E5:.5 D5:1.5 F5:.5 Bb5:1 A5:.5 G5:.5 G5:1 E5:.5 C5:1.5 D5:.5 E5:.5 F5:1 A5:1 C6:1.5 Bb5:.5 Bb5:1.5 A5:.5 G5:1 D5:1 A5:1.5 G5:.5 F5:1 A4:1 D5:.5 E5:.5 F5:1 G5:.5 F5:.5 E5:.5 D5:.5 E5:2 C#5:1 E5:1'
    def cycle(b):
        bed(b,A,'drive'); kit(s,b,8); s.mel('vln',b,mA,104); s.mel('lead',b,mA,92); s.mel('tpt',b,mA,66,0)
        b+=32; bed(b,A,'drive',1.02); kit(s,b,8); s.mel('vln',b,mA,108,12); s.mel('vln',b,mA,96); s.mel('tpt',b,mA,92); s.mel('horn',b,'D4:4 F4:4 E4:4 A4:4 G4:4 F4:4 F4:4 E4:4',90); s.note('drum',b,2,49,112)
        b+=32; B_=['Bb','C','Dm','Dm','Bb','C','F','A']; mB='D5:1 F5:1 G5:1.5 A5:.5 G5:2 E5:1 C5:1 A5:3 D5:.5 E5:.5 F5:1.5 E5:.5 D5:2 D5:1 F5:1 G5:1.5 A5:.5 Bb5:1 A5:.5 G5:1.5 E5:1 F5:1 G5:1 A5:1 C6:1 C#6:2 A5:1 E5:1'
        bed(b,B_,'flow'); s.mel('flute',b,mB,96); s.mel('horn',b,mB,92,-12); s.mel('lead',b+16,' '.join(mB.split()[len(mB.split())//2+0:]) if 0 else 'D5:1 F5:1 G5:1.5 A5:.5 Bb5:1 A5:.5 G5:1.5 E5:1 F5:1 G5:1 A5:1 C6:1 C#6:2 A5:1 E5:1',88)
        for i in range(8): s.note('drum',b+i*4,.3,36,78); s.note('drum',b+i*4+2,.3,38,46); [s.note('drum',b+i*4+k*.5,.2,42,40) for k in range(8)]
        for k in range(16): s.note('drum',b+28+k*.25,.2,38,36+k*5); s.note('timp',b+28+k*.25,.24,45,40+k*5)
        s.note('drum',b,3,49,84)
        b+=32; Cc=['Dm','C','Bb','F','Gm','C','Dm','A']; mC='D6:1 A5:.5 F5:.5 A5:1 D6:1 E6:1.5 D6:.5 C6:1 G5:1 D6:1 Bb5:.5 F5:.5 Bb5:1 D6:1 C6:1.5 Bb5:.5 A5:1 F5:1 Bb5:.5 C6:.5 D6:1 Bb5:1 G5:1 E5:.5 G5:.5 C6:1 Bb5:.5 A5:.5 G5:1 A5:1 F5:.5 D5:.5 F5:1 A5:1 C#6:1.5 B5:.5 A5:2'
        bed(b,Cc,'peak',1.04); kit(s,b,8,1.06); s.mel('vln',b,mC,114); s.mel('vln',b,mC,100,-12); s.mel('lead',b,mC,104); s.mel('tpt',b,mC,98,-12); s.note('drum',b,2,49,120); s.note('drum',b+16,2,57,112)
        for i,c in enumerate(Cc): [s.note('choir',b+i*4,3.9,p+12,88) for p in chord(c,50)]; s.note('bell',b+i*4,2,chord(c,62)[0],84)
        return b+32
    e=cycle(I); L=e-I; cycle(e); sp=60/152; ov=8; META['battle']=dict(start=(I+ov)*sp,end=(I+ov+L)*sp); render(s,'battle',(I+ov+L+4)*sp)
def boss():
    s=Song(168); orchestra(s); s.tr['bell']['v']=104; s.inst('organ',19,14,86,64,80); Cc=['Cm','Ab','Fm','G','Cm','Db','Bdim','G']
    def bar(o,c,peak):
        q=chord(c,48); lo=chord(c,36)[0]; lo=lo if lo<44 else lo-12
        for k in range(8): s.note('bass',o+k*.5,.42,lo+(12 if k in (3,7) else 1 if (k==6 and peak) else 0),104 if k%2==0 else 86); s.note('cel',o+k*.5,.4,lo+12,92)
        up=[q[0]+12,q[1]+12,q[2]+12,q[0]+24]
        for k in range(16): s.note('stac',o+k*.25,.19,up[[0,1,2,3,2,1,0,1,2,3,2,1,3,2,1,2][k]],92 if k%4==0 else 64)
        for p in q: s.note('organ',o,3.8,p,80 if peak else 66); s.note('organ',o,3.8,p+12,62)
        s.note('organ',o,3.8,lo,86)
        for k,w in ((0,1),(1.5,.85),(3,.9),(3.5,.8)): [s.note('brass',o+k,.3,p,94*w) for p in q]
        s.note('timp',o,.5,lo+12 if lo+12<50 else lo,112); s.note('timp',o+1.5,.4,lo+12 if lo+12<50 else lo,90); s.note('timp',o+3,.4,lo+12 if lo+12<50 else lo,96)
    I=8
    for i in range(2): o=i*4; s.note('bell',o,4,48,120); s.note('bell',o,4,60,110); s.note('timp',o,1,36,110); [s.note('choir',o,3.9,p,80+20*i) for p in chord('Cm',60)]; [s.note('timp',o+2+k*.25,.24,36,50+k*8) for k in range(8)]; [s.note('trem',o,3.9,p+12,70+20*i) for p in chord('Cm',48)]
    m1='C5:1 Eb5:.5 G5:1.5 F5:.5 Eb5:.5 Ab5:1.5 G5:.5 Eb5:1 C5:1 F5:1 G5:.5 Ab5:1.5 G5:.5 F5:.5 G5:2 B4:1 D5:1 C5:1 Eb5:.5 G5:1.5 C6:1 Db6:1.5 C6:.5 Ab5:1 F5:1 D5:1 F5:1 Ab5:1 B5:1 G5:3 r:1'
    m2='G5:.5 G5:.5 Ab5:1 G5:1 Eb5:1 C6:1.5 Bb5:.5 Ab5:1 Eb5:1 F5:.5 G5:.5 Ab5:1 C6:1 F6:1 D6:1.5 B5:.5 G5:2 Eb6:1.5 D6:.5 C6:1 G5:1 F6:1.5 Eb6:.5 Db6:1 Ab5:1 D6:1 F6:1 Ab6:1 F6:1 G6:3 r:1'
    def cyc(b):
        for i,c in enumerate(Cc): bar(b+i*4,c,0)
        kit(s,b,8,1.05); s.mel('horn',b,m1,108,-12); s.mel('tpt',b,m1,84); s.mel('vln',b,m1,92); s.note('drum',b,2,49,120); b+=32
        for i,c in enumerate(Cc): bar(b+i*4,c,1); [s.note('choir',b+i*4,3.9,p+12,102) for p in chord(c,48)]; s.note('bell',b+i*4,3,chord(c,60)[0],106)
        kit(s,b,8,1.1); s.mel('vln',b,m2,116); s.mel('lead',b,m2,104); s.mel('tpt',b,m2,98,-12); s.note('drum',b,2,49,124); s.note('drum',b+16,2,57,120); b+=32
        for i,c in enumerate(['Fm','Cm','G','Cm','Fm','Cm','Db','G']):
            o=b+i*4; q=chord(c,48); lo=chord(c,36)[0]; lo=lo if lo<44 else lo-12; s.note('bass',o,3.8,lo,92); s.note('organ',o,3.8,lo,80); [s.note('organ',o,3.8,p+12,74) for p in q]; [s.note('choir',o,3.9,p+12,96) for p in q]; [s.note('piano',o+k*.5,.5,[q[0],q[1],q[2],q[0]+12][k%4]+12,84) for k in range(8)]; s.note('timp',o,.6,lo+12 if lo+12<50 else lo,104); [s.note('drum',o+k,.3,36,92) for k in (0,2)]; [s.note('drum',o+k*.25,.12,38,40+(14 if k%4==0 else 0)+i*4) for k in range(16)]
        s.mel('vln',b,'Ab5:2 G5:1 F5:1 Eb5:2 C5:1 G5:1 F5:2 D5:1 B4:1 C5:4 Ab5:2 G5:1 F5:1 G5:2 C6:1 Eb6:1 F6:2 Db6:1 Ab5:1 G5:2 B5:1 D6:1',100); s.mel('horn',b,'Ab4:2 G4:1 F4:1 Eb4:2 C4:1 G4:1 F4:2 D4:1 B3:1 C4:4 Ab4:2 G4:1 F4:1 G4:2 C5:1 Eb5:1 F5:2 Db5:1 Ab4:1 G4:2 B4:1 D5:1',96); return b+32
    e=cyc(I); L=e-I; cyc(e); sp=60/168; ov=8; META['boss']=dict(start=(I+ov)*sp,end=(I+ov+L)*sp); render(s,'boss',(I+ov+L+4)*sp)
def title():
    s=Song(80); orchestra(s); ch=['F','C','Dm','Bb','F','C','Gm','C','Dm','Bb','F','C','Bb','Am','Gm','C']
    m='C5:1.5 F5:.5 G5:.5 A5:1 G5:.5 E5:1.5 G5:.5 C6:1 Bb5:.5 A5:.5 A5:1 F5:.5 D5:1.5 E5:.5 F5:.5 F5:1 D5:1 Bb4:2 C5:1.5 F5:.5 G5:.5 A5:1 C6:.5 E6:1.5 D6:.5 C6:1 G5:1 Bb5:1 A5:.5 G5:1.5 D5:1 G5:3 r:1 A5:1.5 G5:.5 F5:1 D5:1 F5:1.5 E5:.5 D5:1 F5:1 A5:1.5 G5:.5 F5:1 C5:1 G5:3 E5:1 D5:1 F5:1 Bb5:1.5 A5:.5 C6:2 A5:1 E5:1 G5:1.5 F5:.5 D5:1 Bb4:1 C5:3 r:1'
    def cyc(b):
        for i,c in enumerate(ch):
            o=b+i*4; q=chord(c,48); lo=chord(c,36)[0]; lo=lo if lo<46 else lo-12; a=[lo+12,q[2],q[0]+12,q[1]+12,q[2]+12,q[1]+12,q[0]+12,q[2]]
            for k in range(8): s.note('piano',o+k*.5,1.1,a[k],58+(8 if k==0 else 0),.012); 
            if i>=8 or b>1: s.note('bass',o,3.9,lo,64); [s.note('vln',o,4,p+12,50) for p in q]; s.note('cel',o,3.9,q[2]-12,62)
            if i%2==0: s.note('bell',o,4,q[0]+24,46)
        s.mel('piano',b,m,86,0,1.1); s.mel('flute',b+32,' '.join(m.split()[36:]),58) if 0 else None; s.mel('vln',b,m,56,0) if b>1 else None; return b+64
    e=cyc(0); cyc(e); sp=60/80; META['title']=dict(start=4*sp+64*sp*0,end=(4+64)*sp); render(s,'title',(4+64+3)*sp,.45)
def win():
    s=Song(140); orchestra(s); s.mel('tpt',0,'C5:.33 C5:.33 C5:.34 F5:1 A5:.5 G5:.5 F5:.5 C6:2.5',104); s.mel('vln',0,'C5:.33 C5:.33 C5:.34 F5:1 A5:.5 G5:.5 F5:.5 C6:2.5',100); s.mel('horn',0,'A4:1 C5:1 D5:1 E5:.5 F5:2.5',96); [s.note('brass',o,d,p,96) for o,d,c in ((1,.9,'F'),(2,.9,'Bb'),(3,.45,'C'),(3.5,3,'F')) for p in chord(c,53)]; [s.note('timp',o,.5,p,108) for o,p in ((0,36),(.33,36),(.67,36),(1,41),(3,36),(3.5,41))]; [s.note('harp',3.5+k*.09,1.5,p,88) for k,p in enumerate([53,57,60,65,69,72,77,81,84,89])]; s.note('drum',3.5,2,49,112); s.note('bell',3.5,4,77,100); render(s,'win',6.2,.3,fade=1.6)
# ---------------------------------------------------------------- effects
SR=44100; rg=np.random.default_rng(1)
def T_(d): return np.arange(int(d*SR))/SR
def env(t,a,d,p=1.): return np.minimum(1,t/max(a,1e-4))*np.exp(-np.maximum(0,t-a)/d)**p
def bp(x,f0,f1=None,q=1.2):
    """state variable band-pass with a moving centre"""
    n=len(x); f=np.geomspace(f0,f1 or f0,n) if not np.ndim(f0) else f0; g=2*np.sin(np.pi*np.minimum(f,SR/6)/SR); lo=bd=0.; o=np.empty(n); r=1/q
    for i in range(n): lo+=g[i]*bd; hi=x[i]-lo-r*bd; bd+=g[i]*hi; o[i]=bd
    return o
def nz(d): return rg.uniform(-1,1,int(d*SR))
def bell_(f,d,br=1.,par=((.5,.5,1.4),(1,1,1),(1.19,.6,.8),(1.5,.35,.65),(2,.62,.6),(2.74,.3,.42),(3.0,.24,.36),(3.76,.18,.28),(4.07,.16,.24),(5.4,.12,.17),(6.8,.08,.12),(8.2,.06,.09))): t=T_(d); return sum(a*(br if r>2 else 1)*np.sin(2*np.pi*f*r*t+i)*np.exp(-t/(d*.32*k)) for i,(r,a,k) in enumerate(par))*np.minimum(1,t/.0015)
def whoosh(d,f0,f1,f2,q=1.1,pw=1.6): n=int(d*SR); k=int(n*.42); f=np.r_[np.geomspace(f0,f1,k),np.geomspace(f1,f2,n-k)]; t=np.linspace(0,1,n); e=np.sin(np.pi*t**.62)**pw; return bp(nz(d)[:n],f,None,q)*e
def mixs(*a): n=max(len(x)+int(o*SR) for x,o,g in a); y=np.zeros(n); [y.__setitem__(slice(int(o*SR),int(o*SR)+len(x)),y[int(o*SR):int(o*SR)+len(x)]+x*g) for x,o,g in a]; return y
def sine(f0,f1,d,dc,sh=1.): t=T_(d); f=np.geomspace(f0,f1,len(t)); return np.tanh(np.sin(2*np.pi*np.cumsum(f)/SR)*sh)*np.exp(-t/dc)*np.minimum(1,t/.002)
def rev(x,d=.9,g=.3): n=int(d*SR); ir=nz(d)*np.exp(-T_(d)/(d*.28)); ir[:int(.012*SR)]=0; L=len(x)+n; w=np.fft.irfft(np.fft.rfft(x,L)*np.fft.rfft(ir,L),L); y=np.zeros(L); y[:len(x)]=x; return y+w[:len(y)]*g/np.sqrt((ir**2).sum())
def effects():
    S={}; S['swing1']=whoosh(.26,500,2600,700); S['swing2']=whoosh(.25,600,3200,800); S['swing3']=whoosh(.34,380,2300,420); S['swingH']=mixs((whoosh(.46,220,1500,240),0,1),(whoosh(.40,900,3800,900,2),.03,.35))
    clang=lambda f,d:bell_(f,d,1.5)*.5
    for i,f in enumerate((1180,1320,1050)): S[f'hit{i+1}']=mixs((sine(260,62,.16,.045,2.2),0,1.),(bp(nz(.09),3400,1500,.9)*env(T_(.09),.001,.018),0,1.5),(clang(f,.42),.002,.42),(nz(.012)*.8,0,1))
    S['hitH']=rev(mixs((sine(190,38,.42,.13,2.6),0,1.25),(bp(nz(.24),2200,500,.8)*env(T_(.24),.001,.05),0,1.7),(clang(620,1.0),.003,.6),(clang(930,.7),.006,.35)),.8,.22)
    S['bell']=bell_(523.25,1.5,.9)*.6; S['parry']=rev(mixs((bell_(2093,1.0,1.2),0,.5),(bell_(3136,.8,1.2),.012,.32),(bp(nz(.05),6000,3500,1)*env(T_(.05),.0005,.010),0,2),(sine(420,120,.10,.03),0,.6)),1.,.3)
    S['guard']=mixs((bell_(880,.34,1.6),0,.4),(bp(nz(.06),2600,1400,1)*env(T_(.06),.001,.014),0,1.4)); S['jump']=mixs((whoosh(.24,300,1200,900),0,.8),(sine(240,420,.12,.05),0,.25)); S['djump']=mixs((whoosh(.30,500,2400,900),0,.8),(bell_(1046,.5,.4),0,.12)); S['land']=mixs((sine(130,48,.16,.045,1.6),0,.9),(bp(nz(.12),900,300,.8)*env(T_(.12),.002,.03),0,.9))
    for i,(f,g) in enumerate(((1500,.9),(1250,1.),(1700,.85))): S[f'step{i+1}']=mixs((bp(nz(.07),f,f*.5,1.1)*env(T_(.07),.001,.014),0,g),(sine(170,80,.06,.018),0,.5))
    S['roll']=mixs((whoosh(.38,260,900,300,.9),0,1),(bp(nz(.18),500,260,.8)*env(T_(.18),.02,.06),.06,.8)); S['dash']=mixs((whoosh(.42,700,4200,500,1.3,1.2),0,1),(sine(520,110,.3,.10),0,.3))
    S['flare']=rev(mixs((bp(nz(.9),np.geomspace(300,1400,int(.9*SR))*(1+.25*np.sin(T_(.9)*60)),None,.8)*env(T_(.9),.05,.28),0,1.6),(sine(90,40,.5,.2,2),0,1)),.6,.2); S['gale']=mixs(*[(whoosh(.5,300+80*i,1500+300*i,350,1.8),i*.17,.7) for i in range(6)],(sine(70,130,1.1,.6),0,.5)); 
    zap=np.sign(np.sin(2*np.pi*np.cumsum(np.interp(T_(.5),[0,.5],[1800,120])*(1+.6*rg.uniform(-1,1,int(.5*SR))))/SR))*env(T_(.5),.001,.09); S['volt']=rev(mixs((zap,0,.5),(nz(.03),0,1.2),(sine(140,34,.6,.2,3),0,1.3),(bp(nz(.6),1200,200,.7)*env(T_(.6),.002,.16),.01,1.3)),1.0,.25)
    S['heal']=rev(mixs(*[(bell_(f,1.2,.35),i*.07,.30) for i,f in enumerate((523,659,784,1046,1318,1568))]),1.2,.35); S['orb']=mixs((bell_(1568,.35,.3),0,.35),(bell_(2093,.4,.3),.045,.3)); S['lock']=mixs((bell_(1760,.12,.3),0,.4),(bell_(2637,.14,.3),.05,.35)); S['move']=bell_(1318,.10,.2)*.4; S['ok']=mixs((bell_(1046,.3,.3),0,.4),(bell_(1568,.4,.3),.05,.4)); S['no']=mixs((sine(220,200,.12,.06,3),0,.35),(sine(180,165,.14,.07,3),.09,.35))
    S['hurt']=mixs((sine(320,70,.22,.07,2.5),0,1.),(bp(nz(.16),1100,350,.9)*env(T_(.16),.001,.045),0,1.4)); S['prompt']=rev(mixs((bell_(1318,.5,.5),0,.4),(bell_(1975,.6,.5),.06,.4)),.6,.25)
    S['form']=rev(mixs((whoosh(.9,200,3000,1200,1.2,1),0,.8),*[(bell_(f,1.8,.6),.50,.24) for f in (293.7,440,587.3,880,1174.7)],(sine(60,240,.55,.6,1.5),0,.6),(sine(150,36,.7,.25,2.5),.5,1.2),(bp(nz(.7),3000,700,.7)*env(T_(.7),.002,.18),.5,1.)),1.6,.4); S['formend']=rev(mixs((whoosh(.7,2600,900,200,1.2),0,.6),(bell_(587,1,.4),0,.25)),.9,.3)
    S['toll']=rev(mixs((bell_(98,4.0,1.3),0,1.0),(bell_(196,2.6,1.),0,.4),(sine(90,40,.6,.25,2),0,1.),(nz(.02),0,.5)),2.2,.45); S['boom']=rev(mixs((sine(120,28,.8,.26,3),0,1.4),(bp(nz(.7),1600,160,.7)*env(T_(.7),.002,.16),0,1.8)),1.0,.25)
    S['spawn']=rev(mixs((bell_(330,.9,1.),.18,.5),(whoosh(.3,1800,900,300,1.2),0,.6),(sine(140,50,.2,.07,2),.18,.9)),.7,.25)
    sh=sum(np.pad(bell_(f,.4,1.6)*.16,(int(o*SR),int((.4-o)*SR)+400))[:int(.8*SR)] for f,o in zip(rg.uniform(1500,5200,16),rg.uniform(0,.3,16))); S['die']=rev(mixs((bell_(392,1.2,1.1),0,.55),(bp(nz(.25),4200,1200,.8)*env(T_(.25),.001,.06),0,1.3),(sh,.02,1.),(sine(200,50,.25,.08,2),0,.8)),.9,.3); S['cast']=mixs((whoosh(.34,900,4200,1600,1.6),0,.7),(bell_(1396,.5,.4),.05,.22)); S['shot']=mixs((sine(900,260,.24,.09),0,.6),(whoosh(.24,1500,3000,600,1.6),0,.5)); S['tell']=mixs((bell_(740,.35,.9),0,.35),(bell_(784,.35,.9),.10,.35))
    # a lone click at 0.05 s lets the game measure the decoder's delay
    lead=np.zeros(int(.15*SR)); lead[int(.05*SR):int(.05*SR)+40]=.9; off={}; y=[lead]; p=len(lead)
    LV=dict(hit1=.9,hit2=.9,hit3=.9,hitH=1.,swing1=.42,swing2=.42,swing3=.46,swingH=.6,step1=.22,step2=.22,step3=.22,bell=.55,toll=1.,boom=1.,volt=.9,flare=.85,form=.95,parry=.85,land=.45,jump=.35,djump=.4,roll=.5,dash=.55,orb=.35,move=.25,ok=.45,no=.3,lock=.35,heal=.7,prompt=.6)
    for k,x in S.items(): x=np.asarray(x,float); x=x/np.max(np.abs(x))*LV.get(k,.7); f=int(.012*SR); x[-f:]*=np.linspace(1,0,f); off[k]=[round(p/SR,4),round(len(x)/SR,4)]; g=np.zeros(int(.09*SR)); y+=[x,g]; p+=len(x)+len(g)
    y=np.concatenate(y); import wave; w=wave.open(OUT+'/sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y,-1,1)*32000).astype('<i2').tobytes()); w.close(); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',OUT+'/sfx.wav','-c:a','libmp3lame','-b:a','112k',f'{HERE}/../audio/sfx.mp3'],check=True); META['sfx']=off; print('sfx',round(p/SR,1),'s',os.path.getsize(f'{HERE}/../audio/sfx.mp3')//1024,'KB')
if __name__=='__main__': battle(); boss(); title(); win(); effects(); json.dump(META,open(f'{HERE}/../audio/audio.json','w'))
