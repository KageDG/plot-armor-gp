"""Packt die GLB-Exporte aus Blender (art/glb) kompakt für das Web: 16-Bit-Positionen, 8-Bit-Normalen und -Farben."""
import json, struct, base64, os, glob, numpy as np
CT = {5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}; NC = {'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
os.makedirs('public/models', exist_ok=True); tot = 0
for f in sorted(glob.glob('art/glb/*.glb')):
    d = open(f,'rb').read(); n = struct.unpack('<I', d[12:16])[0]; g = json.loads(d[20:20+n]); bin_ = d[28+n:]
    def acc(i): a = g['accessors'][i]; v = g['bufferViews'][a['bufferView']]; c = NC[a['type']]; return np.frombuffer(bin_, CT[a['componentType']], a['count']*c, v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,c)
    out, buf = {}, bytearray()
    def put(a): 
        while len(buf)%4: buf.append(0)
        o = len(buf); buf.extend(np.ascontiguousarray(a).tobytes()); return o
    for nd in g['nodes']:
        if 'mesh' not in nd: continue
        p = g['meshes'][nd['mesh']]['primitives'][0]; A = p['attributes']; pos = acc(A['POSITION']).astype(np.float64); m0 = pos.min(0); sz = np.maximum(pos.max(0)-m0, 1e-6)
        e = dict(v=len(pos), m=[round(float(x),5) for x in m0], s=[round(float(x),5) for x in sz], p=put(np.round((pos-m0)/sz*65535).astype('<u2')))
        nr = acc(A['NORMAL']); e['n'] = put(np.concatenate([np.round(np.clip(nr,-1,1)*127).astype(np.int8), np.zeros((len(nr),1),np.int8)],1))
        if 'TEXCOORD_0' in A: uv = acc(A['TEXCOORD_0']).astype(np.float64); u0 = uv.min(0); us = np.maximum(uv.max(0)-u0,1e-6); e.update(um=[float(x) for x in u0], us=[float(x) for x in us], u=put(np.round((uv-u0)/us*65535).astype('<u2')))
        if 'COLOR_0' in A and nd['name'] != 'face': c = acc(A['COLOR_0']); c = c[:,:3]/(65535. if c.dtype == np.uint16 else 255. if c.dtype == np.uint8 else 1.); e['c'] = put(np.concatenate([np.round(np.sqrt(np.clip(c,0,1))*255).astype(np.uint8), np.full((len(c),1),255,np.uint8)],1))
        ix = acc(p['indices']).ravel(); e['w'] = 4 if len(pos) > 65535 else 2; e['c_'] = len(ix); e['i'] = put(ix.astype('<u4' if e['w'] == 4 else '<u2')); out[nd['name']] = e
    o = 'public/models/'+os.path.basename(f)[:-4]+'.json'; json.dump(dict(meshes=out, data=base64.b64encode(bytes(buf)).decode()), open(o,'w'), separators=(',',':')); tot += os.path.getsize(o)
print('Modelle gepackt:', tot//1024, 'KB')
