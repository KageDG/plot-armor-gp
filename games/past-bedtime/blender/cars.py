"""The eight toys. python3 cars.py [name ...] builds, bakes and packs them; python3 cars.py --look name renders a studio picture."""
from lib import *
import lib
R = {}
def car(f): R[f.__name__] = f; return f
FONT = os.path.join(HERE, 'BagelFatOne.ttf')

def wheel(r, w, rim, spokes=5, tyre=TYRE, tread=0, hub=None, style='spoke'):
    """turns around X, outside looks to +X"""
    P = [(r * .62, -w / 2), (r * .86, -w / 2), (r * .97, -w * .4), (r, -w * .24), (r, w * .24), (r * .97, w * .4), (r * .86, w / 2), (r * .66, w / 2), (r * .62, w * .42)]
    o = [lathe(P, tyre, seg=30, smooth=50)]
    if tread:
        for i in range(tread): a = i / tread * tau; o += [box((r * .2, r * .13, w * .5), tyre, (math.cos(a) * r * .99, math.sin(a) * r * .99, s * w * .27), .02, 1, (0, 0, math.degrees(a) + 14 * s)) for s in (-1, 1)]
    o.append(lathe([(r * .64, -w * .4), (r * .64, w * .38), (r * .6, w * .46), (r * .54, w * .44), (r * .52, w * .2), (0, w * .16)], rim, seg=26))
    if style == 'spoke':
        for i in range(spokes): a = i / spokes * 360; o.append(box((r * .5, r * .17, w * .18), rim, (math.cos(rad(a)) * r * .3, math.sin(rad(a)) * r * .3, w * .3), .02, 2, (0, 0, a), (1, 1)))
    elif style == 'dish': o.append(lathe([(r * .54, w * .3), (r * .4, w * .42), (r * .2, w * .5), (0, w * .52)], rim, seg=24, curve=3))
    elif style == 'star': o.append(poly([(math.cos(i * tau / 10) * r * (.52 if i % 2 == 0 else .27), math.sin(i * tau / 10) * r * (.52 if i % 2 == 0 else .27)) for i in range(10)], w * .24, rim, (0, 0, w * .34), bevel=.02))
    o.append(cyl(r * .17, w * .3, hub or rim, (0, 0, w * .42), bevel=.03, seg=18)); return move(o, rot=(0, 90, 0))
def eyes(x, y, z, r, look=(0, 0), white=WHITE, dark=BLACK, tilt=0):
    o = []
    for s in (-1, 1): o += [ball(r, white, (s * x, y, z), (.82, .5, 1.05), 20, 14, (tilt, 0, s * -12)), ball(r * .55, dark, (s * (x + look[0] * s), y + r * .3, z + look[1]), (.85, .5, 1.05), 16, 12), ball(r * .17, glow('#ffffff', .4), (s * x + r * .16, y + r * .56, z + look[1] + r * .22), 1, 10, 8)]
    return o

