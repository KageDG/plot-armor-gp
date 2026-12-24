"""Acht eigene Figuren samt Karts – komplett per Skript modelliert."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib import *
import lib
SK = '#ffd9bd'; DARK = '#23232e'; CHROME = M('#e6ebf2', .12, 1); STEEL = M('#8b93a3', .32, .9); RUB = M('#26262e', .85); BLK = M('#2a2a36', .5); GLOW = M('#ff9a3c', .4, 0, 2.2)
HC = (0, 1.24, -.27); HR = (.43, .4, .41)      # Kopf
sin = lambda a: math.sin(math.radians(a)); cos = lambda a: math.cos(math.radians(a))
def pol(az, el, r=1, c=HC, R=HR): return (c[0]+sin(az)*cos(el)*R[0]*r, c[1]+sin(el)*R[1]*r, c[2]+cos(az)*cos(el)*R[2]*r)
def spike(az, el, L, w, mat, bend=(0,0,0), out=.92, th=.55, daz=0, dele=0, n=4):
    a = pol(az, el, out-.12); b = pol(az+daz*.4, el+dele*.4, out+L*.45/.42); c = V(pol(az+daz, el+dele, out+L/.42))+V(bend); return strand([a, b, tuple(c)], w, w*th, mat, up=(sin(az)*cos(el), sin(el), cos(az)*cos(el)), n=n)
def lock(pts, w, mat, th=.5, up=None, n=4, root=.75): return strand([tuple(p) for p in pts], w, w*th, mat, up=up or (0, .2, 1), n=n, root=root)
def cap(mat, y0=-.1, r=1.06, front=.18, back=-.6):
    """Haarkappe: vorne hoch, hinten tief"""
    def f(x, y, z):
        lim = front+(back-front)*max(0,1-(z/HR[2]+1)/2)**.8; k = y/HR[1]
        if k < lim: d = min(1, (lim-k)*3.2); x *= 1-.22*d; z *= 1-.22*d; y *= 1-.2*d
        return [x, y, z]
    ell(HC, tuple(a*r for a in HR), mat, seg=28, rings=18, fn=f)
def headbase(skin=SK, ears=True, jaw=1.0):
    def f(x, y, z):
        if y < 0: k = -y/HR[1]; x *= 1-.2*k*k*jaw; z *= 1-.1*k*k
        return [x, y, z]
    m = M(skin, .6); ell(HC, HR, m, seg=28, rings=18, fn=f)
    if ears:
        for sx in (-1, 1): ell((sx*.42, HC[1]-.05, HC[2]-.02), (.05, .09, .06), m, seg=10, rings=8)
    return lambda n: facepatch(HC, HR, n, fn=f)
def bodybase(top, sleeve, hand, pants, shoe, w=.2, h=1, belly=1, neck=SK):
    sweep([(0,.4,-.25),(0,.58,-.27),(0,.76,-.28),(0,.88,-.27)], lambda t: (w+.02+.04*math.sin(t*3.1)*belly)*(1 if t < .8 else 1-(t-.8)*1.6), lambda t: (.15+.03*math.sin(t*3)*belly)*(1 if t < .8 else 1-(t-.8)*1.5), top, up=(0,0,1), seg=16, n=5)
    cyl((0,.84,-.27),(0,.95,-.27),.075,.07,M(neck,.6),seg=12)
    for sx in (-1, 1):
        sweep([(sx*(w-.01),.83,-.27),(sx*(w+.17),.7,-.12),(sx*(w+.08),.68,.1),(sx*.19,.75,.2)], lambda t: .085-.02*t, lambda t: .085-.02*t, sleeve, seg=10)
        ell((sx*.18,.765,.235),(.07,.075,.07),hand,seg=12,rings=8)
        sweep([(sx*.11,.42,-.2),(sx*.2,.52,.08),(sx*.17,.4,.32)], lambda t: .1-.025*t, lambda t: .1-.025*t, pants, seg=10)
        ell((sx*.17,.36,.42),(.085,.075,.14),shoe,seg=12,rings=8)
# ---------- Kart-Bausteine ----------
def wheel(R, W, rim, hub, spokes=5, tread=True, style='spoke'):
    lathe([(R*.62,-W*.5),(R*.9,-W*.5),(R*.985,-W*.38),(R,-W*.2),(R,W*.2),(R*.985,W*.38),(R*.9,W*.5),(R*.62,W*.5)], RUB, seg=30, axis='x', smooth=30, cap=False)
    if tread:
        for i in range(15):
            a = i/15*360
            for sx in (-1, 1): rbox((sx*W*.24, cos(a+sx*6)*R*1.0, sin(a+sx*6)*R*1.0), (W*.4,.03,.055), RUB, .002, rot=(a+sx*6,0,0), seg=0)
    torus((0,0,0), R*.62, .022, rim, seg=26, rseg=8); lathe([(.001,-W*.26),(R*.63,-W*.3),(R*.63,W*.3),(.001,W*.26)], M('#4a5062',.45,.6), seg=22, axis='x')
    for sx in (-1, 1):
        torus((sx*W*.42,0,0), R*.62, .024, rim, seg=26, rseg=8)
        if style == 'spoke':
            for i in range(spokes): a = i/spokes*360; cyl((sx*W*.36, cos(a)*.05, sin(a)*.05), (sx*W*.42, cos(a)*R*.6, sin(a)*R*.6), .034, .024, rim, seg=8, bev=0)
        elif style == 'star': plate([(y, x) for x, y in star(R*.58,.5)], .05, rim, (sx*W*.4,0,0), plane='yz', bev=.012)
        elif style == 'disc': lathe([(.001,W*.40),(R*.55,W*.37),(R*.58,W*.33)] if sx > 0 else [(R*.58,-W*.33),(R*.55,-W*.37),(.001,-W*.40)], rim, seg=24, axis='x')
        elif style == 'shuriken':
            for i in range(4): a = i*90; plate([(-.05,.03),(.05,.03),(.0,R*.6)], .035, rim, (sx*W*.41,0,0), rot=(a,0,0), plane='yz', bev=.008)
        ell((sx*W*.43,0,0),(.035,.055,.055),hub,seg=12,rings=8)
def chassis(col, acc, engine=True, seatc='#30303c'):
    c = M(col,.32,.1); a = M(acc,.35,.1); s = M(seatc,.7)
    loft([(-.92,.4,.15,.27),(-.5,.46,.12,.27),(.2,.44,.12,.26),(.7,.34,.13,.25),(.98,.26,.15,.23)], M('#383846',.55,.3), seg=16, sub=1)
    # Sitz
    sweep([(0,.33,.02),(0,.32,-.2),(0,.4,-.42),(0,.66,-.52),(0,.92,-.54)], lambda t: .27-.03*t, lambda t: .05, s, up=(0,1,.6), seg=12, n=4)
    for sx in (-1, 1):
        cyl((sx*.3,.26,.78),(sx*.62,.29,.78),.035,.035,STEEL,seg=10); cyl((sx*.3,.3,-.72),(sx*.6,.33,-.72),.045,.045,STEEL,seg=10)
        cyl((sx*.3,.36,.6),(sx*.58,.3,.76),.022,.022,CHROME,seg=8)
    # Lenkrad
    cyl((0,.42,.62),(0,.72,.3),.025,.025,STEEL,seg=8); torus((0,.75,.26),.16,.026,BLK,rot=(-48,0,0),seg=24,rseg=8,axis='y'); ell((0,.745,.265),(.05,.03,.05),a,seg=12,rings=8)
    if engine:
        rbox((0,.42,-.8),(.44,.2,.3),STEEL,.03); 
        for i in range(4): rbox((0,.54+i*.028,-.8),(.36,.014,.26),M('#b9c0cc',.3,.9),.004,seg=1)
def exhaust(x, y, z, L=.38, r=.06, up=.18, glow=True, mat=CHROME, sx=1):
    tube([(x*.6,y-.06,z+.12),(x,y-.04,z),(x*1.04,y+up*.5,z-L*.6),(x*1.06,y+up,z-L)], r*.8, mat, r, seg=12)
    e = V((x*1.06,y+up,z-L)); lathe([(r*.7,.0),(r*1.25,-.01),(r*1.3,.06),(r*1.0,.07)], mat, tuple(e-V((0,0,.03))), rot=(-68,0,0), seg=14)
    if glow: ell(tuple(e+V((0,.005,-.012))),(r*.85,r*.85,.02),GLOW,rot=(-20,0,0),seg=12,rings=6)
def lamp(p, r, col='#fff3c4', e=1.4, rim=CHROME): torus(p, r, r*.2, rim, axis='z', seg=18, rseg=6); ell(p,(r*.95,r*.95,r*.5),M(col,.2,0,e),seg=14,rings=8)
R = {}
def cape(col, col2, w0=.2, w1=.42, L=.95, y=.9, z=-.42, lift=.28, wave=.05):
    """Wehender Umhang hinter dem Fahrer, Aussen- und Innenseite"""
    for k, (c, off) in enumerate(((col, 0), (col2, .022))):
        P = [(0, y+.02, z+.1), (0, y-.05, z-.06-L*.18), (0, y-.02+lift*.35+wave, z-.06-L*.5), (0, y-.1+lift*.8-wave, z-.06-L*.8), (0, y-.02+lift, z-.06-L)]
        sweep([(a, b-off, d+off*.4) for a, b, d in P], lambda t: (w0+(w1-w0)*min(1, t*1.4))*(1+.05*math.sin(t*9)), lambda t: .013, c, up=(0,1,0), seg=12, n=6, sq=5)
def flame(x, y, z, h, w, lean=-.35, mats=None):
    for k, m in enumerate(mats): q = 1-.28*k; strand([(x, y, z), (x+x*.12*q, y+h*.34*q, z+lean*.2*h), (x-x*.05*q, y+h*.66*q, z+lean*.55*h), (x+x*.2*q, y+h*q, z+lean*h)], w*q, w*q*.72, m, up=(1,0,0), n=5, root=.55, seg=8)
def racer(fn): R[fn.__name__] = fn; return fn

# =============== Kenta – Protagonist ===============
@racer
def kenta():
    red, wht, yel = M('#f03a24',.22,.05,col2='#ff5a36'), M('#fff6ea',.3), M('#ffc629',.3)
    chassis('#f03a24','#ffc629')
    loft([(.18,.3,.24,.5),(.4,.33,.2,.54),(.75,.3,.18,.46),(1.05,.22,.17,.36),(1.2,.12,.2,.3)], red, sub=1)
    loft([(.3,.1,.5,.575),(.7,.095,.42,.49),(1.08,.06,.33,.38)], wht, sub=1, seg=12)
    for sx in (-1,1):
        loft([(-.5,.13,.18,.46),(-.2,.17,.16,.5),(.25,.15,.17,.44),(.48,.07,.2,.34)], red, sub=1, seg=14); xf(lib.parts[-1],(sx*.55,0,0))
        plate([(-.42,0),(.3,0),(.12,.09),(-.36,.12)], .03, yel, (sx*.735,.29,0), plane='yz', bev=.008)
        lamp((sx*.2,.4,1.0),.065)
        exhaust(sx*.24,.42,-.86,.34,.065,.2)
        rbox((sx*.42,.78,-.92),(.035,.42,.16),BLK,.012,rot=(-14,0,0)); plate([(-.2,-.1),(.16,-.1),(.2,.16),(-.12,.2)],.035,red,(sx*.66,1.0,-1.0),plane='yz',bev=.012)
    loft([(-.17,.64,-.022,.022),(0,.66,-.03,.035),(.15,.64,-.012,.018)], red, sub=1, seg=14, ex=4); xf(lib.parts[-1],(0,1.02,-.98),rot=(-12,0,0))
    plate(star(.15),.05,yel,(0,.47,1.17),rot=(-24,0,0))
    plate([(-.62,-.02),(.62,-.02),(.62,.02),(-.62,.02)],.2,wht,(0,1.03,-1.0),rot=(-12,0,0),bev=.006)
    # Drehbuch als Heckfluegel-Aufsatz: er KANN nicht verlieren
    rbox((0,1.27,-1.03),(.7,.44,.14),M('#ffffff',.7),.02,rot=(-8,0,0)); rbox((0,1.27,-1.1),(.76,.5,.03),M('#d8231a',.45),.012,rot=(-8,0,0)); rbox((0,1.27,-.955),(.76,.5,.03),M('#d8231a',.45),.012,rot=(-8,0,0))
    txt('SCRIPT',.16,M('#ffe9a0',.4,0,.5),(0,1.36,-1.125),(8,180,0),maxw=.66); txt('KENTA WINS',.11,M('#ffffff',.4,0,.5),(0,1.2,-1.105),(8,180,0),maxw=.62)
    for i in range(5): rbox((-.24+i*.12,1.53,-1.0),(.05,.09,.012),M(['#ffd23e','#5fd8ff','#8dff9a','#ff8fc8','#ffd23e'][i],.6),.003,seg=1)
    cyl((-.6,.45,-.7),(-.66,2.25,-.86),.02,.014,CHROME,seg=8); plate([(0,0),(.62,-.04),(.56,-.17),(.62,-.32),(0,-.36)],.018,M('#ffc629',.6),(-.66,2.24,-.87),rot=(0,180,0),bev=.004); txt('HERO',.17,M('#d8231a',.5),(-.95,2.05,-.885),(0,180,0),maxw=.46); txt('HERO',.17,M('#d8231a',.5),(-.95,2.05,-.855),(0,0,0),maxw=.46)
    # Aura-Flammen und ein Kraftmesser, der laengst aufgegeben hat
    fl = [M('#ff7a1a',.4,0,1.3), M('#ffd23e',.4,0,1.9), M('#fff6c8',.4,0,2.2)]
    for sx in (-1,1):
        for x,z,h,w in ((.5,-1.02,.95,.13),(.7,-.82,.66,.105),(.34,-1.12,.6,.09)): flame(sx*x,.44,z,h,w,-.4,fl)
    G = (.0,.66,-1.16); cyl(G,(0,.67,-1.21),.2,.2,CHROME,seg=28,bev=.015); cyl((0,.67,-1.205),(0,.672,-1.222),.172,.172,M('#fffaf0',.5),seg=28,bev=0)
    for i in range(9): a=-120+i*30; rbox((sin(a)*.14,.672+cos(a)*.14,-1.225),(.016,.05,.008),M('#d8231a' if i<3 else '#30303c',.5),.002,rot=(0,0,-a),seg=0)
    strand([(.02,.65,-1.235),(-.05,.72,-1.24),(-.17,.79,-1.245),(-.24,.9,-1.25)],.024,.012,M('#e8231a',.3,0,.8),up=(0,0,1),n=4); ell((0,.67,-1.235),(.03,.03,.02),BLK,seg=10,rings=6)
    txt('MAX',.085,M('#d8231a',.5),(0,.59,-1.228),(0,180,0),maxw=.17)
    body = join('body')
    bodybase(M('#fff3e4',.7), M('#f03a24',.65), M('#30303c',.6), M('#30406e',.7), M('#f03a24',.5))
    rbox((0,.66,-.13),(.09,.36,.05),M('#ffc629',.5),.015,rot=(4,0,0)); torus((0,.45,-.25),.21,.035,M('#7a4a2a',.6),axis='y',seg=20,rseg=8); plate(star(.06),.03,yel,(0,.46,-.04))
    for sx in (-1,1):
        for i in range(4): torus((sx*(.35-.035*i),.685+.008*i,-.03+.06*i),.068,.017,M('#fff7ea',.9),rot=(0,sx*-24,0),axis='z',seg=12,rseg=5)

    sc = M('#ffb51f',.75,col2='#ffcf4a'); torus((0,.92,-.27),.14,.07,sc,axis='y',seg=20,rseg=10)
    for sx,dz,dy in ((-1,-.62,.1),(1,-.75,-.03)): sweep([(sx*.06,.93,-.38),(sx*.16,1.0+dy,-.6),(sx*.12,.92+dy,-.85),(sx*.24,.98+dy,-.45+dz)], lambda t: .06+.05*t, lambda t: .022, sc, up=(0,1,0), seg=8, n=5)
    drv = join('driver',(0,.42,-.25)); fp = headbase(); h = M('#7a2412',.5,col2='#e0552a'); cap(h, front=.3, back=-.7)
    for az,el,L,w,da,de in [(a,b,c*1.35,d*1.08,e,f) for a,b,c,d,e,f in [(0,72,.34,.15,20,-18),(40,58,.36,.15,14,-6),(-42,56,.38,.15,-14,-4),(85,40,.34,.15,14,6),(-85,42,.34,.15,-14,8),(130,45,.42,.16,8,2),(-130,44,.44,.16,-8,4),(180,62,.46,.17,0,-10),(180,30,.44,.16,6,8),(150,8,.36,.14,8,6),(-150,8,.36,.14,-8,6),(180,-12,.32,.14,0,2),(110,5,.28,.12,10,-6),(-110,5,.28,.12,-10,-6),(155,60,.4,.15,10,0),(-155,62,.42,.15,-10,0)]]: spike(az,el,L,w,h,daz=da,dele=de)
    for az,el,L,w,da,de in [(-50,34,.2,.12,-8,-42),(52,34,.2,.12,8,-42),(4,74,.2,.12,10,-26),(-24,66,.22,.13,-6,-20),(28,66,.22,.13,8,-20)]: spike(az,el,L,w,h if az != 4 else M('#fff2dc',.5),daz=da,dele=de,out=1.02)
    torus((0,HC[1]+.17,HC[2]-.0),.415,.03,M('#30303c',.7),rot=(12,0,0),axis='y',seg=28,rseg=6)
    for sx in (-1,1): torus((sx*.125,HC[1]+.225,HC[2]+.445),.095,.03,yel,rot=(-26,sx*14,0),axis='z',seg=18,rseg=8); ell((sx*.125,HC[1]+.225,HC[2]+.445),(.09,.09,.035),M('#5fd0ff',.08,.4),rot=(-26,sx*14,0),seg=14,rings=8)
    return body, drv, fp, dict(rim=yel, hub=red, spokes=5)

# =============== Mochi – Heldenschuelerin mit nutzloser Kraft ===============
@racer
def mochi():
    pk, cr, mi, gd = M('#ff86c4',.28,col2='#ffa9d8'), M('#fff4f4',.35), M('#86ecd8',.3), M('#ffd45e',.18,.7)
    chassis('#ff86c4','#ffd45e',engine=False,seatc='#c9509a')
    # Macaron-Wagen
    lathe([(.2,.0),(.5,.0),(.62,.05),(.66,.14),(.62,.2),(.5,.22),(.2,.22)], pk, (0,.16,.02), seg=36, smooth=50)
    lathe([(.4,.0),(.6,.0),(.64,.04),(.6,.09),(.4,.09)], cr, (0,.36,.02), seg=36, smooth=50, fn=lambda a,h: 1+.018*math.sin(a*18))
    def ring(c, r, y): 
        for i in range(12):
            a = i/12*360
            if 150 < (a%360) < 210 or True: ell((sin(a)*.6,y,.02+cos(a)*.62),(.1,.075,.1),c,seg=12,rings=8)
    ring(cr,.6,.45)
    loft([(.42,.3,.2,.5),(.7,.3,.18,.46),(.98,.22,.17,.38),(1.12,.1,.2,.3)], pk, sub=1)
    plate(star(.27,.55),.1,gd,(0,.56,.98),rot=(-30,0,0),bev=.03); plate(heart(.09),.05,M('#ff4f9e',.2),(0,.59,1.05),rot=(-30,0,0),bev=.015)
    for sx in (-1,1):
        # Fluegelchen
        for i,(l,a) in enumerate(((.62,48),(.5,30),(.36,12))): sweep([(sx*.42,.6-i*.05,-.62),(sx*(.42+l*.5),.66-i*.06+l*.45*sin(a),-.76),(sx*(.42+l),.6-i*.07+l*sin(a),-.98)], lambda t: .1*(1-t*.5)*(1-max(0,t-.8)*3), lambda t: .03, cr, up=(0,0,1), seg=8)
        lamp((sx*.25,.36,1.02),.06,'#fff0fa',1.2,gd)
        cyl((sx*.24,.42,-.8),(sx*.27,.5,-1.02),.05,.075,gd,seg=14); plate(heart(.075),.03,M('#ff5fb0',.3,0,1.8),(sx*.272,.505,-1.03),rot=(-15,0,0))
        plate(star(.09),.04,mi,(sx*.66,.3,.35),plane='yz',bev=.012)
    # Riesentoaster: ihre Heldenkraft ist lauwarmes Brot
    tm = M('#ffd7e8',.12,.75); rbox((0,.66,-.86),(.86,.5,.4),tm,.12,seg=5); rbox((0,.4,-.86),(.9,.09,.44),M('#4a3a55',.5),.03); rbox((0,.915,-.86),(.66,.03,.26),M('#4a3a55',.5),.01)
    for z in (-.93,-.79): rbox((0,.925,z),(.56,.03,.07),M('#ff8a3c',.4,0,1.9),.01)
    cyl((.44,.74,-.86),(.53,.74,-.86),.018,.018,BLK,seg=8); ell((.55,.74,-.86),(.045,.05,.06),M('#ff4f9e',.3),seg=12,rings=8)
    plate(heart(.12),.05,M('#ff4f9e',.2,0,.5),(0,.7,-1.075),rot=(0,180,0),bev=.015)
    def toast(c, k, rot, m1='#d98c3c', m2='#ffe6b0'):
        o = [(-.5,-.5),(.5,-.5),(.5,.18),(.6,.34),(.52,.52),(.3,.58),(-.3,.58),(-.52,.52),(-.6,.34),(-.5,.18)]
        plate([(a*k,b*k) for a,b in o],k*.2,M(m1,.75),c,rot=rot,bev=k*.05); plate([(a*k*.82,b*k*.82) for a,b in o],k*.23,M(m2,.8),c,rot=rot,bev=k*.03)
    toast((-.15,1.24,-.93),.42,(-6,0,9)); toast((.17,1.14,-.79),.4,(4,0,-7))
    plate(heart(.09),.115,M('#ff7a5a',.6),(-.15,1.24,-.93),rot=(-6,0,9),bev=.006)
    # Heldenausweis: in Bearbeitung
    rbox((0,.2,-1.1),(.86,.27,.05),M('#ff4f9e',.4),.02,rot=(-6,0,0)); txt('HERO LICENSE:',.088,M('#ffffff',.4,0,.6),(0,.255,-1.14),(6,180,0),maxw=.76); txt('PENDING',.125,M('#ffe94a',.4,0,1.0),(0,.155,-1.13),(6,180,0),maxw=.7)
    cyl((-.6,.42,.12),(-.6,.68,.12),.07,.09,M('#fffdf8',.6),seg=16); cyl((-.6,.5,.12),(-.6,.6,.12),.08,.088,M('#8a5a3a',.7),seg=16); cyl((-.6,.68,.12),(-.6,.72,.12),.096,.09,M('#5a3a2a',.5),seg=16)
    # Maskottchen: uebermuedeter Marshmallow
    ell((.6,.6,.1),(.15,.14,.14),M('#fff2fa',.7),seg=16,rings=10); [ell((.6+sx*.06,.62,.225),(.022,.008,.012),M('#3a2030',.4),seg=8,rings=6) for sx in (-1,1)]; [ell((.6+sx*.09,.585,.215),(.025,.016,.01),M('#ff9ac8',.6),seg=8,rings=6) for sx in (-1,1)]; [plate([(0,0),(sx*.16,.09),(sx*.19,.0),(sx*.1,-.05)],.02,cr,(.6+sx*.12,.64,.04),bev=.004) for sx in (-1,1)]; torus((.6,.78,.1),.07,.012,M('#ffd45e',.2,0,1.4),axis='y',seg=16,rseg=5)
    body = join('body')
    bodybase(M('#fff6fa',.6), M('#fff6fa',.6), M('#fff6fa',.6), M('#ffd9bd',.6), M('#ff5fae',.4), w=.165, belly=.6)
    lathe([(.13,.17),(.2,.1),(.34,.0),(.35,.015),(.21,.12),(.14,.18)], M('#ff7ac2',.6), (0,.42,-.25), seg=32, fn=lambda a,h: 1+.07*math.sin(a*10)*(1 if h < .05 else .2)); lathe([(.15,.0),(.31,-.03),(.32,-.015),(.16,.02)], cr, (0,.45,-.25), seg=32, fn=lambda a,h: 1+.09*math.sin(a*12+1))
    for sx in (-1,1): ell((sx*.19,.83,-.27),(.1,.09,.1),pk,seg=14,rings=8); ell((sx*.1,.84,-.1),(.09,.055,.035),M('#ff4f9e',.5),rot=(0,0,sx*18),seg=12,rings=8); sweep([(sx*.03,.82,-.1),(sx*.08,.72,-.08),(sx*.13,.64,-.09)],lambda t:.03+.015*t,lambda t:.012,M('#ff4f9e',.5),up=(0,0,1),seg=6)
    ell((0,.84,-.08),(.04,.04,.03),gd,seg=12,rings=8)
    cape(M('#ff4f9e',.55,col2='#ff86c4'), M('#ffe94a',.6), w0=.17, w1=.33, L=.24, y=.9, z=-.36, lift=.06)
    for sx in (): ell((sx*.17,.66,-.5),(.01,.01,.01),M('#ff7ac2',.6),rot=(0,0,sx*24),seg=14,rings=8); sweep([(sx*.04,.64,-.5),(sx*.14,.5,-.6),(sx*.22,.36,-.66)],lambda t:.045+.02*t,lambda t:.015,M('#ff7ac2',.6),up=(0,0,1),seg=6)
    drv = join('driver',(0,.42,-.25)); fp = headbase(); h = M('#5fdcc6',.42,col2='#a6f5e2'); tip = M('#ff9ed2',.42,col2='#8df0dc'); cap(h, front=.32, back=-.75, r=1.09)
    for i,az in enumerate(range(68,293,16)):
        k = .5+.5*cos((az-180)*.8); lock([pol(az,28,.98),pol(az,-10,1.22),pol(az,-48,1.2+.1*k),pol(az+ (6 if az<180 else -6),-66,1.05+.42*k)], .125, h if i%3 else tip, up=(sin(az),0,cos(az)), th=.42, root=.9)
    for az,da in ((-44,-10),(-24,8),(-4,14),(16,-6),(38,8)): lock([pol(az,62,.96),pol(az+da*.4,36,1.13),pol(az+da,8,1.1)], .115, h, up=(sin(az),.3,cos(az)), th=.38, root=.95)
    for sx in (-1,1): lock([pol(sx*62,40,1.0),pol(sx*66,0,1.17),pol(sx*60,-45,1.12),pol(sx*48,-62,1.12)],.095,tip,up=(sx,0,.4),th=.45,root=.9)
    spike(20,84,.2,.05,h,daz=60,dele=-60); plate(star(.155,.55),.06,gd,pol(-46,40,1.24),rot=(-28,-46,8),bev=.022); plate(star(.07,.55),.04,M('#ff5fae',.2),pol(-66,22,1.27),rot=(-14,-66,20),bev=.012)
    # Heldenmaske, ein Haar fuer den Wecker, Fruehstueck unterwegs
    mk = M('#ff3d8e',.4)
    for sx in (-1,1): torus((sx*.155,HC[1]-.0,HC[2]+.402),.122,.036,mk,rot=(0,sx*16,0),axis='z',seg=26,rseg=6); sweep([pol(sx*36,3,1.045),pol(sx*58,7,1.05),pol(sx*84,12,1.06)],lambda t:.075*(1-t*.75),lambda t:.012,mk,up=(sx,0,.4),seg=6)
    cyl((-.045,HC[1]+.01,HC[2]+.425),(.045,HC[1]+.01,HC[2]+.425),.018,.018,mk,seg=8)
    toast((.05,HC[1]-.235,HC[2]+.45),.17,(62,14,8))
    return body, drv, fp, dict(rim=gd, hub=pk, style='star')

# =============== Einheit B-07 – Endgegner mit zu vielen Formen ===============
@racer
def blech():
    og, wh, gr, bl = M('#ff8a1c',.34,.1), M('#eef1f4',.34,.1), M('#4a5162',.45,.5), M('#2d7dd2',.3,.1)
    chassis('#ff8a1c','#2d7dd2')
    rbox((0,.36,.72),(.62,.3,.62),wh,.06,taper=(.86,.7),shear=-.06); rbox((0,.52,.66),(.4,.08,.42),og,.03,rot=(6,0,0)); rbox((0,.25,1.06),(.86,.17,.2),og,.05); 
    for i in range(6): plate([(-.045,-.06),(.02,-.06),(.055,.06),(-.01,.06)],.02,BLK,(-.32+i*.13,.26,1.165),bev=.004)
    for sx in (-1,1):
        rbox((sx*.57,.36,-.02),(.24,.28,.86),wh,.05,taper=(.8,.92)); rbox((sx*.6,.52,-.02),(.16,.07,.6),og,.025); 
        for i in range(3): rbox((sx*.695,.36,-.24+i*.16),(.02,.13,.07),gr,.008,seg=1)
        rbox((sx*.3,.42,1.02),(.13,.09,.06),M('#7ff7ff',.2,0,1.8),.02)
        # Raketenwerfer
        rbox((sx*.52,.86,-.74),(.26,.24,.42),og,.045,rot=(-8,0,0))
        for a in (-1,1):
            for b in (-1,1): cyl((sx*.52+a*.058,.89+b*.052,-.53),(sx*.52+a*.058,.9+b*.052,-.5),.04,.04,BLK,seg=12,bev=.004); ell((sx*.52+a*.058,.9+b*.052,-.5),(.026,.026,.035),M('#ff3b2e',.3),seg=10,rings=6)
        cyl((sx*.46,.5,-.76),(sx*.5,.8,-.74),.05,.04,gr,seg=10)
        lathe([(.07,0),(.11,.03),(.13,.16),(.1,.17)], gr, (sx*.25,.46,-.96), rot=(-98,0,0), seg=16); ell((sx*.25,.475,-1.1),(.09,.09,.03),M('#59d9ff',.3,0,2.4),seg=14,rings=6)
    rbox((0,.6,-.86),(.5,.26,.26),gr,.04); plate([(-.055,-.1),(.055,-.1),(.055,.1),(-.055,.1)],.02,M('#ffd23e',.4),(0,.62,-1.0))
    rbox((0,.76,-1.0),(.7,.3,.03),M('#23102e',.5),.01); txt('FORM 3',.14,M('#ff5a4a',.4,0,1.3),(0,.82,-1.02),(0,180,0),maxw=.6); txt('OF 37',.115,M('#ffe04a',.4,0,1.1),(0,.69,-1.02),(0,180,0),maxw=.54)
    # Thron aus Stacheln
    vd = M('#4b1d6b',.3,.2,col2='#7a34a8')
    for i in range(7):
        a = -60+i*20; strand([(sin(a)*.3,.95+cos(a)*.1,-.86),(sin(a)*.5,1.02+cos(a)*.42,-.95),(sin(a)*.66,1.05+cos(a)*(.86 if i%2 else .66),-1.02)],.085,.05,vd if i%2 else M('#2a1238',.35,.2),up=(0,0,1),n=5)
    ell((0,1.1,-.93),(.1,.1,.06),M('#ff3b2e',.2,0,2.2),seg=16,rings=8)
    tp = M('#c9b48a',.75)
    for x,y,z,r in ((.52,.86,-.965,28),(-.52,.88,-.965,-20)): rbox((x,y,z),(.24,.055,.012),tp,.003,rot=(0,0,r),seg=1); rbox((x,y,z-.006),(.24,.055,.012),tp,.003,rot=(0,0,r+80),seg=1)
    rbox((.35,.525,.5),(.05,.012,.34),tp,.003,rot=(6,24,0),seg=1); rbox((-.69,.4,.2),(.012,.06,.26),tp,.003,rot=(24,0,0),seg=1)
    body = join('body')
    rbox((0,.66,-.27),(.46,.42,.34),og,.07,taper=(1.1,1)); rbox((0,.7,-.1),(.32,.2,.05),wh,.03); ell((0,.7,-.07),(.06,.06,.03),M('#7ff7ff',.2,0,2),seg=14,rings=8); rbox((0,.46,-.27),(.34,.12,.28),gr,.03); cyl((0,.86,-.27),(0,.98,-.27),.1,.1,gr,seg=14)
    for sx in (-1,1):
        ell((sx*.31,.81,-.27),(.12,.12,.13),wh,seg=16,rings=10); tube([(sx*.34,.8,-.24),(sx*.42,.66,-.05),(sx*.3,.7,.14)],.055,gr,seg=10); 
        rbox((sx*.27,.72,.13),(.14,.14,.2),wh,.035,rot=(-10,sx*-24,0)); ell((sx*.19,.76,.24),(.08,.08,.08),og,seg=12,rings=8); rbox((sx*.17,.44,.02),(.16,.16,.36),wh,.04,rot=(8,0,0)); rbox((sx*.17,.34,.32),(.17,.13,.24),og,.04)
    cape(M('#b3122e',.6,col2='#e0304a'), M('#2a1238',.6), w0=.26, w1=.46, L=.5, y=.92, z=-.4, lift=.2)
    for sx in (-1,1):
        for k in range(3): strand([(sx*(.32+.03*k),.86,-.36+.1*k),(sx*(.44+.03*k),.98,-.38+.1*k),(sx*(.5+.04*k),1.1-.03*k,-.42+.1*k)],.05,.045,M('#f4e9d0',.4),n=4,up=(0,0,1))
    ell((0,.7,-.055),(.085,.085,.03),M('#ff3b2e',.2,0,2.2),seg=16,rings=8)
    drv = join('driver',(0,.42,-.25)); c = HC
    rbox((0,c[1]+.0,c[2]),(.86,.68,.66),og,.15,seg=5); rbox((0,c[1]-.0,c[2]+.29),(.74,.54,.16),wh,.07,seg=4); rbox((0,c[1],c[2]+.355),(.64,.44,.07),M('#12303a',.15,0,.0),.05,seg=4)
    for sx in (-1,1): cyl((sx*.42,c[1],c[2]-.02),(sx*.52,c[1],c[2]-.02),.15,.13,gr,seg=20,bev=.02); cyl((sx*.51,c[1],c[2]-.02),(sx*.545,c[1],c[2]-.02),.09,.08,M('#7ff7ff',.2,0,1.6),seg=16); 
    cyl((.17,c[1]+.33,c[2]-.05),(.23,c[1]+.6,c[2]-.09),.018,.012,CHROME,seg=8); ell((.235,c[1]+.63,c[2]-.095),(.055,.055,.055),M('#ff4b3e',.2,0,2),seg=12,rings=8)
    # Endgegner-Hoerner, eines mit Klebeband, und boese Brauen
    for sx in (-1,1): strand([(sx*.3,c[1]+.26,c[2]+.02),(sx*.5,c[1]+.38,c[2]+.02),(sx*.62,c[1]+.6,c[2]+.04),(sx*.52,c[1]+.82,c[2]+.1)],.11,.105,M('#3a1a52',.3,.1,col2='#f4e9d0'),seg=10,n=6,up=(0,0,1)); rbox((sx*.17,c[1]+.255,c[2]+.4),(.27,.055,.05),M('#4b1d6b',.35),.014,rot=(0,0,sx*20))
    torus((.575,c[1]+.5,c[2]+.03),.1,.022,M('#c9b48a',.75),rot=(0,0,-28),axis='y',seg=16,rseg=6)
    plate([(-.09,0),(.09,0),(.03,.17),(-.03,.17)],.06,M('#ffc93c',.18,.85),(0,c[1]+.33,c[2]+.12),rot=(-24,0,0)); rbox((0,c[1]+.05,c[2]-.35),(.42,.34,.06),gr,.03)
    # Aufziehschluessel
    cyl((0,c[1]+.24,c[2]-.3),(0,c[1]+.24,c[2]-.56),.05,.045,CHROME,seg=12)
    for sx in (-1,1): torus((sx*.17,c[1]+.24,c[2]-.56),.13,.042,M('#ffc93c',.18,.85),axis='z',seg=20,rseg=8)
    ell((0,c[1]+.24,c[2]-.56),(.08,.08,.05),M('#ffc93c',.18,.85),seg=12,rings=8)
    # Preisschild an der Antenne
    tube([(.2,c[1]+.5,c[2]-.08),(.3,c[1]+.44,c[2]-.12)],.008,BLK,seg=5); plate([(-.12,-.07),(.12,-.07),(.12,.07),(-.07,.07),(-.12,.02)],.014,M('#ffffff',.6),(.41,c[1]+.4,c[2]-.13),rot=(0,180,-12),bev=.003); txt('-90%',.085,M('#e8231a',.5,0,.4),(.41,c[1]+.4,c[2]-.145),(0,180,-12)); txt('-90%',.085,M('#e8231a',.5,0,.4),(.41,c[1]+.4,c[2]-.115),(0,0,12))

    for i in range(4): rbox((0,c[1]-.06+i*.075,c[2]-.385),(.3,.03,.02),BLK,.006,seg=1)
    def fp(n): 
        o = facepatch((c[0],c[1],0),(1,1,1),n,ang=30,res=2); me = o.data
        for v in me.vertices: v.co = B((v.co.x*.62, c[1]+(v.co.z-c[1])*.42*1.0, c[2]+.397))
        return o
    return body, drv, fp, dict(rim=wh, hub=og, style='disc')

# =============== Kuro – Ninja ===============
@racer
def kuro():
    pu, dk, tq = M('#5a34d6',.25,.15,col2='#7d55ff'), M('#241f3d',.38,.2), M('#3cf5cc',.3,0,1.9)
    chassis('#241f3d','#3cf5cc')
    loft([(.1,.27,.22,.5),(.4,.34,.16,.5),(.8,.3,.14,.36),(1.15,.16,.15,.25),(1.36,.03,.17,.2)], dk, sub=1, ex=2.4)
    for sx in (-1,1):
        plate([(.1,-.02),(.95,-.12),(1.32,-.1),(.5,.12),(.05,.16)],.05,pu,(sx*.27,.4,.02),rot=(0,sx*-9,sx*-26),plane='yz',bev=.014)
        plate([(-.66,-.1),(.5,-.06),(.12,.17),(-.55,.24)],.13,dk,(sx*.56,.32,0),plane='yz',bev=.04); plate([(-.58,0),(.36,.0),(.3,.022),(-.56,.03)],.02,tq,(sx*.632,.33,0),plane='yz',bev=.003)
        plate([(.55,.0),(.95,-.02),(1.05,.0),(.6,.035)],.02,tq,(sx*.23,.36,.12),rot=(0,sx*-10,0),plane='yz',bev=.003)
        exhaust(sx*.2,.4,-.88,.3,.05,.1,mat=M('#5b5670',.3,.8)); ell((sx*.212,.505,-1.185),(.04,.04,.02),tq,seg=10,rings=6)
    # Faecher-Spoiler
    for i in range(9):
        a = -64+i*16; col = pu if i%2 == 0 else M('#efe6ff',.6); r=.72; plate([(-.02,.08),(.02,.08),(sin(8.4)*r,cos(8.4)*r),(-sin(8.4)*r,cos(8.4)*r)],.022 if i%2 else .034,col,(0,.52,-.95),rot=(-20,0,a),bev=.005)
        cyl(tuple(V((0,.52,-.95))),tuple(V((0,.52,-.95))+V((-sin(a)*.77,cos(a)*.77*cos(20),-cos(a)*.77*sin(20)))),.012,.012,M('#c9a45a',.3,.7),seg=6,bev=0)
    ell((0,.53,-.95),(.07,.07,.05),M('#c9a45a',.3,.7),seg=14,rings=8)
    # Leuchtschild ueber dem Versteck
    for sx in (-1,1): cyl((sx*.3,.5,-.86),(sx*.32,2.02,-.98),.02,.02,M('#5b5670',.3,.8),seg=8)
    rbox((0,2.2,-1.0),(1.06,.36,.09),M('#17132a',.4),.04); torus((0,2.2,-1.0),.0001,.0001,dk); tube([(-.5,2.05,-1.055),(-.5,2.35,-1.055),(.5,2.35,-1.055),(.5,2.05,-1.055),(-.5,2.05,-1.055)],.014,tq,n=1,seg=6); tube([(-.5,2.05,-.945),(-.5,2.35,-.945),(.5,2.35,-.945),(.5,2.05,-.945),(-.5,2.05,-.945)],.014,tq,n=1,seg=6)
    for z,r in ((-1.06,180),(-.94,0)): txt('NOT A NINJA',.17,M('#ff5fd0',.3,0,2.0),(0,2.2,z),(0,r,0),maxw=.86)
    for z in (-1.0,): plate([(-.11,.0),(-.11,-.13),(-.2,-.13),(0,-.32),(.2,-.13),(.11,-.13),(.11,.0)],.05,M('#ffe04a',.3,0,1.8),(0,2.02,z),bev=.008)
    # Pappkamerad als Doppelgaenger und die streng geheime Riesenrolle
    cb = M('#c99a5e',.85); q = (.62,.92,-.72)
    plate([(-.17,-.42),(.17,-.42),(.2,-.02),(.13,.02),(.23,.12),(.25,.3),(.24,.5),(.12,.4),(-.12,.4),(-.24,.5),(-.25,.3),(-.23,.12),(-.13,.02),(-.2,-.02)],.035,cb,q,rot=(0,12,-4),bev=.004)
    for dz,ry in ((.024,0),(-.024,180)):
        plate([(-.2,.13),(.2,.13),(.21,.32),(-.21,.32)],.006,M('#6a45f0',.7),(q[0],q[1],q[2]+dz),rot=(0,12,-4),bev=0)
        for sx in (-1,1): ell((q[0]+sx*.085,q[1]+.23,q[2]+dz*1.35),(.035,.045,.008),M('#ffffff',.6),seg=12,rings=6); ell((q[0]+sx*.08,q[1]+.225,q[2]+dz*1.6),(.014,.024,.008),M('#17132a',.6),seg=8,rings=6)
    txt('INTERN',.1,M('#17132a',.6),(q[0],q[1]-.17,q[2]-.034),(0,192,4),maxw=.3)
    cyl((-.42,.7,-1.02),(.3,.76,-1.02),.125,.125,M('#fff1d0',.75),seg=22,bev=.012)
    for a,b in ((-.52,-.42),(.3,.4)): cyl((a,.69+(a+.5)*.083,-1.02),(b,.69+(b+.5)*.083,-1.02),.055,.055,M('#c9a45a',.3,.7),seg=14)
    rbox((-.06,.73,-1.02),(.1,.265,.265),M('#d8231a',.6),.03,rot=(0,0,5))
    body = join('body')
    bodybase(M('#2b2547',.75), M('#2b2547',.75), M('#5a34d6',.6), M('#2b2547',.75), M('#1c1830',.6), w=.17, belly=.7, neck='#2b2547')
    for sx in (-1,1): sweep([(sx*.17,.88,-.16),(0,.72,-.09),(sx*-.12,.55,-.1)],lambda t:.035,lambda t:.018,M('#7d55ff',.6),up=(0,0,1),seg=6); torus((sx*.3,.69,.06),.075,.02,M('#c9a45a',.3,.7),rot=(0,sx*60,90),seg=14,rseg=6)
    torus((0,.46,-.25),.19,.035,M('#7d55ff',.6),axis='y',seg=20,rseg=8); sc = M('#39e6c0',.7,col2='#7dffe2'); torus((0,.93,-.27),.15,.065,sc,axis='y',seg=20,rseg=10)
    for sx,l in ((-1,.0),(1,.12)): sweep([(sx*.08,.95,-.38),(sx*.22,1.08,-.62),(sx*.2,1.0,-.88),(sx*.36,1.12,-1.15-l)],lambda t:.055+.035*t,lambda t:.018,sc,up=(0,1,0),seg=8,n=5)
    cyl((-.2,1.02,-.5),(.22,.44,-.46),.03,.03,dk,seg=10); cyl((-.2,1.02,-.5),(-.3,1.16,-.51),.026,.026,M('#c9a45a',.4,.5),seg=10); torus((-.2,1.02,-.5),.05,.014,CHROME,rot=(0,0,54),axis='y',seg=14,rseg=6)
    drv = join('driver',(0,.42,-.25)); fp = headbase(ears=False); hood = M('#4a2bb8',.7,col2='#6a45f0')
    def f(x,y,z):
        k = y/HR[1]; 
        if z > 0 and abs(x) < .36 and -.62 < k < .42: s = min(1,(.36-abs(x))*7)*min(1,(z/HR[2])*3); x *= 1-.2*s; z *= 1-.24*s; y *= 1-.1*s
        return [x,y,z]
    ell(HC,tuple(a*1.13 for a in HR),hood,seg=40,rings=26,fn=f)
    # Maske ueber Mund
    def fm(x,y,z):
        k = y/HR[1]
        if k > -.2 or z < 0: x *= .8; y = min(y,-.2*HR[1]) ; z *= .8
        return [x,y,z]
    ell(HC,tuple(a*1.055 for a in HR),M('#2b2547',.7),seg=28,rings=22,fn=fm)
    for sx in (-1,1):
        cyl(pol(sx*40,56,1.0),pol(sx*42,60,1.62),.15,.012,hood,seg=14,bev=0); cyl(tuple(V(pol(sx*38,55,1.06))+V((0,0,.06))),tuple(V(pol(sx*41,59,1.45))+V((0,0,.035))),.09,.008,M('#ff9ed2',.7),seg=10,bev=0)
    for az in (-24,2,24): lock([pol(az,40,.95),pol(az+4,24,1.08),pol(az+(8 if az>=0 else -8),4,1.05)],.075,M('#efe6ff',.5),up=(sin(az),.2,cos(az)),th=.4)
    rbox((0,HC[1]+.23,HC[2]+.4),(.3,.12,.04),STEEL,.02,rot=(-30,0,0)); plate(star(.05,.35,4),.03,tq,(0,HC[1]+.235,HC[2]+.425),rot=(-30,0,0),bev=.006)
    spike(180,20,.3,.1,M('#efe6ff',.5),dele=-30)
    # Tarnung: zwei Zweige
    for sx in (-1,1):
        q = V(pol(sx*66,58,1.1)); tube([tuple(q),tuple(q+V((sx*.12,.2,-.02))),tuple(q+V((sx*.16,.4,.02)))],.016,M('#6b4a2e',.8),seg=6)
        for i in range(6): e = q+V((sx*(.05+.022*i),.09+.058*i,0)); a = i*137; strand([tuple(e),tuple(e+V((sin(a)*.09,.05,cos(a)*.09))),tuple(e+V((sin(a)*.19,.03,cos(a)*.19)))],.055,.012,M('#58b04a',.6),n=3,seg=5)
    return body, drv, fp, dict(rim=M('#c8c2e8',.2,.8), hub=tq, style='shuriken')

# =============== Tora – Schatzpirat mit LKW ===============
@racer
def tora():
    bl, wh, ch, og = M('#1f6bff',.2,.1,col2='#3d8bff'), M('#f7f7f5',.3), CHROME, M('#ff8f1f',.35)
    chassis('#1f6bff','#ff8f1f',engine=False)
    rbox((0,.42,.86),(.92,.42,.42),bl,.09,taper=(.94,.8),shear=-.05,seg=4); rbox((0,.66,.7),(.84,.1,.3),wh,.04); rbox((0,.2,1.08),(1.06,.16,.16),ch,.05)
    for i in range(5): rbox((0,.34+i*.052,1.085-i*.008),(.44,.026,.03),ch,.008,seg=1)
    rbox((0,.44,1.05),(.5,.3,.03),M('#20232e',.4),.02)
    for sx in (-1,1):
        rbox((sx*.36,.4,1.07),(.17,.15,.05),ch,.03); ell((sx*.36,.4,1.09),(.065,.055,.03),M('#fff6d0',.2,0,1.6),seg=14,rings=8); ell((sx*.36,.29,1.1),(.05,.028,.02),M('#ff9a1f',.3,0,1.4),seg=10,rings=6)
        cyl((sx*.5,.3,-.2),(sx*.5,1.42,-.24),.05,.05,ch,seg=14); lathe([(.05,0),(.072,.03),(.072,.12),(.05,.13)],ch,(sx*.5,1.36,-.24),seg=14); cyl((sx*.5,1.48,-.24),(sx*.51,1.52,-.27),.045,.045,BLK,seg=12)
        rbox((sx*.58,.34,-.0),(.2,.24,.8),bl,.05); rbox((sx*.6,.48,.0),(.14,.03,.76),ch,.01); 
        for i in range(5): ell((sx*.69,.4,-.3+i*.15),(.02,.028,.028),M(['#ff4b3e','#ffd23e','#4be07a','#4bd0ff','#ff7ae0'][i],.2,0,2),seg=8,rings=6)
        rbox((sx*.52,.84,.5),(.05,.18,.12),ch,.02); cyl((sx*.4,.7,.56),(sx*.52,.8,.5),.014,.014,ch,seg=6)
    # Mini-Ladeflaeche mit Kisten
    rbox((0,.5,-.86),(.98,.5,.52),wh,.05,seg=3); rbox((0,.5,-.86),(1.02,.1,.54),bl,.02); rbox((0,.5,-1.125),(.84,.38,.02),M('#e4e6ea',.35),.01); cyl((0,.33,-1.14),(0,.68,-1.14),.012,.012,ch,seg=6)
    plate(star(.12),.03,og,(-.22,.53,-1.14)); plate(star(.12),.03,og,(.22,.53,-1.14))
    for i in range(7): ell((-.42+i*.14,.77,-1.1),(.03,.022,.022),M(['#ffd23e','#ff4b3e'][i%2],.2,0,2.2),seg=8,rings=6)
    for sx in (-1,1): rbox((sx*.42,.31,-1.13),(.12,.06,.03),M('#ff2f2f',.3,0,1.8),.012)
    # Schatzkarten-Kreuz auf der Ladetuer
    for a in (45,-45): rbox((0,.5,-1.15),(.34,.07,.02),M('#e8231a',.5),.006,rot=(0,0,a))
    for i in range(5): a=-70+i*20; rbox((sin(a)*.33,.36+cos(a)*.27,-1.145),(.05,.02,.012),M('#6b3f22',.6),.003,rot=(0,0,-a),seg=0)
    # Truhe voller Gold
    ch2 = M('#8a4f26',.6,col2='#a8652f'); rbox((0,.93,-.8),(.62,.2,.34),ch2,.03)
    for x in (-.24,0,.24): rbox((x,.93,-.8),(.05,.215,.355),M('#ffc93c',.2,.8),.008)
    loft([(-.17,.31,0,.16,2.2),(0,.31,0,.2,2.2),(.17,.31,0,.16,2.2)],ch2,sub=0,seg=16); xf(lib.parts[-1],(0,1.1,-.6),rot=(66,0,0))
    random.seed(5); gd_ = M('#ffd23e',.16,.85)
    ell((0,1.02,-.8),(.27,.12,.14),gd_,seg=18,rings=8)
    for i in range(16): a=random.random()*6.28; k=random.random(); cyl((math.cos(a)*.24*k,1.08+.05*(1-k),-.8+math.sin(a)*.11*k),(math.cos(a)*.24*k+random.uniform(-.02,.02),1.1+.05*(1-k),-.8+math.sin(a)*.11*k+random.uniform(-.02,.02)),.045,.045,gd_,seg=10,bev=.004)
    ell((.12,1.16,-.78),(.05,.05,.05),M('#ff3d6e',.08,.1,.5),seg=8,rings=5); ell((-.13,1.15,-.8),(.045,.05,.045),M('#35e0c0',.08,.1,.5),seg=8,rings=5)
    # Mast, Segel mit Tatze, Ausguck
    cyl((0,.8,-.62),(0,2.36,-.72),.035,.026,M('#8a5a34',.7),seg=10); cyl((-.5,2.22,-.7),(.5,2.22,-.7),.024,.024,M('#8a5a34',.7),seg=8); cyl((-.44,1.76,-.66),(.44,1.76,-.66),.022,.022,M('#8a5a34',.7),seg=8)
    sl = M('#f7efdc',.85)
    for i in range(9):
        x0=-.45+i*.1; sweep([(x0+.05,2.21,-.69),(x0*.99+.05,2.08,-.6),(x0*.96+.048,1.9,-.59),(x0*.92+.045,1.77,-.65)],lambda t:.056,lambda t:.012,sl if i%2==0 else M('#2f7bff',.8),up=(0,0,1),seg=8,n=4,sq=5)
    for z in (-.555,-.645):
        ell((0,1.945,z),(.085,.065,.012),M('#1b1030',.7),seg=18,rings=6); [ell((x,y,z),(.031,.04,.012),M('#1b1030',.7),seg=12,rings=6) for x,y in ((-.097,2.02),(-.037,2.065),(.037,2.065),(.097,2.02))]
    plate([(0,0),(.36,-.05),(.3,-.12),(.36,-.2),(0,-.2)],.016,M('#e8231a',.6),(0,2.36,-.73),rot=(0,180,0),bev=.003)
    rbox((0,.86,-1.12),(1.06,.2,.05),M('#17204a',.4),.02); txt('TREASURE EXPRESS',.13,M('#ffe04a',.4,0,1.1),(0,.86,-1.155),(0,180,0),maxw=.98)
    # Strichliste der falschen Schatzinseln
    for k in range(3):
        for i in range(4): rbox((.505,.42+.0,-.98+.02*i+k*.12),(.012,.12,.01),M('#ff4b3e',.5),.002,seg=0)
        rbox((.507,.42,-.95+k*.12),(.012,.15,.01),M('#ff4b3e',.5),.002,rot=(48,0,0),seg=0)
    body = join('body'); fur = '#ff9d3a'
    bodybase(M('#fbfbf7',.75), M('#1f4fc4',.7), M(fur,.8), M('#3b3a4f',.8), M('#6b4a2e',.6), w=.23, belly=1.5, neck=fur)
    ct = M('#1f4fc4',.65,col2='#2f6bff')
    for sx in (-1,1): sweep([(sx*.2,.9,-.26),(sx*.24,.7,-.1),(sx*.25,.46,-.12)],lambda t:.09,lambda t:.04,ct,up=(0,0,1),seg=8); [ell((sx*.2,.8-k*.11,-.055),(.022,.022,.015),M('#ffd23e',.2,.8),seg=8,rings=6) for k in range(3)]; ell((sx*.33,.84,-.27),(.12,.05,.12),M('#ffd23e',.3,.6),seg=14,rings=6); [cyl((sx*(.36+.05*math.cos(a)),.83,-.27+.09*math.sin(a)),(sx*(.38+.06*math.cos(a)),.75,-.27+.1*math.sin(a)),.012,.012,M('#ffd23e',.4,.4),seg=5,bev=0) for a in (-1.2,-.6,0,.6,1.2)]
    torus((0,.47,-.25),.27,.04,M('#d8231a',.7),axis='y',seg=20,rseg=8)
    torus((0,.91,-.27),.16,.055,M('#eef4ff',.8),axis='y',seg=20,rseg=8); sweep([(-.13,.88,-.13),(-.15,.72,-.05),(-.14,.58,-.06)],lambda t:.055,lambda t:.02,M('#eef4ff',.8),up=(0,0,1),seg=6)
    for sx in (-1,1): 
        for k in range(2): torus((sx*(.33+.03*k),.74-.035*k,-.17+.11*k),.082,.014,M('#4a2a1a',.8),rot=(0,sx*-52,0),axis='z',seg=14,rseg=5)
    tube([(0,.42,-.44),(.28,.5,-.6),(.5,.8,-.62),(.62,1.12,-.6)],.06,M(fur,.8),.05,seg=10); ell((.63,1.15,-.6),(.062,.08,.062),M('#4a2a1a',.8),seg=12,rings=8); torus((.47,.74,-.62),.056,.014,M('#4a2a1a',.8),rot=(0,0,58),axis='y',seg=14,rseg=5)
    drv = join('driver',(0,.42,-.25)); fp = headbase(fur,ears=False,jaw=.3); st = M('#4a2a1a',.8)
    for sx in (-1,1):
        ell((sx*.31,HC[1]+.33,HC[2]-.02),(.13,.14,.07),M(fur,.8),seg=16,rings=10); ell((sx*.31,HC[1]+.33,HC[2]+.035),(.08,.09,.04),M('#fff0e0',.8),seg=12,rings=8)
        ell((sx*.09,HC[1]-.13,HC[2]+.37),(.12,.095,.08),M('#fff6ec',.8),seg=16,rings=10)
        for k,el in enumerate((12,-6,-22)): sweep([pol(sx*70,el,1.0),pol(sx*88,el+2,1.02),pol(sx*108,el+5,.99)],lambda t:.04*(1-abs(t-.35)*1.3),lambda t:.012,st,up=(sx,0,0),seg=6)
    ell((0,HC[1]-.065,HC[2]+.43),(.055,.038,.035),M('#ff6f7f',.3),seg=12,rings=8)
    # Dreispitz mit Tatze, Augenklappe, Feder
    hb = M('#1a2a5e',.7,col2='#24408f'); gt = M('#ffd23e',.25,.7)
    def f(x,y,z): return [x,max(y,-.02),z]
    ell((0,HC[1]+.2,HC[2]-.03),(.36,.36,.35),hb,seg=26,rings=14,fn=f)
    for k in range(3):
        a0 = 180+k*120
        def side(t): a = a0-60+120*t; q = 1-abs(t*2-1); return (sin(a)*(.6-.2*q),HC[1]+.22+.24*q+.05*(1-q),HC[2]-.03+cos(a)*(.6-.2*q))
        P=[side(t) for t in (0,.18,.36,.5,.64,.82,1)]; Q=[(x*.62,HC[1]+.17,(z-HC[2]+.03)*.62+HC[2]-.03) for x,y,z in P]
        bm = bmesh.new(); N=catmull(P,5); O=catmull(Q,5); va=[]; 
        for th in (0,.03):
            va.append(([bm.verts.new(B(V(p)+V((0,th,0)))) for p in N],[bm.verts.new(B(V(p)+V((0,th,0)))) for p in O]))
        for m0 in range(len(N)-1):
            bm.faces.new((va[0][0][m0],va[0][0][m0+1],va[0][1][m0+1],va[0][1][m0])); bm.faces.new((va[1][0][m0+1],va[1][0][m0],va[1][1][m0],va[1][1][m0+1])); bm.faces.new((va[0][0][m0+1],va[0][0][m0],va[1][0][m0],va[1][0][m0+1]))
        bmesh.ops.recalc_face_normals(bm,faces=bm.faces); finish_mesh(bm,hb,smooth=60); tube([tuple(V(p)+V((0,.015,0))) for p in P],.022,gt,seg=7,n=4)
    PX=(0,HC[1]+.41,HC[2]+.37); ell(PX,(.075,.055,.02),M('#fff6dc',.6),rot=(-14,0,0),seg=14,rings=6); [ell((x,PX[1]+y,PX[2]-.01),(.026,.034,.018),M('#fff6dc',.6),seg=10,rings=6) for x,y in ((-.085,.06),(-.03,.095),(.03,.095),(.085,.06))]
    strand([(.3,HC[1]+.4,HC[2]-.1),(.46,HC[1]+.66,HC[2]-.22),(.42,HC[1]+.86,HC[2]-.42),(.3,HC[1]+.84,HC[2]-.6)],.085,.02,M('#ff4b3e',.7,col2='#ffb02e'),up=(1,0,0),n=6)
    ep = M('#23202e',.5); ell((.165,HC[1]+.005,HC[2]+.405),(.105,.1,.025),ep,rot=(0,20,0),seg=18,rings=8); tube([pol(28,14,1.06),pol(58,26,1.05),pol(92,32,1.03)],.013,ep,seg=6); tube([pol(14,10,1.06),pol(-16,24,1.05),pol(-40,34,1.04)],.013,ep,seg=6)
    return body, drv, fp, dict(rim=ch, hub=og, spokes=6)

# =============== Oma Umeko – geheime Meisterin ===============
@racer
def umeko():
    gn, wd, cr, rd = M('#2f8f4a',.4,col2='#46b463'), M('#b9733a',.6,col2='#d08d4e'), M('#fff1d8',.35), M('#d8342a',.4)
    chassis('#7a4a2a','#d8342a',engine=False,seatc='#a8322a')
    # Ramen-Schuessel als Kart
    lathe([(.3,0),(.34,.02),(.56,.16),(.68,.34),(.7,.37),(.67,.375),(.63,.35),(.3,.31),(.01,.3)], cr, (0,.14,.05), seg=40, smooth=50); 
    lathe([(.605,.21),(.64,.265),(.655,.265),(.62,.205)], rd, (0,.14,.05), seg=40)
    for i in range(12): a=i*30; rbox((sin(a)*.615,.395,.05+cos(a)*.615),(.07,.05,.02),rd,.006,rot=(-35,a,0),seg=1)
    soup = M('#e8a03a',.12); lathe([(.01,.0),(.63,.0),(.64,-.03),(.01,-.03)], soup, (0,.475,.05), seg=36)
    random.seed(3)
    for i in range(11):
        x=-.4+i*.08; sweep([(x,.47,.42),(x+.05*random.uniform(-1,1),.51,.52),(x+.06*random.uniform(-1,1),.49,.6),(x*.9,.45,.66)],lambda t:.02,lambda t:.02,M('#ffe08a',.4),seg=6,n=4)
    ell((.4,.51,.38),(.12,.05,.1),cr,seg=16,rings=8); ell((.4,.545,.38),(.055,.03,.05),M('#ff9a1f',.2),seg=12,rings=8)
    plate([(math.cos(a/14*math.tau)*(.115+.012*(a%2)),math.sin(a/14*math.tau)*(.115+.012*(a%2))) for a in range(14)],.05,cr,(-.42,.53,.36),rot=(-62,16,0),bev=.012); torus((-.42,.557,.373),.05,.011,M('#ff7aa8',.4),rot=(28,0,0),axis='y',seg=16,rseg=5)
    plate([(-.13,-.02),(.13,-.02),(.13,.32),(-.13,.32)],.015,M('#1f3a2a',.5),(0,.46,.66),rot=(14,0,0),bev=.004)
    loft([(.6,.24,.2,.42),(.86,.24,.17,.4),(1.06,.16,.18,.34)], wd, sub=1); lamp((-.13,.33,1.05),.055); lamp((.13,.33,1.05),.055)
    # Bude hinten: Dach, Laterne, Stoff
    for sx in (-1,1):
        cyl((sx*.5,.36,-.66),(sx*.5,1.78,-.72),.03,.03,wd,seg=10)
        tube([(sx*.2,.42,-.86),(sx*.24,.6,-1.0),(sx*.26,.85,-1.04)],.045,STEEL,.055,seg=12); ell((sx*.262,.87,-1.04),(.042,.015,.042),GLOW,seg=10,rings=6)
    rbox((0,.45,-.82),(.96,.34,.36),wd,.03); rbox((0,.63,-.82),(1.04,.04,.42),M('#e0a564',.5),.012)
    for sx in (-1,1): plate([(-.36,0),(.36,0),(.36,.03),(-.36,.03)],.62,gn,(sx*.32,1.86,-.76),rot=(0,0,sx*-22),bev=.01); 
    cyl((0,1.99,-1.12),(0,1.99,-.4),.035,.035,rd,seg=10)
    for i in range(5): plate([(-.095,0),(.095,0),(.085,-.27),(-.085,-.27)],.016,rd if i%2==0 else cr,(-.4+i*.2,1.76,-1.02),bev=.004)
    for sx in (-1,1): lathe([(.05,.0),(.1,.03),(.12,.1),(.1,.17),(.05,.2)],M('#ff5a36',.5,0,1.0),(sx*.62,1.42,-.72),seg=18,fn=lambda a,h:1); cyl((sx*.62,1.62,-.72),(sx*.62,1.75,-.72),.008,.008,BLK,seg=6)
    # Hoerner des Daemonenkoenigs als Dachschmuck
    rbox((0,2.09,-1.15),(.32,.2,.05),M('#5b3a2a',.7),.02); [strand([(sx*.12,2.06,-1.08),(sx*.34,2.1,-1.1),(sx*.44,2.32,-1.08),(sx*.33,2.52,-1.04)],.085,.08,M('#6a1f2a',.35,col2='#fff0d0'),seg=9,n=5) for sx in (-1,1)]; txt('1974',.11,M('#ffe04a',.4,0,.7),(0,2.09,-1.18),(0,180,0),maxw=.26)
    rbox((0,1.44,-1.07),(.98,.27,.04),M('#fff1d8',.7),.012); txt('TRAINING ARC',.12,M('#d8231a',.5),(0,1.49,-1.1),(0,180,0),maxw=.88); txt('NO SOUP TODAY',.075,M('#3a2a1a',.6),(0,1.37,-1.1),(0,180,0),maxw=.8)
    for sx in (-1,1): cyl((sx*.42,1.56,-1.06),(sx*.42,1.78,-1.04),.008,.008,BLK,seg=5)
    # Trainingsgewichte
    for sx in (-1,1):
        rbox((sx*.36,.42,-1.1),(.3,.3,.16),M('#3a3f4e',.4,.6),.04,taper=(.8,1)); torus((sx*.36,.62,-1.1),.075,.022,STEEL,axis='z',seg=16,rseg=6); txt('1000',.12,M('#ffffff',.5,0,.8),(sx*.36,.46,-1.19),(0,180,0),maxw=.25); txt('kg',.11,M('#ffffff',.5,0,.8),(sx*.36,.36,-1.19),(0,180,0))
    body = join('body')
    ki = M('#2f8f4a',.75,col2='#3fa85c'); bodybase(ki, ki, M(SK,.6), ki, M('#fff1d8',.6), w=.175, belly=1.1)
    for sx in (-1,1): sweep([(sx*.14,.92,-.3),(sx*.09,.85,-.13),(sx*-.03,.68,-.08)],lambda t:.035,lambda t:.018,cr,up=(0,0,1),seg=6); ell((sx*.31,.68,.02),(.11,.13,.12),ki,seg=14,rings=8)
    lathe([(.19,0),(.215,.02),(.215,.15),(.19,.17)],M('#1b1822',.6),(0,.5,-.26),seg=22); rbox((0,.6,-.47),(.26,.2,.1),M('#ffc857',.6),.03)
    for sx in (-1,1): cyl((sx*.255,.7,.06),(sx*.215,.735,.15),.098,.098,M('#3a3f4e',.4,.6),seg=18,bev=.012); rbox((sx*.17,.44,.27),(.2,.13,.17),M('#3a3f4e',.4,.6),.02)
    # Suppenkelle auf dem Ruecken
    cyl((.22,.5,-.5),(-.2,1.34,-.62),.02,.02,wd,seg=8); ell((-.25,1.42,-.64),(.13,.1,.12),STEEL,seg=16,rings=8)
    drv = join('driver',(0,.42,-.25)); fp = headbase(); h = M('#b9bccb',.5,col2='#e6e8f0'); cap(h, front=.42, back=-.55, r=1.05)
    ell((0,HC[1]+.46,HC[2]-.1),(.21,.18,.2),h,seg=20,rings=12); torus((0,HC[1]+.36,HC[2]-.08),.15,.035,M('#d8342a',.5),rot=(-14,0,0),axis='y',seg=20,rseg=8)
    for sx in (-1,1): cyl((sx*-.3,HC[1]+.36,HC[2]-.04),(sx*.33,HC[1]+.62,HC[2]-.14),.016,.012,wd,seg=8); ell((sx*.335,HC[1]+.625,HC[2]-.142),(.032,)*3,rd,seg=10,rings=6)
    for az in (-150,-120,120,150,180): lock([pol(az,40,.98),pol(az,5,1.08),pol(az,-30,1.0)],.12,h,up=(sin(az),0,cos(az)),th=.3)
    for az,da in ((-34,-22),(-12,-26),(14,26),(36,20)): lock([pol(az,58,.98),pol(az+da*.5,42,1.06),pol(az+da,22,1.05)],.11,h,up=(sin(az),.3,cos(az)),th=.3)
    for sx in (-1,1): torus((sx*.155,HC[1]-.02,HC[2]+.405),.105,.013,M('#ffcf5a',.15,.9),rot=(0,sx*14,0),axis='z',seg=24,rseg=6)
    cyl((-.05,HC[1]-.0,HC[2]+.42),(.05,HC[1]-.0,HC[2]+.42),.01,.01,M('#ffcf5a',.15,.9),seg=6); return body, drv, fp, dict(rim=wd, hub=rd, spokes=8)

# =============== Luna – Monsterjaegerin mit Gitarre ===============
@racer
def luna():
    wh, cy, pk, dk = M('#f6f9ff',.2,.05), M('#27c4ff',.22,.05), M('#ff5fa8',.22,.05), M('#262a44',.4,.2)
    chassis('#262a44','#ff5fa8',engine=False,seatc='#ff5fa8')
    loft([(.16,.3,.22,.48),(.45,.37,.18,.5),(.85,.34,.16,.4),(1.12,.22,.17,.31),(1.22,.1,.2,.27)], wh, sub=1)
    for sx in (-1,1):
        loft([(.4,.05,.45,.515),(.85,.05,.36,.425),(1.1,.03,.28,.33)], cy if sx<0 else pk, sub=1, seg=10); xf(lib.parts[-1],(sx*.16,0,0)); lamp((sx*.22,.34,1.08),.06,'#eafcff',1.5)
        loft([(-.46,.12,.18,.42),(-.1,.16,.16,.46),(.3,.13,.17,.42),(.48,.05,.2,.32)], wh, sub=1, seg=14); xf(lib.parts[-1],(sx*.55,0,0))
        # Equalizer
        for i in range(7): hh=.05+.13*abs(math.sin(i*1.7+.6)); rbox((sx*.712,.24+hh/2,-.3+i*.095),(.016,hh,.055),M(['#27c4ff','#5fb0ff','#a98cff','#ff5fa8'][min(3,i//2)],.3,0,1.7),.005,seg=1)
        # Boxentuerme
        rbox((sx*.44,.84,-.84),(.42,.78,.36),dk,.045,rot=(-6,sx*4,0))
        for y,r in ((1.06,.12),(.72,.165)):
            for z in (-1,): torus((sx*.45,y,-1.035+(1.06-y)*-.1+.0),r,.022,cy if sx<0 else pk,rot=(-6,0,0),axis='z',seg=26,rseg=8); lathe([(.001,.02),(r*.35,.0),(r*.4,.03),(r*.95,-.03)],M('#4a4f70',.5),(sx*.45,y,-1.035+(1.06-y)*-.1),rot=(84,180,0),seg=22); ell((sx*.45,y,-1.03+(1.06-y)*-.1),(r*.32,r*.32,.03),M('#e9ecff',.2,.6),seg=12,rings=6)
            torus((sx*.44,y,-.645+(1.06-y)*-.1),r*.9,.018,cy if sx<0 else pk,rot=(-6,0,0),axis='z',seg=22,rseg=6)
        rbox((sx*.44,1.24,-.88),(.36,.03,.28),M('#ffd84a',.3,0,1.2),.01)
    plate(star(.2,.55),.07,M('#ffd84a',.2,.5),(0,.98,-.92),rot=(-8,0,0),bev=.025); rbox((0,.74,-.88),(.48,.06,.1),CHROME,.02); exhaust(.14,.4,-.84,.26,.05,.08); exhaust(-.14,.4,-.84,.26,.05,.08)
    # Riesige Schwertgitarre quer ueber dem Heck
    A = V((-.56,.78,-1.08)); D = V((.62,1.0,.0)).normalized(); Nn = V((-D.y,D.x,0)); gp = lambda a,b,z=0: tuple(A+D*a+Nn*b+V((0,0,z))); an = -math.degrees(math.atan2(D.x,D.y))
    plate([(-.1,-.3),(.12,-.34),(.3,-.2),(.24,-.02),(.34,.14),(.24,.3),(.1,.24),(-.06,.36),(-.2,.26),(-.14,.1),(-.3,-.06),(-.26,-.24)],.1,M('#ff2f7a',.15,.1,col2='#ff8ac0'),gp(.06,0),rot=(0,0,an+8),bev=.025)
    plate([(-.075,.18),(.075,.18),(.085,1.22),(.0,1.62),(-.085,1.22)],.05,M('#eaf6ff',.08,.7),gp(0,0),rot=(0,0,an),bev=.018); plate([(-.03,.12),(.03,.12),(.03,1.22),(-.03,1.22)],.066,M('#22304f',.4),gp(0,0),rot=(0,0,an),bev=.006)
    for k in (-.015,0,.015): cyl(gp(-.06,k,-.045),gp(1.2,k,-.045),.0035,.0035,M('#ffe04a',.2,.5,1.2),seg=4,bev=0)
    for k in (.12,.0): rbox(gp(k,0,-.055),(.17,.04,.02),BLK,.006,rot=(0,0,an))
    for k in range(3): cyl(gp(-.12,.12+.05*k,-.05),gp(-.12,.12+.05*k,-.075),.018,.018,M('#ffd84a',.2,.8),seg=10)
    for k in range(5): rbox(gp(.36+k*.17,0,-.036),(.06,.012,.006),CHROME,0,rot=(0,0,an),seg=0)
    # Trophaee: besiegter Schleim
    ell((.46,1.36,-.86),(.17,.13,.16),M('#8a5cff',.1,.05,col2='#c8a8ff'),seg=22,rings=12,fn=lambda x,y,z:[x,max(y,-.07)+(.05*max(0,1-(x*x+z*z)*60) if y>0 else 0),z])
    for sx in (-1,1): [rbox((.46+sx*.065,1.38,-1.01),(.062,.014,.012),M('#1b1030',.5),.003,rot=(0,0,a),seg=0) for a in (45,-45)]; strand([(.46+sx*.08,1.46,-.86),(.46+sx*.12,1.54,-.87),(.46+sx*.11,1.6,-.88)],.03,.028,M('#fff0d0',.5),n=3)
    rbox((.46,1.3,-1.02),(.1,.012,.012),M('#1b1030',.5),.003); ell((.485,1.275,-1.02),(.022,.03,.012),M('#ff6f9f',.5),seg=8,rings=6)
    rbox((0,.25,-1.12),(.74,.22,.05),pk,.02); txt('ENCORE!',.17,M('#ffffff',.4,0,.8),(0,.25,-1.155),(0,180,0),maxw=.66)
    body = join('body')
    bodybase(M('#f6f9ff',.55), M('#20233a',.35), M('#ff5fa8',.5), M('#262a44',.6), M('#ff5fa8',.35), w=.165, belly=.6)
    for sx in (-1,1): sweep([(sx*.13,.9,-.24),(sx*.17,.7,-.13),(sx*.16,.5,-.12)],lambda t:.075,lambda t:.04,M('#20233a',.35),up=(0,0,1),seg=8); [cyl((sx*(.2+.045*k),.88-.02*k,-.27),(sx*(.215+.05*k),.95-.02*k,-.27),.024,.002,CHROME,seg=8,bev=0) for k in range(3)]
    for sx in (-1,1): torus((sx*.24,.725,.16),.075,.024,M('#20233a',.4),rot=(0,sx*40,0),axis='z',seg=14,rseg=6)
    torus((0,.46,-.25),.19,.03,M('#ff5fa8',.4),axis='y',seg=20,rseg=8)
    plate(star(.07,.55),.03,M('#ffd84a',.2,.5),(0,.78,-.095)); torus((0,.91,-.27),.095,.018,M('#ff5fa8',.4),axis='y',seg=18,rseg=6)
    drv = join('driver',(0,.42,-.25)); fp = headbase(); h = M('#1f4fd0',.38,col2='#58a8ff'); h2 = M('#ff6fb4',.38,col2='#58a8ff'); cap(h, front=.3, back=-.8, r=1.09)
    for i,az in enumerate(range(80,281,20)): lock([pol(az,30,.98),pol(az,-15,1.2),pol(az+4,-50,1.25),pol(az-4,-72,1.25)],.13,h,up=(sin(az),0,cos(az)),th=.4,root=.9)
    for az,da in ((-40,-14),(-20,-10),(2,-14),(22,18),(42,12)): lock([pol(az,60,.97),pol(az+da*.5,35,1.13),pol(az+da,4,1.09)],.12,h if az!=2 else h2,up=(sin(az),.3,cos(az)),th=.38,root=.95)
    for sx in (-1,1): lock([pol(sx*64,38,1.0),pol(sx*68,-5,1.16),pol(sx*58,-50,1.14),pol(sx*52,-80,1.3)],.09,h2,up=(sx,0,.4),th=.45,root=.9)
    # grosser Seitenzopf
    b = V(pol(112,48,1.12)); ell(tuple(b),(.09,.09,.09),M('#ffd84a',.25,.5),seg=14,rings=8)
    for k,(dx,dz,w) in enumerate(((0,0,.17),(.07,-.07,.13),(-.05,-.11,.13))): lock([tuple(b),tuple(b+V((.22+dx,.14,-.08+dz))),tuple(b+V((.36+dx,-.18,-.16+dz))),tuple(b+V((.3+dx,-.52,-.22+dz))),tuple(b+V((.42+dx,-.8,-.3+dz)))],w,h if k!=1 else h2,up=(1,0,0),th=.6,root=.6)
    # Headset
    torus((0,HC[1]+.02,HC[2]-.02),.475,.022,M('#f6f9ff',.25),axis='z',seg=34,rseg=8)
    for sx in (-1,1): cyl((sx*.42,HC[1]-.02,HC[2]-.02),(sx*.52,HC[1]-.02,HC[2]-.02),.115,.1,pk,seg=20,bev=.02); torus((sx*.52,HC[1]-.02,HC[2]-.02),.07,.014,M('#7ff0ff',.3,0,2),seg=18,rseg=6)
    tube([(.47,HC[1]-.08,HC[2]+.05),(.42,HC[1]-.22,HC[2]+.28),(.22,HC[1]-.25,HC[2]+.42)],.012,dk,seg=8); ell((.2,HC[1]-.25,HC[2]+.43),(.035,.03,.035),dk,seg=10,rings=6)
    return body, drv, fp, dict(rim=wh, hub=pk, style='star')

# =============== Guenther – Pompadour ===============
@racer
def guenther():
    pu, gd, wh = M('#a81fc4',.16,.25,col2='#d43fe8'), M('#ffc93c',.16,.85), M('#fff4e2',.3)
    chassis('#a81fc4','#ffc93c',seatc='#fff4e2')
    loft([(.14,.24,.24,.5),(.4,.3,.2,.56),(.8,.26,.2,.5),(1.05,.2,.2,.42),(1.16,.1,.24,.36)], pu, sub=1, ex=2.6); lamp((0,.4,1.13),.11,'#fff0b8',1.6,gd)
    # Flammen
    for sx in (-1,1):
        for i,(z,l,y) in enumerate(((.95,.5,.37),(.9,.42,.45),(.92,.36,.29))): strand([(sx*(.27-.02*i),y,z),(sx*(.31-.02*i),y+.03,z-l*.5),(sx*(.315-.03*i),y+.0,z-l)],.05,.02,gd,up=(sx,0,0),n=4)
        loft([(-.5,.12,.18,.44),(-.1,.16,.16,.48),(.3,.13,.17,.42),(.46,.05,.2,.32)], pu, sub=1, seg=14, ex=2.6); xf(lib.parts[-1],(sx*.54,0,0)); rbox((sx*.7,.3,-.02),(.02,.05,.7),gd,.008)
        # hohe Bosozoku-Rohre
        for j,(x,hh) in enumerate(((.2,1.25),(.34,1.05),(.48,.85))): tube([(sx*x*.7,.42,-.78),(sx*x,.44,-1.0),(sx*(x+.03),.75,-1.13),(sx*(x+.1),.5+hh,-1.32)],.042,gd if j%2==0 else CHROME,.055,seg=12); e=V((sx*(x+.1),.5+hh,-1.32)); lathe([(.05,-.02),(.075,.0),(.095,.09),(.07,.1)],gd if j%2==0 else CHROME,tuple(e),rot=(-14,0,sx*-6),seg=14); ell(tuple(e+V((sx*.01,.08,-.02))),(.06,.02,.06),GLOW,seg=10,rings=6)
        tube([(sx*.12,.6,.62),(sx*.3,.86,.52),(sx*.42,.98,.2)],.022,CHROME,seg=8); ell((sx*.42,.98,.2),(.035,.035,.07),BLK,seg=10,rings=6)
    # hohe Rueckenlehne
    plate([(-.24,0),(.24,0),(.29,.62),(.2,.95),(0,1.06),(-.2,.95),(-.29,.62)],.07,wh,(0,.6,-.66),rot=(-8,0,0),bev=.03)
    plate([(-.05,-.3),(.05,-.3),(.05,.3),(-.05,.3)],.09,gd,(0,1.0,-.73),rot=(-8,0,0),bev=.01)
    plate([(math.cos(a/11*math.pi)*(.62 if a%2==0 else .43),math.sin(a/11*math.pi)*(.4 if a%2==0 else .25)) for a in range(22)],.05,M('#ff3d6e',.4),(0,2.02,-.86),rot=(0,180,-7),bev=.012)
    for z,ry,rz in ((-.892,180,-7),(-.828,0,7)): txt('BAM!',.36,M('#ffe04a',.25,0,.9),(0,2.02,z),(0,ry,rz),th=.02,maxw=.86)
    # Wanduhr, die aus Respekt stehen geblieben ist
    K = (0,1.36,-.86); cyl(K,(0,1.37,-.93),.27,.27,gd,seg=36,bev=.02); cyl((0,1.37,-.925),(0,1.372,-.945),.225,.225,M('#fffaf0',.5),seg=36,bev=0)
    for i in range(12): a=i*30; rbox((sin(a)*.185,1.372+cos(a)*.185,-.95),(.018,.05 if i%3==0 else .028,.01),pu if i%3==0 else BLK,.002,rot=(0,0,-a),seg=0)
    strand([(0,1.372,-.96),(-.05,1.42,-.96),(-.1,1.47,-.96)],.026,.01,BLK,up=(0,0,1),n=3); strand([(0,1.372,-.962),(.02,1.45,-.962),(.035,1.53,-.962)],.02,.01,M('#d8231a',.4),up=(0,0,1),n=3); ell((0,1.372,-.965),(.025,.025,.015),gd,seg=10,rings=6)
    for sx in (-1,1): ell((sx*.17,1.62,-.89),(.085,.075,.06),gd,rot=(0,0,sx*-32),seg=14,rings=8)
    rbox((0,.98,-.8),(.6,.17,.04),M('#3a1458',.4),.02); txt('TIME IS POSING',.1,M('#ffe04a',.4,0,1.0),(0,.98,-.83),(0,180,0),maxw=.54)
    # Handspiegel, damit er sich beim Fahren sieht
    cyl((-.5,.98,.24),(-.56,1.24,.34),.018,.018,gd,seg=8); torus((-.58,1.4,.38),.15,.026,gd,rot=(0,24,0),axis='z',seg=26,rseg=8); ell((-.58,1.4,.38),(.145,.145,.012),M('#dff4ff',.04,1),rot=(0,24,0),seg=20,rings=6)
    # Rosen
    for x,y,z in ((.3,.62,.5),(.42,.56,.4),(-.3,.6,.52),(.0,.66,.62)):
        ell((x,y,z),(.07,.06,.07),M('#e0143c',.45),seg=12,rings=8); [torus((x,y+.015*k,z),.05-.014*k,.017,M(['#ff2f55','#c40f33','#ff5a78'][k],.45),rot=(14*k,40*k,0),axis='y',seg=12,rseg=5) for k in range(3)]; strand([(x,y-.04,z),(x+.1,y-.05,z+.04),(x+.15,y-.02,z+.06)],.035,.01,M('#3a9a4a',.6),n=3,seg=5)
    for x,y,z,r in ((.62,1.5,-.4,.1),(-.72,1.75,-.5,.075),(.8,1.1,-.1,.06)): plate(star(r,.2,4),.02,M('#ffffff',.2,0,2.0),(x,y,z),bev=0)
    body = join('body')
    bodybase(M('#ffd2ad',.55), M('#ffc93c',.35,.3), M('#ffd2ad',.6), M('#fff4e2',.6), M('#a81fc4',.3), w=.27, belly=.4, neck='#ffd2ad')
    jk = M('#ffc93c',.3,.35,col2='#ffd96a')
    for sx in (-1,1):
        ell((sx*.32,.84,-.27),(.16,.12,.15),jk,seg=16,rings=10); sweep([(sx*.2,.9,-.24),(sx*.2,.7,-.13),(sx*.21,.46,-.14)],lambda t:.11,lambda t:.05,jk,up=(0,0,1),seg=8); ell((sx*.09,.76,-.125),(.1,.075,.05),M('#ffd2ad',.55),seg=14,rings=8)
        for i in range(3): cyl((sx*.36,.93,-.36+i*.09),(sx*.42,1.02,-.37+i*.1),.026,.002,CHROME,seg=8,bev=0)
        for j in range(2): ell((sx*.045,.64-j*.07,-.105),(.042,.032,.03),M('#ffc49a',.55),seg=10,rings=6)
    ell((0,.68,-.4),(.27,.26,.1),jk,seg=18,rings=10); sweep([(-.1,.92,-.16),(0,.82,-.1),(.1,.92,-.16)],lambda t:.012,lambda t:.012,gd,seg=6); plate(star(.05),.02,gd,(0,.8,-.085)); torus((0,.45,-.25),.24,.035,pu,axis='y',seg=20,rseg=8)
    drv = join('driver',(0,.42,-.25)); sk='#ffd2ad'
    def f(x,y,z):
        if y < 0: k=-y/HR[1]; x*=1+.04*k; z*=1+.06*k; y*=1+.06*k
        return [x,y,z]
    m = M(sk,.6); ell(HC,HR,m,seg=28,rings=18,fn=f); rbox((0,HC[1]-.33,HC[2]+.2),(.34,.17,.26),m,.07,seg=4)
    for sx in (-1,1): ell((sx*.43,HC[1]-.05,HC[2]-.02),(.05,.09,.06),m,seg=10,rings=8); torus((sx*.46,HC[1]-.15,HC[2]-.02),.035,.01,gd,seg=12,rseg=5)
    fp = lambda n: facepatch(HC,HR,n,fn=f); h = M('#4a1a6e',.3,.1,col2='#8d3fc4'); cap(h, front=.38, back=-.55, r=1.07)
    # DIE Tolle
    sweep([(0,HC[1]+.26,HC[2]-.1),(0,HC[1]+.42,HC[2]+.16),(0,HC[1]+.5,HC[2]+.45),(0,HC[1]+.4,HC[2]+.76),(0,HC[1]+.24,HC[2]+.72)],lambda t:.3-.05*t-.12*max(0,t-.8)*3,lambda t:.15+.05*math.sin(t*3)-.12*max(0,t-.8)*3,h,seg=18,n=6)
    for sx in (-1,1):
        sweep([(sx*.3,HC[1]+.3,HC[2]+.22),(sx*.42,HC[1]+.22,HC[2]-.05),(sx*.34,HC[1]+.12,HC[2]-.36),(sx*.1,HC[1]+.02,HC[2]-.5)],lambda t:.13*(1-t*.3),lambda t:.05,h,up=(sx,0,0),seg=10,n=5); lock([pol(sx*70,20,1.02),pol(sx*72,-8,1.05),pol(sx*66,-36,1.03)],.06,h,up=(sx,0,.2),th=.35)
    lock([pol(180,30,1.0),pol(180,-20,1.22),pol(180,-52,1.36)],.16,h,up=(0,0,-1),th=.5)
    for i in range(4): sweep([(-.16+i*.107,HC[1]+.47,HC[2]+.02),(-.16+i*.107,HC[1]+.655,HC[2]+.36),(-.13+i*.088,HC[1]+.58,HC[2]+.76)],lambda t:.012,lambda t:.008,M('#c77dff',.3),seg=6,n=6)
    return body, drv, fp, dict(rim=gd, hub=pu, spokes=5)

def build(only=None, out='art/glb', blend='art'):
    os.makedirs(out, exist_ok=True); os.makedirs(blend, exist_ok=True); tot = 0
    for name, fn in R.items():
        if only and name not in only: continue
        reset(); body, drv, fp, w = fn(); head = join('head', (0,.93,-.27)); face = fp('face'); face.data.materials.append(stdmat('face'))
        wheel(.29,.24,w['rim'],w['hub'],w.get('spokes',5),style=w.get('style','spoke')); wf = join('wheelF'); wheel(.335,.32,w['rim'],w['hub'],w.get('spokes',5),style=w.get('style','spoke')); wr = join('wheelR')
        for o in (wf, wr): bake_ao([o], .25, 14)
        for o in (wf, wr): o.location = B((9,0,0))
        bpy.context.view_layer.update(); bake_ao([body, drv, head], .6, 20, floor=0)
        face.data.transform(Matrix.Translation(-B((0,.93,-.27)))); face.parent = head
        wf.location = B((0,0,0)); wr.location = B((0,0,0)); obs = [body, drv, head, face, wf, wr]
        lows = []
        for o, k in ((body,.24),(drv,.26),(head,.28),(wf,.2),(wr,.2)):   # vereinfachte Fassung fuer entfernte Karts
            n = o.copy(); n.data = o.data.copy(); n.name = o.name+'_lo'; n.data.name = n.name; bpy.context.scene.collection.objects.link(n)
            for v in n.data.edges: v.use_edge_sharp = False
            bm = bmesh.new(); bm.from_mesh(n.data); ul = bm.loops.layers.uv.active; bmesh.ops.delete(bm, geom=[f for f in bm.faces if 1.1 < f.loops[0][ul].uv.x < 1.25], context='FACES'); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.004); bm.to_mesh(n.data); bm.free()
            md = n.modifiers.new('d','DECIMATE'); md.ratio = k; me = bpy.data.meshes.new_from_object(n.evaluated_get(bpy.context.evaluated_depsgraph_get())); n.modifiers.clear(); n.data = me; me.name = n.name; me.set_sharp_from_angle(angle=.9); lows.append(n)
        export(f'{out}/{name}.glb', obs+lows, os.path.abspath(f'{blend}/{name}.blend'))
        t = sum(sum(len(p.vertices)-2 for p in o.data.polygons) for o in obs); print('##', name, 'Dreiecke', t, 'fern', sum(sum(len(p.vertices)-2 for p in o.data.polygons) for o in lows), [ (o.name, len(o.data.vertices)) for o in obs]); tot += t
if __name__ == '__main__': build(sys.argv[1:] or None)
