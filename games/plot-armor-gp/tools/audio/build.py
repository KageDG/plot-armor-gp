"""Komponiert und rendert die komplette Musik und alle Soundeffekte (numpy-Synthesizer)."""
import numpy as np, os, subprocess, json, math
from scipy.signal import lfilter, butter, sosfilt
SR = 44100; OUT = 'public/audio'; os.makedirs(OUT, exist_ok=True); rs = np.random.RandomState(1)
def env(n, a, d, s, r, hold):
    t = np.arange(n)/SR; e = np.minimum(1, t/max(a,1e-4)); e = np.where(t > a, s+(1-s)*np.exp(-(t-a)/max(d,1e-4)), e); return e*np.where(t > hold, np.exp(-(t-hold)/max(r,1e-4)), 1)
def saw(f, n, ph=0, det=0):
    """bandbegrenzte Saegezahnwelle (PolyBLEP)"""
    f = np.broadcast_to(np.asarray(f, float)*(1+det), (n,)); dt = f/SR; p = (ph+np.cumsum(dt)) % 1; y = 2*p-1; a = p < dt; x = p/dt; y = y-np.where(a, 2*x-x*x-1, 0); b = p > 1-dt; x = (p-1)/dt; return y-np.where(b, x*x+2*x+1, 0)
def sq(f, n, w=.5, ph=0): return (saw(f,n,ph)-saw(f,n,(ph+w)%1))*.5
def sine(f, n, ph=0): return np.sin(2*np.pi*(ph+np.cumsum(np.broadcast_to(np.asarray(f,float),(n,)))/SR))
def lp(x, f, o=2): return sosfilt(butter(o, min(f, SR*.45)/(SR/2), output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f/(SR/2), 'high', output='sos'), x)
def bp(x, a, b): return sosfilt(butter(2, [a/(SR/2), b/(SR/2)], 'band', output='sos'), x)
hz = lambda m: 440*2**((m-69)/12)
MAJ, MIN, HAR = [0,2,4,5,7,9,11], [0,2,3,5,7,8,10], [0,2,3,5,7,8,11]
def deg(k, sc, d): d -= 1; return k+12*(d//7)+sc[d%7]
class Mix:
    def __init__(s, sec): s.n = int(sec*SR); s.L = np.zeros(s.n); s.R = np.zeros(s.n); s.wet = np.zeros(s.n); s.duck = np.ones(s.n)
    def add(s, x, t, g=1, pan=0, wet=0):
        i = int(t*SR) % s.n; idx = (np.arange(len(x))+i) % s.n; l, r = math.cos((pan+1)*math.pi/4)*g*1.2, math.sin((pan+1)*math.pi/4)*g*1.2; np.add.at(s.L, idx, x*l); np.add.at(s.R, idx, x*r)
        if wet: np.add.at(s.wet, idx, x*g*wet)
    def out(s, name, tail=.6, rev=1.6, kbps='112k'):
        n = int(rev*SR); ir = rs.randn(2,n)*np.exp(-np.arange(n)/SR*5.2/rev); w = np.fft.rfft(np.tile(s.wet,1)); ch = []
        for i, d in enumerate((s.L, s.R)): W = np.fft.irfft(w*np.fft.rfft(hp(lp(ir[i],6000),250), s.n), s.n)*.02; ch.append(d+W)
        x = np.stack(ch); x = x/np.percentile(np.abs(x),99.7)*.78; x = np.tanh(x*1.15)*.86; x = np.concatenate([x, x[:, :int(tail*SR)]], 1); write(name, x, kbps); return s.n/SR
def write(name, x, kbps='112k'):
    d = (np.clip(x,-1,1).T*32767).astype('<i2').tobytes(); ch = str(x.shape[0]); subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(SR),'-ac',ch,'-i','-','-b:a',kbps,f'{OUT}/{name}.mp3'], input=d, check=True)
