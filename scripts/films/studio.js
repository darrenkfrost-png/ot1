/*
 * THE FILM STUDIO. Draws the opening films and the moving wallpapers, one exact
 * frame at a time, from things that are the clinic's own: its emblem, its real
 * scanned skeleton (public/models/body.bin), and pictures from its own pages.
 * Not part of the site. Run by scripts/films/render.mjs.
 */
const V = {
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  norm: (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); },
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
};
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const out3 = (a, b, v) => 1 - (1 - clamp((v - a) / (b - a))) ** 3;
const in3 = (a, b, v) => clamp((v - a) / (b - a)) ** 3;
const TAU = Math.PI * 2;

let seed = 7;
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

const N = 170000;
let gl, W, H, canvas, model, shapes = {}, prog = {}, fb = {}, cards = [];

const HEAD = '#version 300 es\nprecision highp float; precision highp int;\n';
const NOISE = `
float hash(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vnoise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f);
 return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }`;

const SRC = {
  back: [`in vec2 aC; out vec2 v; void main(){ v = aC; gl_Position = vec4(aC, 0., 1.); }`, `
in vec2 v; out vec4 o; uniform float uAsp, uP, uDawn, uHor; uniform vec3 uTint; ${NOISE}
void main(){ vec2 q = vec2(v.x * uAsp, v.y);
 vec3 c = mix(vec3(.0035,.022,.03), vec3(.008,.075,.09), smoothstep(-1.1, 1.2, v.y + .3 * v.x));
 float beam = 0.; for (int i = 0; i < 3; i++) { float k = float(i); float x = q.x + q.y * .42 - .9 + k * .75 + .12 * sin(uP + k * 2.1); beam += exp(-x * x * (14. + 9. * k)) * (.5 + .5 * sin(uP * (1. + k) + k * 1.7)); }
 c += vec3(.008,.055,.06) * beam * smoothstep(-1.2, 1., v.y);
 c += uDawn * (vec3(.10,.42,.42) * exp(-pow((v.y - uHor) * 4.2, 2.)) * exp(-q.x * q.x * .5) + vec3(.95,.62,.38) * .42 * exp(-length(vec2(q.x * .8, (v.y - uHor) * 3.4)) * 3.4));
 c *= uTint; o = vec4(c, 1.); }`],
  pts: [`
in vec3 aA, aB; in vec4 aS;
uniform mat4 uProj, uView; uniform float uMix, uSpread, uOrder, uSwirl, uSize, uFocus, uAper, uP, uH, uWaveA, uWaveB, uAmp, uAlpha, uBurst, uSpark, uFly, uFlyLen, uTurn, uSheen;
uniform vec3 uColA, uColB, uWarm; uniform vec2 uWarmAt; uniform float uEye;
out vec4 vC; out float vSoft;
float wave(vec2 p){ return uAmp * (sin(p.x * .21 + p.y * .13 + uP) * 1.25 + sin(p.x * -.17 + p.y * .37 + uP * 2.) * .7 + sin(p.x * .55 + p.y * .29 - uP * 2.) * .32 + sin(p.x * .9 - p.y * .75 + uP * 3.) * .14); }
void main(){
 vec3 a = aA, b = aB; float cr = 0.;
 if (uWaveA > .5) { float w = wave(a.xz); a.y += w; cr = max(cr, w); }
 if (uWaveB > .5) { float w = wave(b.xz); b.y += w; cr = max(cr, w); }
 if (uFly > 0.) { a.z = mod(a.z + uFly, uFlyLen) - uFlyLen + 8.; }
 float ord = clamp(.5 - (b.y - 0.) / 60., 0., 1.);
 float d = mix(aS.x, ord, uOrder); float t = clamp(uMix * (1. + uSpread) - d * uSpread, 0., 1.); t = t * t * (3. - 2. * t);
 vec3 p = mix(a, b, t); float air = sin(3.14159 * t);
 vec3 k = vec3(sin(p.y * .33 + aS.y * 9. + uP), cos(p.x * .29 + aS.z * 9. + uP * 2.), sin(p.x * .31 + p.y * .21 + aS.w * 9. - uP));
 p += k * uSwirl * air * (1. + 2.5 * aS.y * aS.y);
 float an = uTurn * air * (1.5 - aS.z); float c = cos(an), s = sin(an); p.xz = mat2(c, s, -s, c) * p.xz;
 p += normalize(aS.wyz - .5 + 1e-4) * uBurst * (.25 + aS.x * aS.x * 2.4);
 p += .05 * k;
 vec4 e = uView * vec4(p, 1.); gl_Position = uProj * e; float z = max(-e.z, .1);
 float tw = .72 + .28 * sin(uP * (2. + floor(aS.y * 5.)) + aS.z * 40.);
 float base = uSize * (.35 + 1.5 * aS.w * aS.w * aS.w + .4 * aS.y) * uH / z;
 float coc = uAper * abs(z - uFocus) / z * uH; float px = base + coc;
 float al = uAlpha * clamp(base * base / (px * px), .0025, 1.) * tw; if (px < 1.4) { al *= px * px / 1.96; px = 1.4; }
 gl_PointSize = min(px, 150.); vSoft = clamp(coc / (base + coc), 0., 1.);
 vec3 col = mix(uColA, uColB, t); col = mix(col, vec3(1.25,1.2,1.1), smoothstep(.7,1.,aS.w) * .55);
 col += uSpark * air * vec3(.35,.9,.95); col *= 1. + .55 * cr; col += vec3(1.5,1.7,1.7) * exp(-pow((p.x * .8 + p.y * .45 - uSheen) * .55, 2.)) * step(-90., uSheen);
 float h = exp(-pow((p.y - uWarmAt.x) / max(uWarmAt.y, .01), 2.)) * step(.02, uWarmAt.y); col = mix(col, uWarm, h);
 al *= smoothstep(.6, 3.5, z); al *= mix(1., exp(-z * .018), step(.5, uWaveA + uWaveB));
 vC = vec4(col * al, 0.); }`, `
in vec4 vC; in float vSoft; out vec4 o; void main(){ float r = length(gl_PointCoord - .5) * 2.; float soft = pow(clamp(1. - r, 0., 1.), 1.7) * 1.9; float disc = smoothstep(1., .86, r) * (.55 + .5 * r * r); o = vec4(vC.rgb * mix(soft, disc, vSoft), 0.); }`],
  bone: [`
in vec3 aPos; in vec2 aInfo; in vec3 aNor; uniform mat4 uProj, uView; uniform float uScale, uJaw; uniform float uLit[17];
out vec3 vN, vP, vW; out float vO, vL;
void main(){ vec3 p = aPos * uScale, n = aNor; int ar = int(aInfo.y + .5);
 if (ar == 1) { vec3 h = vec3(0.,10.15,.62); float c = cos(uJaw), s = sin(uJaw); vec3 q = p - h; p = vec3(q.x, q.y*c - q.z*s, q.y*s + q.z*c) + h; }
 float l = uLit[ar]; if (ar == 6) l = p.y > 6.7 ? uLit[2] : p.y > -1.9 ? uLit[3] : uLit[4];
 if (ar >= 13 && ar <= 15) l = max(l, uLit[14] * (1. - smoothstep(1.2, 4.2, abs(p.y + 20.9))));
 vec4 e = uView * vec4(p, 1.); vN = mat3(uView) * n; vP = e.xyz; vW = p; vO = aInfo.x / 255.; vL = l; gl_Position = uProj * e; }`, `
in vec3 vN, vP, vW; in float vO, vL; out vec4 o; uniform float uShow, uGlass, uOrder, uPulse, uGain; ${NOISE}
void main(){
 float nz = vnoise(vW * 2.1) * .7 + vnoise(vW * 6.) * .3; float s = clamp(.5 - vW.y / 60., 0., 1.); float th = mix(nz, s * .8 + nz * .2, uOrder);
 float sh = uShow * 1.25 - .12; if (th > sh) discard; float edge = smoothstep(.1, 0., sh - th) * step(uShow, .995);
 vec3 n = normalize(vN), v = normalize(-vP); if (dot(n, v) < 0.) n = normalize(n - 1.02 * dot(n, v) * v);
 vec3 key = normalize(vec3(-.5,.62,.55)), bk = normalize(vec3(.8,.2,-.6)), bk2 = normalize(vec3(-.8,-.1,-.6));
 float op = clamp(vO * 1.15, 0., 1.); float d = clamp(dot(n, key) * .7 + .3, 0., 1.); float rim = pow(1. - clamp(dot(n, v), 0., 1.), 3.);
 float spec = pow(clamp(dot(n, normalize(key + v)), 0., 1.), 60.);
 vec3 c = mix(vec3(.012,.10,.12), vec3(.62,.57,.50), pow(d, 2.1) * op * op) ;
 c += vec3(.1,.75,.8) * (pow(clamp(dot(n, bk), 0., 1.), 1.6) * .62 + rim * .34) * (.25 + .75 * op) + vec3(.02,.16,.2) * pow(clamp(dot(n, bk2), 0., 1.), 1.4);
 c += spec * .4 * op;
 vec3 warm = mix(vec3(.5,.1,.03), vec3(1.05,.42,.2), d * op) + vec3(1.2,.42,.17) * rim; c = mix(c, warm, vL);
 c += vec3(.25,.85,.88) * exp(-pow((vW.y - uPulse) * .75, 2.)) * (.35 + rim);
 c += edge * vec3(.3,1.25,1.3);
 float a = 1.; if (uGlass > 0.) { float f = 1. - clamp(dot(n, v), 0., 1.); a = mix(1., .05 + .75 * f * f + spec, uGlass * (1. - vL)); c = mix(c, vec3(.25,.95,1.) * (.35 + f), uGlass * .6 * (1. - vL)); }
 o = vec4(c * uGain * a, a); }`],
  card: [`
in vec2 aC; uniform mat4 uProj, uView; uniform vec3 uAt; uniform vec2 uWH; uniform float uYaw, uRoll; out vec2 v; out float vZ;
void main(){ v = aC; vec2 q = aC * uWH; float r = uRoll; q = mat2(cos(r), sin(r), -sin(r), cos(r)) * q; vec3 p = uAt + vec3(q.x * cos(uYaw), q.y, q.x * sin(uYaw)); vec4 e = uView * vec4(p, 1.); vZ = -e.z; gl_Position = uProj * e; }`, `
in vec2 v; in float vZ; out vec4 o; uniform sampler2D uT; uniform vec2 uWH; uniform float uA, uSheen;
void main(){ vec2 q = abs(v) * uWH - uWH + .55; float d = length(max(q, 0.)) - .55; float a = smoothstep(.02, -.02, d); if (a < .01) discard;
 vec3 c = pow(texture(uT, vec2(v.x, -v.y) * .5 + .5).rgb, vec3(2.2)) * .92; float e = smoothstep(-.14, -.02, d); c = mix(c, vec3(.35,1.5,1.5), e * .85);
 c += vec3(.7,1.1,1.1) * .3 * exp(-pow((v.x + v.y * .5 - uSheen) * 4., 2.)); a *= uA; a *= smoothstep(1.2, 5., vZ); o = vec4(c * a, a); }`],
  quad: [`in vec2 aC; out vec2 v; void main(){ v = aC * .5 + .5; gl_Position = vec4(aC, 0., 1.); }`, `in vec2 v; out vec4 o; uniform sampler2D uT; uniform float uK; void main(){ o = texture(uT, v) * uK; }`],
  down: [null, `in vec2 v; out vec4 o; uniform sampler2D uT; uniform vec2 uPx; uniform float uFirst; vec3 s(vec2 d){ vec3 c = min(texture(uT, v + d * uPx).rgb, vec3(24.)); return c; }
void main(){ vec3 c = s(vec2(0)) * .25 + (s(vec2(1,1)) + s(vec2(-1,1)) + s(vec2(1,-1)) + s(vec2(-1,-1))) * .125 + (s(vec2(2,0)) + s(vec2(-2,0)) + s(vec2(0,2)) + s(vec2(0,-2))) * .0625; if (uFirst > .5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.25, 1.3, l); } o = vec4(c, 1.); }`],
  up: [null, `in vec2 v; out vec4 o; uniform sampler2D uT; uniform vec2 uPx; void main(){ vec3 c = vec3(0.); for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) { float w = (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.); c += texture(uT, v + vec2(x, y) * uPx).rgb * w; } o = vec4(c / 16., 1.); }`],
  final: [null, `in vec2 v; out vec4 o; uniform sampler2D uT, uB, uS; uniform float uAsp, uSeed, uFlash, uFade, uCa, uGrain; ${NOISE}
void main(){ vec2 q = v - .5; vec2 ca = q * dot(q, q) * uCa; vec3 c = vec3(texture(uT, v + ca).r, texture(uT, v).g, texture(uT, v - ca).b);
 vec3 b = texture(uB, v).rgb; vec3 st = vec3(0.); for (int i = -14; i <= 14; i++) { float k = float(i) / 14.; st += texture(uS, v + vec2(k * .32, 0.)).rgb * exp(-k * k * 5.); } st /= 14.;
 c += b * .2 + st * vec3(.12,.42,.46) * .16; c += uFlash * vec3(.6,1.,1.) * (.16 + exp(-dot(q, q) * 9.) * 1.5);
 c *= 1. - .62 * smoothstep(.25, .95, length(q * vec2(min(uAsp, 1.3), 1.)) * 1.15); c = (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14); c = pow(clamp(c, 0., 1.), vec3(1. / 2.2));
 c += (hash(vec3(gl_FragCoord.xy * .37, uSeed)) - .5) * uGrain; o = vec4(c * uFade, 1.); }`],
};

