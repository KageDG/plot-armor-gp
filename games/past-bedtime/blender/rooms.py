"""The three places of a night. python3 rooms.py [kid kitchen garden] [--look dir]
Everything solid in a room is one mesh with a light map: Cycles bakes all light except the direct light of the key lamp, which the game adds live (it has to shine on the track, too)."""
from lib import *
import cv2, subprocess, track, props, gear
FONT = track.FONT; X = 128 # half the room
def slim(o, n=2600):
    """far away things need fewer faces"""
    t = sum(len(f.vertices) - 2 for f in o.data.polygons)
    if t > n: mod(o, 'DECIMATE', ratio=n / t); o = bake_mods(o)
    return o
def quad(P, m): bm = bmesh.new(); bm.faces.new([bm.verts.new(p) for p in P]); return finish(bm_obj(bm), m, smooth=None)
def grid(P0, U, V, nu, nv, m):
    bm = bmesh.new(); P0, U, V = Vector(P0), Vector(U), Vector(V); R_ = [[bm.verts.new(P0 + U * (i / nu) + V * (j / nv)) for i in range(nu + 1)] for j in range(nv + 1)]
    for a, b in zip(R_, R_[1:]):
        for i in range(nu): bm.faces.new((a[i], a[i + 1], b[i + 1], b[i]))
    return finish(bm_obj(bm), m, smooth=None)
