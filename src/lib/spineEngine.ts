/**
 * THE SPINE OF LIGHT - the picture on the front page.
 *
 * The clinic's film ends with the line of the logo unwinding into a ribbon of
 * light and becoming a spine. This draws that last moment live, so it can
 * breathe, turn a little towards the pointer, and answer "where does it hurt?".
 *
 * Plain WebGL, no 3D library: the bones are one small file
 * (public/models/spine.bin, made by scripts/build-spine.py).
 *
 * Manners: it draws nothing while off screen or in a hidden tab, lowers its own
 * sharpness if the device is struggling, and with `still` it draws one finished
 * picture and stops.
 */

import { SPINE_REGIONS, type SpineRegion } from '../data/painMap';

export interface SpineHandle {
  setRegion(region: SpineRegion | null): void;
  setPointer(x: number, y: number): void;
  setStill(still: boolean): void;
  destroy(): void;
}

interface Options {
  still: boolean;
  /** Where each region sits, in CSS pixels from the canvas's top left: x0,y0,x1,y1… */
  onAnchors: (xy: Float32Array) => void;
  /** Horizontal place of the spine in the canvas, 0 left to 1 right. */
  centre: () => number;
  /** Clear space kept above the head, in CSS pixels, for the question. */
  headroom: () => number;
}

type Vec3 = [number, number, number];
type Mat4 = Float32Array;

// ---------------------------------------------------------------- small maths

const mul = (a: Mat4, b: Mat4): Mat4 => {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++)
    for (let r = 0; r < 4; r++)
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
  return o;
};
const perspective = (fov: number, aspect: number, near: number, far: number): Mat4 => {
  const f = 1 / Math.tan(fov / 2);
  return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0]);
};
const translate = (x: number, y: number, z: number): Mat4 => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
const rotX = (a: number): Mat4 => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); };
const rotY = (a: number): Mat4 => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); };
const rotZ = (a: number): Mat4 => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); };
const scaleM = (x: number, y: number, z: number): Mat4 => new Float32Array([x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]);
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// ---------------------------------------------------------------- the anatomy

const enum Part { Atlas, Cervical, Thoracic, Lumbar, Sacrum, Disc }

/** Forward (+) and backward (-) lean of the back, neck to tail: the natural S. */
const CURVE: [number, number][] = [
  [0, 0.05], [3, 0.42], [6, 0.02], [9, -0.62], [12.5, -0.95], [16, -0.62], [18.5, 0.1], [21, 0.5], [23, 0.22], [24, -0.1],
];
const curveAt = (i: number): number => {
  let k = 0;
  while (k < CURVE.length - 2 && CURVE[k + 1][0] < i) k++;
  const [x0, y0] = CURVE[k], [x1, y1] = CURVE[k + 1];
  const before = CURVE[Math.max(0, k - 1)], after = CURVE[Math.min(CURVE.length - 1, k + 2)];
  const m0 = (y1 - before[1]) / (x1 - before[0] || 1), m1 = (after[1] - y0) / (after[0] - x0 || 1);
  const h = x1 - x0, t = clamp((i - x0) / h, 0, 1), t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * h * m0 + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * h * m1;
};

interface Bone { part: Part; pos: Vec3; tilt: number; scale: number; s: number; index: number }