function build(name) {
  const [vs0, fs] = SRC[name], vs = vs0 ?? SRC.quad[0], p = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const sh = gl.createShader(t); gl.shaderSource(sh, HEAD + s); gl.compileShader(sh); if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(name + ': ' + gl.getShaderInfoLog(sh)); gl.attachShader(p, sh); }
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(name + ': ' + gl.getProgramInfoLog(p));
  const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); }
  prog[name] = { p, u, a: (n) => gl.getAttribLocation(p, n) };
}
const set = (pr, vals) => { for (const [k, v] of Object.entries(vals)) { const l = pr.u[k] ?? pr.u[k + '[0]']; if (l === undefined) continue; if (typeof v === 'number') gl.uniform1f(l, v); else if (v.length === 16) gl.uniformMatrix4fv(l, false, v); else if (v.length === 2) gl.uniform2f(l, ...v); else if (v.length === 3) gl.uniform3f(l, ...v); else gl.uniform1fv(l, v); } };

function target(w, h, { depth = false, ms = 0, f = gl.RGBA16F } = {}) {
  const fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); let tex = null;
  if (ms) { const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, ms, f, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, r); }
  else { tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texStorage2D(gl.TEXTURE_2D, 1, f, w, h); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); }
  if (depth) { const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); if (ms) gl.renderbufferStorageMultisample(gl.RENDERBUFFER, ms, gl.DEPTH_COMPONENT24, w, h); else gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, r); }
  return { fbo, tex, w, h };
}
const vbo = (d) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return b; };

