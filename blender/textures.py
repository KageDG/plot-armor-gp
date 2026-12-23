"""Alle 2D-Texturen: Rauschen, Laub, Werbetafeln, Manga-Schriftzuege, Partikel."""
import cairocffi as C, numpy as np, math, os, random, glob, subprocess
from PIL import Image
from fontTools.ttLib import TTFont
OUT = 'public/textures'; os.makedirs(OUT, exist_ok=True); os.makedirs(os.path.expanduser('~/.fonts'), exist_ok=True)
def rgb(h, a=1): h = h.lstrip('#'); return tuple(int(h[i:i+2],16)/255 for i in (0,2,4))+(a,)
def fonts():
    for f, n in ((sorted(glob.glob('node_modules/@fontsource/dela-gothic-one/files/*latin-400-normal.woff2')), 'DelaLatin'),):
        t = TTFont([x for x in f if 'latin-ext' not in x][0]); t.flavor = None
        for r in t['name'].names:
            if r.nameID in (1,4,6,16): r.string = n
        t.save(os.path.expanduser(f'~/.fonts/{n}.ttf'))
    subprocess.run(['fc-cache','-f'])
def surf(w, h): s = C.ImageSurface(C.FORMAT_ARGB32, w, h); return s, C.Context(s)
def img(s):
    a = np.ndarray((s.get_height(), s.get_width(), 4), np.uint8, bytes(s.get_data())).astype(np.float32); al = a[...,3:4]; c = np.where(al > 0, a[...,:3]*255/np.maximum(al,1), 0); return Image.fromarray(np.concatenate([c[...,::-1], al], -1).clip(0,255).astype(np.uint8), 'RGBA')
def noise():
    """R weiches FBM, G feine Koernung, B Zellen, A gestreckte Schlieren – alles kachelbar"""
    n = 512; rs = np.random.RandomState(5)
    def spec(lo, hi, p, ax=1, ay=1):
        fx = np.fft.fftfreq(n)[None]*n*ax; fy = np.fft.fftfreq(n)[:,None]*n*ay; f = np.hypot(fx, fy); m = np.where((f>=lo)&(f<=hi), 1/np.maximum(f,1)**p, 0); x = np.fft.ifft2(np.fft.fft2(rs.randn(n,n))*m).real; x = (x-x.mean())/x.std(); return (x*.2+.5).clip(0,1)
    pts = rs.rand(90,2)*n; yy, xx = np.mgrid[0:n,0:n]; d1 = np.full((n,n),1e9); d2 = d1.copy()
    for px, py in pts:
        dx = np.abs(xx-px); dx = np.minimum(dx,n-dx); dy = np.abs(yy-py); dy = np.minimum(dy,n-dy); d = np.hypot(dx,dy); d2 = np.where(d<d1,d1,np.minimum(d2,d)); d1 = np.minimum(d1,d)
    cell = ((d2-d1)/28).clip(0,1); a = np.stack([spec(1,60,1.5), spec(40,250,.4), cell, spec(2,120,1.1,.12,1)], -1); Image.fromarray((a[...,:3]*255).astype(np.uint8),'RGB').save(f'{OUT}/noise.webp', quality=92, method=6)