function layOut(): { bones: Bone[]; top: number; bottom: number } {
  const bones: Bone[] = [];
  const heights: { part: Part; scale: number; gap: number }[] = [];
  heights.push({ part: Part.Atlas, scale: 0.95, gap: 0.44 });
  for (let i = 0; i < 6; i++) heights.push({ part: Part.Cervical, scale: 0.92 + i * 0.035, gap: 0.51 + i * 0.012 });
  for (let i = 0; i < 12; i++) heights.push({ part: Part.Thoracic, scale: 0.84 + i * 0.024, gap: 0.62 + i * 0.017 });
  for (let i = 0; i < 5; i++) heights.push({ part: Part.Lumbar, scale: 0.98 + i * 0.022, gap: 0.92 + i * 0.012 });
  heights.push({ part: Part.Sacrum, scale: 1.06, gap: 0 });
  let y = 0;
  const ys: number[] = [];
  heights.forEach((h, i) => { ys.push(y); y -= (h.gap + (heights[i + 1]?.gap || h.gap)) / 2; });
  const mid = (ys[0] + ys[ys.length - 1] - 2.7) / 2;
  heights.forEach((h, i) => {
    const slope = (curveAt(Math.min(24, i + 0.5)) - curveAt(Math.max(0, i - 0.5))) / ((ys[Math.min(24, i + 1)] - ys[Math.max(0, i - 1)]) / 2 || -1);
    bones.push({
      part: h.part,
      pos: [0, ys[i] - mid, curveAt(i)],
      tilt: h.part === Part.Sacrum ? 0.34 : Math.atan(slope) * 0.95,
      scale: h.scale,
      s: i / 24,
      index: i,
    });
  });
  // the cushions between them
  for (let i = 1; i < 24; i++) {
    const a = bones[i], b = bones[i + 1];
    const w = a.part === Part.Cervical ? 0.4 : a.part === Part.Thoracic ? 0.47 : 0.62;
    bones.push({
      part: Part.Disc,
      pos: [0, (a.pos[1] + b.pos[1]) / 2, (a.pos[2] + b.pos[2]) / 2],
      tilt: (a.tilt + b.tilt) / 2,
      scale: w * a.scale,
      s: (i + 0.5) / 24,
      index: i,
    });
  }
  return { bones, top: ys[0] - mid + 0.4, bottom: ys[24] - mid - 2.75 };
}

/** Which bones glow for which answer, by place in the column (0 top, 24 sacrum). */
const REGION_BONES: Record<SpineRegion, [number, number]> = {
  head: [0, 1.4], neck: [1, 7], shoulders: [7, 13], back: [18.6, 24], hips: [23.6, 25], feet: [24, 25],
};
const REGION_ANCHOR: Record<SpineRegion, number> = { head: 0, neck: 4, shoulders: 9.5, back: 21, hips: 24.35, feet: 26.2 };

// ---------------------------------------------------------------- shaders

const BONE_VS = `
attribute vec3 aPos; attribute float aOpen; attribute vec3 aNor;
uniform mat4 uProj, uModel; uniform float uSize;
varying vec3 vN, vP; varying float vOpen;
void main(){
  vec4 p = uModel * vec4(aPos * uSize, 1.0);
  vN = mat3(uModel) * aNor; vP = p.xyz; vOpen = aOpen;
  gl_Position = uProj * p;
}`;
const BONE_FS = `
precision highp float;
varying vec3 vN, vP; varying float vOpen;
uniform float uPulse, uWarm, uDim, uDisc, uAlpha;
void main(){
  vec3 n = normalize(vN), v = normalize(-vP);
  vec3 key = normalize(vec3(-0.45, 0.62, 0.64)), back = normalize(vec3(0.75, 0.15, -0.65));
  float open = clamp(vOpen, 0.0, 1.0); open = mix(open * open, open, 0.65);
  float d = clamp(dot(n, key) * 0.62 + 0.38, 0.0, 1.0);
  float sky = n.y * 0.5 + 0.5;
  float rim = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.6);
  float edge = clamp(dot(n, back), 0.0, 1.0);
  vec3 h = normalize(key + v);
  float spec = pow(clamp(dot(n, h), 0.0, 1.0), 46.0);
  vec3 deep = vec3(0.03, 0.24, 0.28), chalk = vec3(1.12, 1.1, 1.04), aqua = vec3(0.32, 0.93, 0.92);
  vec3 col = mix(deep, chalk, pow(d, 1.45) * (0.42 + 0.58 * open));
  col += vec3(0.05, 0.2, 0.22) * sky * open * 0.75;
  col += aqua * (rim * 0.62 + edge * edge * 0.42) * (0.35 + 0.65 * open);
  col += vec3(1.0) * spec * 0.42 * open;
  // light passing down the spine
  col += (aqua * 0.75 + 0.25) * uPulse * (0.35 + 0.8 * rim + 0.25 * open);
  // the place that hurts: warmth, like a hand on it
  vec3 coral = vec3(1.0, 0.52, 0.36);
  col = mix(col, col * vec3(1.12, 0.74, 0.62) + coral * (0.3 + 0.75 * rim), uWarm);
  col *= 1.0 - 0.45 * uDim;
  if (uDisc > 0.5) col = mix(vec3(0.05, 0.42, 0.46), vec3(0.42, 0.93, 0.92), d * 0.6 + rim * 0.7) + aqua * uPulse * 0.8 + coral * uWarm * 0.55;
  col = 1.0 - exp(-col * 2.05);
  gl_FragColor = vec4(col, 1.0) * uAlpha;
}`;