/* ---------------- the shapes light can take: N points each */
function onBones(areas) {
  const { buf, index, size } = model, i16 = new Int16Array(buf), u8 = new Uint8Array(buf); const P = (i) => [0, 1, 2].map((k) => (i16[i * 6 + k] / 32767) * size);
  const tri = [], cum = []; let sum = 0;
  for (let i = 0; i < index.length; i += 3) { const ar = u8[index[i] * 12 + 7]; if (areas && !areas.includes(ar)) continue; const [a, b, c] = [P(index[i]), P(index[i + 1]), P(index[i + 2])]; if (areas === HANDS && a[0] < 0) continue; sum += Math.hypot(...V.cross(V.sub(b, a), V.sub(c, a))) * (ar <= 2 || ar === 11 || ar === 16 ? 2.2 : 1); tri.push([a, b, c]); cum.push(sum); }
  const o = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const r = rnd() * sum; let lo = 0, hi = cum.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (cum[m] < r) lo = m + 1; else hi = m; } let u = rnd(), v = rnd(); if (u + v > 1) { u = 1 - u; v = 1 - v; } const [a, b, c] = tri[lo]; for (let k = 0; k < 3; k++) o[i * 3 + k] = a[k] + (b[k] - a[k]) * u + (c[k] - a[k]) * v; }
  return o;
}
const HANDS = [11];
const fill = (f) => { const o = new Float32Array(N * 3); for (let i = 0; i < N; i++) o.set(f(i), i * 3); return o; };