@car
def dash():
    red = paint('#d3142c'); cream = paint('#ffe9c4', .1, .3); trim = CHROME; o = []
    # body: a low coupe with full hips
    S = lambda y, w, zb, zs, zt, wt: (y, [(0, zb), (w * .8, zb), (w, zb + .1), (w * 1.02, zs), (w * .93, zt - .05), (wt, zt), (0, zt + .025)])
    shell = loft([S(-1.52, .7, .36, .5, .7, .5), S(-1.45, .86, .24, .5, .84, .68), S(-1.05, .97, .2, .55, .93, .76), S(-.45, .93, .2, .52, .9, .72), S(.2, .9, .2, .5, .85, .68), S(.8, .95, .2, .5, .81, .7), S(1.25, .9, .22, .45, .72, .64), S(1.5, .72, .28, .42, .62, .5), S(1.56, .6, .34, .44, .56, .42)], red, 2); o.append(shell)
    C = lambda y, w, z, wt: (y, [(0, .78), (w, .78), (w * .985, .86), (wt, z - .05), (wt * .86, z), (0, z + .02)])
    o.append(loft([C(-1.02, .6, .88, .56), C(-.86, .68, .98, .58), C(-.4, .72, 1.27, .55), C(.05, .71, 1.29, .54), C(.38, .69, 1.1, .57), C(.72, .62, .88, .55)], GLASS, 2))
    roof = loft([(y, [(0, 1.18), (w, 1.18), (w * .96, z), (0, z + .015)]) for y, w, z in ((-.5, .5, 1.27), (-.42, .56, 1.305), (0, .565, 1.32), (.14, .52, 1.3))], red, 2); o.append(roof)
    for s in (-1, 1):
        o.append(tube([(s * .6, -.98, .86), (s * .57, -.72, 1.09), (s * .545, -.38, 1.285), (s * .54, .08, 1.29), (s * .575, .42, 1.09), (s * .63, .74, .86)], .032, red, seg=8))
        o.append(tube([(s * .7, -.12, .8), (s * .57, -.15, 1.27)], .03, red, seg=8, res=2))
        o += [cyl(.17, .1, trim, (s * .56, 1.4, .56), (90, 0, 0), .03, 24), ball(.135, glow('#fff1cf', .62), (s * .56, 1.44, .56), (1, .45, 1), 18, 12)]
        o += [cyl(.1, .06, trim, (s * .36, -1.5, .6), (90, 0, 0), .02, 20), cyl(.075, .08, glow('#ff2a2a', .55), (s * .36, -1.51, .6), (90, 0, 0), .02, 18), cyl(.1, .06, trim, (s * .6, -1.46, .6), (90, 0, 0), .02, 20), cyl(.075, .08, glow('#ff2a2a', .55), (s * .6, -1.47, .6), (90, 0, 0), .02, 18)]
        o += [cyl(.07, .3, trim, (s * .3, -1.5, .3), (90, 0, 0), .02, 18, hollow=.05), box((.1, .05, .1), red, (s * .8, .46, .93), .03, 2), box((.17, .1, .12), red, (s * .9, .44, .97), .04, 3), box((.05, .5, .14), DARK, (s * .945, -.35, .62), .02, 2)]
        for y in (-.96, .98): o.append(cyl(.5, .16, DARK, (s * .87, y, .42), (0, 90, 0), .03, 28))
        o.append(tube([(s * .97, -.6, .27), (s * .97, .55, .27)], .035, trim, seg=8, res=2))
    o += [box((.9, .08, .12), DARK, (0, 1.52, .42), .03, 2), tube([(-.72, 1.42, .3), (-.4, 1.6, .29), (.4, 1.6, .29), (.72, 1.42, .3)], .05, trim, seg=10), tube([(-.78, -1.36, .4), (-.42, -1.57, .4), (.42, -1.57, .4), (.78, -1.36, .4)], .05, trim, seg=10)]
    o += [box((1.6, .34, .05), red, (0, -1.36, 1.12), .02, 2, (-7, 0, 0))] + [box((.06, .22, .24), red, (s * .55, -1.34, .99), .02, 2) for s in (-1, 1)] + [box((.05, .4, .16), red, (s * .81, -1.36, 1.12), .02, 2) for s in (-1, 1)]
    
    st = [strip(s * .17 - .1, s * .17 + .1, a, b, cream, t) for s in (-1, 1) for t, a, b in ((shell, .74, 1.5), (roof, -.46, .1), (shell, -1.48, -1.0))]
    body = join(o + st)
    return dict(body=body, wheels=[(wheel(.42, .34, GOLD, 5), [(.86, .98, .42)]), (wheel(.46, .42, GOLD, 5), [(.86, -.96, .46)])], roof=(0, -.1, 1.33), tail=(0, -1.45, .75), nose=(0, 1.55, .5), key=(0, -.62, 1.2), name='Dash')