const RIBBON_VS = `
attribute vec4 aP; attribute vec4 aQ;
uniform mat4 uProj, uModel; uniform float uDraw, uPx, uTime;
varying float vU, vS, vK;
void main(){
  vU = aP.w; vS = aQ.w; vK = abs(aQ.w) > 1.5 ? 1.0 : 0.0;
  vec4 a = uModel * vec4(aP.xyz, 1.0), b = uModel * vec4(aQ.xyz, 1.0);
  vec2 t = normalize((b.xy / b.z) - (a.xy / a.z) + 1e-6);
  float strand = floor(abs(aQ.w) * 0.5 + 0.01);
  float side = sign(aQ.w);
  float taper = smoothstep(0.0, 0.09, vU) * smoothstep(1.0, 0.86, vU);
  float w = (strand < 0.5 ? 0.15 : strand < 1.5 ? 0.07 : 0.034) * (0.25 + 0.75 * taper);
  a.xy += vec2(t.y, -t.x) * side * w * 2.2;
  vS = side; vK = strand;
  gl_Position = uProj * a;
}`;
const RIBBON_FS = `
precision highp float;
varying float vU, vS, vK;
uniform float uDraw, uTime, uDim;
void main(){
  if (vU > uDraw) discard;
  float x = abs(vS);
  float core = smoothstep(0.52, 0.30, x), halo = exp(-x * x * 5.0) * 0.42;
  float ends = smoothstep(0.0, 0.05, vU) * smoothstep(1.0, 0.9, vU);
  float run = fract(uTime * 0.085 + vK * 0.13);
  float spark = exp(-pow((vU - run) * 15.0, 2.0));
  float tip = exp(-pow((vU - uDraw) * 26.0, 2.0)) * step(uDraw, 0.995);
  float a = (core * (0.62 - vK * 0.1) + halo) * ends;
  vec3 c = mix(vec3(0.55, 0.95, 0.95), vec3(1.0), core * 0.75 + spark * 0.5);
  a *= 0.72 + spark * 0.9 + tip * 1.6; a *= 1.0 - uDim * 0.45;
  a = clamp(a, 0.0, 1.0);
  gl_FragColor = vec4(c * a, a * 0.82);
}`;

const GLOW_VS = `
attribute vec2 aC; uniform mat4 uProj; uniform vec3 uAt; uniform float uSize; varying vec2 vC;
void main(){ vC = aC; gl_Position = uProj * vec4(uAt + vec3(aC * uSize, 0.0), 1.0); }`;
const GLOW_FS = `
precision mediump float; varying vec2 vC; uniform vec4 uCol;
void main(){ float r = length(vC); float a = pow(clamp(1.0 - r, 0.0, 1.0), 2.2) * uCol.a; gl_FragColor = vec4(uCol.rgb * a, 0.0); }`;