window.studio = {
  async open(w, h) {
    W = w; H = h; canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h; document.body.appendChild(canvas);
    gl = canvas.getContext('webgl2', { antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); if (!gl.getExtension('EXT_color_buffer_float')) throw new Error('no float'); gl.getExtension('OES_texture_float_linear');
    Object.keys(SRC).forEach(build);
    model = window.unpack(await (await fetch('/models/body.bin')).arrayBuffer());
    model.vb = vbo(model.buf); model.ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, model.ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, model.index, gl.STATIC_DRAW);
    const mask = window.emblemMask; // points inside the clinic's own emblem
    const pts = []; for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) if (mask[y * 512 + x]) pts.push([x, y]);
    const mk = {
      dust: fill(() => { const r = 60 * Math.cbrt(rnd()), a = rnd() * TAU, b = Math.acos(2 * rnd() - 1); return [r * Math.sin(b) * Math.cos(a), r * Math.cos(b), r * Math.sin(b) * Math.sin(a)]; }),
      core: fill(() => { const r = 1.1 * Math.cbrt(rnd()), a = rnd() * TAU, b = Math.acos(2 * rnd() - 1); return [r * Math.sin(b) * Math.cos(a), r * Math.cos(b), r * Math.sin(b) * Math.sin(a)]; }),
      body: onBones(null), upper: onBones([0, 1, 2, 3, 4, 5, 6, 7, 8]), hand: onBones(HANDS), spine: onBones([0, 1, 2, 3, 4, 5, 6]),
      sea: fill(() => { const z = -110 + 150 * rnd() ** 0.8; return [(rnd() - .5) * (90 + Math.abs(z) * 1.6), 0, z]; }),
      floor: fill(() => { const r = 95 * Math.sqrt(rnd()), a = rnd() * TAU; return [r * Math.cos(a), -34.6, r * Math.sin(a)]; }),
      emblem: fill(() => { const p = pts[(rnd() * pts.length) | 0]; return [(p[0] + rnd() - 253) / 24, -(p[1] + rnd() - 257) / 24, (rnd() - .5) * .35]; }),
      helix: fill((i) => { const k = i % 6, u = rnd(), a = u * TAU * 3 + k * TAU / 6, r = 3.1 + 1.1 * Math.sin(u * TAU * 2 + k) + (rnd() - .5) * .22; return [Math.cos(a) * r, 15.5 - 30 * u + (rnd() - .5) * .22, Math.sin(a) * r - .3]; }),
      tunnel: fill(() => { const ring = rnd() < .55, z = ring ? -Math.floor(rnd() * 20) * 8 + (rnd() - .5) * .25 : -160 * rnd(), a = rnd() * TAU, r = ring ? 13 + (rnd() - .5) * .3 : 9 + 13 * rnd(); return [Math.cos(a) * r, Math.sin(a) * r, z]; }),
    };
    for (const k in mk) shapes[k] = vbo(mk[k]);
    shapes.seed = vbo(new Float32Array(N * 4).map(() => rnd())); shapes.quad = vbo(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
    fb.ms = target(W, H, { depth: true, ms: 4 }); fb.res = target(W, H); fb.acc = target(W, H, { f: gl.RGBA32F });
    fb.b = []; for (let i = 1; i <= 7; i++) fb.b.push(target(Math.max(2, W >> i), Math.max(2, H >> i)));
    for (const src of window.cardList) { const im = new Image(); im.src = src; await im.decode(); const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); cards.push({ t, r: im.width / im.height }); }
  },
  async frame(name, t, sub = 5, fps = 30) { const loop = !!window.scenes[name].loop;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb.acc.fbo); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); let s;
    for (let i = 0; i < sub; i++) {
      s = window.scenes[name].at(t + ((i + .5) / sub - .5) * (.55 / fps), W / H); draw(s);
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fb.ms.fbo); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, fb.res.fbo); gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); pass('quad', fb.acc, { uT: fb.res }, { uK: 1 / sub }); gl.disable(gl.BLEND);
    }
    fb.b.forEach((b, i) => { const from = i ? fb.b[i - 1] : fb.acc; pass('down', b, { uT: from }, { uPx: [1 / from.w, 1 / from.h], uFirst: i ? 0 : 1 }); });
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); for (let i = fb.b.length - 1; i > 0; i--) pass('up', fb.b[i - 1], { uT: fb.b[i] }, { uPx: [1 / fb.b[i].w, 1 / fb.b[i].h] }); gl.disable(gl.BLEND);
    pass('final', { fbo: null, w: W, h: H }, { uT: fb.acc, uB: fb.b[0], uS: fb.b[3] }, { uAsp: W / H, uSeed: (t * 7.3) % 1 + .1, uFlash: s.flash ?? 0, uFade: s.fade ?? 1, uGrain: loop ? .011 : .02, uCa: s.ca ?? .02 });
    const blob = await new Promise((r) => canvas.toBlob(r, 'image/jpeg', .96)); const b = new Uint8Array(await blob.arrayBuffer()); let str = ''; for (let i = 0; i < b.length; i += 32768) str += String.fromCharCode.apply(null, b.subarray(i, i + 32768)); return btoa(str);
  },
};