@car
def quackers():
    y = soft('#ffc917', .55, .28); o_ = soft('#ff7a1a', .5, .3); blue = plastic('#1f6fe0')
    b = [ball(.86, y, (0, -.12, .98), (1, 1.2, .74)), ball(.5, y, (0, .42, 1.12), (1.1, 1, .95)), ball(.5, y, (0, -.85, 1.2), (.75, 1, .6), rot=(30, 0, 0)), ball(.3, y, (0, -1.22, 1.44), (.8, 1, .6), rot=(36, 0, 0)), ball(.16, y, (0, -1.42, 1.62), (.8, 1, .7), rot=(40, 0, 0)), ball(.64, y, (0, .5, 1.92), (1, 1, .95)), cyl(.42, .5, y, (0, .46, 1.45), bevel=.1)]
    for s in (-1, 1): b += [ball(.5, y, (s * .72, -.22, 1.1), (.36, 1.12, .66), rot=(12, 0, s * 8)), ball(.24, y, (s * .84, -.76, 1.26), (.36, 1.1, .6), rot=(26, 0, 0))]
    b += [ball(.12, y, (0, .42, 2.56), (.7, .9, 1.2), rot=(-25, 0, 0)), ball(.09, y, (.03, .26, 2.6), (.7, .9, 1.4), rot=(20, 0, 0))]
    duck = fuse(b, .045, 7, .22)
    beak = fuse([ball(.3, o_, (0, 1.14, 1.86), (1.12, 1, .4), rot=(-8, 0, 0)), ball(.24, o_, (0, 1.36, 1.9), (1.05, .7, .3), rot=(14, 0, 0)), ball(.26, o_, (0, 1.12, 1.72), (.95, .9, .32), rot=(6, 0, 0))], .03, 3, .35)
    o = [duck, beak] + eyes(.33, .93, 2.1, .17, (0, .02))
    # little pool-toy kart
    P = lambda y, w, z: (y, [(0, .3), (w * .85, .3), (w, .42), (w, z - .08), (w * .9, z), (0, z)])
    o.append(loft([P(-1.45, .62, .66), P(-1.2, .86, .74), P(0, .94, .72), P(1.1, .84, .72), P(1.48, .56, .62)], blue, 2)); o += [tube([(math.cos(a) * .97, math.sin(a) * 1.42, .62) for a in np.linspace(i * tau / 12, (i + 1) * tau / 12, 7)], .14, plastic(['#f4f1ea', '#e8323c'][i % 2]), seg=14, res=1, caps=False) for i in range(12)]
    for s in (-1, 1): o += [cyl(.12, .06, glow('#fff1cf', .6), (s * .4, 1.5, .5), (90, 0, 0), .02, 18), cyl(.09, .05, glow('#ff2a2a', .55), (s * .4, -1.5, .5), (90, 0, 0), .02, 16)]
    return dict(body=join(o), wheels=[(wheel(.4, .34, plastic('#ffffff'), style='dish', hub=plastic('#e8323c')), [(.92, .92, .4), (.92, -.92, .4)])], roof=(0, .45, 2.5), tail=(0, -1.4, .9), nose=(0, 1.5, .5), key=(0, -.8, 1.55), name='Quackers')

@car
def timber():
    w = wood('#d9a566', .5); w2 = wood('#b9773c', .5); red = plastic('#d8402f', .4, .15); blue = plastic('#2c6fb3', .4, .15); o = []
    side = [(-1.5, .34), (-1.5, .86), (-1.2, .98), (-.98, 1.0), (-.8, .8), (-.05, .74), (.1, .98), (.3, 1.02), (.62, .84), (1.36, .72), (1.52, .56), (1.52, .34)]
    o.append(poly(side, 1.24, w, rot=(90, 0, 90), bevel=.1, seg=3)); o += [poly([(a * .985, b * .97 + .02) for a, b in side], .1, m, (s * .66, 0, 0), (90, 0, 90), .04, 2) for s, m in ((-1, blue), (1, blue))]
    for y in (-.95, .95): o.append(cyl(.09, 1.95, w2, (0, y, .42), (0, 90, 0), .03, 14))
    o += [cyl(.27, .5, red, (0, -.42, .98), bevel=.1, r2=.21), ball(.31, wood('#ecc794', .45), (0, -.42, 1.46), (1, 1, .97), 24, 18)] + eyes(.11, -.14, 1.5, .045, white=BLACK)
    o += [lathe([(.325, 1.5), (.33, 1.6), (.27, 1.74), (.12, 1.83), (0, 1.84)], red, (0, -.42, 0), seg=24, curve=3), box((.34, .3, .05), red, (0, -.1, 1.55), .02, 2, (-8, 0, 0)), ball(.05, WHITE, (0, -.42, 1.85), 1, 12, 8)]
    o += [torus(.17, .035, w2, (0, .06, 1.17), (62, 0, 0), 20, 8), cyl(.03, .3, w2, (0, .15, 1.07), (62, 0, 0), .01, 8)]
    for s in (-1, 1): o += [cyl(.13, .1, plastic('#ffd35a', .4), (s * .38, 1.52, .55), (90, 0, 0), .03, 20), cyl(.1, .08, red, (s * .4, -1.5, .62), (90, 0, 0), .02, 18)]
    o.append(cyl(.25, .04, WHITE, (.72, -.52, .6), (0, 90, 0), .01, 24)); o.append(cyl(.25, .04, WHITE, (-.72, -.52, .6), (0, 90, 0), .01, 24)); o += [text('7', .05, BLACK, .42, FONT, (s * .745, -.52, .6), (90, 0, 90 * s), .01, 1) for s in (-1, 1)]
    body = join(o)
    def grain(p, c):
        k = (c[:, 0] > .68) & (c[:, 1] > .4) & (c[:, 2] < .7) & (c[:, 0] > c[:, 2] + .15); v = .92 + .08 * np.sin(p[:, 2] * 34 + 2.2 * np.sin(p[:, 1] * 2.3) + p[:, 0] * 9); return np.where(k[:, None], c * v[:, None], c)
    tone(body, grain); wh = [cyl(.42, .28, w2, rot=(0, 90, 0), bevel=.07, seg=30), cyl(.27, .3, red, (.01, 0, 0), (0, 90, 0), .03, 26), cyl(.1, .36, w, (.02, 0, 0), (0, 90, 0), .04, 16)]
    return dict(body=body, wheels=[(wh, [(.88, .95, .42), (.88, -.95, .42)])], roof=(0, -.42, 1.85), tail=(0, -1.45, .8), nose=(0, 1.5, .5), key=(0, -1.1, 1.0), name='Timber')