# --- Schlagzeug ---
def kick(p=1): n = int(.32*SR); t = np.arange(n)/SR; return np.tanh((sine(46+150*np.exp(-t*34),n)*np.exp(-t*8.5)+.35*rs.randn(n)*np.exp(-t*220))*1.8)*.9*p
def snare(): n = int(.26*SR); t = np.arange(n)/SR; return np.tanh((hp(rs.randn(n),1400)*np.exp(-t*15)*.9+sine(185+80*np.exp(-t*40),n)*np.exp(-t*20)*.9)*1.3)*.62
def clap(): n = int(.22*SR); t = np.arange(n)/SR; e = sum(np.exp(-np.maximum(0,t-d)*70)*(t>=d) for d in (0,.011,.022))+np.exp(-np.maximum(0,t-.03)*20)*(t>.03); return bp(rs.randn(n),900,4200)*e*.6
def hat(o=False): n = int((.2 if o else .055)*SR); t = np.arange(n)/SR; return hp(rs.randn(n),7200)*np.exp(-t*(16 if o else 75))*.36
def crash(): n = int(1.6*SR); t = np.arange(n)/SR; return hp(rs.randn(n),4200)*np.exp(-t*2.9)*.34
def tom(f): n = int(.3*SR); t = np.arange(n)/SR; return sine(f*(1+.7*np.exp(-t*22)),n)*np.exp(-t*10)*.8
def taiko(): n = int(.6*SR); t = np.arange(n)/SR; return np.tanh((sine(62*(1+.5*np.exp(-t*25)),n)*np.exp(-t*6)+lp(rs.randn(n),900)*np.exp(-t*30)*.7)*2)*.8
# --- Instrumente ---
def lead(m, d, kind=0):
    n = int((d+.16)*SR); t = np.arange(n)/SR; f = hz(m)*(1+.0055*np.sin(2*np.pi*5.6*t)*np.clip((t-.13)*6,0,1))*(1-.03*np.exp(-t*55)); 
    if kind == 0: x = sq(f,n,.32)*.6+saw(f,n,.3,.004)*.5; c = 4600
    elif kind == 1: x = saw(f,n,.1,-.006)+saw(f,n,.5,.006)+sq(f*.5,n)*.5; x *= .5; c = 5600
    elif kind == 2: x = np.tanh((saw(f,n)+saw(f,n,.4,.005))*2.4)*.6; c = 3800
    else: x = sine(f,n)*.8+sine(2*f,n)*.22+sine(3*f,n)*.1; c = 5000
    return lp(x,c)*env(n,.008,.3,.72,.07,d*.94)