function pass(name, to, tex, u) {
  const p = prog[name]; gl.useProgram(p.p); gl.bindFramebuffer(gl.FRAMEBUFFER, to.fbo); gl.viewport(0, 0, to.w, to.h); gl.disable(gl.DEPTH_TEST);
  Object.entries(tex).forEach(([k, t], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t.tex); gl.uniform1i(p.u[k], i); }); set(p, u);
  attr(p, 'aC', shapes.quad, 2); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}
function attr(p, n, b, size, type = gl.FLOAT, norm = false, stride = 0, off = 0) { const l = p.a(n); if (l < 0) return; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, type, norm, stride, off); }
const off = () => { for (let i = 0; i < 6; i++) gl.disableVertexAttribArray(i); };

function draw(s) {
  const asp = W / H, fov = s.cam.fov ?? .62, f = 1 / Math.tan(fov / 2), n = .3, fa = 400;
  const proj = new Float32Array([f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (fa + n) / (n - fa), -1, 0, 0, (2 * fa * n) / (n - fa), 0]);
  const { eye, at, roll = 0 } = s.cam, z = V.norm(V.sub(eye, at)), up = [Math.sin(roll), Math.cos(roll), 0], x = V.norm(V.cross(up, z)), y = V.cross(z, x);
  const view = new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -V.dot(x, eye), -V.dot(y, eye), -V.dot(z, eye), 1]);
  const dist = Math.hypot(...V.sub(eye, at));
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb.ms.fbo); gl.viewport(0, 0, W, H); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); let p = prog.back; gl.useProgram(p.p); set(p, { uAsp: asp, uP: s.phase, uDawn: s.dawn ?? 0, uHor: s.horizon ?? 0, uTint: s.tint ?? [1, 1, 1] }); attr(p, 'aC', shapes.quad, 2); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); off();
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  if (s.bone && s.bone.show > 0) {
    p = prog.bone; gl.useProgram(p.p); const lit = new Float32Array(17); for (const [k, v] of Object.entries(s.bone.lit ?? {})) lit[k] = v;
    set(p, { uProj: proj, uView: view, uScale: model.size, uJaw: s.bone.jaw ?? 0, uLit: lit, uShow: s.bone.show, uOrder: s.bone.order ?? 0, uPulse: s.bone.pulse ?? 99, uGain: s.bone.gain ?? 1 });
    attr(p, 'aPos', model.vb, 3, gl.SHORT, true, 12, 0); attr(p, 'aInfo', model.vb, 2, gl.UNSIGNED_BYTE, false, 12, 6); attr(p, 'aNor', model.vb, 3, gl.BYTE, true, 12, 8); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, model.ib);
    // aInfo.x is 0..255 openness
    for (const pass2 of s.bone.glass ? [0, 1] : [0]) for (let a = 0; a < 17; a++) { const [i0, c] = model.ranges[a]; if (!c || (s.bone.only && !s.bone.only.includes(a))) continue; const solid = !s.bone.glass || a <= 6 || lit[a] > .5; if (solid !== !pass2) continue; gl.depthMask(solid); set(p, { uGlass: solid ? 0 : 1 }); gl.drawElements(gl.TRIANGLES, c, gl.UNSIGNED_SHORT, i0 * 2); }
    gl.depthMask(true); off();
  }
  if (s.cards) { p = prog.card; gl.useProgram(p.p); gl.depthMask(false); set(p, { uProj: proj, uView: view }); for (const c of [...s.cards].sort((a, b) => a.at[2] - b.at[2])) { const k = cards[c.i % cards.length]; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, k.t); gl.uniform1i(p.u.uT, 0); const h = c.h ?? 3.4; set(p, { uAt: c.at, uWH: [h * k.r, h], uYaw: c.yaw, uRoll: c.roll, uA: c.a, uSheen: c.sheen }); attr(p, 'aC', shapes.quad, 2); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } off(); gl.depthMask(true); }
  gl.depthMask(false); gl.blendFunc(gl.ONE, gl.ONE); p = prog.pts; gl.useProgram(p.p);
  for (const q of s.pts) { if (!(q.alpha > 0)) continue; set(p, { uProj: proj, uView: view, uH: H, uP: s.phase, uMix: q.mix ?? 0, uSpread: q.spread ?? .8, uOrder: q.order ?? 0, uSwirl: q.swirl ?? 0, uTurn: q.turn ?? 0, uSize: q.size ?? .05, uFocus: s.focus ?? dist, uAper: s.aper ?? .004, uWaveA: /sea|floor/.test(q.a) ? 1 : 0, uWaveB: /sea|floor/.test(q.b ?? q.a) ? 1 : 0, uAmp: q.amp ?? 1, uAlpha: q.alpha, uBurst: q.burst ?? 0, uSheen: q.sheen ?? -99, uSpark: q.spark ?? 0, uFly: q.fly ?? 0, uFlyLen: 160, uColA: q.colA ?? [.16, .8, .85], uColB: q.colB ?? q.colA ?? [.16, .8, .85], uWarm: [2, .75, .35], uWarmAt: q.warm ?? [0, 0] });
    attr(p, 'aA', shapes[q.a], 3); attr(p, 'aB', shapes[q.b ?? q.a], 3); attr(p, 'aS', shapes.seed, 4); gl.drawArrays(gl.POINTS, 0, Math.floor(N * (q.part ?? 1))); }
  off(); gl.depthMask(true);
}

