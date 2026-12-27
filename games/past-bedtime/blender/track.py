"""Track parts: the bendable plastic road, the special pieces, supports. python3 track.py [--look file name ...]"""
from lib import *
FONT = os.path.join(HERE, 'BagelFatOne.ttf'); R = {}
def part(f): R[f.__name__] = f; return f
# The road is stored in mask colours; the game swaps them for the colours of the room: red = road, green = rail, blue = connector, white = print
ROAD = Mat('#ff0000', .27, 0, .5); RAIL = Mat('#00ff00', .24, soft=.45); CLIP = Mat('#0000ff', .34, 0, .3); PRINT = Mat('#ffffff', .4); SEAM = Mat('#800000', .5)

@part
def road():
    """10 units of road, 10 wide between the rails"""
    half = [(0, 0), (2.5, 0), (4.62, 0), (4.84, .07), (4.93, .25), (4.96, .72), (5.04, .88), (5.2, .95), (5.36, .88), (5.44, .72), (5.46, 0), (5.42, -.42), (5.28, -.5), (5.1, -.46), (4.98, -.22), (2.5, -.22), (0, -.22)]
    prof = half + [(-x, z) for x, z in half[-2:0:-1]]; n = len(prof); ys = [0, .05, .14, 1.2, 2.5, 3.75, 5, 6.25, 7.5, 8.8, 9.86, 9.95, 10]; bm = bmesh.new(); rows = []
    for y in ys:
        e = min(y, 10 - y); d = .035 if e == 0 else .01 if e < .06 else 0; rows.append([bm.verts.new((x * (1 - d * .06), y, z - (d if z > -.2 else -d))) for x, z in prof])
    for a, b in zip(rows, rows[1:]):
        for i in range(n): bm.faces.new((a[i], b[i], b[(i + 1) % n], a[(i + 1) % n]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); o = finish(bm_obj(bm), ROAD, smooth=44)
    def two(p, c): return np.where(((np.abs(p[:, 0]) > 4.8))[:, None], np.array(RAIL.c), np.where(((np.minimum(p[:, 1], 10 - p[:, 1]) < .1) & (p[:, 2] > -.1))[:, None], np.array(SEAM.c), c))
    tone(o, two); q = get(o, 'p'); k = np.abs(corners(o)[:, 0]) > 4.8; q[k] = [RAIL.rough, 0, RAIL.cs]; put(o, 'p', q); L = [o]
    def flat_(P): bm = bmesh.new(); bm.faces.new([bm.verts.new((x, y, .012)) for x, y in P]); return finish(bm_obj(bm), PRINT, smooth=None)
    for x in (-1.66, 1.66):
        for y in (.7, 5.7): L += [flat_([(x - .07, y + i * .9), (x + .07, y + i * .9), (x + .07, y + (i + 1) * .9), (x - .07, y + (i + 1) * .9)]) for i in range(4)]
    for s in (-1, 1): L += [box((.3, .95, .62), CLIP, (s * 5.52, 0, .02), .09, 2)] + [cyl(.13, .1, CLIP, (s * 5.7, 0, .06), (0, 90, 0), .03, 14, bseg=2)]
    L += [box((8.6, 1.5, .12), CLIP, (0, 0, -.3), 0)] + [box((9.4, .14, .22), ROAD, (0, y, -.32), 0) for y in (2.5, 5, 7.5)]; return join(L), dict(dist=1.1)
@part
def arrow(): return poly([(-.8, 0), (0, 1.15), (.8, 0), (.8, .75), (0, 1.95), (-.8, .75)], .03, PRINT, bevel=.008, seg=1), {}
@part
def post(): return join([cyl(.42, 1, CLIP, (0, 0, .5), bevel=.01, seg=16, bseg=1), cyl(.3, 1.0, RAIL, (0, 0, .5), bevel=.01, seg=16, bseg=1)]), dict(noao=1)
@part
def foot(): return join([lathe([(0, 0), (1.5, 0), (1.55, .12), (1.45, .24), (.7, .4), (.52, .75), (.5, 1.0), (0, 1.0)], CLIP, seg=26)] + [cyl(.16, .1, RAIL, (math.cos(a) * 1.08, math.sin(a) * 1.08, .32), (0, 0, 0), .03, 12) for a in (0, tau / 3, 2 * tau / 3)]), {}
@part
def head(): return join([box((8.8, .9, .34), CLIP, (0, 0, -.62), .12, 3), lathe([(.5, -1.7), (.62, -1.3), (1.1, -.85), (0, -.8)], CLIP, seg=20)] + [box((.5, 1.0, .9), CLIP, (s * 4.6, 0, -.4), .12, 3) for s in (-1, 1)]), {}
@part
def gate():
    """start and finish arch, a ruler on two pencils"""
    L = []; yel = paint('#ffc21f', .05, .4); w = wood('#e8c48e')
    for s in (-1, 1): L += [cyl(.55, 8.6, yel, (s * 6.7, 0, 3.7), bevel=.02, seg=6, smooth=20), cyl(.58, .7, STEEL, (s * 6.7, 0, -.7), bevel=.05, seg=24), cyl(.5, .8, soft('#ff7f9b', .6), (s * 6.7, 0, -1.35), bevel=.16, seg=24), lathe([(.56, 0), (.2, .95)], w, (s * 6.7, 0, 8), seg=24), lathe([(.2, 0), (0, .48)], DARK, (s * 6.7, 0, 8.95), seg=16)]
    L += [box((16.4, .34, 2.1), wood('#f0d29c', .45), (0, 0, 7.1), .06, 2)]
    for i in range(65): h = .6 if i % 10 == 0 else .42 if i % 5 == 0 else .24; L += [box((.045, .02, h), BLACK, (s * -8 + s * i * .25, s * .175, 6.09 + h / 2), 0) for s in (-1, 1)]
    for s in (-1, 1): L += [text('PAST BEDTIME', .05, plastic('#e8323c', .4), 1.15, FONT, (0, s * -.19, 7.35), (90, 0, 0 if s > 0 else 180), .01, 1)]
    return join(L), dict(dist=1.5)
def flat_strip(P, h, m, z=.03): return poly(P, h, m, (0, 0, z), bevel=min(.02, h * .4), seg=1)
@part
def booster():
    red = plastic('#ff2f55', .25, .6); w = WHITE; L = []
    for s in (-1, 1):
        L += [box((2.3, 7.4, 1.7), red, (s * 6.35, 4, .7), .45, 4), box((1.6, 5.6, .3), DARK, (s * 6.45, 4, 1.62), .1, 3), box((.2, 5.4, .5), glow('#ffd23e', .6), (s * 7.5, 4, .8), .08, 2)] + [cyl(.16, .12, CHROME, (s * 6.45 + x, 4 + y, 1.78), bevel=.04, seg=14) for x in (-.55, .55) for y in (-2.4, 2.4)]
    L += [tube([(-6.6, 4, 1.4), (-6.5, 4, 4.4), (-3.6, 4, 6.2), (0, 4, 6.6), (3.6, 4, 6.2), (6.5, 4, 4.4), (6.6, 4, 1.4)], .5, red, seg=16, res=5), text('ZOOM', .3, glow('#ffe9a0', .4), 2.1, FONT, (0, 3.42, 6.7), (90, 0, 0), .06, 2)]
    L += [flat_strip([(-3.2, y), (0, y + 1.5), (3.2, y), (3.2, y + .85), (0, y + 2.35), (-3.2, y + .85)], .05, glow('#ffe23d', .42)) for y in (.4, 2.4, 4.4)]
    return join(L), dict(dist=1.6)
@part
def spinner(): return join([cyl(1.15, 1.0, soft('#ffd23e', .6), bevel=.22, seg=30), cyl(.5, 1.12, CHROME, bevel=.08, seg=20)] + [box((.35, .9, .2), DARK, (math.cos(a) * .82, math.sin(a) * .82, .5), .05, 1, (0, 0, math.degrees(a))) for a in np.linspace(0, tau, 6, False)]), {}
@part
def hoop():
    """ring to fly through"""
    L = [torus(7.2, .55, paint('#ff4f9a', .1), (0, 0, 0), (90, 0, 0), 48, 14)]
    for i in range(16): a = i / 16 * tau; L.append(ball(.34, glow(['#ffe23d', '#7dfcff'][i % 2], .72), (math.cos(a) * 7.2, -.55, math.sin(a) * 7.2), 1, 14, 10))
    for i in range(8): a = i / 8 * tau; L.append(poly([(math.cos(j * tau / 10 + pi / 2) * (.75 if j % 2 == 0 else .34), math.sin(j * tau / 10 + pi / 2) * (.75 if j % 2 == 0 else .34)) for j in range(10)], .3, GOLD, (math.cos(a + .2) * 8.2, 0, math.sin(a + .2) * 8.2), (90, 0, 0), .08))
    return join(L), {}
@part
def loopstand():
    """holds the loop from outside; origin on the road under the loop's middle, radius 9"""
    L = []; m = CLIP
    for s in (-1, 1): L += [tube([(0, s * 13.4, -1), (0, s * 13.2, 4), (0, s * 12.0, 9), (0, s * 8.4, 15.8), (0, 0, 20.2)][:: 1], lambda t: .44 - .06 * t, m, seg=12, res=5), lathe([(0, 0), (1.9, 0), (1.9, .2), (.8, .5), (0, .5)], m, (0, s * 13.4, -1.2), seg=24)]
    L += [ball(1.0, glow('#ffe23d', .55), (0, 0, 20.6), 1, 24, 16)]
    for i in range(7): a = i / 6 * pi; L.append(ball(.42, glow(['#ff5fa8', '#7dfcff', '#ffe23d'][i % 3], .7), (0, math.cos(a) * 12.4, 9.0 + math.sin(a) * 11.0), 1, 14, 10))
    return join(L), {}
@part
def ring(): return join([torus(8.6, .42, CLIP, (0, 0, 3.6), (90, 0, 0), 44, 12)] + [ball(.3, glow('#7dfcff', .7), (math.cos(i / 12 * tau) * 8.6, -.4, 3.6 + math.sin(i / 12 * tau) * 8.6), 1, 12, 8) for i in range(12)]), {}
@part
def domino():
    L = [box((1.5, .44, 3), plastic('#ffffff', .22, .7), (0, 0, 1.5), .11, 3), box((1.26, .47, .06), DARK, (0, 0, 1.5), .02, 1)]
    for s in (-1, 1):
        for z, ps in ((2.25, [(-.35, .4), (.35, -.4), (0, 0)]), (.75, [(-.35, .4), (.35, -.4), (-.35, -.4), (.35, .4)])): L += [cyl(.14, .05, DARK, (x, s * .215, z + y), (90, 0, 0), .012, 9, bseg=1) for x, y in ps]
    return join(L), dict(dist=.6)
def swirl(c1, c2, c0):
    a = np.array(hexrgb(c1)), np.array(hexrgb(c2)), np.array(hexrgb(c0))
    def f(p, c):
        r = np.linalg.norm(p, axis=1); q = np.arctan2(p[:, 1], p[:, 0]) + p[:, 2] / r * 2.4; v = np.sin(q * 3) * np.sqrt(1 - (p[:, 2] / r) ** 2 * .9); k = np.clip((v - .35) * 5, 0, 1)[:, None]; h = np.clip((-v - .55) * 6, 0, 1)[:, None]; return a[2] * (1 - k) * (1 - h) + a[0] * k + a[1] * h
    return f
def marble_(r, c1, c2, c0, sub=4): bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r); return tone(finish(bm_obj(bm), Mat('#ffffff', .05, 0, 1), smooth=80, weighted=False), swirl(c1, c2, c0))
@part
def marble(): return marble_(1, '#ff4a3c', '#ffd23e', '#3fb6d8'), dict(noao=1)
@part
def pea(): return marble_(1, '#ff4a3c', '#ffd23e', '#3fb6d8', 3), dict(noao=1)
@part
def bead(): bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=3, radius=.55); return tone(finish(bm_obj(bm), Mat('#ffffff', .05, 0, 1), smooth=80, weighted=False), swirl('#fff3a0', '#ff8a1f', '#ffc21f')), dict(noao=1)
@part
def bar():
    """one xylophone bar; the game sets length and colour"""
    return join([box((9.2, 1.5, .24), Mat('#ffffff', .22, .35, .6), (0, 0, .12), .08, 3)] + [cyl(.17, .14, CHROME, (s * 3.9, 0, .28), bevel=.05, seg=14) for s in (-1, 1)]), {}