def leaf():
    """2x2: Bluetenwolke, Blattbueschel, Grasbueschel, Nadelbueschel – hell gemalt, Farbe kommt aus dem Shader"""
    S = 512; s, c = surf(S*2, S*2); rnd = random.Random(4)
    def cell(x, y): c.save(); c.translate(x*S, y*S); c.rectangle(0,0,S,S); c.clip()
    cell(0,0)
    pts = sorted([(rnd.gauss(0,.42), rnd.gauss(0,.42), rnd.random()) for _ in range(230)], key=lambda p: p[2])
    for x, y, k in pts:
        r = math.hypot(x,y)
        if r > .86: continue
        v = .62+.38*k; c.save(); c.translate(S/2+x*S*.5, S/2+y*S*.5); c.rotate(rnd.random()*6.28); q = S*.052*(1.15-r*.4)
        for i in range(5):
            c.rotate(math.tau/5); c.new_path(); c.move_to(0,0); c.curve_to(q*.6,-q*.3,q*.75,-q*1.0,q*.14,-q*1.12); c.line_to(0,-q*.95); c.line_to(-q*.14,-q*1.12); c.curve_to(-q*.75,-q*1.0,-q*.6,-q*.3,0,0); c.set_source_rgba(v,v*.97,v*.985,1); c.fill()
        c.arc(0,0,q*.2,0,7); c.set_source_rgba(v*.95,v*.62,v*.66,1); c.fill(); c.restore()
    c.restore(); cell(1,0)
    pts = sorted([(rnd.gauss(0,.42), rnd.gauss(0,.42), rnd.random()) for _ in range(330)], key=lambda p: p[2])
    for x, y, k in pts:
        if math.hypot(x,y) > .86: continue
        v = .5+.5*k; c.save(); c.translate(S/2+x*S*.5, S/2+y*S*.5); c.rotate(math.atan2(y,x)+rnd.gauss(0,.7)); q = S*.085; c.new_path(); c.move_to(-q*.5,0); c.curve_to(-q*.1,-q*.42,q*.5,-q*.3,q*.75,0); c.curve_to(q*.5,q*.3,-q*.1,q*.42,-q*.5,0); c.set_source_rgba(v,v,v*.9,1); c.fill(); c.set_source_rgba(v*.8,v*.8,v*.7,1); c.set_line_width(2); c.move_to(-q*.4,0); c.line_to(q*.6,0); c.stroke(); c.restore()
    c.restore(); cell(0,1)
    for i in range(54):
        x = S*(.5+rnd.gauss(0,.13)); h = S*rnd.uniform(.45,.95)*(1-abs(x/S-.5)*.9); b = (x-S/2)*rnd.uniform(.5,1.5)+rnd.gauss(0,18); w = S*rnd.uniform(.012,.024); g = C.LinearGradient(0,S,0,S-h); k = rnd.uniform(.75,1); g.add_color_stop_rgba(0,.42*k,.42*k,.42*k,1); g.add_color_stop_rgba(1,k,k,k*.9,1); c.set_source(g); c.new_path(); c.move_to(x-w,S); c.curve_to(x-w,S-h*.5,x+b*.4,S-h*.8,x+b,S-h); c.curve_to(x+b*.5+w,S-h*.75,x+w*1.4,S-h*.45,x+w,S); c.fill()
    c.restore(); cell(1,1)
    for i in range(420):
        a = rnd.uniform(-2.9,-.24); L = S*rnd.uniform(.25,.5); x0 = S/2+rnd.gauss(0,S*.14); y0 = S*.82-abs(rnd.gauss(0,S*.16)); v = rnd.uniform(.5,1); c.set_source_rgba(v*.92,v,v*.92,1); c.set_line_width(rnd.uniform(4,7)); c.move_to(x0,y0); c.line_to(x0+math.cos(a)*L*.5,y0+math.sin(a)*L*.5); c.stroke()
    c.restore(); im = img(s)
    # Farbe unter Alpha ausbluten lassen
    a = np.array(im).astype(np.float32); m = a[...,3]>40; a[...,:3][~m] = 170; Image.fromarray(a.astype(np.uint8),'RGBA').save(f'{OUT}/leaf.webp', quality=88, exact=True, method=6)
def text(c, s, x, y, size, col, font='DelaLatin', align=.5, stroke=None, sw=0, sk=0, maxw=None):
    c.save(); c.select_font_face(font, C.FONT_SLANT_NORMAL, C.FONT_WEIGHT_BOLD if 'Noto' in font else C.FONT_WEIGHT_NORMAL); c.set_font_size(size); e = c.text_extents(s)
    if maxw and e[2] > maxw: size *= maxw/e[2]; c.set_font_size(size); e = c.text_extents(s)
    c.translate(x, y)
    if sk: c.transform(C.Matrix(1, 0, sk, 1, 0, 0))
    c.move_to(-e[2]*align-e[0], 0); c.text_path(s)
    if stroke: c.set_source_rgba(*rgb(stroke)); c.set_line_width(sw); c.set_line_join(C.LINE_JOIN_ROUND); c.stroke_preserve()
    c.set_source_rgba(*rgb(col)); c.fill(); c.restore()