/* ---------------- where the camera is. Keys: [time, at, distance, yaw, pitch, roll?, width?] */
function rig(keys, t, asp, fov = .62) {
  const K = keys.map((k) => [k[0], ...k[1], k[2], k[3], k[4], k[5] ?? 0, k[6] ?? 0]); let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++;
  const a = K[Math.max(0, i - 1)], b = K[i], c = K[i + 1], d = K[Math.min(K.length - 1, i + 2)], u = clamp((t - b[0]) / (c[0] - b[0])), h = c[0] - b[0];
  const v = b.map((_, j) => { if (!j) return t; const m1 = i ? (c[j] - a[j]) / (c[0] - a[0]) : 0, m2 = i < K.length - 2 ? (d[j] - b[j]) / (d[0] - b[0]) : 0, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * b[j] + (u3 - 2 * u2 + u) * h * m1 + (-2 * u3 + 3 * u2) * c[j] + (u3 - u2) * h * m2; });
  const [, X, Y, Z, D0, yaw, pit, roll, wide] = v; const D = Math.max(D0, wide / (2 * Math.tan(fov / 2) * asp));
  return { fov, roll, at: [X, Y, Z], eye: [X + D * Math.sin(yaw) * Math.cos(pit), Y + D * Math.sin(pit), Z + D * Math.cos(yaw) * Math.cos(pit)] };
}
const TEAL = [.10, .62, .68], PALE = [.62, .95, .95], SILVER = [.9, 1.02, 1.05], DEEP = [.03, .30, .36];
const T = 12, loop = (t) => (t / T) * TAU;
const dust = (alpha = .35) => ({ a: 'dust', alpha, size: .05, colA: [.12, .6, .62], part: .03 });

/** Light gathers into the clinic's emblem, and a gleam crosses it. */
const emblem = (t, t0, from, y = 0) => ({ a: from, b: 'emblem', mix: ss(t0, t0 + 1.05, t), spread: .7, swirl: 5, turn: 1.6, spark: .6, alpha: .45 + 1.1 * ss(t0 + .6, t0 + 1.1, t), size: .044, sheen: t > t0 + .75 ? -14 + 30 * ((t - t0 - .75) / .8) : -99, colA: PALE, colB: SILVER });