def frame(w, h, d, t, m, loc=(0, 0, 0), rot=(0, 0, 0)): return move([box((w + 2 * t, d, t), m, (0, 0, s * (h / 2 + t / 2)), .3, 2) for s in (-1, 1)] + [box((t, d, h), m, (s * (w / 2 + t / 2), 0, 0), .3, 2) for s in (-1, 1)], loc, rot)
def bulbs(P, cols, r=1.0, drop=1.5): # a string of lights
    pts = spline(P, 10); L = [tube(P, .18, Mat('#2b2a33', .6), seg=4, res=8)]; n = len(pts)
    for i in range(3, n, 6): L += [ball(r, glow(cols[(i // 6) % len(cols)], .72), tuple(pts[i] - Vector((0, 0, drop))), (1, 1, 1.25), 10, 7), cyl(.4, .9, DARK, tuple(pts[i] - Vector((0, 0, .5))), seg=7, bseg=1)]
    return L

def kid():
    F = dict(floor=[grid((-X, -X, 0), (2 * X, 0, 0), (0, 2 * X, 0), 16, 16, Mat('#b9824f', .45))], wall=[], rug=[]); L = []; wp = Mat('#4d5da6', .9); white = Mat('#efe9dc', .5, 0, .3); H = 120
    for P0, U in (((-X, X, 26), (2 * X, 0, 0)), ((X, X, 26), (0, -2 * X, 0)), ((-X, -X, 26), (0, 2 * X, 0)), ((X, -X, 26), (-2 * X, 0, 0))): F['wall'].append(grid(P0, U, (0, 0, H - 26), 12, 6, wp))
    for a in range(4): L += move([box((2 * X, 2, 24), white, (0, X - .4, 13), .2, 1), box((2 * X, 3.2, 2.2), white, (0, X - 1, 26), .7, 3), box((2 * X, 3.4, 5), white, (0, X - 1, 2.5), .8, 3)] + [box((18, .8, 14), white, (x, X - 1.6, 15), .35, 2) for x in range(-110, 120, 24)], rot=(0, 0, a * 90))
    # rug with rings and fringe
    cs = ['#e8503c', '#f5e6c8', '#2f9a92', '#f5e6c8', '#f0a93a', '#38407e']; R0 = [0, 13, 18, 31, 36, 49, 62]
    for i in range(6): F['rug'].append(lathe([(R0[i], .9), (R0[i + 1], .9)] if i < 5 else [(R0[i], .9), (R0[i + 1] - .8, .9), (R0[i + 1], .5), (R0[i + 1], 0)], Mat(cs[i], .95), (6, -4, 0), seg=72))
    # bed
    bw = wood('#d9a566', .45); bl = Mat('#e4573f', .95); bx = -X + 16; L += [box((32, 72, 7), bw, (bx, 6, 11), 1.2, 3), box((34, 3.4, 34), bw, (bx, 42, 17), 1.6, 4), box((34, 3.4, 24), bw, (bx, -30, 12), 1.6, 4), box((30, 68, 7), Mat('#f2eee2', .9), (bx, 6, 17), 2.4, 5), box((23, 13, 5), Mat('#ffffff', .95), (bx, 32, 23), 2.3, 6, (6, 0, 4))] + [cyl(2.2, 34 + 4 * s, bw, (bx + q * 16.5, 6 + s * 36, 17 + 2 * s), bevel=1, seg=18) for q in (-1, 1) for s in (-1, 1)]
    q = [(-16.5, 17), (-16.8, 21), (-14, 22.4), (0, 23), (14, 22.4), (17, 21), (17.6, 14), (17.3, 7), (17.8, 5)]; bm = bmesh.new(); rows = []
    for j in range(25): y = -28 + j * 2.05; rows.append([bm.verts.new((bx + x + .5 * math.sin(j * .9 + z), y, z + .55 * math.sin(j * 1.3 + x * .3) * (1 if z > 10 else .4))) for x, z in q])
    for a, b in zip(rows, rows[1:]):
        for i in range(len(q) - 1): bm.faces.new((a[i], a[i + 1], b[i + 1], b[i]))
    o = bm_obj(bm); mod(o, 'SOLIDIFY', thickness=1.1); mod(o, 'SUBSURF', levels=1, render_levels=1); o = finish(bake_mods(o), bl, smooth=70, weighted=False); L.append(tone(o, lambda p, c: np.where((np.sin(p[:, 1] * .45) > .55)[:, None], np.array(hexrgb('#ffd9a0')), c)))
    # shelf full of books and toys
    sx = X - 7; sh = wood('#e9dcc0', .5); L += [box((12, 1.6, 82), sh, (sx, y, 41), .4, 2) for y in (-24, 4, 32)] + [box((12, 58, 1.6), sh, (sx, 4, z), .4, 2) for z in (4, 23, 42, 61, 81)] + [box((1, 58, 80), Mat('#c9b48e', .8), (X - 1.4, 4, 41), .1, 1)]; r = np.random.RandomState(3)
    for z in (4.8, 23.8, 42.8, 61.8):
        for y0 in (-23, 5):
            y = y0
            while y < y0 + (24 if (z + y0) % 3 > 1 else 14): w = r.uniform(1.6, 3.4); h = r.uniform(10.5, 15.5); d = r.uniform(7, 9.5); L.append(box((d, w, h), Mat(props.COL[r.randint(8)], .6), (X - 3 - d / 2, y + w / 2, z + h / 2), .22, 1, (r.uniform(-3, 3), 0, 0))); y += w + .15
    L += [move(slim(gear.R['piggy'](), 1400), (sx, 22, 43), (0, 0, 90), 8), move(slim(props.R['robot'](), 2600), (sx, -8, 62), (0, 0, -90), .95), move(slim(props.R['bigball'](), 1400), (sx, 25, 5), scale=1.2), move(slim(props.R['block'](), 1400), (sx - 1, 24, 62), (0, 0, 20), 1.5), move(slim(props.R['rings'](), 1400), (sx, 15, 82), scale=1.4), move(slim(props.R['blastoff'](), 1400), (sx, -12, 82), scale=1.5)]
    # desk and lamp, chest, bear, tent
    d = wood('#e2b06f', .45); L += [box((62, 26, 2.6), d, (78, X - 15, 38), .8, 3)] + [cyl(1.7, 37, d, (78 + s * 28, X - 15 + q * 10, 18.5), bevel=.3, r2=2.2, seg=16) for s in (-1, 1) for q in (-1, 1)] + [box((22, 22, 14), Mat('#2f9a92', .4, 0, .5), (92, X - 15, 29), .8, 3), ball(1.1, GOLD, (92, X - 26.6, 29), 1, 14, 10)]
    L += [cyl(6.5, 1.8, Mat('#ff7a3c', .25, 0, .8), (60, X - 14, 40.3), bevel=.7, seg=32), tube([(60, X - 14, 41), (55, X - 12, 52), (64, X - 16, 66)], .8, GOLD, seg=10, res=8), move(lathe([(2.2, 0), (3.4, 2), (8.8, 9), (8.4, 9), (3, 2.6), (0, 2)], Mat('#ff7a3c', .25, 0, .8), seg=36), (65, X - 16.5, 69), (0, 205, 0)), ball(3, glow('#ffd9a0', .95), (67, X - 16.5, 62.5), 1, 18, 12)] + [move(slim(props.R['books'](), 1400), (100, X - 14, 39.4), (0, 0, 20), .9), move(slim(props.R['crayon'](), 1400), (78, X - 19, 39.4), (0, 0, 70), .8)]
    L += [box((40, 22, 16), Mat('#2a6fe0', .4, 0, .5), (-20, X - 13, 8.4), 1.2, 3), box((41, 23, 5), Mat('#2a6fe0', .4, 0, .5), (-20, X - 12, 22), 1.5, 4, (-24, 0, 0)), move(props.star_() if hasattr(props, 'star_') else gear.star(5, .8, Mat('#ffd23e', .4, 0, .4)), (-20, X - 24.4, 9), (90, 0, 0)), move(slim(props.R['ducky'](), 1800), (-14, X - 13, 15), (0, 0, 200), 1.2), move(slim(props.R['block'](), 1400), (-28, X - 14, 15), (20, 10, 30), 1.4), move(slim(props.R['bigball'](), 1400), (-22, X - 11, 14))]
    L.append(move(slim(props.R['bear'](), 4200), (X - 20, -82, 0), (0, 0, -52), 2.1)); tent = Mat('#f3e2bd', .95)
    c = (-X + 32, -X + 34); V = [(c[0] + s * 24, c[1] + q * 24, 0) for s, q in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; ap = (c[0], c[1], 74)
    def lerp(a, b, t): return tuple(a[i] + (b[i] - a[i]) * t for i in range(3))
    for i, (a, b) in enumerate(zip(V, V[1:] + V[:1])):
        if i == 2: m1 = lerp(a, b, .32); m2 = lerp(a, b, .68); tp = lerp(lerp(a, b, .5), ap, .62); L += [cage([a, m1, tp, ap], [(0, 1, 2, 3)], tent, 0, solid=.7, smooth=None), cage([m2, b, ap, tp], [(0, 1, 2, 3)], tent, 0, solid=.7, smooth=None)]
        else: L.append(cage([a, b, ap], [(0, 1, 2)], tent, 0, solid=.7, smooth=None))
        L.append(tube([a, ap, tuple(ap[k] + (ap[k] - a[k]) * .14 for k in range(3))], .9, wood('#b9773c'), seg=10, res=1))
    L += bulbs([lerp(V[2], ap, t) for t in (0, .3, .6, .95)] + [lerp(V[3], ap, t) for t in (.6, .3, 0)], ['#ffd58a'], .9) + [cyl(8, 2, Mat('#ff7a9a', .95), (c[0], c[1], 1), bevel=.9), ball(5, glow('#ffc46a', .6), (c[0] - 4, c[1] - 2, 6))]
    # window, curtains, moon; the door stands ajar
    L += frame(56, 44, 3, 3, white, (-72, X - 1, 66)) + [box((1.6, 2, 44), white, (-72, X - 1, 66), .3, 2), box((56, 2, 1.6), white, (-72, X - 1, 66), .3, 2), box((68, 7, 2.4), white, (-72, X - 3, 42), .8, 3), quad([(-100, X - .2, 44), (-100, X - .2, 88), (-44, X - .2, 88), (-44, X - .2, 44)][::-1], glow('#223a8c', .42)), move(cyl(6, .3, glow('#f4f6ff', .8), seg=40), (-84, X - .5, 76), (90, 0, 0)), cyl(1, 88, GOLD, (-72, X - 5, 95), (0, 90, 0), .3, 16)]
    for s in (-1, 1): bm = bmesh.new(); vs = [[bm.verts.new((-72 + s * (31 + i * .95), X - 5 + 1.6 * math.sin(i * 1.35), z)) for i in range(15)] for z in (36, 94)]; [bm.faces.new((vs[0][i], vs[0][i + 1], vs[1][i + 1], vs[1][i])) for i in range(14)]; o = bm_obj(bm); mod(o, 'SOLIDIFY', thickness=.5); L.append(finish(bake_mods(o), Mat('#f0a93a', .95), smooth=70))
    L += frame(44, 100, 3, 4, white, (40, -X + 1, 50)) + [box((3, 44, 98), white, (62, -X + 22, 50), .6, 2, (0, 0, 0)), quad([(18, -X + .3, 0), (62, -X + .3, 0), (62, -X + .3, 100), (18, -X + .3, 100)], glow('#ffcf8a', .55)), ball(1.6, GOLD, (59.6, -X + 40, 48))]
    L += bulbs([(-40, X - 3, 104), (0, X - 5, 92), (40, X - 3, 104), (84, X - 5, 93), (X - 3, X - 5, 104), (X - 5, 80, 92), (X - 3, 40, 102), (X - 5, 0, 91), (X - 3, -40, 102), (X - 5, -84, 92), (X - 3, -X + 3, 104)], ['#ffd58a', '#ff9f7a', '#ffe9b0', '#9ad8ff'], 1.2)
    for x, z, w, h, c1 in ((8, 74, 26, 34, '#f0a93a'), (-0, 0, 0, 0, ''),): 
        if w: L += frame(w, h, 1.4, 1.6, wood('#b9773c'), (x, X - .8, z)) + [box((w, .4, h), Mat('#38407e', .8), (x, X - .5, z), 0), move(ball(6, Mat('#ff8a5a', .8), scale=(1, .1, 1)), (x, X - 1, z + 3)), move(torus(9, .7, Mat('#ffe9b0', .8), seg=30, seg2=6, scale=(1, .35, .2)), (x, X - 1.6, z + 3), (90, 20, 0))]
    w = dict(world=('#3a3f7a', .10), key=dict(dir=(.46, .30, .84), color=(1, .74, .46), power=3.0), lights=[((-72, X - 4, 66), (-20, 0, 0), (50, 40), 26000, (.42, .58, 1)), ((40, -X + 3, 50), (30, 0, 10), (36, 80), 15000, (1, .72, .42)), ((67, X - 17, 60), (40, 50, 0), (10, 10), 9000, (1, .75, .45))], ceil='#6a72a8')
    return F, L, w

def kitchen():
    F = dict(floor=[grid((-X, -X, 0), (2 * X, 0, 0), (0, 2 * X, 0), 16, 16, Mat('#8fa79f', .2))], wall=[], pane=[quad([(-40, X + 2, 34), (-40, X + 2, 92), (34, X + 2, 92), (34, X + 2, 34)][::-1], glow('#2c56a8', .45)), move(cyl(7, .3, glow('#f4f6ff', .85), seg=40), (-14, X + 1.6, 74), (90, 0, 0))]); L = []; H = 120; wl = Mat('#dfe6e0', .3); cab = Mat('#4f9f94', .42, 0, .45); top = Mat('#e8dcc8', .22, 0, .7); white = Mat('#f1ede4', .4, 0, .4)
    for P0, U in (((X, X, 0), (0, -2 * X, 0)), ((-X, -X, 0), (0, 2 * X, 0)), ((X, -X, 0), (-2 * X, 0, 0))): F['wall'].append(grid(P0, U, (0, 0, H), 12, 8, wl))
    for x0, x1, z0, z1 in ((-X, -32, 0, H), (26, X, 0, H), (-32, 26, 0, 40), (-32, 26, 86, H)): F['wall'].append(grid((x0, X, z0), (x1 - x0, 0, 0), (0, 0, z1 - z0), 6, 6, wl))
    def base(x0, x1, n, skip=()): # cabinets along +Y
        r = [box((x1 - x0, 17, 3.4), DARK, ((x0 + x1) / 2, X - 9, 1.7), .1, 1), box((x1 - x0, 19, 24), cab, ((x0 + x1) / 2, X - 10, 15.4), .3, 2), box((x1 - x0 + 1, 22, 2), top, ((x0 + x1) / 2, X - 11, 28.6), .5, 3)]; w = (x1 - x0) / n
        for i in range(n):
            if i in skip: continue
            x = x0 + (i + .5) * w; r += [box((w - 1.2, 1.2, 14.6), cab, (x, X - 20, 12), .4, 3), box((w - 5, .5, 10.6), cab, (x, X - 20.6, 12), .25, 2), box((w - 1.2, 1.2, 6), cab, (x, X - 20, 23.4), .4, 3), tube([(x - 3, X - 20.4, 23.4), (x - 3, X - 22, 23.4), (x + 3, X - 22, 23.4), (x + 3, X - 20.4, 23.4)], .32, BRASS, seg=8, res=3), tube([(x + w * .3, X - 20.4, 10), (x + w * .3, X - 22, 10), (x + w * .3, X - 22, 15), (x + w * .3, X - 20.4, 15)], .32, BRASS, seg=8, res=3)]
        return r
    def upper(x0, x1, n):
        r = [box((x1 - x0, 12, 26), cab, ((x0 + x1) / 2, X - 6, 66), .3, 2), box((x1 - x0 + 1, 13, 1.4), cab, ((x0 + x1) / 2, X - 6.5, 80), .4, 2)]; w = (x1 - x0) / n
        for i in range(n): x = x0 + (i + .5) * w; r += [box((w - 1.2, 1.1, 24.6), cab, (x, X - 12.4, 66), .4, 3), box((w - 5, .5, 20), cab, (x, X - 13, 66), .25, 2), ball(.75, BRASS, (x + w * .34, X - 14, 57), 1, 12, 8)]
        return r
    L += base(-X + 24, X, 11, (7,)) + upper(-X + 24, -36, 3) + upper(30, X, 5)
    R_ = base(-60, 104, 8, (3,)); L += move(R_, rot=(0, 0, -90)); L += move(upper(4, 104, 5), rot=(0, 0, -90))
    # oven with a last cake inside
    ox = -X + 24 + (2 * X - 24) / 11 * 7.5; L += [box((20, 1.6, 22), Mat('#2a2c36', .3, .5, .5), (ox, X - 20.4, 15), .4, 3), box((15, .6, 11), glow('#ff8a3a', .5), (ox, X - 21.2, 12.5), .3, 2), tube([(ox - 7, X - 21, 21), (ox - 7, X - 23, 21), (ox + 7, X - 23, 21), (ox + 7, X - 21, 21)], .45, STEEL, seg=8, res=3), text('02:00', .2, glow('#6dffb0', .75), 3.4, FONT, (ox, X - 21.4, 24.6), (90, 0, 0), .03, 1), box((20, 15, .7), DARK, (ox, X - 11, 29.8), .2, 2)] + [torus(q, .25, glow('#ff5a2a', .5), (ox + sx * 5, X - 11 + sy * 4, 30.2), seg=24, seg2=6) for sx, sy in ((-1, -1), (1, 1)) for q in (1.2, 2.2, 3)] + [move(lathe([(9, 0), (9.5, .6), (6, 9), (4, 14), (4, 30), (0, 30)], STEEL, seg=4, smooth=20), (ox, X - 10, 56), (0, 0, 45), (1, .8, 1.6)), move(lathe([(0, 0), (4.6, 0), (5, .4), (5, 5), (4.6, 5), (4.5, .8), (0, .7)], Mat('#e8323c', .2, 0, .8), seg=36), (ox - 5, X - 14, 30.4)), box((.9, 7, .8), DARK, (ox - 5, X - 21, 34.6), .3, 2)]
    # sink under the window
    L += frame(58, 46, 3, 3, white, (-3, X - 1, 63)) + [box((1.8, 2, 46), white, (-3, X - 1, 63), .3, 2), box((58, 2, 1.8), white, (-3, X - 1, 66), .3, 2), box((16, 10, .8), STEEL, (-3, X - 11, 29.7), .3, 3), tube([(-3, X - 5, 29), (-3, X - 5, 40), (-3, X - 8, 43), (-3, X - 12, 40)], .7, CHROME, seg=12)] + [move(slim(props.R['pot'](), 2400), (16, X - 6, 29.6), scale=.62), move(slim(props.R['mug'](), 1400), (40, X - 12, 29.6), (0, 0, 40), .7), move(slim(props.R['lemon'](), 1400), (54, X - 14, 29.6), scale=.7), move(slim(props.R['can'](), 1400), (62, X - 9, 29.6), scale=.8), move(slim(props.R['whisk'](), 1400), (-24, X - 12, 29.6), (0, 0, 60), .8), move(slim(props.R['cupcake'](), 1400), (-52, X - 12, 29.6), scale=.8), move(slim(props.R['cereal'](), 1400), (-72, X - 9, 29.6), (0, 0, -8), .95), move(slim(props.R['milk'](), 1400), (-84, X - 10, 29.6), (0, 0, 14), .85)]
    # fridge, a little open: the coldest light in the house
    fr = Mat('#f0563f', .25, .1, .9); fy = X - 40; L += [box((22, 34, 70), fr, (-X + 11, fy - 10, 37), 2, 5), box((2, 30, 42), glow('#dff2ff', .62), (-X + 22.2, fy - 10, 26), .3, 2)] + move([box((3, 33, 45), fr, (0, -16.5, 25.4), 1.3, 4), tube([(2, -30, 34), (4, -30, 34), (4, -30, 16), (2, -30, 16)], .7, CHROME, seg=10, res=3)], (-X + 24, fy + 7, 0), (0, 0, 38)) + [box((3, 33, 22), fr, (-X + 23.6, fy - 10, 60.6), 1.3, 4), tube([(-X + 25, fy - 23, 66), (-X + 27, fy - 23, 66), (-X + 27, fy - 23, 56), (-X + 25, fy - 23, 56)], .7, CHROME, seg=10, res=3)] + [box((16, 28, .5), Mat('#cfe6f5', .1, 0, .8), (-X + 14, fy - 10, z), .1, 1) for z in (18, 32)]
    for i, (y, z, m) in enumerate(((-28, 66, '#ffd23e'), (-16, 60, '#5dff8a'), (-22, 48, '#ff8ac0'))): L.append(move(gear.star(1.8, .5, plastic(m)), (-X + 25.3, fy - 18 + i * 5, z - 2), (90, 0, 90)))
    # the big table; its legs stand where no road can run
    t = wood('#c98a4e', .4); tx, ty = 0, -34; L += [box((92, 82, 2.6), t, (tx, ty, 40), 1, 4), box((84, 74, 4), t, (tx, ty, 37), .4, 2)] + [lathe([(1.4, 0), (2.2, 1), (1.7, 4), (2.6, 18), (2.0, 26), (2.9, 29), (2.9, 38), (0, 38)], t, (tx + s * 34, ty + q * 34, 0), seg=22, curve=2) for s in (-1, 1) for q in (-1, 1)]
    bm = bmesh.new(); G_ = [[None] * 29 for _ in range(29)]
    for i in range(29):
        for j in range(29): u = (i - 14) / 14 * 45; v = (j - 14) / 14 * 45; a = Vector((u * .707 - v * .707, u * .707 + v * .707)); ox_ = max(0, abs(a.x) - 46.6); oy = max(0, abs(a.y) - 41.6); G_[i][j] = bm.verts.new((tx + math.copysign(min(abs(a.x), 46.6 + ox_ * .06), a.x), ty + math.copysign(min(abs(a.y), 41.6 + oy * .06), a.y), 41.5 - ox_ - oy + (.0 if ox_ + oy == 0 else .3 * math.sin(i * 1.7 + j))))
    for i in range(28):
        for j in range(28): bm.faces.new((G_[i][j], G_[i + 1][j], G_[i + 1][j + 1], G_[i][j + 1]))
    o = finish(bm_obj(bm), Mat('#fff4e4', .95), smooth=60, weighted=False); me = o.data; c = get(o, 'c')
    for f in me.polygons:
        i, j = divmod(f.index, 28)
        if (i // 2 + j // 2) % 2: c[list(f.loop_indices)] = hexrgb('#e4503f')
    put(o, 'c', c); L.append(o)
    for x, y, a in ((-66, -40, 90), (30, -86, 180), (74, -22, -80)): w = Mat('#f0a93a', .4, 0, .5); L += move([box((26, 25, 2.4), w, (0, 0, 24), 1, 4), box((25, 2, 12), w, (0, 12, 50), .9, 3), box((25, 1.8, 5), w, (0, 12, 38), .8, 3)] + [cyl(1.4, 60 if q > 0 else 24, w, (s * 11, q * 11.4, 30 if q > 0 else 12), bevel=.4, seg=14) for s in (-1, 1) for q in (-1, 1)], (x + 0, y - 0, 0), (0, 0, a)) if False else []
    L += [move(slim(props.R['cupcake'](), 1400), (tx + 6, ty + 4, 41.8), scale=1.2), move(slim(props.R['mug'](), 1400), (tx - 14, ty - 6, 41.8), (0, 0, 130)), cyl(13, .8, white, (tx + 6, ty + 4, 41.9), bevel=.3, seg=40)]
    # pendant lamps
    for x in (-24, 24): L += [cyl(.25, 34, DARK, (tx + x, ty, 104), seg=6), lathe([(1.4, 8), (4, 7), (11, 0), (10.6, 0), (3.6, 6.4), (0, 6.6)], Mat('#f0a93a', .25, 0, .8), (tx + x, ty, 80), seg=36), ball(3, glow('#ffd9a0', .7), (tx + x, ty, 81.5), 1, 16, 10)]
    L += bulbs([(X - 3, -X + 8, 98), (X - 5, -90, 88), (X - 3, -62, 98)], ['#ff9f7a', '#ffe9b0'], 1.1); L += frame(40, 26, 1.4, 1.6, white, (-40, -X + .8, 70)) + [box((40, .4, 26), Mat('#f0a93a', .8), (-40, -X + .5, 70), 0), move(slim(props.R['egg'](), 1400), (-40, -X + 1, 62), (0, 0, 0), (2, .1, 2.4))] + [box((60, 2.4, 100), white, (60, -X + 1, 50), .5, 2), ball(1.8, BRASS, (36, -X + 3.4, 46))]
    w = dict(world=('#2a4a7a', .12), key=dict(dir=(-.26, .70, .56), color=(.56, .74, 1), power=6.5), lights=[((-3, X - 5, 64), (0, 0, 0), (54, 44), 30000, (.5, .7, 1)), ((-X + 26, fy - 14, 28), (0, 0, 6), (30, 42), 21000, (.75, .92, 1)), ((ox, X - 25, 14), (ox, 40, 0), (16, 12), 12000, (1, .5, .2)), ((tx - 24, ty, 78), (tx - 24, ty, 0), (9, 9), 9000, (1, .78, .5)), ((tx + 24, ty, 78), (tx + 24, ty, 0), (9, 9), 9000, (1, .78, .5))], ceil='#48658a', closed=1)
    return F, L, w

def garden():
    F = dict(floor=[grid((-190, -190, 0), (380, 0, 0), (0, 380, 0), 20, 20, Mat('#5f7f34', .9))]); L = []; r = np.random.RandomState(9); st = Mat('#a8a2ac', .85)
    for i, (x, y) in enumerate(((-100, -112), (-66, -118), (-30, -112), (6, -118), (42, -112), (78, -118), (112, -110), (118, -74), (112, -38))): L.append(ico(15, st, (x + r.uniform(-2, 2), y + r.uniform(-2, 2), .1), 3, (1.05, .9, .1), .22, i, 50, (0, 0, r.uniform(0, 90))))
    w1 = Mat('#f3ede2', .6)
    def fence(x0, x1, y): return [poly([(-2.2, 0), (2.2, 0), (2.2, 34), (0, 38), (-2.2, 34)], 1.2, w1, (x, y, 0), (90, 0, 0), .25, 1) for x in np.arange(x0, x1, 7)] + [box((x1 - x0, 1.2, 3), w1, ((x0 + x1) / 2, y + 1.2, z), .3, 1) for z in (10, 26)]
    L += fence(-134, 134, 132) + move(fence(-134, 134, 134), rot=(0, 0, 90)) + [move(slim(props.R['watering'](), 2400), (100, 104, 0), (0, 0, 60), 2.1), move(slim(props.R['pot'](), 2400), (-108, 108, 0), scale=2.4), move(slim(props.R['pot'](), 2400), (-84, 116, 0), (0, 0, 80), 1.7), move(slim(props.R['gnome'](), 3800), (-116, 74, 0), (0, 0, 60), 1.7), move(slim(props.R['lantern'](), 1500), (116, 40, 0), scale=2.0), move(slim(props.R['lantern'](), 1500), (-112, -60, 0), scale=2.0), move(slim(props.R['lantern'](), 1500), (20, 118, 0), scale=2.0)] + [ico(q, st, (x, y, q * .3), 3, (1.2, 1, .7), .4, k) for k, (x, y, q) in enumerate(((60, 118, 9), (74, 112, 6), (-60, 120, 8), (120, 76, 8), (-120, 20, 9), (-114, -20, 7)))]
    L += bulbs([(-134, 134, 40), (-90, 131, 33), (-46, 131, 39), (0, 131, 32), (46, 131, 39), (90, 131, 33), (134, 134, 40)], ['#ffd58a', '#ff9fb8'], 1.3)
    return F, L, dict(world=None, key=dict(dir=(.62, .70, .36), color=(1, .70, .46), power=4.2), lights=[], ceil=None)

def sky(path=None):
    """a painted dawn: gradient and sun in the world shader, clouds and trees as real geometry; seen by the camera only as a panorama"""
    w = bpy.context.scene.world; w.use_nodes = True; T = w.node_tree; T.nodes.clear(); L = T.links.new; out = T.nodes.new('ShaderNodeOutputWorld'); bg = T.nodes.new('ShaderNodeBackground'); L(bg.outputs[0], out.inputs[0]); tc = T.nodes.new('ShaderNodeTexCoord'); sp = T.nodes.new('ShaderNodeSeparateXYZ'); L(tc.outputs['Generated'], sp.inputs[0]); cr = T.nodes.new('ShaderNodeValToRGB'); mr = T.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value = -.1; mr.inputs[2].default_value = .9; L(sp.outputs[2], mr.inputs[0]); L(mr.outputs[0], cr.inputs[0]); e = cr.color_ramp.elements
    S = [(0, '#6b5a78'), (.1, '#ffb27a'), (.17, '#ff9f86'), (.28, '#e88fb0'), (.45, '#8f86d8'), (.75, '#4a62b8'), (1, '#2f4694')]; e[0].position = 0; e[0].color = (*lin(hexrgb(S[0][1])), 1); e[1].position = 1; e[1].color = (*lin(hexrgb(S[-1][1])), 1)
    for p, c in S[1:-1]: q = e.new(p); q.color = (*lin(hexrgb(c)), 1)
    d = Vector((.62, .70, .20)).normalized(); dot = T.nodes.new('ShaderNodeVectorMath'); dot.operation = 'DOT_PRODUCT'; L(tc.outputs['Generated'], dot.inputs[0]); dot.inputs[1].default_value = d; add = cr.outputs[0]
    for a0, a1, c, k in ((.55, 1.0, '#ff9a5a', .55), (.93, 1.0, '#ffd08a', 1.0), (.9965, .9975, '#fff2cf', 9.0)): r = T.nodes.new('ShaderNodeMapRange'); r.interpolation_type = 'SMOOTHSTEP'; r.inputs[1].default_value = a0; r.inputs[2].default_value = a1; L(dot.outputs['Value'], r.inputs[0]); m = T.nodes.new('ShaderNodeMix'); m.data_type = 'RGBA'; m.blend_type = 'ADD'; mu = T.nodes.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; mu.inputs[1].default_value = k; L(r.outputs[0], mu.inputs[0]); L(mu.outputs[0], m.inputs['Factor']); L(add, m.inputs[6]); m.inputs[7].default_value = (*lin(hexrgb(c)), 1); m.clamp_factor = False; add = m.outputs[2]
    L(add, bg.inputs[0]); bg.inputs[1].default_value = 1.0
def backdrop():
    r = np.random.RandomState(12); L = []; cl = Mat('#fff4ee', .9, soft=.8)
    for i in range(15):
        a = i / 15 * tau + r.uniform(-.15, .15); d = 900; z = r.uniform(120, 420); s = r.uniform(26, 52); n = r.randint(4, 8); L.append(fuse([ball(s * r.uniform(.6, 1.15) * (1 - abs(k - n / 2) / n), cl, (k * s * .8 - n * s * .4, r.uniform(-8, 8), r.uniform(-.1, .35) * s), (1.25, .8, .8), 20, 14) for k in range(n)], s * .11, 5, .5)); move(L[-1], (math.cos(a) * d, math.sin(a) * d, z), (0, 0, math.degrees(a) - 90))
    for i in range(30):
        a = i / 30 * tau + r.uniform(-.06, .06); d = r.uniform(330, 440); s = r.uniform(34, 62); g = Mat(['#3f6a3c', '#4a7a3a', '#5a7f3a', '#8a6a3a', '#a85a4a'][r.randint(5)], .95, soft=.3); L.append(move(fuse([ico(s, g, (0, 0, s * 1.2), 2, (1, 1, 1.1), .3, i)] + [ico(s * .6, g, (math.cos(q) * s * .7, math.sin(q) * s * .7, s * r.uniform(.7, 1.6)), 2, 1, .3, i + q) for q in (0, 1.6, 3.1, 4.6)], s * .14, 2, .5), (math.cos(a) * d, math.sin(a) * d, -20)))
    h = Mat('#e8d8c4', .8); hx = [box((190, 120, 150), h, (-330, 60, 75), 2, 2), poly([(-80, 0), (80, 0), (0, 80)], 200, Mat('#a8503f', .8), (-330, 60, 150), (90, 0, 90), 1, 1)] + [box((4, 26, 36), glow('#ffcf8a', .5), (-234, 60 + y, z), .5, 1) for y in (-34, 34) for z in (50, 108)]; L += hx
    bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=2000); L.append(finish(bm_obj(bm), Mat('#4f7034', .95), (0, 0, -1.2))); return L

def bake_room(name, look=None):
    s = reset(); F, L, W = globals()[name](); surf = {k: join(v, k) for k, v in F.items()}; solid = join(L, 'solid'); print(name, len(solid.data.polygons), 'faces', flush=True); M = uber()
    for o in (*surf.values(), solid): o.data.materials.clear(); o.data.materials.append(M)
    key = W['key']; kd = Vector(key['dir']).normalized(); sun = bpy.data.lights.new('key', 'SUN'); sun.energy = key['power']; sun.color = key['color']; sun.angle = rad(3); so = bpy.data.objects.new('key', sun); bpy.context.collection.objects.link(so); so.rotation_euler = kd.to_track_quat('Z', 'Y').to_euler(); extra = []
    if W['world']: world(*W['world'])
    else: sky()
    for loc, tgt, size, p, c in W['lights']: l = softbox(loc, tgt, size, p, c); l.visible_camera = False; l.visible_glossy = False
    if W['ceil']: c = grid((-X, -X, 120), (0, 2 * X, 0), (2 * X, 0, 0), 1, 1, Mat(W['ceil'], .9)); c.data.materials.append(M); c.visible_shadow = bool(W.get('closed')); extra.append(c)
    if 'pane' in surf: surf['pane'].visible_shadow = False
    if name == 'garden':
        for q in backdrop(): q.data.materials.clear(); q.data.materials.append(M); q.visible_shadow = False; extra.append(q)
    P = Pack(); bm_uv = []
    if name != 'garden':
        # light map layout: floor bottom left, rug or nothing bottom right, walls in a band, furniture on top
        def lay(o, f): me = o.data; uv = me.uv_layers.new(name='LM'); me.uv_layers.active = uv; co = corners(o); u = np.array([f(p, None) for p in co], 'f') if not hasattr(f, 'vec') else f(co); uv.data.foreach_set('uv', u.ravel())
        lay(surf['floor'], lambda p, _: (.004 + (p[0] + X) / (2 * X) * .392, .004 + (p[1] + X) / (2 * X) * .392))
        if 'rug' in surf: lay(surf['rug'], lambda p, _: (.41 + (p[0] - 6 + 64) / 128 * .18, .004 + (p[1] + 4 + 64) / 128 * .18))
        o = surf['wall']; me = o.data; uv = me.uv_layers.new(name='LM'); me.uv_layers.active = uv; co = corners(o); U = np.empty((len(me.loops), 2), 'f')
        for f in me.polygons: a = list(f.loop_indices); n = f.normal; k = 0 if n.y < -.5 else 1 if n.x < -.5 else 2 if n.x > .5 else 3; t = co[a][:, 0] if k in (0, 3) else co[a][:, 1]; U[a, 0] = .604 + (t + X) / (2 * X) * .19 + (k % 2) * .198; U[a, 1] = .004 + co[a][:, 2] / 120 * .095 + (k // 2) * .1
        uv.data.foreach_set('uv', U.ravel()); me = solid.data; uv = me.uv_layers.new(name='LM'); me.uv_layers.active = uv; active(solid); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=rad(66), island_margin=.0012, area_weight=0, scale_to_bounds=False); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(margin=.0016, rotate=True); bpy.ops.object.mode_set(mode='OBJECT'); uv = solid.data.uv_layers['LM']; u = np.empty(len(solid.data.loops) * 2, 'f'); uv.data.foreach_get('uv', u); u = u.reshape(-1, 2); u -= u.min(0); u /= u.max()
        # two shelves: above the floor band, full width
        u = u * np.array([.99, .585]) / np.array([1, max(u[:, 1].max(), 1e-3)]) + np.array([.005, .41]); uv.data.foreach_set('uv', u.ravel())
        size = 2048; img = bpy.data.images.new('lm', size, size, float_buffer=True, alpha=False); n = M.node_tree.nodes.new('ShaderNodeTexImage'); n.image = img; M.node_tree.nodes.active = n; O = [o for k, o in surf.items() if k != 'pane'] + [solid]; s.render.bake.margin = 6; s.cycles.max_bounces = 5; s.cycles.diffuse_bounces = 4; s.cycles.sample_clamp_indirect = 12
        def run(spp, direct, indirect):
            s.cycles.samples = spp; active(O[0]); [x.select_set(True) for x in O]; bpy.ops.object.bake(type='DIFFUSE', pass_filter=set((['DIRECT'] if direct else []) + (['INDIRECT'] if indirect else [])), use_clear=True); a = np.empty(size * size * 4, 'f'); img.pixels.foreach_get(a); return a.reshape(size, size, 4)[..., :3].copy()
        A = run(int(os.environ.get('SPP', 48)), 1, 1); print('baked all', flush=True)
        for l in bpy.data.lights:
            if l.name != 'key': l.energy *= 0
        ws = s.world.node_tree.nodes; bgn = next(x for x in ws if x.type == 'BACKGROUND'); keep = bgn.inputs[1].default_value; bgn.inputs[1].default_value = 0; me_ = M.node_tree; em = next(x for x in me_.nodes if x.type == 'BSDF_PRINCIPLED'); lk = em.inputs['Emission Strength'].links[0]; src = lk.from_socket; me_.links.remove(lk); em.inputs['Emission Strength'].default_value = 0
        B = run(16, 1, 0); me_.links.new(src, em.inputs['Emission Strength']); bgn.inputs[1].default_value = keep; print('baked key', flush=True); lm = np.maximum(A - B, 0); np.save(os.path.join(CACHE, name + '_lm.npy'), lm.astype('f2'))
        for ob in bpy.data.objects:
            if ob.type == 'LIGHT' and ob.name != 'key':
                k = min(range(len(W['lights'])), key=lambda i: (Vector(W['lights'][i][0]) - ob.location).length); ob.data.energy = W['lights'][k][3]
        # in a process of its own: Blender brings its own copy of the denoiser and the two do not get along
        subprocess.run([sys.executable, os.path.join(HERE, 'denoise.py'), name], check=True)
        for o in O: uv = o.data.uv_layers['LM']; u = np.empty(len(o.data.loops) * 2, 'f'); uv.data.foreach_get('uv', u); u = u.reshape(-1, 2); U = np.concatenate([u, np.ones((len(u), 1), 'f')], 1); put(o, 'uv', U)
    # what the cars see in their paint: the room from its middle, as light values
    c = bpy.data.cameras.new('pano'); c.type = 'PANO'
    c.panorama_type = 'EQUIRECTANGULAR'; co = bpy.data.objects.new('pano', c); bpy.context.collection.objects.link(co); co.location = (0, 0, 14); co.rotation_euler = (rad(90), 0, 0); s.camera = co; r = s.render
    def pano(w, h, spp, dn=True): r.resolution_x, r.resolution_y = w, h; r.image_settings.file_format = 'OPEN_EXR'; r.image_settings.color_mode = 'RGB'; r.image_settings.color_depth = '32'; r.film_transparent = False; s.cycles.samples = spp; s.cycles.use_denoising = dn; s.cycles.max_bounces = 6; p = os.path.join(CACHE, name + '_pano.exr'); r.filepath = p; bpy.ops.render.render(write_still=True); i = bpy.data.images.load(p, check_existing=False); i.colorspace_settings.name = 'Non-Color'; a = np.empty(w * h * 4, 'f'); i.pixels.foreach_get(a); bpy.data.images.remove(i); return a.reshape(h, w, 4)[::-1, :, :3]
    so.hide_render = name == 'garden'; E = pano(512, 256, 160); m = np.maximum(E.max(2), 1e-6); ex = np.clip(np.ceil(np.log2(m)), -10, 10); man = np.clip(E / np.exp2(ex)[..., None], 0, 1); out = np.zeros((512, 512, 3), 'u1'); out[:256] = np.round(man * 255); out[256:] = ((ex + 10) * 12)[..., None]; cv2.imwrite(os.path.join(OUT, name + '_env.webp'), out[..., ::-1], [cv2.IMWRITE_WEBP_QUALITY, 101])
    if name == 'garden':
        for o in (*surf.values(), solid): o.hide_render = True
        so.hide_render = False; S = pano(3072, 1536, 48); S = S[:int(1536 * .56)]; g = np.clip(S / 2.2, 0, 1); g = np.where(g <= .0031308, g * 12.92, 1.055 * g ** (1 / 2.4) - .055); cv2.imwrite(os.path.join(OUT, 'garden_sky.webp'), (g[..., ::-1] * 255 + .5).astype('u1'), [cv2.IMWRITE_WEBP_QUALITY, 86])
        for o in (*surf.values(), solid): o.hide_render = False
    if look:
        for o in extra: o.hide_render = name != 'garden'
        so.hide_render = False; bpy.data.objects.remove(co); cam = camera((-88, -104, 58) if name != 'garden' else (-70, -90, 30), (20, 30, 12), 22); shoot(os.path.join(look, name + '.png'), 1200, 760, 40)
    if name == 'garden': ao(solid, 6, 24, ground=-.05)
    for k, o in (*surf.items(), ('solid', solid)): P.add(k, o)
    kd3 = (kd.x, kd.z, -kd.y); P.meta['solid'].update(key=[round(v, 4) for v in kd3], keyColor=list(key['color']), keyPower=key['power']); P.save(name + '.bin')
if __name__ == '__main__':
    A = sys.argv[1:]; look = None
    if '--look' in A: i = A.index('--look'); look = A[i + 1]; del A[i:i + 2]
    for n in A or ('kid', 'kitchen', 'garden'): bake_room(n, look)