JP = 'Noto Sans CJK JP Black'
def signs():
    W, H = 512, 256; s, c = surf(1024, 1280)
    A = [('#ff2e63','#ffe94a','RAMEN','ラーメン 24時間','Suppe. Immer. Überall.'), ('#101a4a','#4af0ff','FILLER-TV','今日も何も起きない','Heute: Es passiert nichts'), ('#e8231a','#ffffff','SENPAI COLA','先輩コーラ','Er hat dich bemerkt!'), ('#14b8a6','#fff7c2','HAARGEL ULTRA','超ヘアジェル','Hält 900 Folgen'), ('#3b1d8f','#ffb7f5','ISEKAI REISEN','異世界旅行','Nur Hinfahrt'), ('#ffd21f','#1d1d28','PLOT ARMOR','主人公保険','Die Versicherung für Hauptfiguren'), ('#0f8f4f','#fff2d0','OMAS NUDELN','うめこの麺','Seit dem Dämonenkrieg'), ('#1d2233','#ff9a2e','MECHA-TÜV','巨大ロボ車検','Auch für Kanzelrost'), ('#ff7ac2','#ffffff','GLITZER+','変身はお早めに','Verwandlung in unter 3 Minuten'), ('#23232b','#c8ff3e','SCHREI-KURS','必殺技教室','Attacken richtig brüllen')]
    for i, (bg, fg, t, j, sub) in enumerate(A):
        c.save(); c.translate((i%2)*W, (i//2)*H); c.rectangle(0,0,W,H); c.clip(); c.set_source_rgba(*rgb(bg)); c.paint()
        c.set_source_rgba(*rgb(fg,.12))
        if i%3 == 0:
            for k in range(24): a0 = k/24*math.tau; c.move_to(W*.5,H*.5); c.arc(W*.5,H*.5,420,a0,a0+math.tau/48); c.close_path(); c.fill()
        elif i%3 == 1:
            for y in range(0,H,22):
                for x in range(0,W,22): r = 9*(1-y/H); c.new_path(); c.arc(x+(11 if (y//22)%2 else 0),y,max(.1,r),0,7); c.fill()
        else:
            for k in range(-6,22): c.move_to(k*44,0); c.line_to(k*44+22,0); c.line_to(k*44-90,H); c.line_to(k*44-112,H); c.close_path(); c.fill()
        text(c,j,W/2,64,42,fg,JP,maxw=440); text(c,t,W/2,158,92,fg,maxw=460); c.rectangle(0,190,W,66); c.set_source_rgba(*rgb(fg)); c.fill(); text(c,sub,W/2,234,34,bg,maxw=470)
        c.set_source_rgba(*rgb(fg)); c.set_line_width(12); c.rectangle(6,6,W-12,H-12); c.stroke(); c.restore()
    img(s).convert('RGB').save(f'{OUT}/signs.webp', quality=86, method=6)
def fx():
    """4x4 Partikel-Atlas a 128 px (weiss, wird eingefaerbt)"""
    S = 128; s, c = surf(S*4,S*4); rnd = random.Random(9)
    def cell(i): c.save(); c.translate((i%4)*S,(i//4)*S); c.rectangle(0,0,S,S); c.clip(); c.translate(S/2,S/2)
    def rad(r, st):
        g = C.RadialGradient(0,0,0,0,0,r); [g.add_color_stop_rgba(p,1,1,1,a) for p,a in st]; c.set_source(g); c.arc(0,0,r,0,7); c.fill()
    cell(0); rad(62,[(0,1),(.25,.75),(.6,.2),(1,0)]); c.restore()                              # Glut
    cell(1)
    for x,y,r in ((0,8,34),(-22,14,24),(24,12,25),(-8,-14,27),(16,-10,24)): c.new_path(); c.arc(x,y,r,0,7); c.set_source_rgba(.86,.86,.92,1); c.fill()
    for x,y,r in ((-3,3,28),(-22,9,17),(20,7,18),(-10,-18,20),(13,-14,17)): c.new_path(); c.arc(x,y,r,0,7); c.set_source_rgba(1,1,1,1); c.fill()
    c.restore()                                                                                 # Anime-Rauch
    cell(2); c.new_path(); [c.line_to(math.cos(i*math.pi/4)*(58 if i%2==0 else 9),math.sin(i*math.pi/4)*(58 if i%2==0 else 9)) for i in range(8)]; c.close_path(); c.set_source_rgba(1,1,1,1); c.fill(); rad(30,[(0,1),(1,0)]); c.restore()   # Funkelstern
    cell(3); c.new_path(); [c.line_to(math.cos(-math.pi/2+i*math.pi/5)*(56 if i%2==0 else 26),math.sin(-math.pi/2+i*math.pi/5)*(56 if i%2==0 else 26)) for i in range(10)]; c.close_path(); c.set_line_join(C.LINE_JOIN_ROUND); c.set_line_width(8); c.set_source_rgba(1,1,1,1); c.stroke_preserve(); c.fill(); c.restore()
    cell(4); c.scale(3.2,-3.2); c.new_path(); [c.line_to(16*math.sin(t/40*math.tau)**3,13*math.cos(t/40*math.tau)-5*math.cos(2*t/40*math.tau)-2*math.cos(3*t/40*math.tau)-math.cos(4*t/40*math.tau)) for t in range(40)]; c.close_path(); c.set_source_rgba(1,1,1,1); c.fill(); c.restore()
    cell(5); c.set_line_width(9); c.set_source_rgba(1,1,1,1); c.arc(0,0,50,0,7); c.stroke(); c.restore()   # Ring
    cell(6); c.new_path(); c.move_to(-60,0); c.curve_to(-20,-7,30,-7,60,0); c.curve_to(30,7,-20,7,-60,0); c.set_source_rgba(1,1,1,1); c.fill(); c.restore()  # Streifen
    cell(7); c.new_path(); c.move_to(0,48); c.curve_to(40,10,30,-30,6,-50); c.line_to(0,-38); c.line_to(-6,-50); c.curve_to(-30,-30,-40,10,0,48); g=C.LinearGradient(0,-50,0,50); g.add_color_stop_rgba(0,1,1,1,1); g.add_color_stop_rgba(1,1,.78,.86,1); c.set_source(g); c.fill(); c.restore()  # Bluetenblatt
    cell(8); c.new_path(); n=22; [c.line_to(math.cos(i/n*math.tau)*(60 if i%2==0 else 34+rnd.random()*8),math.sin(i/n*math.tau)*(60 if i%2==0 else 34+rnd.random()*8)) for i in range(n)]; c.close_path(); c.set_source_rgba(1,1,1,1); c.fill(); c.restore()  # Comic-Knall
    cell(9); c.new_path(); c.move_to(0,-58); c.curve_to(34,-14,38,20,22,42); c.curve_to(12,56,-12,56,-22,42); c.curve_to(-38,20,-20,4,-14,-22); c.curve_to(-6,-14,0,-30,0,-58); c.set_source_rgba(1,1,1,1); c.fill(); c.restore()  # Flamme
    cell(10); c.set_line_width(10); c.set_source_rgba(1,1,1,1); c.new_path(); c.move_to(-14,-54); c.line_to(16,-14); c.line_to(-10,-4); c.line_to(18,54); c.stroke(); c.restore()  # Blitz
    cell(11); c.set_source_rgba(1,1,1,1); c.set_line_width(12); [ (c.move_to(math.cos(a)*30,math.sin(a)*30), c.line_to(math.cos(a)*58,math.sin(a)*58), c.stroke()) for a in [i*math.tau/10 for i in range(10)] ]; c.restore()  # Strahlen
    cell(12); rad(62,[(0,.0),(.6,.05),(.82,.9),(.9,.9),(1,0)]); c.restore()  # Blase
    cell(13); c.scale(1,1); c.set_source_rgba(1,1,1,1); c.arc(-14,34,17,0,7); c.fill(); c.rectangle(-2,-48,8,82); c.fill(); c.move_to(6,-48); c.curve_to(14,-20,40,-24,30,6); c.curve_to(30,-10,14,-14,6,-16); c.close_path(); c.fill(); c.restore()  # Note
    cell(14); c.set_source_rgba(1,1,1,1); c.rectangle(-26,-26,52,52); c.fill(); c.restore()
    cell(15); rad(60,[(0,.9),(.5,.55),(1,0)]); c.restore()
    img(s).save(f'{OUT}/fx.webp', quality=90, exact=True, method=6)
def shouts():
    """Manga-Lautmalerei 2x5 a 512x204"""
    W, H = 512, 200; T = [('ドン!','#ffffff','#e8231a'),('KRACH!','#ffe94a','#1d1030'),('WUMMS!','#ff5a36','#1d1030'),('ズキュン','#ff8fd0','#5a0f4a'),('BAKA!','#ffffff','#2f6bff'),('ゴゴゴゴ','#c77dff','#1d1030'),('NICE!','#8dffb0','#0b3a2a'),('PERFEKT!','#ffe94a','#c4218a'),('BLOCK!','#8fe9ff','#0b2a5a'),('ガーン','#dfe6ff','#2a3150')]
    s, c = surf(W*2,H*5)
    for i,(t,f,o) in enumerate(T):
        c.save(); c.translate((i%2)*W+W/2,(i//2)*H+H/2); c.rotate(-.07); jp = ord(t[0]) > 1000; fn = JP if jp else 'DelaLatin'
        text(c,t,5,46,120,o,fn,stroke=o,sw=42,sk=-.18,maxw=380); text(c,t,0,40,120,f,fn,stroke='#ffffff',sw=20,sk=-.18,maxw=380); text(c,t,0,40,120,f,fn,stroke=o,sw=9,sk=-.18,maxw=380); c.restore()
    img(s).save(f'{OUT}/shouts.webp', quality=90, method=6)
if __name__ == '__main__':
    fonts(); noise(); leaf(); signs(); fx(); shouts(); [print(f, os.path.getsize(f'{OUT}/{f}')//1024,'KB') for f in os.listdir(OUT)]