window.scenes = {
  /* THREE SECONDS: a spark, a spine, the emblem. */
  spark: { dur: 3, at(t, asp) {
    const go = ss(.12, 1.0, t), leave = ss(1.62, 1.95, t);
    return { phase: loop(t) * 3, cam: rig([[0, [0, 2, 0], 46, -1.5, .1, .25], [.95, [0, 4.6, 0], 27, -.75, .06, .05, 15], [1.6, [0, 4.2, 0], 25, -.42, .03, 0, 15], [2.4, [0, 0, 0], 30, -.12, 0, 0, 21], [3, [0, 0, 0], 28.5, 0, 0, 0, 20.5]], t, asp),
      aper: .012 * (1 - go) + .0012, dawn: .3 * ss(1.7, 2.6, t), horizon: -.1, ca: .02 + .4 * Math.exp(-(((t - 1.72) / .12) ** 2)), flash: .55 * Math.exp(-(((t - .16) / .07) ** 2)) + .4 * Math.exp(-(((t - 1.74) / .08) ** 2)), fade: 1,
      bone: { show: out3(.55, 1.2, t) * (1 - leave), order: .75, pulse: 15 - 46 * ss(.95, 1.6, t), only: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
      pts: [dust(.5), t < 1.66 ? { a: 'core', b: 'upper', mix: go, spread: .55, swirl: 7, turn: 2.2, spark: 1.6, alpha: 1 - .72 * ss(.9, 1.3, t), size: .05, colA: [1.3, 1.6, 1.6], colB: TEAL } : { ...emblem(t, 1.6, 'upper'), burst: 0 }] };
  } },
  /* SEVEN SECONDS: the sea at Herne Bay's door, a hand, a whole body, the emblem. */
  tide: { dur: 7, at(t, asp) {
    const rise = ss(1.7, 3.0, t), whole = ss(3.75, 4.95, t);
    return { phase: loop(t) * 1.6, cam: rig([[0, [0, 1.2, -30], 40, .1, .1, -.05], [1.6, [2, -.5, -10], 24, .16, .14, .02], [2.7, [7.9, -11.2, 1.8], 15, .75, .06, .04, 9], [3.6, [7.9, -11.4, 1.8], 12.5, .3, .02, 0, 8.5], [4.9, [0, -10.6, 0], 92, -.42, .05, 0, 26], [5.6, [0, -10.4, 0], 84, -.22, .03, 0, 26], [6.5, [0, 0, 0], 30, 0, 0, 0, 21], [7, [0, 0, 0], 29, 0, 0, 0, 20.5]], t, asp),
      aper: .008 * (1 - rise) + .0015, dawn: 1.1 * (1 - ss(1.8, 2.8, t)) + .7 * ss(3.9, 5, t) * (1 - ss(5.7, 6.2, t)) + .3 * ss(6, 6.8, t), horizon: t < 3 ? .12 : -.12, flash: .35 * Math.exp(-(((t - 5.78) / .1) ** 2)), fade: 1, ca: .02,
      bone: { show: t < 3.7 ? out3(2.65, 3.3, t) : t < 5.62 ? 1 - .0 : 1 - ss(5.55, 5.85, t), order: t < 5.5 ? .2 : 0, only: whole > .02 ? null : [11], pulse: 16 - 54 * ss(4.4, 5.5, t), lit: t < 4.4 ? { 11: ss(3.0, 3.5, t) * (1 - ss(3.8, 4.3, t)) } : {}, gain: 1, glass: false, ...(whole > .02 && t < 5.5 ? { show: Math.max(whole * 1.0, .02), order: .3 } : {}) },
      pts: [dust(.4),
        t < 3.7 ? { a: 'sea', b: 'hand', mix: rise, spread: .8, swirl: 6, turn: .5, spark: 1.1, alpha: 1.1 - .75 * ss(2.8, 3.4, t), size: .07 - .035 * rise, colA: [.14, .72, .78], colB: PALE, amp: 1.25 }
          : t < 5.6 ? { a: 'hand', b: 'body', mix: whole, spread: .7, swirl: 9, turn: 1.2, spark: 1.3, alpha: .3 + .6 * Math.sin(Math.PI * whole), size: .06, colA: PALE, colB: TEAL } : emblem(t, 5.55, 'body'),
        { a: 'floor', alpha: .75 * ss(3.9, 4.9, t) * (1 - ss(5.5, 6, t)), size: .1, colA: DEEP.map((v) => v * 2.2), amp: .5 }] };
  } },
  /* TEN SECONDS: through the clinic's own pictures, down the whole body, to the emblem. */
  journey: { dur: 10, at(t, asp) {
    const fly = 6 + 120 * (.35 * (t / 3.3) + .65 * in3(0, 3.3, t)), inTunnel = t < 3.35, build = ss(3.2, 4.2, t);
    const warmAt = (a, b, c, d) => ss(a, b, t) * (1 - ss(c, d, t));
    const down = 13 - 48 * clamp((t - 4.5) / 3);
    const cardsAt = inTunnel ? Array.from({ length: 13 }, (_, i) => { const z = -14 - i * 10.5 + fly - 6, a = i * 2.4 + .5, r = asp < 1 ? 4.6 : 8; return { i, at: [Math.cos(a) * r * (asp < 1 ? .7 : 1.15), Math.sin(a) * r * (asp < 1 ? 1.5 : .62), z], h: asp < 1 ? 2.7 : 3.2, yaw: -Math.cos(a) * .55 * ss(-45, 4, z), roll: Math.sin(i * 7) * .07, a: ss(-95, -55, z) * (1 - ss(2, 7, z)) * (1 - ss(3.1, 3.3, t)), sheen: -2.4 + 5 * ss(-40, 6, z) }; }).filter((c) => c.a > .01 && c.at[2] < 12) : null;
    const cam = inTunnel ? { fov: .95, roll: .28 * Math.sin(t * 1.1) + .5 * in3(1.8, 3.35, t), at: [1.1 * Math.sin(t * 1.3), .7 * Math.sin(t * .9), -30], eye: [.6 * Math.sin(t * 1.1), .35 * Math.cos(t), 14] }
      : rig([[3.3, [0, 10.6, .4], 44, -1.8, .2, .2], [4.1, [0, 10.4, .4], 18.5, -.95, .05, 0, 9], [4.75, [0, 9.2, .3], 16.5, -.68, .02, 0, 9.5], [5.4, [0, 3.2, 0], 21, -1.5, .05, 0, 14], [6.0, [0, -6, 0], 21, -.75, .08, 0, 15], [6.6, [0, -19.5, 0], 21, -.4, .04, 0, 13], [7.15, [0, -30.5, .6], 21, -.55, .24, 0, 13], [8.1, [0, -10.6, 0], 88, -.3, .05, 0, 26], [8.6, [0, -10.2, 0], 84, -.15, .02, 0, 26], [9.4, [0, 0, 0], 30, 0, 0, 0, 21], [10, [0, 0, 0], 28.8, 0, 0, 0, 20.5]], t, asp);
    return { phase: loop(t) * 1.5, cam, focus: inTunnel ? 26 : undefined, aper: inTunnel ? .006 : .0045 * (1 - ss(7.4, 8, t)) + .001, ca: inTunnel ? .03 + .6 * in3(2, 3.3, t) : .02, fade: 1, dawn: inTunnel ? .3 : .45 * ss(7.4, 8.2, t), horizon: inTunnel ? 0 : -.1,
      flash: 1.3 * Math.exp(-(((t - 3.33) / .13) ** 2)) + .35 * Math.exp(-(((t - 8.68) / .1) ** 2)), cards: cardsAt,
      bone: inTunnel ? null : { show: out3(3.6, 4.4, t) * (1 - ss(8.5, 8.8, t)), order: t < 8 ? .1 : 0, jaw: .16 * Math.max(0, Math.sin((t - 4.1) * 5)) * warmAt(4.1, 4.3, 4.8, 5), pulse: t > 7.4 ? 16 - 54 * ss(7.5, 8.5, t) : down + 1,
        lit: { 1: warmAt(4.3, 4.6, 4.85, 5.1), 2: warmAt(4.75, 4.95, 5.2, 5.5), 3: warmAt(5.05, 5.3, 5.5, 5.8), 4: warmAt(5.45, 5.7, 5.95, 6.2), 5: warmAt(5.6, 5.8, 6, 6.3), 12: warmAt(5.75, 5.95, 6.15, 6.4), 14: warmAt(6.2, 6.45, 6.75, 7), 16: warmAt(6.75, 7, 7.4, 7.8) } },
      pts: [dust(.35), inTunnel ? { a: 'tunnel', fly, alpha: 1.15, size: .06, colA: [.18, .85, .9] } : t < 8.55 ? { a: 'dust', b: 'body', mix: build, spread: .5, swirl: 5, turn: 1.4, spark: 1.2, alpha: .95 - .72 * ss(4, 4.5, t), size: .05, colA: PALE, colB: TEAL } : emblem(t, 8.5, 'body'),
        { a: 'floor', alpha: .8 * ss(7.2, 8, t) * (1 - ss(8.6, 9, t)), size: .1, colA: DEEP.map((v) => v * 2.2), amp: .5 }] };
  } },

  /* MOVING WALLPAPERS: twelve seconds each, ending exactly where they began. */
  'spine-light': { dur: T, loop: 1, at(t, asp) { const p = loop(t); return { phase: p, cam: orbit([asp > 1 ? -7 : 0, .6, 0], 47, -.8 + .3 * Math.sin(p), .05 + .04 * Math.cos(p)), aper: .0016, dawn: .15, bone: { show: 1, only: [0, 1, 2, 3, 4, 5, 6], pulse: 18 - 40 * (t / T), gain: .8 }, pts: [dust(.5), { a: 'helix', alpha: .62, size: .05, colA: PALE }] }; } },
  'night-tide': { dur: T, loop: 1, at(t) { const p = loop(t); return { phase: p, cam: orbit([0, 1 + .3 * Math.sin(p), -30], 44, .08 * Math.sin(p), .13), aper: .007, focus: 40, dawn: 1, horizon: .2, pts: [dust(.4), { a: 'sea', alpha: 1.05, size: .075, colA: [.12, .7, .76], amp: 1.3 }] }; } },
  'open-hand': { dur: T, loop: 1, at(t) { const p = loop(t); return { phase: p, cam: orbit([7.6, -11.6, 1.8], 14.5, .55 + .38 * Math.sin(p), .06 * Math.cos(p)), aper: .004, dawn: .25, bone: { show: 1, only: [10, 11], gain: .85, lit: { 11: .35 + .35 * Math.sin(p) } }, pts: [dust(.6), { a: 'hand', alpha: .35, size: .03, colA: PALE }] }; } },
  'whole-body': { dur: T, loop: 1, at(t, asp) { const p = loop(t); return { phase: p, cam: orbit([asp > 1 ? -15 : 0, -10.6, 0], 86, .4 * Math.sin(p), .05), aper: .001, dawn: .4, horizon: -.12, bone: { show: 1, glass: true, gain: .85, pulse: 18 - 58 * (t / T) }, pts: [dust(.5), { a: 'body', alpha: .22, size: .05, colA: TEAL }, { a: 'floor', alpha: .8, size: .1, colA: DEEP.map((v) => v * 2.2), amp: .5 }] }; } },
  'light-tunnel': { dur: T, loop: 1, at(t) { const p = loop(t); return { phase: p, cam: { fov: .95, roll: .12 * Math.sin(p), at: [1.6 * Math.sin(p), 1 * Math.cos(p), -40], eye: [0, 0, 12] }, focus: 24, aper: .006, dawn: .35, pts: [dust(.3), { a: 'tunnel', fly: 160 * (t / T) + .001, alpha: .9, size: .065, colA: [.14, .75, .8] }] }; } },
  'emblem-light': { dur: T, loop: 1, at(t) { const p = loop(t); return { phase: p, cam: orbit([0, 0, 0], 42, .4 * Math.sin(p), .05 * Math.cos(p)), aper: .0012, dawn: .3, horizon: -.25, pts: [dust(.5), { a: 'emblem', alpha: 1.5, size: .044, colA: SILVER, sheen: -34 + 68 * (t / T) }] }; } },
};
function orbit(at, D, yaw, pit) { return { at, eye: [at[0] + D * Math.sin(yaw) * Math.cos(pit), at[1] + D * Math.sin(pit), at[2] + D * Math.cos(yaw) * Math.cos(pit)] }; }
