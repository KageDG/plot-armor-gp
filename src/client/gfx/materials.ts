// Gemeinsame Materialien: PBR-Glanz mit weich gestuftem Anime-Licht, Randlicht und Tusche-Kontur.
import * as THREE from 'three';
export const G = {
  uTime: { value: 0 }, uRim: { value: new THREE.Color('#ffe2c0') }, uRimS: { value: 0.55 }, uShade: { value: new THREE.Color('#8f7fc9') },
  uSun: { value: new THREE.Vector3(0.4, 0.7, 0.4) }, uWind: { value: 1 }, uFill: { value: 0.12 }, uPlayer: { value: new THREE.Vector3() }, uNoise: { value: null as THREE.Texture | null },
};
/** weiche Zwei-Stufen-Beleuchtung statt Lambert */
const RAMP = `float dotNLraw = dot( geometryNormal, directLight.direction );
	float dotNL = mix( saturate( dotNLraw ), smoothstep( -0.02, 0.22, dotNLraw ) * 0.92, TOON_AMT );`;
const PHYS = THREE.ShaderChunk.lights_physical_pars_fragment.replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );', RAMP);
if (PHYS === THREE.ShaderChunk.lights_physical_pars_fragment) console.warn('Toon-Rampe nicht eingesetzt');