const MOTE_VS = `
attribute vec4 aM; uniform mat4 uProj, uModel; uniform float uTime, uPx; varying float vA;
void main(){
  vec3 p = aM.xyz; p.y = mod(p.y + uTime * (0.12 + aM.w * 0.2) + 11.0, 22.0) - 11.0; p.x += sin(uTime * 0.3 + aM.w * 40.0) * 0.4;
  vec4 q = uModel * vec4(p, 1.0); gl_Position = uProj * q;
  gl_PointSize = (3.0 + aM.w * 9.0) * uPx; vA = 0.12 + 0.3 * fract(aM.w * 7.0);
}`;
const MOTE_FS = `
precision mediump float; varying float vA;
void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; float a = pow(clamp(1.0 - r, 0.0, 1.0), 2.0) * vA; gl_FragColor = vec4(vec3(0.7, 1.0, 0.98) * a, 0.0); }`;

// ---------------------------------------------------------------- the engine

interface Mesh { vb: WebGLBuffer; ib: WebGLBuffer; count: number; size: number }

function program(gl: WebGLRenderingContext, vs: string, fs: string) {
  const p = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('spine: this device cannot draw it');
  const u: Record<string, WebGLUniformLocation | null> = {};
  const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) as number;
  for (let i = 0; i < n; i++) { const name = gl.getActiveUniform(p, i)!.name; u[name] = gl.getUniformLocation(p, name); }
  return { p, u, a: (name: string) => gl.getAttribLocation(p, name) };
}

function loadMeshes(gl: WebGLRenderingContext, data: ArrayBuffer): Mesh[] {
  const view = new DataView(data);
  const parts = view.getUint32(4, true);
  let at = 8 + parts * 12;
  const out: Mesh[] = [];
  for (let i = 0; i < parts; i++) {
    const nv = view.getUint32(8 + i * 12, true), ni = view.getUint32(12 + i * 12, true), size = view.getFloat32(16 + i * 12, true);
    const vb = gl.createBuffer()!, ib = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(data, at, nv * 12), gl.STATIC_DRAW);
    at += nv * 12;
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint8Array(data, at, ni * 2), gl.STATIC_DRAW);
    at += Math.ceil((ni * 2) / 4) * 4;
    out.push({ vb, ib, count: ni, size });
  }
  return out;
}

/** The ribbon: five strands winding round the back, unwound at both ends. */
function ribbonPath(strand: number, u: number, top: number, bottom: number): Vec3 {
  const y = top + 0.9 + (bottom - 1.5 - (top + 0.9)) * u;
  const along = clamp((top - y) / (top - bottom + 2), 0, 1) * 25;
  const turn = u * Math.PI * 2 * 1.85 + 0.6 + strand * 0.2 + Math.sin(u * 9 + strand * 1.7) * 0.09;
  const swell = 2.05 + 0.75 * Math.sin(u * Math.PI * 1.7 + 0.5) + strand * 0.11 * Math.sin(u * 7 + strand * 2);
  const open = 1 + 0.9 * smooth(0.86, 1, u) + 0.5 * smooth(0.12, 0, u);
  return [Math.cos(turn) * swell * open, y + Math.sin(turn + 0.8) * 0.55 + strand * 0.09, curveAt(clamp(along, 0, 24)) - 0.35 + Math.sin(turn) * swell * open];
}