@car
def ticktock():
    teal = paint('#0c8f8a', .75, .28); tin = STEEL; brass = BRASS; o = []; cream = paint('#f7e3b0', .3, .35); red = paint('#c8262b', .6)
    # lacquered tin beetle
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=40, v_segments=24, radius=1)
    for v in bm.verts:
        v.co = Vector((v.co.x * .93, v.co.y * 1.26 - .16, v.co.z * .98 + .5))
        if v.co.z < .42: v.co.z = .42
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=.002); sh = finish(bm_obj(bm), teal, smooth=50)
    o.append(sh)
    def on(x, y): z = .5 + .98 * math.sqrt(max(0, 1 - (x / .93) ** 2 - ((y + .16) / 1.26) ** 2)); n = Vector((x / .8649, (y + .16) / 1.5876, (z - .5) / .9604)).normalized(); return Vector((x, y, z)), n
    for s in (-1, 1):
        for x, y, q in ((.42, .22, .17), (.5, -.38, .2), (.34, -.92, .15), (.74, -.02, .11), (.7, -.74, .1)):
            for r, m_ in ((q, cream), (q * .5, red)):
                p, n = on(s * x, y); d = cyl(r, .05, m_, bevel=.02, seg=24, bseg=2); d.data.transform(Matrix.Translation(p + n * (.012 if r == q else .03)) @ n.to_track_quat('Z', 'Y').to_matrix().to_4x4()); o.append(d)
    o.append(tube([on(0, y)[0] + on(0, y)[1] * .004 for y in np.linspace(-1.4, .62, 16)], .022, brass, seg=8, res=1)); o.append(tube([on(x, .62 - .5 * x * x)[0] for x in np.linspace(-.8, .8, 17)], .028, brass, seg=8, res=1))
    o.append(tube([(math.cos(a) * .98, math.sin(a) * 1.33 - .16, .44) for a in np.linspace(0, tau, 24, False)], .06, brass, closed=True, seg=10, res=2)); o.append(cyl(.9, .3, tin, (0, -.16, .32), bevel=.05, seg=32)); o[-1] = move(o[-1], scale=(1, 1.35, 1))
    o += [ball(.56, red, (0, 1.12, .66), (1, .82, .8), 28, 18), torus(.5, .04, brass, (0, .92, .68), (90, 0, 0), 28, 8, (1.02, 1, .82))]
    for s in (-1, 1):
        o += [cyl(.17, .12, brass, (s * .3, 1.46, .82), (75, 0, s * -20), .03, 22), ball(.13, glow('#ffe9a0', .6), (s * .31, 1.52, .84), 1, 18, 12), tube([(s * .2, 1.3, 1.05), (s * .34, 1.5, 1.42), (s * .5, 1.82, 1.5)], .025, brass, seg=8), ball(.07, red, (s * .5, 1.83, 1.5), 1, 12, 10)]
        o += [cyl(.08, .06, glow('#ff2a2a', .55), (s * .4, -1.4, .56), (90, 0, 0), .02, 16)]
        for y in (-.9, 0, .8): o.append(ball(.035, brass, (s * .955, y * .9 - .1, .52), 1, 8, 6))
    k = [cyl(.075, .62, brass, (0, 0, .2), bevel=.02, seg=16)] + [torus(.23, .07, brass, (s * .27, 0, .66), (90, 0, 0), 22, 10) for s in (-1, 1)] + [box((.2, .12, .2), brass, (0, 0, .62), .04, 2)]
    return dict(body=join(o), key_mesh=join(k), wheels=[(wheel(.4, .3, paint('#f7e3b0', .3), style='dish', hub=red), [(.95, .86, .4), (.95, -.86, .4)])], roof=(0, .1, 1.45), tail=(0, -1.4, .7), nose=(0, 1.55, .5), key=(0, -.35, 1.44), name='Tick-Tock')