@part
def mallet(): return join([cyl(.14, 6.5, wood('#e8c48e'), (0, -3.4, 0), (90, 0, 0), .05, 12), ball(.75, rubber('#e8323c', .4), (0, .1, 0), 1, 22, 16)]), {}
@part
def jelly():
    p = Mat('#ff3f86', .1, soft=1); L = [lathe([(0, 0), (4.6, 0), (4.75, .15), (4.55, .8), (4.35, 1.05), (3.9, 1.2), (0, 1.25)], p, seg=48)]
    L[0] = tone(L[0], lambda q, c: c * (.75 + .25 * np.clip(q[:, 2:3], 0, 1))); L += [tube([(math.cos(a) * (4.62 - .12 * math.cos(a * 12)), math.sin(a) * (4.62 - .12 * math.cos(a * 12)), .28) for a in np.linspace(0, tau, 96, False)], .3, p, closed=True, seg=10, res=1)]
    for i in range(7): a = i / 7 * tau; L.append(ball(.36, soft('#fff4e0', .6), (math.cos(a) * 3.3, math.sin(a) * 3.3, 1.22), (1, 1, .7), 14, 10))
    return join(L), {}
@part
def sock():
    """a striped sock to drive through, 28 long"""
    bm = bmesh.new(); n = 40; ys = np.linspace(0, 28, 57); rows = []
    for y in ys:
        k = 1 + .02 * math.sin(y * 1.9) + (.05 if y < 2.4 else 0) + .03 * math.sin(y * .6 + 1); row = []
        for i in range(n + 1): a = -.32 + i / n * (pi + .64); rib = 1 + (.018 if i % 2 else 0) * (1.7 if y < 2.4 else 1); row.append(bm.verts.new((math.cos(a) * 6.5 * k * rib, y + .3 * math.sin(a * 3 + y), .2 + math.sin(a) * 7.4 * k * rib)))
        rows.append(row)
    for a, b in zip(rows, rows[1:]):
        for i in range(n): bm.faces.new((a[i], a[i + 1], b[i + 1], b[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); o = bm_obj(bm); mod(o, 'SOLIDIFY', thickness=.45, offset=1, use_even_offset=False); o = finish(bake_mods(o), Mat('#f6efe2', .95), smooth=70, weighted=False)
    C = [np.array(hexrgb(x)) for x in ('#f6efe2', '#ff5a3c', '#f6efe2', '#2fb3a8')]
    def stripes(p, c): k = (np.floor((p[:, 1] - 2.4) / 2.13).astype(int)) % 4; r = np.stack(C)[k]; r = np.where((p[:, 1] < 2.4)[:, None], np.array(hexrgb('#ff5a3c')), r); return r * (.9 + .1 * np.sin(np.arctan2(p[:, 2], p[:, 0]) * 58))[:, None]
    return tone(o, stripes), dict(dist=2.5)
@part
def slime():
    g = Mat('#7dff3c', .08, soft=1, glow=.22); r_ = np.random.RandomState(4); P = []
    for a in np.linspace(0, tau, 26, False): q = 1 + .16 * math.sin(a * 3 + 1) + .1 * math.sin(a * 5) + r_.uniform(-.05, .05); P.append((math.cos(a) * 3.6 * q, math.sin(a) * 5.4 * q))
    L = [poly(P, .3, g, (0, 0, .1), bevel=.13, seg=3, curve=3)] + [ball(q, g, (x, y, .16), (1, 1, .5), 16, 10) for x, y, q in ((1.6, 2, .5), (-1.3, -2.4, .62), (.3, .4, .4), (-2, 1.5, .34), (2, -1.6, .4), (3.9, 3.4, .3), (-3.8, -3.2, .34))]; return join(L), {}
@part
def yoyo(): return join([lathe([(0, -.95), (1.7, -1.0), (2.05, -.85), (2.1, -.55), (1.9, -.32), (.5, -.14), (.5, .14), (1.9, .32), (2.1, .55), (2.05, .85), (1.7, 1.0), (0, .95)], paint('#e8262f', .3), rot=(0, 90, 0), seg=40)] + [lathe([(0, 0), (1.25, 0), (1.3, .05), (1.2, .1), (0, .1)], plastic('#ffd23e'), (s * .95, 0, 0), (0, 90 * s, 0), 32) for s in (-1, 1)] + [poly([(math.cos(j * tau / 10 + pi / 2) * (.95 if j % 2 == 0 else .4), math.sin(j * tau / 10 + pi / 2) * (.95 if j % 2 == 0 else .4)) for j in range(10)], .1, WHITE, (s * 1.08, 0, 0), (90, 0, 90), .03) for s in (-1, 1)]), {}
@part
def gantry(): b = plastic('#2a6fe0'); return join([tube([(-6.9, 0, -.6), (-6.7, 0, 7), (-5.4, 0, 10.6), (0, 0, 12), (5.4, 0, 10.6), (6.7, 0, 7), (6.9, 0, -.6)], .5, b, seg=14, res=5), torus(.4, .12, CHROME, (0, 0, 11.4), (0, 90, 0), 18, 8)] + [cyl(.9, .5, b, (s * 6.9, 0, -.6), bevel=.12, seg=20) for s in (-1, 1)]), {}
@part
def capsule():
    """gachapon capsule with an item inside"""
    return join([lathe([(1.02 * math.cos(a), 1.02 * math.sin(a)) for a in np.linspace(-pi / 2, 0, 7)] + [(1.08, 0), (1.08, .12), (1.0, .14)][::1], plastic('#ff3f6e', .18, .8), seg=22), torus(1.04, .07, WHITE, (0, 0, .1), seg=22, seg2=5), text('?', .4, glow('#fff2b8', .3), 1.3, FONT, (0, 0, .28), (90, 0, 0), .06, 1, res=2)]), dict(glass=lathe([(1.0 * math.cos(a), .14 + 1.0 * math.sin(a)) for a in np.linspace(0, pi / 2, 7)], Mat('#d8f4ff', .04, glass=True), seg=20), noao=1)
# ---------- bosses
@part
def loco():
    r = paint('#d7263d', .1, .35); b = plastic('#1d3f8f', .4); y = GOLD; w = wood('#e2b06f'); L = [box((6, 13, .9), b, (0, 0, 1.7), .25, 3), cyl(2.35, 8, r, (0, 1.6, 4.4), (90, 0, 0), .3, 36), cyl(2.45, .5, y, (0, 5.4, 4.4), (90, 0, 0), .1, 36), cyl(2.45, .4, y, (0, .2, 4.4), (90, 0, 0), .1, 36), box((5.6, 4.6, 5.4), b, (0, -4, 4.8), .4, 4), box((6.4, 5.4, .6), r, (0, -4, 7.8), .28, 4), lathe([(.8, 0), (.8, 1.4), (1.5, 2.5), (1.55, 2.8), (1.2, 2.8), (.6, 1.6)], DARK, (0, 4, 6.4), seg=28), lathe([(0, 0), (1.05, 0), (1.05, .7), (.7, 1.2), (0, 1.3)], y, (0, 1, 6.5), seg=26), cyl(1.9, .3, DARK, (0, 5.75, 4.4), (90, 0, 0), .1, 32)]
    L += [ball(.62, WHITE, (s * .85, 5.9, 5.1), (1, .45, 1.15), 22, 14) for s in (-1, 1)] + [ball(.32, BLACK, (s * .72, 6.15, 5.05), (1, .4, 1.15), 16, 12) for s in (-1, 1)] + [tube([(-1.1, 5.95, 3.9), (-.5, 6.0, 3.45), (.5, 6.0, 3.45), (1.1, 5.95, 3.9)], .13, WHITE, seg=10)] + [tube([(s * .3, 6.05, 5.95), (s * 1.4, 5.95, 6.25)], .14, BLACK, seg=8, res=2) for s in (-1, 1)]
    L += [box((5.2, .3, 2.2), GLASS, (0, -1.68, 6), .1, 2)] + [box((.2, 2.6, 2), GLASS, (s * 2.8, -4, 5.9), .08, 2) for s in (-1, 1)] + [box((5.8, 1.2, 1), r, (0, 6.5, 1.5), .3, 3)] + [cyl(.55, .4, y, (s * 2, 7, 1.7), (90, 0, 0), .12, 20) for s in (-1, 1)] + [ball(.5, glow('#fff1cf', .7), (0, 3.9, 7.3), 1, 16, 12)]
    for s in (-1, 1):
        for yy, q in ((3.6, 1.45), (.2, 1.45), (-4, 1.8)): L += [cyl(q, .8, w, (s * 3.1, yy, q), (0, 90, 0), .14, 32), cyl(q * .55, .9, r, (s * 3.15, yy, q), (0, 90, 0), .12, 24), cyl(q * .18, 1.1, y, (s * 3.2, yy, q), (0, 90, 0), .08, 14)]
    return join(L), dict(dist=2)
@part
def wagon():
    g = paint('#2f9e6a', .05, .4); w = wood('#e2b06f'); L = [box((5.8, 10, .8), wood('#b9773c'), (0, 0, 1.8), .22, 3), box((5.6, 9.4, 2.6), g, (0, 0, 3.5), .35, 4), box((4.9, 8.6, .4), DARK, (0, 0, 4.75), .1, 2), cyl(.3, 2, STEEL, (0, 5.6, 1.7), (90, 0, 0), .1, 14)]
    for s in (-1, 1):
        for yy in (-3, 3): L += [cyl(1.4, .8, w, (s * 3, yy, 1.4), (0, 90, 0), .14, 32), cyl(.75, .9, plastic('#ffd23e'), (s * 3.05, yy, 1.4), (0, 90, 0), .12, 24)]
    r_ = np.random.RandomState(2); cs = ['#e8323c', '#ffd23e', '#2a6fe0', '#ff8ac0', '#f4f1ea']
    for i in range(12): L.append(box((1.7, 1.7, 1.7), plastic(cs[i % 5], .4), (((i % 3) - 1) * 1.6 + r_.uniform(-.2, .2), (i // 3 - 1.5) * 2.1 + r_.uniform(-.2, .2), 5.4 + r_.uniform(-.2, .3)), .16, 2, tuple(r_.uniform(-25, 25, 3))))
    return join(L), dict(dist=2)
@part
def vacuum():
    k = paint('#23252e', .5, .3); g = plastic('#3a3d4a', .4); L = [lathe([(0, .5), (8.2, .5), (8.7, .8), (8.9, 1.6), (8.8, 3.0), (8.4, 3.7), (7.6, 4.0), (0, 4.1)], k, seg=64), lathe([(8.92, 1.5), (9.05, 1.7), (9.05, 2.1), (8.92, 2.3)], glow('#ff2a3f', .7), seg=64), lathe([(0, 0), (3.0, 0), (3.1, .5), (2.9, .8), (0, .85)], paint('#8f97ab', .8), (0, -.6, 4.0), seg=40), torus(3.0, .14, glow('#ff2a3f', .7), (0, -.6, 4.4), seg=40, seg2=8), lathe([(0, 0), (1.6, 0), (1.7, .9), (1.5, 1.2), (0, 1.25)], k, (0, -5.6, 3.9), seg=30)]
    # an angry face made of dirt sensors
    L += [cyl(.95, .3, glow('#ff3848', .8), (s * 2.4, 6.1, 3.85), (-12, 0, 0), .1, 24) for s in (-1, 1)] + [box((2.4, .7, .5), k, (s * 2.4, 5.6, 4.35), .15, 2, (-12, 0, s * 22)) for s in (-1, 1)]
    L += [box((12, 1.6, 1.3), DARK, (0, 7.6, .75), .3, 3)] + [tube([(math.cos(a) * 1, 0, 0), (math.cos(a) * 1, 0, 0)], .1, DARK, res=1) for a in ()]
    for i in range(17): x = (i - 8) * .72; L.append(poly([(-.3, 0), (.3, 0), (0, -1.25)], .22, WHITE, (x, 8.42 - abs(x) * .05, 1.6), (90, 0, 0), .04, 1))
    return join(L), dict(dist=2.5)
@part
def brush(): return join([cyl(.6, .3, DARK, bevel=.08, seg=18)] + [box((.3, 4.2, .14), plastic(['#ffd23e', '#e8323c', '#f4f1ea'][i], .5), (math.cos(rad(i * 120 + 90)) * 2.1, math.sin(rad(i * 120 + 90)) * 2.1, -.05), .05, 1, (0, 0, i * 120)) for i in range(3)]), {}
@part
def paw():
    """the cat; toes point to -Z, the arm goes up"""
    f = Mat('#f08a3c', .9, soft=.3); w = Mat('#fff1e0', .9, soft=.4); k = soft('#ff9fae', .8, .5); b = [ball(3.6, w, (0, 0, 2.6), (1.05, 1.12, .8)), cyl(2.7, 10, f, (0, -.6, 9), bevel=.6, r2=3.1), cyl(3.1, 16, f, (0, -1.2, 20), bevel=.6, r2=3.9)]
    for x, y in ((-2.7, 1.9), (-1.0, 3.1), (1.0, 3.1), (2.7, 1.9)): b.append(ball(1.5, w, (x, y, 1.9), (.95, 1.15, .95)))
    o = fuse(b, .28, 6, .5); st = np.array(hexrgb('#c9601f'))
    def tabby(p, c): z = p[:, 2] + .8 * np.sin(p[:, 0] * .9); s_ = (np.sin(z * 1.25) > .45) & (p[:, 2] > 6); q = np.where(s_[:, None], st, c); e = np.clip((p[:, 2:3] - 4.6 - .5 * np.sin(p[:, 0:1] * 3)) * 1.6, 0, 1); return np.where((p[:, 2] < 7)[:, None], np.array(w.c) * (1 - e) + np.array(f.c) * e, q)
    tone(o, tabby); L = [o, ball(1.5, k, (0, -.2, .1), (1.15, .85, .5), 24, 14)] + [ball(.62, k, (x, y, .55), (.9, 1.1, .6), 16, 10) for x, y in ((-2.7, 2.2), (-1.0, 3.5), (1.0, 3.5), (2.7, 2.2))] + [lathe([(.22, 0), (.12, -.7), (0, -1.1)], plastic('#fffaf0', .2), (x, y, 1.6), (-50, 0, 0), 10) for x, y in ((-2.7, 3.3), (-1.0, 4.5), (1.0, 4.5), (2.7, 3.3))]
    return join(L), dict(dist=3)

@part
def logo():
    """the title as fat plastic letters that glow in the dark"""
    L = []; col = ['#d9ff8f', '#ffd23e', '#ff8a4a', '#ff7fb0', '#8fe0ff', '#d9ff8f', '#ffd23e']; r = np.random.RandomState(3)
    for word, z, s in (('PAST', 5.15, 4.9), ('BEDTIME', 1.55, 4.0)):
        x = 0; W = []
        for i, ch in enumerate(word): o = text(ch, 1.25, soft(col[(i + (0 if s > 4.5 else 2)) % 7], .8, .3), s, FONT, bevel=.21, seg=4, res=4); co = corners(o); w = co[:, 0].max() - co[:, 0].min(); move(o, (x - co[:, 0].min(), -(co[:, 1].min()), 0)); W.append((o, x + w / 2)); x += w - .02
        for o, c in W: move(o, (-x / 2, 0, 0)); move(o, (0, 0, 0), (90, 0, 0)); c -= x / 2; a = r.uniform(-5, 5); move(o, (-c, 0, 0)); move(o, (0, 0, 0), (0, a, 0)); move(o, (c, r.uniform(-.2, .2), z - 1.55 + r.uniform(-.06, .06))); q = get(o, 'e', 1); put(o, 'e', q * 0 + .33); L.append(o)
    return join(L), dict(dist=2)

def build(names, P, src=R):
    for n in names:
        o, x = src[n](); g = x.pop('glass', None); d = x.pop('dist', .9)
        if not x.pop('noao', 0): ao(o, d, 48)
        P.add(n, o, x); 
        if g: P.add(n + '.glass', g)
        for q in list(bpy.data.objects): bpy.data.objects.remove(q)
def sheet(names, path, src=R, cols=5, size=(1500, 900), theme=('#ff6a1f', '#ffb02e', '#6a3df0')):
    reset(); world('#30344a', .7); g = box((400, 400, .1), Mat('#625d78', .6), (0, 0, -.05), 0); g.data.materials.append(uber()); rows = -(-len(names) // cols); T = [np.array(hexrgb(t)) for t in theme]
    for i, n in enumerate(names):
        r = src[n](); o, x = r
        def th(p, c): q = np.array(c); q[(c == [1, 0, 0]).all(1)] = T[0]; q[(c == [0, 1, 0]).all(1)] = T[1]; q[(c == [0, 0, 1]).all(1)] = T[2]; return q
        tone(o, th); L = [o] + ([x['glass']] if 'glass' in x else []); co = np.concatenate([corners(q) for q in L]); lo, hi = co.min(0), co.max(0); k = 3 / max((hi - lo)[0], (hi - lo)[1], (hi - lo)[2] * 1.1)
        for q in L: q.data.materials.clear(); q.data.materials.append(glassy() if q['glass'] and q is not o else uber()); move(q, tuple(-(lo[j] + hi[j]) / 2 if j < 2 else -lo[2] for j in range(3))); move(q, ((i % cols - (cols - 1) / 2) * 4, -(i // cols) * 4.4, 0), (0, 0, 205 if src is not R else 25), k)
    cy = -(rows - 1) * 2.2; softbox((-8, -9 + cy, 11), (0, cy, 1), (7, 5), 1500, (1, .88, .74)); softbox((11, -2 + cy, 8), (0, cy, 1), (4, 8), 700, (.6, .72, 1)); d = cols * 5.4 + 6; camera((0, -d * .8 + cy, d * .72), (0, cy + .3, .6), 50); shoot(path, *size, samples=24)
if __name__ == '__main__':
    A = sys.argv[1:]
    if A and A[0] == '--look': sheet(A[2:] or list(R), A[1], cols=min(6, len(A[2:]) or 6)); sys.exit()
    reset(); P = Pack(); build(R, P); P.save('track.bin')
