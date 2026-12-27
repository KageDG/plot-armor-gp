"""Puts the rendered icons on one sheet and writes js/icons.js with their places."""
import glob, os, cv2, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); F = sorted(glob.glob(H + '/.cache/icon_*.png')); S = 192; W = 8; im = np.zeros((-(-len(F) // W) * S, W * S, 4), 'u1')
for i, f in enumerate(F): a = cv2.imread(f, cv2.IMREAD_UNCHANGED).astype('f'); a[..., :3] *= a[..., 3:] / 255; a = cv2.resize(a, (S, S), interpolation=cv2.INTER_AREA); al = np.maximum(a[..., 3:], 1e-3) / 255; a[..., :3] = np.clip(a[..., :3] / al, 0, 255); im[i // W * S:i // W * S + S, i % W * S:i % W * S + S] = a.round()
cv2.imwrite(H + '/../assets/icons.webp', im, [cv2.IMWRITE_WEBP_QUALITY, 88]); names = [os.path.basename(f)[5:-4] for f in F]; open(H + '/../js/icons.js', 'w').write('// written by blender/icons.py\nexport const COLS = %d, ROWS = %d, ICONS = %s;\n' % (W, im.shape[0] // S, names)); print(len(names), im.shape, os.path.getsize(H + '/../assets/icons.webp') // 1024, 'KB')
