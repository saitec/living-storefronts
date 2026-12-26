/* One small WebGL2 program: the film, people and outfit changes behind the opening text. Sleeps when nothing moves. */
const VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
const NOISE = `
float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ return n(p)*.55 + n(p*2.1)*.28 + n(p*4.3)*.17; }
float flakes(vec2 px, float t){           // px in CSS pixels, y up
  float s = 0.;
  for (int i = 0; i < 4; i++) {
    float k = float(i), size = 70. + k*62.;
    vec2 q = px / size; q.y += t * (.55 - k*.05); q.x += sin(t*.3 + k*2.) * .35 + k*7.3;
    vec2 c = floor(q); float r = h(c + k*11.);
    if (r > .52) { vec2 o = vec2(h(c+3.1), h(c+8.7))*.6 + .2; o.x += sin(t*.8 + r*40.)*.12;
      float d = length(fract(q) - o) * size, rad = .9 + r*r*(1.2 + k*1.5);
      s += (1. - smoothstep(rad*.35, rad*(1.2 + k*.25), d)) * (.85 - k*.16); }
  } return min(s, 1.); }`;
const STAGE = `#version 300 es
precision highp float; out vec4 o;
uniform sampler2D F, A, B; uniform vec2 R; uniform vec4 rect, box; uniform float T, aF, fx, still, D, enter, change, scan; uniform vec3 paper;
${NOISE}
vec3 person(sampler2D s, vec2 uv){ vec3 c = min(texture(s, uv).rgb / .985, 1.);
  float e = smoothstep(0., .05, uv.x) * smoothstep(1., .95, uv.x); c = mix(vec3(1), c, e);
  if (scan > -1.) { vec2 t = 1.4 / vec2(textureSize(s, 0)); vec3 k = vec3(.3, .59, .11);        // what an agent sees: edges and a grid, no colour
    float l = dot(texture(s, uv-vec2(t.x,0)).rgb, k), r = dot(texture(s, uv+vec2(t.x,0)).rgb, k), u = dot(texture(s, uv+vec2(0,t.y)).rgb, k), d = dot(texture(s, uv-vec2(0,t.y)).rgb, k);
    float g = smoothstep(.03, .2, length(vec2(r-l, u-d))); vec2 q = fract(uv * vec2(24., 32.)); float dot_ = 1. - smoothstep(.04, .09, length(q - .5));
    vec3 v = vec3(1. - g * .88 - dot_ * .22); float side = smoothstep(-.002, .002, scan - uv.y); c = mix(c, v, side); c = mix(c, vec3(.72, .08, .16), (1. - smoothstep(.0008, .0022, abs(uv.y - scan))) * step(.02, uv.x) * step(uv.x, .98)); }
  return c; }
vec3 film(vec2 px){
  vec2 uv = (px - rect.xy) / rect.zw; float a = rect.z / rect.w; vec2 z = a > aF ? vec2(1., aF/a) : vec2(a/aF, 1.);
  float zoom = 1.03; vec2 c = vec2(mix(z.x*.5, 1. - z.x*.5, fx), .5);
  vec2 q = c + (uv - .5) * z / zoom; q.y += max(still, 0.) * (a < .8 ? 1. : smoothstep(.55, 1., a / 1.6));   // headroom under the nav, backdrop mirrored
  if (q.y > 1.) q.y = .96 + abs(mod(q.y - 1., .08) - .04); q = clamp(q, .002, .998); vec2 e = 1. / vec2(textureSize(F, 0));
  vec3 m = texture(F, q).rgb, b = (texture(F, q+vec2(e.x,0)).rgb + texture(F, q-vec2(e.x,0)).rgb + texture(F, q+vec2(0,e.y)).rgb + texture(F, q-vec2(0,e.y)).rgb) * .25;
  m = clamp(m + (m - b) * (still >= 0. ? .25 : .8), 0., 1.);
  float full = smoothstep(.6, 1., rect.z / R.x);
  m *= 1. - full * (.42 * smoothstep(.8, 1., uv.y) + .5 * smoothstep(.36, 0., uv.y));
  m += flakes(px, T) * (still >= 0. ? .34 : .2);
  return m + (h(px + fract(T)) - .5) * .035; }
float weave(vec2 uv, float k){           // rises from the hem in threads
  float d = uv.y*.72 + fbm(uv * vec2(5., 7.))*.2 + n(uv * vec2(190., 9.))*.08; return smoothstep(d - .035, d + .035, k * 1.08 - .035); }
void main(){
  vec2 px = gl_FragCoord.xy / D, uv = (px - box.xy) / box.zw; vec3 c = vec3(1);
  if (uv.x > 0. && uv.x < 1. && uv.y > 0. && uv.y < 1. && enter > 0.) {
    vec2 t = vec2(uv.x, uv.y); vec3 a = person(A, t);
    if (change > 0.) { float w = weave(uv, change); vec3 b = person(B, t); float g = w * (1. - w) * 4.;
      a = mix(a, b, w); float body = 1. - min(a.r, min(a.g, a.b)); a = mix(a, vec3(.62, .09, .15), g * smoothstep(.06, .3, body) * .75); }
    c = a; }
  c *= paper;
  float w = enter > 0. ? weave(uv, enter) : 0.;
  if (w < 1. && all(greaterThan(px, rect.xy)) && all(lessThan(px, rect.xy + rect.zw))) c = mix(film(px), c, w);
  o = vec4(c, 1.); }`;