@car
def blocko():
    c = [plastic(x, .22, .3) for x in ('#e4262c', '#ffcb12', '#1c62c9', '#f4f4f2', '#23232a', '#18a04a')]; r, y, b, w, k, g = c; o = []
    def brick(nx, ny, h, m, x, y_, z, studs=True):
        u = .46; q = [box((nx * u - .02, ny * u - .02, h - .015), m, (x, y_, z + h / 2), .025, 2)]
        if studs: q += [cyl(.135, .1, m, (x + (i - (nx - 1) / 2) * u, y_ + (j - (ny - 1) / 2) * u, z + h + .04), bevel=.02, seg=16, bseg=2) for i in range(nx) for j in range(ny)]
        return q
    o += brick(4, 6, .2, k, 0, 0, .34, False) + brick(4, 2, .32, r, 0, 1.0, .54) + brick(4, 4, .32, b, 0, -.46, .54, False) + brick(4, 1, .16, y, 0, 1.23, .4, False)
    o += brick(4, 1, .5, r, 0, .3, .86, False) + brick(4, 2, .16, w, 0, 0, 1.36) + [box((1.62, .06, .36), GLASS, (0, .55, 1.14), .02, 2), box((1.84, .3, .08), y, (0, .62, 1.38), .02, 2)] + [text('5', .06, w, .5, FONT, (s * .93, -.92, 1.12), (90, 0, 90 * s), .012, 1) for s in (-1, 1)]
    o += brick(1, 3, .5, y, -.69, -.92, .86, False) + brick(1, 3, .5, y, .69, -.92, .86, False) + brick(4, 1, .5, g, 0, -1.38 + .23, .86) + brick(2, 1, .5, r, 0, -.7, .86) + brick(1, 1, .3, b, -.23, -.72, 1.36) + brick(1, 1, .3, g, .23, -.72, 1.36)
    for s in (-1, 1): o += [cyl(.13, .1, glow('#fff1cf', .62), (s * .66, 1.5, .7), (90, 0, 0), .02, 18), cyl(.09, .06, glow('#ff2a2a', .55), (s * .7, -1.4, .7), (90, 0, 0), .02, 16)]
    o += [box((1.3, .12, .16), w, (0, 1.48, .48), .03, 2)]
    for i in range(5): o.append(box((.1, .14, .1), k, ((i - 2) * .24, 1.5, .48), .02, 1))
    return dict(body=join(o), wheels=[(wheel(.44, .4, y, style='star', tread=14, hub=r), [(.98, .92, .44), (.98, -.92, .44)])], roof=(0, 0, 1.55), tail=(0, -1.4, .9), nose=(0, 1.55, .5), key=(0, -.2, 1.5), name='Blocko')