export interface PatchOpts { mat?: boolean; toon?: number; rim?: number; wind?: number; vert?: string; vertPars?: string; frag?: string; fragPars?: string; color?: string; uniforms?: Record<string, THREE.IUniform>; key: string }
export function patch<T extends THREE.MeshStandardMaterial>(m: T, o: PatchOpts): T {
  m.onBeforeCompile = (s: any) => {
    Object.assign(s.uniforms, G, o.uniforms ?? {});
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform float uTime; uniform float uWind; uniform vec3 uPlayer;\n${o.mat ? 'varying vec2 vMatP;' : ''}\nvarying vec3 vWP;\n${o.vertPars ?? ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${o.mat ? 'vMatP = vec2( uv.x, 1.0 - uv.y );' : ''}\n${o.wind ? windGLSL(o.wind) : ''}\n${o.vert ?? ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>\n{ vec4 wp_ = vec4( transformed, 1.0 );\n#ifdef USE_INSTANCING\n wp_ = instanceMatrix * wp_;\n#endif\n vWP = ( modelMatrix * wp_ ).xyz; }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n#define TOON_AMT ${(o.toon ?? 0.7).toFixed(2)}\nuniform float uTime; uniform vec3 uRim; uniform float uRimS; uniform vec3 uSun; uniform vec3 uPlayer; uniform sampler2D uNoise;\n${o.mat ? 'varying vec2 vMatP;' : ''}\nvarying vec3 vWP;\n${o.fragPars ?? ''}`)
      .replace('#include <lights_physical_pars_fragment>', PHYS)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${o.color ?? ''}`)
      .replace('#include <opaque_fragment>', `${o.rim === 0 ? '' : `{ float rv = 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) ); float up = saturate( ( vec4( normal, 0.0 ) * viewMatrix ).y * 0.6 + 0.5 );
        outgoingLight += uRim * pow( rv, 3.0 ) * uRimS * ${(o.rim ?? 1).toFixed(2)} * up * ( 0.25 + diffuseColor.rgb ); }`}\n${o.frag ?? ''}\n#include <opaque_fragment>`);
    if (o.mat) s.vertexShader = s.vertexShader.replace('#include <color_vertex>', '#include <color_vertex>\n vColor.rgb *= color.rgb;');
    if (o.mat) s.fragmentShader = s.fragmentShader
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp( vMatP.x, 0.05, 1.0 );')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vMatP.y > 1.01 ? 0.0 : vMatP.y;')
      .replace('#include <emissivemap_fragment>', 'if ( vMatP.y > 1.01 ) { totalEmissiveRadiance += diffuseColor.rgb * ( vMatP.y - 1.0 ) * 1.4; diffuseColor.rgb *= 0.25; }');
  };
  m.customProgramCacheKey = () => o.key; return m;
}
const windGLSL = (a: number) => `{ vec3 ip = vec3( 0.0 );\n#ifdef USE_INSTANCING\n ip = instanceMatrix[3].xyz;\n#endif\n float ph = ip.x * 0.13 + ip.z * 0.11 + transformed.x * 0.7 + transformed.z * 0.5; float hgt = max( 0.0, transformed.y ); float amt = ${a.toFixed(3)} * hgt * uWind; transformed.x += sin( uTime * 1.7 + ph ) * amt + sin( uTime * 4.3 + ph * 2.7 ) * amt * 0.3; transformed.z += cos( uTime * 1.3 + ph * 1.3 ) * amt * 0.7; }`;

/** Material für alles aus Blender (Farbe + Material in den Vertices) */
export function modelMat(over = true, uniforms?: Record<string, THREE.IUniform>) {
  return patch(new THREE.MeshStandardMaterial({ vertexColors: true, envMapIntensity: 1 }), {
    key: over ? 'model-o' : 'model', mat: true, uniforms, toon: 0.72,
    fragPars: over ? 'uniform float uFill; uniform vec4 uOver; uniform float uRainbow; uniform float uFade;' : '',
    frag: over ? `outgoingLight += diffuseColor.rgb * uFill * ( 1.0 - metalnessFactor ); if ( uRainbow > 0.0 ) { vec3 rb = 0.5 + 0.5 * cos( 6.2831 * ( vWP.y * 0.45 + uTime * 1.6 + vec3( 0.0, 0.33, 0.67 ) ) ); float fr = pow( 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) ), 1.4 ); outgoingLight = mix( outgoingLight, outgoingLight * 0.5 + rb * ( 0.5 + fr * 1.6 ), uRainbow ); }
      outgoingLight = mix( outgoingLight, uOver.rgb, uOver.a ); if ( uFade < 0.99 ) { float c = mod( floor( gl_FragCoord.x * 0.5 ) + floor( gl_FragCoord.y * 0.5 ) * 2.0, 4.0 ) / 4.0; if ( c >= uFade ) discard; }` : '',
  });
}
export function propMat(o: Partial<PatchOpts> = {}) { return patch(new THREE.MeshStandardMaterial({ vertexColors: true }), { mat: true, toon: 0.6, ...o, key: 'prop' + (o.key ?? '') }); }

export function outlineMat(color = '#1c1030', width = 0.012) {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide, uniforms: { c: { value: new THREE.Color(color) }, w: { value: width }, uFade: { value: 1 } },
    vertexShader: `attribute vec3 aSm; uniform float w; void main(){ vec4 mv = modelViewMatrix * vec4( position, 1.0 ); vec3 n = normalMatrix * aSm; float nl = length( n ); n = nl > 0.01 ? n / nl : vec3( 0.0 ); float d = clamp( -mv.z, 1.5, 22.0 ); mv.xyz += n * w * ( 0.35 + d * 0.13 ); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform vec3 c; uniform float uFade; void main(){ if ( uFade < 0.9 ) discard; gl_FragColor = vec4( c, 1.0 ); #include <colorspace_fragment>\n }`.replace(' #include', '\n#include'),
  });
}
/** geglättete Normalen für lückenlose Konturen */
export function smoothNormals(g: THREE.BufferGeometry) {
  const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, map = new Map<string, number[]>(), o = new Float32Array(p.count * 3), keys: string[] = [];
  for (let i = 0; i < p.count; i++) { const k = `${Math.round(p.getX(i) * 2000)},${Math.round(p.getY(i) * 2000)},${Math.round(p.getZ(i) * 2000)}`; keys.push(k); const a = map.get(k); if (a) { a[0] += n.getX(i); a[1] += n.getY(i); a[2] += n.getZ(i); } else map.set(k, [n.getX(i), n.getY(i), n.getZ(i)]); }
  for (let i = 0; i < p.count; i++) { const a = map.get(keys[i])!, l = u.getX(i) > 1.1 ? 1e9 : Math.hypot(a[0], a[1], a[2]) || 1; o[i * 3] = a[0] / l; o[i * 3 + 1] = a[1] / l; o[i * 3 + 2] = a[2] / l; }
  g.setAttribute('aSm', new THREE.BufferAttribute(o, 3)); return g;
}