function program(canvas, frag, opts) {
  const gl = canvas.getContext('webgl2', { antialias: false, depth: false, powerPreference: 'high-performance', ...opts });
  if (!gl) return null;
  const p = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, frag]]) {
    const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x);
    if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(x)); return null; }
    gl.attachShader(p, x);
  }
  gl.linkProgram(p); gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(p, 'p'), 2, gl.FLOAT, false, 0, 0);
  const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); }
  return { gl, u, canvas };
}

window.Stage = canvas => {
  const g = program(canvas, STAGE, { alpha: false }); if (!g) return null;
  const { gl, u } = g, slots = {};
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  ['F', 'A', 'B'].forEach((k, i) => gl.uniform1i(u[k], i));
  const tex = key => slots[key] ||= (() => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(key === 'film' ? [20, 10, 10, 255] : [255, 255, 255, 255])); return t; })();
  let D = 1, W = 1, H = 1;
  return {
    size() { W = canvas.clientWidth; H = canvas.clientHeight; D = Math.min(devicePixelRatio || 1, W < 800 ? 2 : 1.5); canvas.width = Math.round(W * D); canvas.height = Math.round(H * D); gl.viewport(0, 0, canvas.width, canvas.height); return [W, H]; },
    put(key, src) { gl.bindTexture(gl.TEXTURE_2D, tex(key)); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src); },
    draw(f) {
      [['film', 0], [f.a, 1], [f.b, 2]].forEach(([k, i]) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex(k)); });
      gl.activeTexture(gl.TEXTURE0 + 7);
      gl.uniform2f(u.R, W, H); gl.uniform4f(u.rect, ...f.rect); gl.uniform4f(u.box, ...f.box);
      for (const k of ['T', 'aF', 'fx', 'still', 'enter', 'change', 'scan']) gl.uniform1f(u[k], f[k]); gl.uniform1f(u.D, D); gl.uniform3f(u.paper, ...f.paper);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
};

/* Between pages: a plain fade to black. */
window.Curtain = el => {
  const run = (from, to, ms) => { el.hidden = false; return el.animate([{ opacity: from }, { opacity: to }], { duration: ms, easing: 'ease-in-out', fill: 'forwards' }).finished.then(() => { if (!to) el.hidden = true; }); };
  return { shut: () => run(0, 1, 260), open: () => run(1, 0, 380) };
};