@car
def boo():
    gh = Mat('#b9ffd0', .35, soft=.9, glow=.3); pur = paint('#5b2bd0', .35, .3); o = []
    b = [ball(.62, gh, (0, -.2, 1.75), (1, .95, 1.02)), cyl(.6, .9, gh, (0, -.2, 1.25), bevel=.1, r2=.61, seg=32), ball(.24, gh, (-.68, .05, 1.42), (1.5, .75, .75), rot=(0, 28, 30)), ball(.24, gh, (.68, .05, 1.42), (1.5, .75, .75), rot=(0, -28, -30)), ball(.16, gh, (0, -.42, 2.38), (.9, 1, 1.3), rot=(35, 0, 0))]
    o.append(fuse(b, .045, 7, .25)); o += [ball(.13, BLACK, (s * .23, .36, 1.86), (.85, .5, 1.25), 18, 14) for s in (-1, 1)] + [ball(.13, BLACK, (0, .38, 1.58), (1, .4, .72), 18, 12)] + [ball(.09, soft('#ff8fb4', .5), (s * .42, .3, 1.66), (1, .4, .6), 14, 10) for s in (-1, 1)] + [ball(.035, glow('#ffffff', .4), (s * .23 + .04, .44, 1.93), 1, 8, 6) for s in (-1, 1)]
    P = lambda y, w, z: (y, [(0, .26), (w * .9, .26), (w, .4), (w, z - .12), (w * .88, z), (0, z + .03)])
    o.append(loft([P(-1.4, .55, .92), P(-1.15, .88, 1.05), P(-.5, .98, 1.0), P(.3, .97, .9), P(1.05, .84, .82), P(1.42, .5, .72)], pur, 2))
    o.append(tube([(math.copysign(abs(math.cos(a)) ** .75, math.cos(a)) * 1.02, math.copysign(abs(math.sin(a)) ** .85, math.sin(a)) * 1.48, .42) for a in np.linspace(0, tau, 28, False)], .17, rubber('#26232e', .6), closed=True, seg=12, res=2)); o.append(tube([(math.copysign(abs(math.cos(a)) ** .75, math.cos(a)) * 1.17, math.copysign(abs(math.sin(a)) ** .85, math.sin(a)) * 1.62, .43) for a in np.linspace(0, tau, 28, False)], .04, glow('#ff3fd0', .55), closed=True, seg=8, res=2))
    o += [torus(.24, .04, CHROME, (0, .55, 1.2), (60, 0, 0), 20, 8), cyl(.04, .4, CHROME, (0, .66, 1.05), (60, 0, 0), .01, 8), cyl(.035, 1.9, CHROME, (0, -1.2, 1.9), bevel=.01, seg=10), ball(.1, glow('#7dfcff', .8), (0, -1.2, 2.88), 1, 14, 10), cyl(.09, .14, CHROME, (0, -1.2, 1.02), bevel=.03, seg=14)]
    o += [poly([(math.cos(i * tau / 10 + pi / 2) * (.2 if i % 2 == 0 else .09), math.sin(i * tau / 10 + pi / 2) * (.2 if i % 2 == 0 else .09)) for i in range(10)], .05, glow('#ffe23d', .5), (0, 1.36, .78), (62, 0, 0), .015)]
    for s in (-1, 1): o += [ball(.13, glow('#fff1cf', .62), (s * .5, 1.32, .72), (1, .6, .8), 16, 10)]
    return dict(body=join(o), wheels=[(wheel(.32, .26, CHROME, style='dish'), [(.8, .85, .32), (.8, -.85, .32)])], roof=(0, -.2, 2.38), tail=(0, -1.6, .8), nose=(0, 1.65, .5), key=(0, -1.0, 1.08), name='Boo')

@car
def rexy():
    g = soft('#35b04a', .35, .34); lt = soft('#d8ec8a', .35, .36); dk = soft('#1b7a3c', .3, .36); o = []
    b = [ball(.62, g, (0, -.3, 1.3), (.95, 1.12, .92), rot=(28, 0, 0)), ball(.44, g, (0, .18, 1.8), (.9, .95, 1.05)), ball(.4, g, (0, .5, 2.3), (.98, 1, .86)), ball(.33, g, (0, .95, 2.2), (1.02, 1.15, .62)), ball(.29, g, (0, .92, 1.98), (.95, 1.1, .4), rot=(8, 0, 0)), ball(.36, g, (0, -.95, 1.08), (.85, 1.2, .8)), ball(.24, g, (0, -1.45, 1.02), (.8, 1.3, .8)), ball(.13, g, (0, -1.86, 1.12), (.8, 1.5, .8), rot=(-18, 0, 0))]
    for s in (-1, 1): b += [ball(.36, g, (s * .42, -.22, 1.0), (.72, 1.05, 1.1)), cyl(.18, .4, g, (s * .45, -.12, .76), bevel=.06), ball(.22, g, (s * .46, .08, .66), (.95, 1.45, .5)), ball(.12, g, (s * .42, .48, 1.62), (.8, 1.5, .8), rot=(-25, 0, 0)), ball(.17, g, (s * .22, .62, 2.55), (.9, 1, .8))]
    b += [ball(.5, lt, (0, .06, 1.32), (.75, .96, 1.05), rot=(28, 0, 0)), ball(.33, lt, (0, .34, 1.78), (.72, .92, 1))]
    o.append(fuse(b, .045, 5, .26)); 
    for i in range(7): t = i / 6; p = [(0, .18, 2.68), (0, -.12, 2.36), (0, -.34, 2.02), (0, -.72, 1.74), (0, -1.08, 1.5), (0, -1.42, 1.32), (0, -1.76, 1.3)][i]; k = .3 - .1 * abs(t - .45) * 2; o.append(poly([(-k * .62, -.06), (-k * .5, k * .5), (0, k * 1.15), (k * .5, k * .5), (k * .62, -.06)], .1, dk, p, (90, 0, 90), .045, 3, curve=4)); move(o[-1], (0, 0, 0))
    for s in (-1, 1): o += [ball(.115, WHITE, (s * .24, .76, 2.6), (.8, .8, 1), 16, 12), ball(.065, BLACK, (s * .27, .84, 2.62), (.8, .8, 1), 12, 10), ball(.03, BLACK, (s * .12, 1.31, 2.28), 1, 8, 6)] + [lathe([(.04, 0), (0, -.1)], WHITE, (s * (.13 + i * .045), 1.2 - i * .12, 2.06), seg=8) for i in range(4)]
    board = plastic('#ff7a1a'); o.append(poly([(math.copysign(abs(math.cos(a)) ** .6, math.cos(a)) * .72, math.copysign(abs(math.sin(a)) ** .6, math.sin(a)) * 1.55) for a in np.linspace(0, tau, 40, False)], .13, board, (0, 0, .52), bevel=.05, seg=3)); o.append(poly([(math.copysign(abs(math.cos(a)) ** .6, math.cos(a)) * .64, math.copysign(abs(math.sin(a)) ** .6, math.sin(a)) * 1.45) for a in np.linspace(0, tau, 40, False)], .02, rubber('#2b2a35', .85), (0, 0, .595), bevel=.005, seg=1))
    for y in (-.95, .95): o += [box((.5, .4, .12), STEEL, (0, y, .4), .04, 2), cyl(.06, 1.5, STEEL, (0, y, .32), (0, 90, 0), .01, 12)]
    return dict(body=join(o), wheels=[(wheel(.32, .36, plastic('#ffd21f'), style='dish', tyre=soft('#ffd21f', .4)), [(.72, .95, .32), (.72, -.95, .32)])], roof=(0, .35, 2.68), tail=(0, -1.5, .7), nose=(0, 1.55, .5), key=(0, -.85, 1.72), name='Rexy')

