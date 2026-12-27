// Thin helpers around WebGL2.
export function makeGL(canvas) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: false }); if (!gl) return null;
  gl.half = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float')); gl.getExtension('OES_texture_float_linear'); return gl;
}
export function program(gl, name, vs, fs) {
  const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, '#version 300 es\nprecision highp float;\nprecision highp int;\n' + src); gl.compileShader(s); return s; };
  const p = gl.createProgram(), a = sh(gl.VERTEX_SHADER, vs), b = sh(gl.FRAGMENT_SHADER, fs); gl.attachShader(p, a); gl.attachShader(p, b); gl.linkProgram(p);
  const o = { p, name, u: {}, ready: false };
  o.check = () => { if (o.ready) return o; if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(name + '\n' + (gl.getShaderInfoLog(a) || '') + (gl.getShaderInfoLog(b) || '') + gl.getProgramInfoLog(p)); const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const u = gl.getActiveUniform(p, i), k = u.name.replace(/\[0\]$/, ''); o.u[k] = { loc: gl.getUniformLocation(p, u.name), type: u.type, size: u.size }; } o.ready = true; return o; };
  return o;
}
/** Sets uniforms by name; unknown names are ignored, textures are bound to the next free unit. */
export function set(gl, o, vals) {
  gl.useProgram(o.p); let unit = 0;
  for (const k in vals) { const u = o.u[k], v = vals[k]; if (!u) continue; const l = u.loc;
    switch (u.type) {
      case gl.FLOAT: v.length === undefined ? gl.uniform1f(l, v) : gl.uniform1fv(l, v); break; case gl.FLOAT_VEC2: gl.uniform2fv(l, v); break; case gl.FLOAT_VEC3: gl.uniform3fv(l, v); break; case gl.FLOAT_VEC4: gl.uniform4fv(l, v); break;
      case gl.INT: case gl.BOOL: gl.uniform1i(l, v); break; case gl.FLOAT_MAT4: gl.uniformMatrix4fv(l, false, v); break; case gl.FLOAT_MAT2: gl.uniformMatrix2fv(l, false, v); break;
      case gl.SAMPLER_2D: gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, v); gl.uniform1i(l, unit++); break;
    } }
}
export function texture(gl, w, h, { half = false, linear = true, wrap = false, data = null, mip = false } = {}) {
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); if (data && data.tagName) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, data); else gl.texImage2D(gl.TEXTURE_2D, 0, half ? gl.RGBA16F : gl.RGBA8, w, h, 0, gl.RGBA, half ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, data);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : linear ? gl.LINEAR : gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, linear ? gl.LINEAR : gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE); if (mip) gl.generateMipmap(gl.TEXTURE_2D); return t;
}
/** Render target with n colour textures. */
export function target(gl, w, h, n = 1, opt = {}) {
  const f = gl.createFramebuffer(), tex = Array.from({ length: n }, () => texture(gl, w, h, { half: gl.half, ...opt })); gl.bindFramebuffer(gl.FRAMEBUFFER, f); tex.forEach((t, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0)); gl.drawBuffers(tex.map((_, i) => gl.COLOR_ATTACHMENT0 + i));
  gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.bindFramebuffer(gl.FRAMEBUFFER, null); return { f, tex, w, h, free() { tex.forEach(t => gl.deleteTexture(t)); gl.deleteFramebuffer(f); } };
}
