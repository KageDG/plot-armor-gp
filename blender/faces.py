"""Anime-Gesichter: 4 Ausdruecke (normal, froh, schrei, getroffen) x 8 Figuren als ein Atlas."""
import cairocffi as C, math, os
S = 384; N = ['kenta','mochi','blech','kuro','tora','umeko','luna','guenther']
def rgb(h, a=1): h = h.lstrip('#'); return tuple(int(h[i:i+2],16)/255 for i in (0,2,4))+(a,)
INK = '#2a1520'
class F:
    def __init__(s, c): s.c = c
    def path(s, pts, close=False, w=.02, col=INK, fill=None):
        c = s.c; c.new_path(); c.move_to(*pts[0])
        for i in range(len(pts)-1 + (1 if close else 0)):
            n = len(pts); g = (lambda k: pts[k % n]) if close else (lambda k: pts[max(0, min(n-1, k))])
            p0, p1, p2, p3 = g(i-1), g(i), g(i+1), g(i+2)
            c.curve_to(p1[0]+(p2[0]-p0[0])/6, p1[1]+(p2[1]-p0[1])/6, p2[0]-(p3[0]-p1[0])/6, p2[1]-(p3[1]-p1[1])/6, *p2)
        if close: c.close_path()
        if fill: c.set_source_rgba(*rgb(fill)); c.fill_preserve() if w else c.fill()
        if w: c.set_source_rgba(*rgb(col)); c.set_line_width(w); c.set_line_cap(C.LINE_CAP_ROUND); c.set_line_join(C.LINE_JOIN_ROUND); c.stroke()
    def el(s, x, y, rx, ry, col, a=1, rot=0):
        c = s.c; c.save(); c.translate(x, y); c.rotate(rot); c.scale(rx, ry); c.new_path(); c.arc(0,0,1,0,math.tau); c.restore(); c.set_source_rgba(*rgb(col, a)); c.fill()
    def lash(s, pts, w0, w1, col=INK):
        """geschwungener Strich mit wechselnder Breite"""
        P = []
        for i in range(len(pts)-1):
            p0, p1, p2, p3 = pts[max(0,i-1)], pts[i], pts[i+1], pts[min(len(pts)-1,i+2)]
            for j in range(48):
                t = j/48; P.append(tuple(.5*((2*p1[k])+(p2[k]-p0[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t*t+(3*p1[k]-p0[k]-3*p2[k]+p3[k])*t**3) for k in (0,1)))
        P.append(pts[-1]); s.c.set_source_rgba(*rgb(col))
        for i, p in enumerate(P): t = i/(len(P)-1); r = (w0+(w1-w0)*t)*.5; s.c.new_path(); s.c.arc(p[0], p[1], max(.002,r), 0, math.tau); s.c.fill()
def eye(f, x, y, w, h, i0, i1, side, tilt=0, lashes=0, cut=0, pupil='round', brow=INK, wide=0):
    """side -1 = linkes Bild; tilt>0 = aussen hoch; cut = Oberlid senken"""
    o = side; pt = lambda a, b: (x+o*a*w, y+b*h-tilt*a*w*.5)
    top = [pt(-1,-.1+cut*.3), pt(-.55,-.78+cut), pt(.1,-1+cut), pt(.72,-.72+cut), pt(1.05,-.05+cut*.4)]; bot = [pt(1.05,-.05+cut*.4), pt(.75,.72), pt(.05,1), pt(-.68,.76), pt(-1,-.1+cut*.3)]
    c = f.c; c.save(); f.path(top+bot[1:-1], True, 0, fill='#ffffff'); f_pts = top+bot[1:-1]
    c.new_path(); c.move_to(*f_pts[0]); n = len(f_pts)
    for i in range(n):
        p0,p1,p2,p3 = f_pts[(i-1)%n], f_pts[i], f_pts[(i+1)%n], f_pts[(i+2)%n]; c.curve_to(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6,p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6,*p2)
    c.clip()
    c.set_source_rgba(*rgb('#8d8fc0', .45)); c.rectangle(x-w*1.4, y-h*1.2+cut*h, w*2.8, h*.5); c.fill()
    k = .62 if wide else 1; ix, iy, iw, ih = x-o*w*.06, y+h*.06, w*.74*k, h*.93*k; g = C.LinearGradient(0, iy-ih, 0, iy+ih); g.add_color_stop_rgba(0, *rgb(i0)); g.add_color_stop_rgba(.45, *rgb(i0)); g.add_color_stop_rgba(1, *rgb(i1))
    c.save(); c.translate(ix, iy); c.scale(iw, ih); c.arc(0,0,1,0,math.tau); c.restore(); c.set_source(g); c.fill()
    c.save(); c.translate(ix, iy); c.scale(iw, ih); c.arc(0,0,.95,0,math.tau); c.restore(); c.set_source_rgba(*rgb(INK,.75)); c.set_line_width(w*.1); c.stroke()
    if pupil == 'star':
        c.new_path()
        for i in range(10): a = -math.pi/2+i*math.pi/5; r = 1 if i%2==0 else .45; c.line_to(ix+math.cos(a)*iw*.55*r, iy+math.sin(a)*ih*.5*r)
        c.close_path(); c.set_source_rgba(1,1,1,.92); c.fill()
    elif pupil == 'slit': f.el(ix, iy, iw*.2, ih*.68, INK)
    else: f.el(ix, iy-ih*.05, iw*.42, ih*.46, INK)
    f.el(ix, iy+ih*.62, iw*.55, ih*.22, '#ffffff', .38); f.el(ix-iw*.34, iy-ih*.42, iw*.33, ih*.27, '#ffffff'); f.el(ix+iw*.38, iy+ih*.32, iw*.16, ih*.13, '#ffffff', .95); c.restore()
    f.lash(top, .02, .05); 
    if lashes:
        e = pt(1.05,-.05+cut*.4)
        for i in range(lashes): f.lash([e, (e[0]+o*(.05+.01*i), e[1]-.03-.035*i)], .03, .004)
    f.lash([bot[0], bot[1], bot[2]], .018, .006)
def draw(c, n, e):
    f = F(c); c.set_line_cap(C.LINE_CAP_ROUND)
    if n == 'blech':
        g = '#7ff7ff' if e != 3 else '#ff6a5a'; c.set_line_width(.055)
        def px(pts, w=.055):
            c.set_source_rgba(*rgb(g)); c.set_line_width(w); c.set_line_join(C.LINE_JOIN_MITER); c.new_path(); c.move_to(*pts[0]); [c.line_to(*p) for p in pts[1:]]; c.stroke()
        c.set_source_rgba(*rgb('#0c2830')); c.rectangle(0,0,1,1); c.fill()
        for i in range(20): c.set_source_rgba(.5,1,1,.05); c.rectangle(0,i*.05,1,.02); c.fill()
        for sx in (-1,1):
            x = .5+sx*.24
            if e == 0: f.c.set_source_rgba(*rgb(g)); c.rectangle(x-.06,.26,.12,.26); c.fill(); c.set_source_rgba(1,1,1,.9); c.rectangle(x-.035,.29,.04,.07); c.fill()
            elif e == 1: px([(x-.11,.44),(x,.28),(x+.11,.44)])
            elif e == 2: px([(x-.11,.24+(.1 if sx>0 else 0)),(x+.11,.24+(0 if sx>0 else .1))]); c.rectangle(x-.06,.36,.12,.16); c.fill()
            else: px([(x-.09,.26),(x+.09,.5)]); px([(x+.09,.26),(x-.09,.5)])
        if e == 0: px([(.38,.68),(.44,.74),(.56,.74),(.62,.68)],.045)
        if e == 1: px([(.32,.64),(.42,.78),(.58,.78),(.68,.64),(.32,.64)],.045)
        if e == 2: c.set_source_rgba(*rgb(g)); c.rectangle(.3,.62,.4,.2); c.fill(); c.set_source_rgba(*rgb('#0c2830')); [c.rectangle(.3+i*.1,.62,.02,.2) for i in range(1,4)]; c.rectangle(.3,.71,.4,.02); c.fill()
        if e == 3: px([(.3,.74),(.37,.67),(.44,.76),(.5,.67),(.57,.76),(.63,.67),(.7,.74)],.045)
        return
    P = dict(kenta=dict(i=('#a3300f','#ffb03a'),w=.105,h=.15,t=.32,br='#5a1a10',bw=.034), mochi=dict(i=('#c42a86','#ffb0e0'),w=.12,h=.175,t=-.05,l=3,br='#2f9c88',bw=.018,p='star'), kuro=dict(i=('#0f8f7d','#7dffe0'),w=.115,h=.12,t=.5,br='#d8cfff',bw=.026,p='slit',cut=.28), tora=dict(i=('#8a5a0a','#ffe27a'),w=.095,h=.12,t=.1,br='#4a2a1a',bw=.05,p='slit',cut=.2), umeko=dict(i=('#3a2a1a','#8a6a4a'),w=.09,h=.08,t=0,br='#8f93a8',bw=.03), luna=dict(i=('#0a5fd0','#7af0ff'),w=.118,h=.17,t=.14,l=3,br='#2452b8',bw=.018,p='star'), guenther=dict(i=('#5a1a8f','#e08aff'),w=.095,h=.09,t=.42,l=1,br='#3a1458',bw=.055,cut=.3))[n]
    y = .5; X = .235; bl = {'mochi':.75,'luna':.7,'umeko':.5}.get(n,.35)
    for sx in (-1,1): f.el(.5+sx*.33,.655,.085,.045,'#ff5a6a',bl*(.75 if e != 1 else 1)); 
    if e in (1,3) or n in('mochi','luna'): 
        for sx in (-1,1):
            for i in range(3): c.set_source_rgba(*rgb('#e8405a',.6)); c.set_line_width(.009); c.new_path(); c.move_to(.5+sx*.33-.035+i*.03,.67); c.line_to(.5+sx*.33-.02+i*.03,.64); c.stroke()
    for sx in (-1,1):
        x = .5+sx*X; w, h = P['w'], P['h']
        if e == 3:   # Kringelaugen
            c.set_source_rgba(*rgb(INK)); c.set_line_width(.022); c.new_path()
            for i in range(60): a = i/60*math.tau*2.4; r = .012+.088*i/60; c.line_to(x+math.cos(a*sx)*r, y+math.sin(a*sx)*r)
            c.stroke()
        elif e == 1 or (n == 'umeko' and e == 0): f.lash([(x-w,y+.035),(x-w*.5,y-.045),(x+w*.5,y-.045),(x+w,y+.035)] if e == 1 or n == 'umeko' else [], .03, .03) if True else 0
        else: eye(f, x, y, w, h*(1.08 if e == 2 else 1), *P['i'], sx, P['t'], P.get('l',0), P.get('cut',0)*(.4 if e == 2 else 1), P.get('p','round'), wide=e==2)
        # Brauen
        by = y-h-.075+(.02 if e == 2 else 0)-(.03 if e == 1 else 0)+(.03 if n in('umeko','guenther') else 0); inn = (.055 if e == 2 else -.02 if e == 1 else -.05 if e == 3 else .02)*(1 if n not in ('mochi','luna') or e == 2 else -.4)
        f.lash([(x-sx*w*.95,by+inn),(x,by-.03),(x+sx*w*1.05,by-.005)], P['bw'], P['bw']*.35, P['br'])
    if n == 'kenta':  # Pflaster
        c.save(); c.translate(.79,.7); c.rotate(-.5); c.set_source_rgba(*rgb('#ffe9c4')); c.rectangle(-.075,-.028,.15,.056); c.fill(); c.set_source_rgba(*rgb('#e8b888')); c.rectangle(-.025,-.028,.05,.056); c.fill(); c.restore()
    if n == 'umeko':
        for sx in (-1,1):
            for i in range(2): f.lash([(.5+sx*.36,.44+i*.05),(.5+sx*.42,.43+i*.06)],.01,.004,'#c98a6a')
    if n == 'guenther': f.lash([(.5,.44),(.485,.6),(.515,.61)],.014,.014,'#c98a6a'); [f.lash([(.5+sx*.4,.6),(.5+sx*.3,.72)],.012,.004,'#c98a6a') for sx in (-1,1)]
    elif n not in ('tora','kuro'): f.el(.5,.63,.011,.008,'#d8705a',.8)
    if n == 'kuro': return
    my = .79 if n != 'tora' else .80
    if n == 'tora':
        for sx in (-1,1): [f.lash([(.5+sx*.24,.68+i*.045),(.5+sx*.44,.655+i*.06)],.01,.004) for i in range(3)]
        for i,w in enumerate((.06,.09,.05)): f.lash([(.5-w,.1+i*.055),(.5,.115+i*.055),(.5+w,.1+i*.055)],.022,.022,'#4a2a1a')
    red, tng = '#8f1f2f', '#ff7a7a'
    if e == 0:
        if n == 'kenta': f.lash([(.42,my-.02),(.5,my+.012),(.6,my-.035)],.02,.024)
        elif n == 'mochi': f.lash([(.445,my-.015),(.475,my+.015),(.5,my-.008),(.525,my+.015),(.555,my-.015)],.017,.017)
        elif n == 'tora': f.lash([(.42,my),(.46,my+.03),(.5,my),(.54,my+.03),(.58,my)],.02,.02)
        elif n == 'umeko': f.lash([(.42,my-.01),(.5,my+.022),(.58,my-.01)],.018,.018)
        elif n == 'luna': f.path([(.43,my-.03),(.5,my-.02),(.57,my-.03),(.545,my+.03),(.5,my+.045),(.455,my+.03)],True,.014,INK,red); f.el(.5,my+.028,.03,.014,tng)
        else: f.lash([(.4,my+.01),(.5,my+.01),(.62,my-.03)],.024,.018); f.lash([(.46,my+.06),(.54,my+.06)],.01,.01,'#c98a6a')
    elif e == 1: f.path([(.37,my-.06),(.5,my-.035),(.63,my-.06),(.59,my+.05),(.5,my+.085),(.41,my+.05)],True,.018,INK,red); f.el(.5,my+.05,.06,.026,tng); f.path([(.4,my-.045),(.5,my-.025),(.6,my-.045),(.59,my-.015),(.5,my+.002),(.41,my-.015)],True,0,fill='#ffffff')
    elif e == 2: f.path([(.36,my-.08),(.5,my-.1),(.64,my-.08),(.62,my+.08),(.5,my+.125),(.38,my+.08)],True,.02,INK,red); f.el(.5,my+.075,.075,.036,tng); f.path([(.39,my-.07),(.5,my-.088),(.61,my-.07),(.59,my-.03),(.5,my-.035),(.41,my-.03)],True,0,fill='#ffffff')
    else: f.lash([(.38,my+.02),(.43,my-.02),(.48,my+.025),(.53,my-.02),(.58,my+.025),(.62,my-.01)],.02,.02); f.el(.74,.3,.03,.045,'#8fdcff',.95)
def build(out='public/models/faces.webp'):
    s = C.ImageSurface(C.FORMAT_ARGB32, S*4, S*8); c = C.Context(s)
    for r, n in enumerate(N):
        for e in range(4): c.save(); c.rectangle(e*S,r*S,S,S); c.clip(); c.translate(e*S,r*S); c.scale(S,S); draw(c,n,e); c.restore()
    s.write_to_png('/tmp/faces.png'); from PIL import Image; Image.open('/tmp/faces.png').save(out, quality=90, method=6); print('Gesichter', os.path.getsize(out)//1024, 'KB')
if __name__ == '__main__': build()