@car
def orbit():
    w = plastic('#f2f3f5', .28, .5); or_ = plastic('#ff6a1a', .3, .4); gr = plastic('#8a90a0', .4); o = []
    P = lambda y, a, zb, zt: (y, [(0, zb), (a * .85, zb), (a, zb + .14), (a, zt - .14), (a * .82, zt), (0, zt + .02)])
    o.append(loft([P(-1.4, .5, .5, .95), P(-1.2, .74, .4, 1.08), P(-.4, .8, .36, 1.04), P(.5, .78, .36, .98), P(1.15, .66, .4, .9), P(1.42, .4, .5, .78)], w, 2)); o.append(torus(.7, .09, or_, (0, .12, 1.02), seg=36, seg2=12, scale=(1, 1.1, 1)))
    o += [box((1.66, .22, .1), or_, (0, -1.02, 1.07), .04, 2), box((.5, .5, .08), DARK, (0, .95, .97), .03, 2, (-8, 0, 0))]
    for i in range(3): o.append(cyl(.05, .05, glow(['#5dff8a', '#ffd23e', '#ff4a4a'][i], .6), ((i - 1) * .14, .98, 1.02), bevel=.01, seg=10))
    # the pilot
    o += [cyl(.34, .5, w, (0, .05, 1.15), bevel=.14, seg=26), ball(.42, w, (0, .08, 1.66), 1, 28, 20), ball(.33, Mat('#ffb52e', .08, 1), (0, .24, 1.68), (.95, .92, .82), 24, 16), torus(.3, .04, or_, (0, .3, 1.68), (90, 0, 0), 26, 8, (1, 1, .84))] + [cyl(.09, .12, or_, (s * .43, .06, 1.66), (0, 90, 0), .03, 16) for s in (-1, 1)] + [ball(.15, w, (s * .4, .2, 1.18), (1, 1.4, .9), 16, 12) for s in (-1, 1)]
    o += [cyl(.03, .6, STEEL, (.52, -1.0, 1.4), bevel=.01, seg=8), lathe([(0, 0), (.16, .03), (.28, .11), (.33, .2), (.31, .2), (.26, .12), (0, .03)], w, (.52, -1.0, 1.68), (-50, 0, 0), 24), ball(.05, or_, (.52, -.83, 1.84), 1, 10, 8), cyl(.018, .9, STEEL, (-.55, -1.0, 1.55), bevel=.005, seg=6), ball(.055, glow('#ff4a4a', .75), (-.55, -1.0, 2.02), 1, 12, 8)]
    for s in (-1, 1):
        o += [cyl(.17, .75, STEEL, (s * .28, -1.4, .74), (90, 0, 0), .06, 20), lathe([(.13, 0), (.2, .12), (.24, .24), (.2, .24), (.12, .06)], DARK, (s * .28, -1.72, .74), (90, 0, 0), 20), cyl(.1, .03, glow('#5fc8ff', .7), (s * .28, -1.8, .74), (90, 0, 0), .01, 16)]
        o += [ball(.12, glow('#fff1cf', .62), (s * .42, 1.32, .72), (1, .5, .8), 16, 10), box((.3, .07, .07), gr, (s * .84, .95, .52), .02, 2), box((.3, .07, .07), gr, (s * .84, -.95, .52), .02, 2), box((.02, .5, .16), or_, (s * .805, -.2, .72), .008, 1)]
    dome = lathe([(.68 * math.cos(a), .92 * math.sin(a)) for a in np.linspace(0, pi / 2, 12)], Mat('#bfe6ff', .04, glass=True), (0, .12, 1.05), seg=32, scale=(1, 1.1, 1))
    return dict(body=join(o), glass=dome, wheels=[(wheel(.48, .44, or_, style='dish', tread=12, tyre=rubber('#3a3b45', .7), hub=w), [(1.0, .98, .48), (1.0, -.98, .48)])], roof=(0, .1, 2.0), tail=(0, -1.45, .95), nose=(0, 1.55, .5), key=(0, -.72, 1.12), name='Orbit')