export async function startSpine(canvas: HTMLCanvasElement, options: Options): Promise<SpineHandle> {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power' });
  if (!gl) throw new Error('spine: no WebGL');
  const response = await fetch('/models/spine.bin');
  if (!response.ok) throw new Error('spine: model missing');
  const data = await response.arrayBuffer();
  if (new DataView(data).getUint32(0, true) !== 0x314e5053) throw new Error('spine: not a model');

  const meshes = loadMeshes(gl, data);
  const { bones, top, bottom } = layOut();
  const bone = program(gl, BONE_VS, BONE_FS);
  const ribbon = program(gl, RIBBON_VS, RIBBON_FS);
  const glow = program(gl, GLOW_VS, GLOW_FS);
  const mote = program(gl, MOTE_VS, MOTE_FS);

  // ribbon geometry: position, how far along, a point just ahead, which side + strand
  const STEPS = 260, STRANDS = 5;
  const strip: number[] = [], stripIndex: number[] = [];
  for (let k = 0; k < STRANDS; k++) {
    const base = strip.length / 8;
    for (let i = 0; i <= STEPS; i++) {
      const u = i / STEPS, a = ribbonPath(k, u, top, bottom), b = ribbonPath(k, u + 0.002, top, bottom);
      for (const side of [-1, 1]) strip.push(...a, u, ...b, side * (1 + k * 2) * 1.0);
      if (i < STEPS) { const o = base + i * 2; stripIndex.push(o, o + 1, o + 2, o + 2, o + 1, o + 3); }
    }
  }
  const buffer = (d: Float32Array | Uint16Array, target: number) => { const b = gl.createBuffer()!; gl.bindBuffer(target, b); gl.bufferData(target, d, gl.STATIC_DRAW); return b; };
  const ribbonVB = buffer(new Float32Array(strip), gl.ARRAY_BUFFER), ribbonIB = buffer(new Uint16Array(stripIndex), gl.ELEMENT_ARRAY_BUFFER);
  const quadVB = buffer(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.ARRAY_BUFFER);
  const MOTES = 54;
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const moteData = new Float32Array(MOTES * 4);
  for (let i = 0; i < MOTES; i++) moteData.set([(rnd() - 0.5) * 13, (rnd() - 0.5) * 22, (rnd() - 0.5) * 9, rnd()], i * 4);
  const moteVB = buffer(moteData, gl.ARRAY_BUFFER);

  let still = options.still, destroyed = false, visible = true, raf = 0, last = 0, clock = 0, slow = 0, sharp = 1;
  let region: SpineRegion | null = null;
  let arrive = still ? 1 : 0; // 0 nothing yet, 1 the ribbon has become a spine
  const warm = new Float32Array(bones.length);
  let dim = 0, px = 0, py = 0, tx = 0, ty = 0;
  const anchors = new Float32Array(SPINE_REGIONS.length * 2);

  const resize = () => {
    const cap = window.innerWidth < 768 ? 1.75 : 2;
    const dpr = Math.min(window.devicePixelRatio || 1, cap) * sharp;
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  };

  const attrib = (loc: number, size: number, type: number, norm: boolean, stride: number, offset: number) => {
    if (loc < 0) return;
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, type, norm, stride, offset);
  };

  const draw = () => {
    resize();
    const cw = canvas.clientWidth || 1, ch = canvas.clientHeight || 1, aspect = cw / ch;
    const room = Math.min(0.3, options.headroom() / ch);
    const FOV = 0.42, tall = (top - bottom + 1.3) / (1 - room);
    const dist = tall / (2 * Math.tan(FOV / 2)) + 1;
    const proj = perspective(FOV, aspect, 5, 90);
    proj[9] = room;
    proj[8] = -(options.centre() * 2 - 1); // slide the spine sideways without tilting the view of it
    const breath = still ? 0 : Math.sin(clock * 0.55);
    const yaw = -1.02 + breath * 0.075 + px * 0.34 + (1 - arrive) * 0.8;
    const world = mul(mul(mul(translate(0, 0.05, -dist), rotZ(-0.055)), rotX(0.05 + py * 0.09)), rotY(yaw));

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const pulseAt = still ? -1 : ((clock * 0.17) % 1.7) - 0.2;
    const pulseOf = (s: number) => Math.exp(-Math.pow((s - pulseAt) * 9, 2)) * 0.85 * arrive;

    // soft light behind the bones
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(glow.p);
    gl.uniformMatrix4fv(glow.u.uProj, false, proj);
    gl.bindBuffer(gl.ARRAY_BUFFER, quadVB);
    attrib(glow.a('aC'), 2, gl.FLOAT, false, 8, 0);
    const N = 25;
    for (let i = 0; i < N; i += 2) {
      const b = bones[i], m = mul(world, translate(...b.pos));
      const here = smooth(b.s, b.s + 0.1, arrive * 1.1);
      gl.uniform3f(glow.u.uAt, m[12], m[13], m[14] - 1);
      gl.uniform1f(glow.u.uSize, 3.7);
      const w = warm[i];
      gl.uniform4f(glow.u.uCol, 0.25 + w * 0.75, 0.85 - w * 0.4, 0.88 - w * 0.6, (0.085 * (1 - dim * 0.5) + pulseOf(b.s) * 0.22 + w * 0.2) * here);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    // bones
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
    gl.useProgram(bone.p);
    gl.uniformMatrix4fv(bone.u.uProj, false, proj);
    const aPos = bone.a('aPos'), aOpen = bone.a('aOpen'), aNor = bone.a('aNor');
    let bound = -1;
    bones.forEach((b, i) => {
      const here = smooth(b.s * 0.9, b.s * 0.9 + 0.1, arrive);
      if (here <= 0.001) return;
      if (bound !== b.part) {
        const m = meshes[b.part];
        gl.bindBuffer(gl.ARRAY_BUFFER, m.vb);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ib);
        attrib(aPos, 3, gl.SHORT, true, 12, 0);
        attrib(aOpen, 1, gl.SHORT, true, 12, 6);
        attrib(aNor, 3, gl.BYTE, true, 12, 8);
        gl.uniform1f(bone.u.uSize, m.size);
        bound = b.part;
      }
      const s = b.scale * (0.7 + 0.3 * here);
      const m = mul(mul(mul(world, translate(...b.pos)), rotX(b.tilt)), b.part === Part.Disc ? scaleM(s, 0.62, s * 0.78) : scaleM(s, s, s));
      gl.uniformMatrix4fv(bone.u.uModel, false, m);
      gl.uniform1f(bone.u.uPulse, pulseOf(b.s) + (1 - here) * 1.6);
      gl.uniform1f(bone.u.uWarm, warm[i]);
      gl.uniform1f(bone.u.uDim, dim * (1 - warm[i]));
      gl.uniform1f(bone.u.uDisc, b.part === Part.Disc ? 1 : 0);
      gl.uniform1f(bone.u.uAlpha, here);
      gl.drawElements(gl.TRIANGLES, meshes[b.part].count, gl.UNSIGNED_SHORT, 0);
    });
    gl.disable(gl.CULL_FACE);
    for (const l of [aPos, aOpen, aNor]) if (l >= 0) gl.disableVertexAttribArray(l);

    // the ribbon passes in front of the bones and behind them
    gl.depthMask(false);
    gl.useProgram(ribbon.p);
    gl.uniformMatrix4fv(ribbon.u.uProj, false, proj);
    gl.uniformMatrix4fv(ribbon.u.uModel, false, world);
    gl.uniform1f(ribbon.u.uDraw, still ? 1 : Math.min(1, arrive * 1.15));
    gl.uniform1f(ribbon.u.uTime, still ? 4.2 : clock);
    gl.uniform1f(ribbon.u.uDim, dim);
    gl.bindBuffer(gl.ARRAY_BUFFER, ribbonVB);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ribbonIB);
    const rp = ribbon.a('aP'), rq = ribbon.a('aQ');
    attrib(rp, 4, gl.FLOAT, false, 32, 0);
    attrib(rq, 4, gl.FLOAT, false, 32, 16);
    gl.drawElements(gl.TRIANGLES, stripIndex.length, gl.UNSIGNED_SHORT, 0);
    for (const l of [rp, rq]) if (l >= 0) gl.disableVertexAttribArray(l);

    // specks of light drifting up through the water
    gl.useProgram(mote.p);
    gl.uniformMatrix4fv(mote.u.uProj, false, proj);
    gl.uniformMatrix4fv(mote.u.uModel, false, world);
    gl.uniform1f(mote.u.uTime, still ? 3 : clock);
    gl.uniform1f(mote.u.uPx, canvas.width / cw);
    gl.bindBuffer(gl.ARRAY_BUFFER, moteVB);
    attrib(mote.a('aM'), 4, gl.FLOAT, false, 16, 0);
    gl.drawArrays(gl.POINTS, 0, MOTES);
    gl.disableVertexAttribArray(mote.a('aM'));
    gl.depthMask(true);

    SPINE_REGIONS.forEach((r, i) => {
      const at = REGION_ANCHOR[r], lo = Math.min(24, Math.floor(at)), hi = Math.min(24, lo + 1), f = Math.min(1, at - lo);
      const y = bones[lo].pos[1] + (bones[hi].pos[1] - bones[lo].pos[1]) * f - Math.max(0, at - 24) * 1.5;
      const m = mul(mul(proj, world), translate(0, y, curveAt(Math.min(24, at)) - (at > 24 ? (at - 24) * 0.2 : 0)));
      anchors[i * 2] = ((m[12] / m[15]) * 0.5 + 0.5) * cw;
      anchors[i * 2 + 1] = (0.5 - (m[13] / m[15]) * 0.5) * ch;
    });
    options.onAnchors(anchors);
  };

  const settle = (dt: number) => {
    const ease = still ? 1 : 1 - Math.exp(-dt * 6);
    const [from, to] = region ? REGION_BONES[region] : [99, 99];
    bones.forEach((b, i) => {
      const at = b.part === Part.Disc ? b.index + 0.5 : b.index;
      warm[i] += ((at >= from && at < to ? 1 : 0) - warm[i]) * ease;
    });
    dim += ((region ? 1 : 0) - dim) * ease;
    px += (tx - px) * (still ? 1 : 1 - Math.exp(-dt * 2.4));
    py += (ty - py) * (still ? 1 : 1 - Math.exp(-dt * 2.4));
  };

  const frame = (now: number) => {
    raf = 0;
    if (destroyed || !visible || document.hidden) { last = 0; return; }
    const real = last ? Math.min(0.5, (now - last) / 1000) : 0.016;
    const dt = Math.min(0.06, real);
    // a struggling device gets a softer picture, not a stuttering one
    if (last && now - last > 30) slow++; else if (slow > 0) slow -= 0.5;
    if (slow > 24 && sharp > 0.55) { sharp *= 0.78; slow = 0; }
    last = now;
    clock += dt;
    arrive = Math.min(1, arrive + real / 2);
    settle(dt);
    draw();
    if (!still) raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (!raf && !destroyed) raf = requestAnimationFrame(frame); };

  const watcher = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); });
  watcher.observe(canvas);
  const sizes = new ResizeObserver(wake);
  sizes.observe(canvas);
  document.addEventListener('visibilitychange', wake);
  const lost = (e: Event) => { e.preventDefault(); destroyed = true; cancelAnimationFrame(raf); canvas.dispatchEvent(new CustomEvent('spine-lost')); };
  canvas.addEventListener('webglcontextlost', lost);
  wake();

  return {
    setRegion(r) { region = r; wake(); },
    setPointer(x, y) { if (still) return; tx = clamp(x, -1, 1); ty = clamp(y, -1, 1); },
    setStill(v) { still = v; if (v) { arrive = 1; tx = ty = 0; } wake(); },
    destroy() {
      destroyed = true;
      cancelAnimationFrame(raf);
      watcher.disconnect();
      sizes.disconnect();
      document.removeEventListener('visibilitychange', wake);
      canvas.removeEventListener('webglcontextlost', lost);
      // Hand the graphics memory back at once rather than when the browser gets round to it.
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