def pluck(m, d, br=1): n = int(.55*SR); t = np.arange(n)/SR; f = hz(m); x = saw(f,n)*.5+sq(f*1.001,n,.25)*.4; a = lp(x,900); b = lp(x,5200*br); e = np.exp(-t*16); return (a*(1-e)+b*e)*np.exp(-t*7.5)*np.minimum(1,t*900)
def koto(m): n = int(.9*SR); t = np.arange(n)/SR; f = hz(m)*(1+.012*np.exp(-t*30)); return (sine(f,n)+.55*sine(2*f,n)*np.exp(-t*5)+.4*sine(3.01*f,n)*np.exp(-t*9)+.25*sine(5.02*f,n)*np.exp(-t*16)+.2*hp(rs.randn(n),3000)*np.exp(-t*160))*np.exp(-t*4.5)*.5
def bass(m, d, dirt=0): n = int((d+.03)*SR); t = np.arange(n)/SR; f = hz(m); x = saw(f,n)*.7+sq(f*.5,n)*.6; e = np.exp(-t*12); y = lp(x,420)*(1-e*.6)+lp(x,2400)*e; y = np.tanh(y*(1.6+dirt*3))*.75; return y*env(n,.003,.2,.8,.015,d*.86)
def pad(ms, d, c=2600, a=.05): n = int((d+.25)*SR); x = sum(saw(hz(m),n,rs.rand(),dt) for m in ms for dt in (-.009,-.004,0,.005,.01)); return lp(x,c)*env(n,a,.8,.75,.18,d)*.11
def guitar(m, d, mute=False): n = int((d+.06)*SR); t = np.arange(n)/SR; x = sum(saw(hz(q),n,rs.rand(),dt) for q in (m,m+7,m+12) for dt in (-.003,.003)); x = np.tanh(hp(x,120)*2.6); x = bp(x,110,4300); return x*(np.exp(-t*24) if mute else env(n,.003,.9,.75,.04,d*.95))*.5
def ep(ms, d): n = int((d+.4)*SR); t = np.arange(n)/SR; x = sum(sine(hz(m)+0*t,n)+.5*np.sin(2*np.pi*hz(m)*t+1.6*np.exp(-t*4)*np.sin(2*np.pi*hz(m)*t*2.0))+.1*sine(hz(m)*7,n)*np.exp(-t*20) for m in ms); return x*np.exp(-t*1.7)*env(n,.004,1,1,.16,d)*.16*(1+.15*np.sin(2*np.pi*4.6*t))
# --- Melodien (Tonleiterstufe, Laenge in Achteln; 0 = Pause) ---
A1 = [(6,2),(6,1),(5,1),(4,1),(5,1),(6,1),(8,1),(7,3),(5,1),(9,2),(7,2),(7,1),(8,1),(7,1),(5,1),(3,2),(5,2),(6,4),(0,1),(3,1),(5,1),(6,1),(8,2),(8,1),(7,1),(6,1),(7,1),(8,1),(10,1),(9,3),(7,1),(5,2),(9,2),(10,2),(9,1),(8,1),(7,1),(8,1),(9,2),(8,3),(6,1),(6,4)]
B1 = [(10,3),(10,1),(9,1),(8,1),(9,2),(8,3),(6,1),(4,1),(6,1),(8,2),(9,3),(9,1),(8,1),(7,1),(9,2),(8,2),(5,1),(8,1),(10,4),(13,2),(12,1),(10,1),(8,1),(10,1),(12,2),(11,2),(10,1),(8,1),(6,1),(8,1),(11,2),(9,1),(10,1),(11,1),(9,1),(12,2),(11,1),(9,1),(8,6),(0,2)]
A2 = [(8,1),(8,1),(0,1),(8,1),(7,1),(5,1),(8,1),(10,1),(9,1),(8,1),(6,2),(8,1),(6,1),(5,2),(7,1),(7,1),(0,1),(7,1),(8,1),(9,1),(7,2),(5,3),(3,1),(5,1),(7,1),(5,2),(8,1),(8,1),(0,1),(8,1),(7,1),(8,1),(10,1),(12,1),(13,2),(12,1),(10,1),(8,2),(10,2),(11,1),(10,1),(9,1),(7,1),(9,2),(11,2),(9,2),(7,2),(12,4)]
B2 = [(12,3),(10,1),(8,2),(10,2),(13,3),(12,1),(10,2),(8,2),(11,3),(9,1),(7,2),(9,2),(12,2),(11,1),(9,1),(7,2),(5,2),(12,2),(12,1),(10,1),(8,1),(10,1),(12,1),(15,1),(13,3),(12,1),(10,1),(12,1),(13,2),(14,2),(13,1),(11,1),(9,2),(11,1),(14,1),(15,6),(0,2)]
A3 = [(1,2),(0,1),(1,1),(3,1),(2,1),(1,1),(5,1),(6,3),(5,1),(3,2),(1,2),(4,2),(4,1),(3,1),(4,1),(6,1),(8,2),(7,3),(5,1),(2,1),(5,1),(7,2),(8,2),(0,1),(8,1),(7,1),(5,1),(3,1),(5,1),(6,2),(8,2),(10,2),(8,2),(11,2),(10,1),(8,1),(6,1),(8,1),(4,2),(5,2),(7,2),(9,2),(7,2)]
B3 = [(8,4),(10,2),(9,1),(8,1),(6,4),(8,2),(10,2),(11,3),(10,1),(8,2),(6,2),(7,4),(9,4),(12,3),(10,1),(8,2),(10,2),(13,3),(12,1),(10,2),(8,2),(11,1),(13,1),(12,1),(11,1),(10,1),(8,1),(6,1),(4,1),(5,2),(7,2),(9,2),(12,2)]
A4 = [(5,1),(8,1),(10,1),(8,1),(12,2),(10,1),(8,1),(9,1),(7,1),(5,1),(7,1),(12,2),(9,2),(8,1),(10,1),(13,1),(12,1),(10,2),(8,2),(7,2),(5,1),(3,1),(7,4),(6,1),(8,1),(11,1),(10,1),(8,2),(6,2),(8,2),(5,1),(8,1),(10,2),(12,2),(13,1),(12,1),(11,1),(10,1),(11,2),(8,2),(9,2),(7,1),(9,1),(12,4)]
B4 = [(15,3),(14,1),(12,2),(10,2),(14,3),(12,1),(9,2),(7,2),(13,3),(12,1),(10,2),(8,2),(12,2),(10,1),(7,1),(10,4),(11,2),(13,1),(11,1),(15,2),(13,2),(12,2),(10,1),(8,1),(12,4),(11,1),(12,1),(13,1),(15,1),(17,2),(15,2),(16,2),(14,2),(15,4)]
def song(name, bpm, key, sc, pA, pB, mA, mB, kind, style):
    e = 60/bpm/2; bar = e*8; form = ['i','A','A2','B','b'] ; bars = 4+8+8+8+4; m = Mix(bars*bar); t0 = 0; K, S, H, HO, CR, CL, TA = kick(), snare(), hat(), hat(True), crash(), clap(), taiko(); duckT = []
    tri = lambda d, inv=0: [deg(key, sc, d+q) for q in (0,2,4)]
    def comp(m0, prog, full, b0):
        for b, ch in enumerate(prog):
            T = m0+b*bar; root = deg(key-24, sc, ch); root = root+12 if root < 31 else root; tr = tri(ch); tr = [x-12 if x > key+16 else x for x in tr]
            for i in range(8):
                Ti = T+i*e
                if style in ('rock','metal'): m.add(bass(root+(12 if i in (3,6) and style=='rock' else 0), e, .3), Ti, .5)
                elif style == 'euro': m.add(bass(root+(12 if i%2 else 0), e*.9), Ti, .52)
                elif style == 'trance': m.add(bass(root, e*.8), Ti, .5) if i%2 or i==0 else None
                if full and style == 'metal':
                    for q in (0,.5): m.add(guitar(root+12, e*.5, True), Ti+q*e, .32, -.5 if q else .5) if not (i in (0,3,6) and q == 0) else m.add(guitar(root+12, e*1.0), Ti, .36, 0, .1)
            if style == 'pop': [m.add(bass(root+a, e*l), T+i*e, .5) for i,l,a in ((0,3,0),(3,2,12),(6,1,7),(7,1,0))]; [m.add(ep(tr+[tr[0]+(10 if sc is MIN else 14) if ch!=5 else tr[0]+10], e*l), T+i*e, .55, .15, .3) for i,l in ((0,3),(3,3),(6,2))]
            if style == 'rock': m.add(guitar(root+12, bar*.98) if full else guitar(root+12, e*.5, True), T, .26, -.55, .1); m.add(guitar(root+12, bar*.98), T, .22, .55, .1) if full else None
            if style != 'pop' : m.add(pad([x-12 for x in tr[1:]]+tr, bar*.99, 3400 if full else 1700), T, .5 if style!='metal' else .34, 0, .35)
            arp = [0,1,2,3,2,1,2,3]; ar = tr+[tr[0]+12]
            for i in range(16 if style in ('euro','trance') else 8):
                st = e/2 if style in ('euro','trance') else e; x = ar[arp[i%8]]+(12 if style in('euro','trance') else 0)
                if style == 'rock': m.add(koto(x+12), T+i*st, .2, .4*(-1)**i, .4)
                elif style != 'metal': m.add(pluck(x, st), T+i*st, .17 if style != 'pop' else .1, .5*(-1)**i, .45)
    def drums(m0, nb, lv, fill=True):
        for b in range(nb):
            T = m0+b*bar
            if b == 0 and lv: m.add(CR, T, .8, .2, .2)
            for i in range(8):
                Ti = T+i*e; four = style in ('euro','trance')
                if lv == 0: 
                    if style in('rock','metal') and i in (0,3,6): m.add(TA, Ti, .5, 0, .2)
                    m.add(H, Ti, .4, .3); continue
                if four and i%2 == 0: m.add(K, Ti, .95); duckT.append(Ti)
                if not four and i in ((0,3,4) if style=='rock' else (0,5) if style=='pop' else (0,1,3,4,5,7)): m.add(K, Ti, .9)
                if i in (2,6): m.add(S if not four else CL, Ti, .85, 0, .16); m.add(S, Ti, .35) if four else None
                m.add(HO if i%2 and four else H, Ti, .62, .3); m.add(H, Ti+e/2, .3, -.3) if style != 'pop' else m.add(H, Ti+e*.62, .25, -.3)
            if fill and b == nb-1:
                for i in range(8): m.add(tom(220-i*16) if i%2 else S, T+(4+i*.5)*e, .55, -.5+i*.14, .1)
    def mel(m0, line, oct=0, g=.36, harm=False):
        t = m0
        for d, l in line:
            if d:
                k = deg(key+oct, sc, d); m.add(lead(k, l*e, kind), t, g, 0, .4); m.add(lead(k, l*e, kind), t+e*1.5, g*.16, .6, .2)
                if harm: m.add(lead(deg(key+oct, sc, d-2), l*e, kind), t, g*.42, -.35, .3)
            t += l*e
    comp(0, pA[:4], False, 0); drums(0, 4, 0 if style != 'pop' else 1); mel(0, [x for x in mB[:0]]) ; t = 4*bar
    comp(t, pA, True, 0); drums(t, 8, 1); mel(t, mA); t += 8*bar
    comp(t, pA, True, 0); drums(t, 8, 1); mel(t, mA, 12 if kind != 2 else 0, .3, True); t += 8*bar
    comp(t, pB, True, 0); drums(t, 8, 1); mel(t, mB, 0, .38, True); t += 8*bar
    comp(t, pA[4:], True, 0); drums(t, 4, 1)
    for i in range(32): d = [1,3,5,8,5,3,8,10][i%8]; m.add(lead(deg(key,sc,d+(pA[4+i//8]-1 if pA[4+i//8] < 5 else pA[4+i//8]-8)), e*.9, kind), t+i*e, .24, .3*(-1)**i, .5)
    if duckT:
        d = np.ones(m.n); L = int(.2*SR); c = .62+.38*np.linspace(0,1,L)**.8
        for x in duckT: i = int(x*SR); q = min(L, m.n-i); d[i:i+q] = np.minimum(d[i:i+q], c[:q])
        m.L *= .35+.65*d; m.R *= .35+.65*d; m.wet *= d
    return m.out(name)
def sfx():
    S = {}; N = lambda s: int(s*SR); T = lambda n: np.arange(n)/SR
    def chord(ms, d, k=1, st=0): 
        x = np.zeros(N(d+.5+st*len(ms))); 
        for i, m in enumerate(ms): y = lead(m, d, k); a = N(i*st); x[a:a+len(y)] += y[:len(x)-a]
        return x*.4
    n = N(.16); t = T(n); S['klick'] = (sq(900+500*(t>.035),n,.3)*np.exp(-t*26))*.4
    n = N(.3); t = T(n); S['count'] = (sine(660,n)+.4*sq(660,n))*np.exp(-t*9)*.6; n = N(.9); t = T(n); S['los'] = (saw(1320,n)+saw(1320,n,.3,.006)+sine(660,n))*np.exp(-t*3.6)*.35
    n = N(.22); t = T(n); S['orb'] = (sine(1180+900*np.minimum(1,t*16),n)+.3*sine(2360+1800*np.minimum(1,t*16),n))*np.exp(-t*15)*.5
    n = N(.5); t = T(n); S['box'] = sum(sine(f,n)*np.where(t>d,np.exp(-(t-d)*13),0) for f,d in ((880,0),(1175,.05),(1480,.1),(1760,.15)))*.35+hp(rs.randn(n),6000)*np.exp(-t*14)*.12
    n = N(.05); t = T(n); S['tick'] = sq(1500,n,.2)*np.exp(-t*80)*.4; S['item'] = chord([84,88,91,96],.12,0,.045)
    n = N(.9); t = T(n); S['turbo'] = lp(rs.randn(n),5200)*np.exp(-t*3.2)*np.minimum(1,t*50)*.55+saw(90+260*np.exp(-t*4),n)*np.exp(-t*4)*.35
    for i in (1,2,3): n = N(.6); t = T(n); S[f'mini{i}'] = bp(rs.randn(n),700+500*i,5000+1800*i)*np.exp(-t*5)*.55+sum(saw(hz(60+5*i+q)*(1+.6*np.minimum(1,t*5)),n) for q in (0,7))*np.exp(-t*7)*.17
    n = N(.22); t = T(n); S['stufe'] = (sq(1400+300*np.floor(t*30),n,.25))*np.exp(-t*12)*.26
    n = N(.16); t = T(n); S['hop'] = sine(260+900*t*4,n)*np.exp(-t*16)*.5; n = N(.3); t = T(n); S['land'] = (sine(90*(1+np.exp(-t*30)),n)*np.exp(-t*13)+lp(rs.randn(n),1500)*np.exp(-t*24)*.6)*.8
    n = N(.45); t = T(n); S['trick'] = sum(sine(hz(76+q)*(1+.0*t),n)*np.where(t>i*.05,np.exp(-(t-i*.05)*9),0) for i,q in enumerate((0,4,7,12)))*.3+bp(rs.randn(n),2000,7000)*np.exp(-((t-.1)*9)**2)*.3
    n = N(.35); t = T(n); S['wand'] = (lp(rs.randn(n),2200)*np.exp(-t*18)+sine(110,n)*np.exp(-t*20))*.8; n = N(.2); t = T(n); S['rempler'] = (lp(rs.randn(n),1300)*np.exp(-t*28)+sine(160,n)*np.exp(-t*26))*.7
    n = N(1.0); t = T(n); S['treffer'] = np.tanh((lp(rs.randn(n),3500)*np.exp(-t*11)*1.6+sine(75*(1+2*np.exp(-t*20)),n)*np.exp(-t*7)*1.4))*.7+sine(1100*np.exp(-t*2.4)*(1+.09*np.sin(2*np.pi*13*t)),n)*np.exp(-t*3.4)*.28
    n = N(1.5); t = T(n); S['knall'] = np.tanh(lp(rs.randn(n),2600)*np.exp(-t*4.2)*2.6+sine(48*(1+2.4*np.exp(-t*14)),n)*np.exp(-t*4)*1.6)*.85
    n = N(.7); t = T(n); S['schild'] = (sine(520+520*t,n)+sine(784+784*t,n)+.5*sine(1046+1046*t,n))*np.minimum(1,t*12)*np.exp(-t*4)*.3; n = N(.5); t = T(n); S['block'] = (sine(1900,n)+.8*sine(2870,n)+.6*sine(4210,n))*np.exp(-t*9)*.3+hp(rs.randn(n),3000)*np.exp(-t*40)*.4
    n = N(.45); t = T(n); S['wurf'] = bp(rs.randn(n),500,3600)*np.exp(-((t-.1)*8)**2)*.8+sine(420-500*t,n)*np.exp(-t*9)*.25; S['brief'] = chord([88,92,95,100],.1,3,.06); 
    n = N(1.1); t = T(n); S['meteor'] = sine(1500-1150*t,n)*np.minimum(1,t*3)*np.exp(-((t-.5)*1.6)**2)*.32+lp(rs.randn(n),900)*np.minimum(1,t)*.4
    x = np.zeros(N(2.1)); 
    for i,(f,d) in enumerate(((62,.32),(61,.32),(60,.32),(59,.95))): n = N(d); t = T(n); y = lp(saw(hz(f)*(1-.02*(i==3)*t*1.2)*(1+.012*np.sin(2*np.pi*6*t)*(i==3)),n)+sq(hz(f),n)*.4,1500)*env(n,.03,.3,.8,.05,d*.85); a = N(i*.33); x[a:a+n] += y*.55
    S['filler'] = x
    n = N(1.3); t = T(n); S['riese'] = np.tanh((saw(55*(1+1.2*t*.6),n)+saw(55.6*(1+1.2*t*.6),n))*np.minimum(1,t*5)*np.exp(-np.maximum(0,t-.7)*6)*1.4)*.55
    n = N(2.2); t = T(n); S['ulti'] = np.tanh(lp(rs.randn(n),4200)*np.exp(-((t-.42)*3.4)**2)*1.2+taiko()[:1].sum())*0.5; b = N(.5); y = sum(sine(f,n-b)*np.exp(-T(n-b)*k) for f,k in ((110,1.6),(164,1.8),(233,2.2),(311,2.6),(466,3.4)))*.3; S['ulti'][b:] += y+np.tanh(lp(rs.randn(n-b),2500)*np.exp(-T(n-b)*9)*2)*.5; S['ulti'] += np.pad(chord([57,64,69,76],.9,1),(b,0))[:n]*.5 if len(chord([57,64,69,76],.9,1))+b >= n else np.pad(chord([57,64,69,76],.9,1),(b,n-b-len(chord([57,64,69,76],.9,1))))*.5
    n = N(1.3); t = T(n); S['welle'] = np.tanh(sum(saw(hz(q),n,.1*q) for q in (57,61,64,69))*.6)*np.exp(-t*3)*.45*(1+.5*np.sin(2*np.pi*14*t))
    S['stufeauf'] = chord([72,76,79,84,88],.16,0,.07); S['karte'] = chord([79,86],.12,3,.06); S['runde'] = chord([76,81,85],.16,1,.08); S['letzte'] = chord([81,81,81,85,88],.13,1,.1); S['ziel'] = chord([72,76,79,84,79,84,88],.24,1,.13); S['verloren'] = chord([72,71,69,67],.3,3,.2); S['muenze'] = chord([95,100],.12,3,.07); S['ueberholt'] = chord([88,93],.07,0,.05)
    off, x, idx = 0, [], {}
    for k, v in S.items(): v = v/max(1,np.abs(v).max()/.9); g = N(.12); idx[k] = [round(off/SR,4), round(len(v)/SR,4)]; x += [v, np.zeros(g)]; off += len(v)+g
    write('sfx', np.concatenate(x)[None], '96k'); return idx
if __name__ == '__main__':
    IV = [4,5,3,6]; info = {'loops': {}}
    info['loops']['sakura'] = song('sakura', 158, 62, MAJ, IV+IV, [6,4,5,1,6,4,5,1], A1, B1, 1, 'rock')
    info['loops']['neon'] = song('neon', 154, 57, MIN, [1,6,7,5,1,6,7,5], [1,6,7,5,1,6,7,1], A2, B2, 1, 'euro')
    info['loops']['vulkan'] = song('vulkan', 148, 64-12, HAR, [1,6,4,5,1,6,4,5], [1,6,4,5,1,6,4,5], A3, B3, 2, 'metal')
    info['loops']['himmel'] = song('himmel', 164, 60, MAJ, [1,5,6,3,4,1,4,5], [1,5,6,3,4,1,4,5], A4, B4, 0, 'trance')
    info['loops']['menu'] = song('menu', 112, 65, MAJ, IV+IV, [6,4,5,1,6,4,5,1], A1, B1, 3, 'pop')
    info['sfx'] = sfx(); json.dump(info, open('src/client/audio-map.json','w')); [print(f, os.path.getsize(f'{OUT}/{f}')//1024,'KB') for f in sorted(os.listdir(OUT))]; print(info['loops'])
