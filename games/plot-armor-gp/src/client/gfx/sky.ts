// Gemalter Anime-Himmel: einmal in eine Cubemap gerendert, danach kostenlos – auch als Umgebungslicht.
import * as THREE from 'three';
import { col, type Theme } from './themes.ts';
const FRAG = `
precision highp float; varying vec3 vD; uniform vec3 top, mid, hor, glow, cloud, cloudSh, m1, m2, m3, sun; uniform float cover, stars, mAmp, peak, city;
float h2( vec2 p ){ p = fract( p * vec2( 123.34, 456.21 ) ); p += dot( p, p + 45.32 ); return fract( p.x * p.y ); }
float n2( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); return mix( mix( h2( i ), h2( i + vec2( 1, 0 ) ), f.x ), mix( h2( i + vec2( 0, 1 ) ), h2( i + vec2( 1, 1 ) ), f.x ), f.y ); }
float fbm( vec2 p, int o ){ float a = 0.5, s = 0.0; for ( int i = 0; i < 7; i++ ){ if ( i >= o ) break; s += a * n2( p ); p = mat2( 1.6, 1.2, -1.2, 1.6 ) * p + 7.3; a *= 0.5; } return s; }
// Haufenwolken: Summe runder Ballen
float puff( vec2 p ){ float s = 0.0, a = 0.55; for ( int o = 0; o < 6; o++ ){ vec2 i = floor( p ), f = fract( p ); float m = 1.0; for ( int y = -1; y <= 1; y++ ) for ( int x = -1; x <= 1; x++ ){ vec2 g = vec2( x, y ); vec2 q = g + 0.5 + 0.42 * ( vec2( h2( i + g ), h2( i + g + 31.7 ) ) - 0.5 ) * 2.0 - f; m = min( m, dot( q, q ) ); } s += a * ( 1.0 - sqrt( m ) ); p = p * 2.05 + 3.1; a *= 0.48; } return s; }
float dens( vec2 p ){ float b = fbm( p * 0.45, 4 ); return puff( p * 0.9 ) * 0.72 + b * 0.9 - ( 1.18 - cover * 0.55 ); }
float ring( float az, float f, float s ){ vec2 c = vec2( cos( az ), sin( az ) ) * f; return fbm( c + s, 6 ); }
void main(){
  vec3 d = normalize( vD ); float y = d.y, az = atan( d.x, d.z );
  vec3 c = mix( hor, mid, smoothstep( -0.02, 0.22, y ) ); c = mix( c, top, smoothstep( 0.15, 0.85, y ) );
  float sd = max( 0.0, dot( d, sun ) ); c += glow * ( pow( sd, 6.0 ) * 0.16 + pow( sd, 40.0 ) * 0.3 ) ; c = mix( c, glow * 1.6, smoothstep( 0.9985, 0.9991, sd ) * step( stars, 0.5 ) );
  if ( stars > 0.05 ){ vec2 q = vec2( az * 40.0, y * 60.0 ); vec2 i = floor( q ); float r = h2( i ); vec2 f = fract( q ) - 0.5; c += stars * smoothstep( 0.93, 1.0, r ) * smoothstep( 0.14, 0.0, length( f - ( vec2( h2( i + 3.0 ), h2( i + 7.0 ) ) - 0.5 ) * 0.6 ) ) * smoothstep( 0.05, 0.4, y ) * 1.4;
    if ( stars > 0.9 ){ float md = dot( d, normalize( vec3( -0.35, 0.42, 0.8 ) ) ); c += vec3( 1.0, 0.85, 0.95 ) * smoothstep( 0.9915, 0.9925, md ) * ( 0.82 + 0.18 * fbm( d.xy * 22.0, 3 ) ) + vec3( 0.5, 0.25, 0.6 ) * pow( max( 0.0, md ), 60.0 ) * 0.5; } }
  // zwei Wolkenschichten
  if ( y > -0.02 ){
    vec2 p = d.xz / ( y * 0.9 + 0.2 ) * 1.15 + 4.0; vec2 ls = normalize( sun.xz + 1e-4 ) * 0.16;
    float dn = dens( p ), a = smoothstep( 0.0, 0.11, dn ) * smoothstep( 0.0, 0.09, y );
    float lit = clamp( 0.62 + ( dn - dens( p + ls ) ) * 2.6 + ( 1.0 - smoothstep( 0.0, 0.5, dn ) ) * 0.28, 0.0, 1.0 ); lit = mix( lit, floor( lit * 4.0 + 0.5 ) / 4.0, 0.35 );
    vec3 cc = mix( cloudSh, cloud, lit ) + glow * pow( sd, 8.0 ) * 0.35; c = mix( c, cc, a * 0.96 );
    // Tuermchen am Horizont
    vec2 q = vec2( az * 3.2, y * 5.2 ); float t = puff( q * vec2( 1.0, 1.4 ) + 9.0 ) * 0.62 + ring( az, 2.2, 5.0 ) * 0.75 - y * 3.4 - 0.62 + cover * 0.32; float ta = smoothstep( 0.0, 0.05, t ) * smoothstep( -0.02, 0.02, y ); float tl = clamp( 0.55 + ( t - ( puff( ( q + vec2( 0.05, 0.09 ) ) * vec2( 1.0, 1.4 ) + 9.0 ) * 0.62 + ring( az, 2.2, 5.0 ) * 0.75 - ( y + 0.018 ) * 3.4 - 0.62 + cover * 0.32 ) ) * 4.0, 0.0, 1.0 );
    c = mix( c, mix( mix( cloudSh, hor, 0.35 ), cloud, tl ), ta * 0.92 * ( 1.0 - city * 0.6 ) );
  }
  // Berg mit Schneekappe bzw. Vulkan
  if ( peak > 0.5 ){ float a0 = peak > 1.5 ? 2.5 : 0.35, w = abs( atan( sin( az - a0 ), cos( az - a0 ) ) ); float hh = ( peak > 1.5 ? 0.36 : 0.33 ) * ( 1.0 - pow( clamp( w / 0.62, 0.0, 1.0 ), 0.62 ) ) ; hh = min( hh, peak > 1.5 ? 0.235 : 0.265 + 0.006 * sin( az * 70.0 ) ); hh += ( ring( az, 14.0, 2.0 ) - 0.5 ) * 0.018;
    if ( y < hh ){ float sn = smoothstep( 0.0, 0.012, y - ( 0.165 + 0.045 * sin( az * 46.0 ) * n2( vec2( az * 30.0, 1.0 ) ) + 0.03 * n2( vec2( az * 60.0, 4.0 ) ) ) ); float rd = n2( vec2( az * 60.0, y * 14.0 ) ); vec3 mc = mix( m1, m2, 0.35 + 0.4 * rd ); float side = smoothstep( -0.1, 0.1, sin( az - a0 ) * ( peak > 1.5 ? 1.0 : -1.0 ) + ( rd - 0.5 ) * 0.2 ); mc = mix( mc, mc * 1.18, side ); if ( peak < 1.5 ) mc = mix( mc, mix( vec3( 0.82, 0.88, 1.0 ), vec3( 1.0 ), side ), sn ); else { float lv = smoothstep( 0.62, 0.72, n2( vec2( az * 34.0 + sin( y * 40.0 ) * 0.8, y * 5.0 ) ) ) * smoothstep( 0.05, 0.2, y ); mc = mix( mc, vec3( 2.2, 0.7, 0.18 ), lv ); } c = mix( mc, hor, smoothstep( 0.14, -0.02, y ) * 0.75 ); }
    if ( peak > 1.5 ){ float w2 = atan( sin( az - 2.5 ), cos( az - 2.5 ) ); vec2 sp = vec2( w2 * 5.0 - ( y - 0.23 ) * 2.0, ( y - 0.22 ) * 3.4 ); float s = puff( sp * 2.2 + 2.0 ) * 0.9 - abs( w2 - ( y - 0.23 ) * 0.7 ) * ( 3.4 - y * 2.6 ) + 0.12; float sa = smoothstep( 0.0, 0.12, s ) * smoothstep( 0.225, 0.26, y ) * smoothstep( 0.95, 0.5, y ); c = mix( c, mix( vec3( 1.5, 0.45, 0.2 ), cloudSh * 1.25, smoothstep( 0.22, 0.42, y + s * 0.1 ) ), sa ); } }
  for ( int i = 0; i < 2; i++ ){ float fi = float( i ); float hh = mAmp * ( 1.0 - fi * 0.35 ) * ( ring( az, 4.0 + fi * 3.0, 11.0 + fi * 9.0 ) * 1.6 - 0.35 ); if ( y < hh ) c = mix( i == 0 ? m2 : m3, hor, smoothstep( hh, -0.03, y ) * ( 0.65 - fi * 0.15 ) ); }
  if ( city > 0.5 ){ for ( int L = 0; L < 3; L++ ){ float fl = float( L ), k = 60.0 - fl * 14.0; float cx = az / 6.28318 * k * 2.0; float id = floor( cx ), r = h2( vec2( id, fl + 1.0 ) ), r2 = h2( vec2( id, fl + 9.0 ) ); float hh = 0.04 + r * r * ( 0.24 - fl * 0.035 ) + 0.05; float fx = fract( cx ); if ( fx > 0.03 && fx < 0.97 && y < hh ){ vec3 b = mix( hor * 0.42, m3, 0.3 + fl * 0.3 ); vec2 wv = vec2( fx * ( 7.0 + floor( r2 * 5.0 ) ), y * 190.0 ); float on = step( 0.62, h2( floor( wv ) + id * 13.0 ) ) * step( 0.22, fract( wv.x ) ) * step( 0.4, fract( wv.y ) ); vec3 lc = r2 < 0.33 ? vec3( 1.0, 0.75, 0.45 ) : r2 < 0.66 ? vec3( 0.4, 0.9, 1.0 ) : vec3( 1.0, 0.4, 0.8 ); b += lc * on * ( 0.35 + fl * 0.25 ); if ( hh - y < 0.006 ) b += lc * 0.9; c = mix( b, hor * 0.8, smoothstep( 0.12, -0.02, y ) * ( 0.75 - fl * 0.18 ) ); } } }
  if ( y < 0.0 ) c = mix( c, mix( hor, mid, 0.15 ), smoothstep( 0.0, -0.12, y ) );
  gl_FragColor = vec4( c, 1.0 );
}`;
export function buildSky(r: THREE.WebGLRenderer, t: Theme, size: number) {
  const u: Record<string, THREE.IUniform> = {}; for (const k of ['top', 'mid', 'hor', 'glow', 'cloud', 'cloudSh', 'm1', 'm2', 'm3'] as const) u[k] = { value: col(t[k]) };
  for (const k of ['cover', 'stars', 'mAmp', 'peak', 'city'] as const) u[k] = { value: t[k] }; u.sun = { value: new THREE.Vector3(...t.sun).normalize() };
  const m = new THREE.Mesh(new THREE.BoxGeometry(10, 10, 10), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: u, depthWrite: false, toneMapped: false, vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }', fragmentShader: FRAG }));
  const s = new THREE.Scene(); s.add(m);
  const rt = new THREE.WebGLCubeRenderTarget(size, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), cam = new THREE.CubeCamera(0.1, 50, rt); const tm = r.toneMapping; r.toneMapping = THREE.NoToneMapping; cam.update(r, s);
  const pm = new THREE.PMREMGenerator(r), env = pm.fromCubemap(rt.texture); r.toneMapping = tm; pm.dispose(); m.geometry.dispose(); (m.material as THREE.Material).dispose();
  return { bg: rt.texture, env: env.texture, dispose() { rt.dispose(); env.dispose(); } };
}