def look(names, path, size=(1500, 620), cols=4):
    """a studio shot to judge the shapes"""
    s = reset(); world('#2a2f45', .55); g = box((200, 200, .1), Mat('#5a5570', .5), (0, 0, -.05), 0); g.data.materials.append(uber()); rows = -(-len(names) // cols)
    for i, n in enumerate(names):
        k = R[n](); parts = [k['body']]
        for wh, pos in k['wheels']:
            w = join(wh) if isinstance(wh, list) else wh
            for x, y, z in pos: parts += [move(copy(w), (x, y, z)), move(copy(w), (-x, y, z), scale=(-1, 1, 1))]
            bpy.data.objects.remove(w)
        if 'key_mesh' in k: parts.append(move(k['key_mesh'], k['key'], (0, 0, 35)))
        o = join(parts); o.data.materials.clear(); o.data.materials.append(uber()); M = ((i % cols - (cols - 1) / 2) * 3.9, -(i // cols) * 4.6, 0); move(o, M, (0, 0, 205))
        if 'glass' in k: q = k['glass']; q.data.materials.clear(); q.data.materials.append(glassy()); move(q, M, (0, 0, 205))
    cy = -(rows - 1) * 2.3; softbox((-7, -9 + cy, 9), (0, cy, 1), (6, 4), 900, (1, .86, .7)); softbox((9, -2 + cy, 6), (0, cy, 1), (3, 6), 420, (.55, .7, 1)); softbox((0, 9 + cy, 7), (0, cy, 1), (10, 2), 600, (1, .75, .9))
    camera((0, -24 + cy, 11 + rows * 2.2), (0, cy, .9), 62 if cols > 2 else 50); shoot(path, *size, samples=40)

if __name__ == '__main__':
    A = sys.argv[1:]
    if A and A[0] == '--look': look(A[2:] or list(R), A[1], cols=min(4, len(A[2:]) or 4), size=(1500, 620 if 0 < len(A[2:]) <= 4 else 1000)); sys.exit()
    reset(); P = Pack()
    for n in A or R:
        k = R[n](); print(n, flush=True); X = {q: [round(k[q][0], 3), round(k[q][2], 3), round(-k[q][1], 3)] for q in ('roof', 'tail', 'nose', 'key')}; W = []
        for i, (wh, pos) in enumerate(k['wheels']): w = join(wh) if isinstance(wh, list) else wh; P.add(f'{n}.w{i}', ao(w, .5)); W += [[i, x, z, -y] for x, y, z in pos]
        full = ao(k['body'], 1.3, 64, ground=0); lo = copy(full); mod(lo, 'DECIMATE', ratio=min(1, 3600 / max(1, sum(len(f.vertices) - 2 for f in lo.data.polygons)))); lo = bake_mods(lo); P.add(n + '.lo', lo); P.add(n, full, dict(wheels=W, mounts=X, title=k['name']))
        if 'glass' in k: P.add(n + '.glass', k['glass'])
        if 'key_mesh' in k: P.add(n + '.key', ao(k['key_mesh'], .5))
    P.save('cars.bin')
