/**
 * THE BODY OF LIGHT - the clinic's 3D figure, used across the site.
 *
 * The clinic's film ends with the line of the logo unwinding into a ribbon of
 * light and becoming a spine. This draws that spine live, inside the real
 * skeleton it belongs to: skull, jaw, ribs, arms, hands, pelvis, legs and feet.
 * The spine and skull are solid; everything else is clear glass until it is the
 * place being talked about, when it fills in, warms, and the view travels to it.
 *
 * Plain WebGL, no 3D library. The bones are one file (public/models/body.bin,
 * made by scripts/body/build-body.py) of real scanned bones, whose makers must be
 * credited wherever they are shown: see BODY_CREDIT.
 *
 * Manners: it draws nothing while off screen or in a hidden tab, lowers its own
 * sharpness if the device is struggling, and with `still` it draws one finished
 * picture and stops.
 */

import { BODY_PLACES, type BodyPlace } from '../data/painMap';

export interface BodyHandle {
  /** The places to light. The view travels to `look`, or back to the whole figure. */
  show(lit: readonly BodyPlace[], look: BodyPlace | null): void;
  /** Turn the head: degrees to the figure's left (+) or right (-), and nod down (+) or up (-). */
  setHead(turn: number, nod?: number): void;
  setPointer(x: number, y: number): void;
  setStill(still: boolean): void;
  destroy(): void;
}

export interface BodyView { at: Vec3; tall: number; yaw: number; pitch?: number }

interface Options {
  still: boolean;
  /** The view when no one place is being looked at. */
  home: () => BodyView;
  /** Where each place sits, in CSS pixels from the canvas's top left: x0,y0,x1,y1... in BODY_PLACES order. */
  onAnchors?: (xy: Float32Array) => void;
  /** Horizontal place of the figure in the canvas, 0 left to 1 right. */
  centre?: () => number;
  /** Clear space kept above the head, in CSS pixels. */
  headroom?: () => number;
  /** The line of light winding round the spine. */
  ribbon?: boolean;
  /** A breath being followed: 0 breathed out, 1 breathed in, null when none is. Warms and opens the ribs. */
  breathing?: () => number | null;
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
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// ---------------------------------------------------------------- the anatomy

/** The parts in the file, in its order. */
const enum Area { Head, Jaw, Neck, Chest, Back, Sacrum, Disc, Ribs, Shoulder, UpperArm, Forearm, Hand, Pelvis, Thigh, Knee, Shin, Foot }
const AREAS = 17;
/** Up to and including the discs is always solid; the rest is glass until it is chosen. */
const LAST_SOLID = Area.Disc;

interface Place {
  /** The point on the bone, on the figure's left side (+x). `side` says which side the marker uses. */
  at: Vec3;
  side: 1 | -1;
  /** Parts that light whole. */
  areas: Area[];
  /** Parts lit only near the point, within this distance. */
  near?: number;
  view: BodyView;
}

/* One unit is 36 mm. x is the figure's left, y is up, z is out of the chest; 0 is the middle of the spine. */
const PLACES: Record<BodyPlace, Place> = {
  head: { at: [1.2, 13.1, 1.4], side: 1, areas: [Area.Head], view: { at: [0, 10.9, 0.4], tall: 9.6, yaw: -0.62 } },
  jaw: { at: [1.25, 9.1, 1.1], side: -1, areas: [Area.Jaw], view: { at: [0, 9.8, 0.6], tall: 9.4, yaw: -0.98 } },
  neck: { at: [0, 8.0, -0.3], side: 1, areas: [Area.Neck], view: { at: [0, 8.9, 0], tall: 11, yaw: -1.25 } },
  shoulders: { at: [4.5, 5.6, -0.5], side: -1, areas: [Area.Shoulder], view: { at: [0, 4.6, 0], tall: 15, yaw: -0.3 } },
  arms: { at: [5.1, 1.7, 0], side: 1, areas: [Area.UpperArm, Area.Forearm], view: { at: [4.6, -1.8, 0], tall: 17.5, yaw: -0.35 } },
  hands: { at: [7.8, -11.4, 2.4], side: -1, areas: [Area.Hand], view: { at: [-6.6, -10.2, 1.6], tall: 9.5, yaw: 0.35 } },
  chest: { at: [0, 2.5, -1.4], side: 1, areas: [Area.Chest], view: { at: [0, 2.3, 0], tall: 13.5, yaw: -2.25 } },
  tummy: { at: [0, -4.4, 2.2], side: -1, areas: [], near: 0, view: { at: [0, -3.2, 0.4], tall: 15, yaw: -0.5 } },
  back: { at: [0, -4.3, -0.6], side: 1, areas: [Area.Back, Area.Sacrum], view: { at: [0, -5.2, 0], tall: 12, yaw: -1.95 } },
  hips: { at: [2.5, -8.6, 0.2], side: -1, areas: [Area.Pelvis], view: { at: [0, -8.4, 0], tall: 13, yaw: -0.42 } },
  knees: { at: [2.3, -20.9, 0.9], side: 1, areas: [Area.Knee], near: 3.4, view: { at: [0, -20.4, 0], tall: 15, yaw: -0.5 } },
  feet: { at: [2.5, -32.3, 0.6], side: -1, areas: [Area.Foot], view: { at: [0, -30.7, 1], tall: 16.5, yaw: -0.7, pitch: 0.42 } },
};

/** Where to stand to look at one place. */
export const placeView = (id: BodyPlace): BodyView => PLACES[id].view;

/** Forward (+) and backward (-) place of the spine at a height: measured from the bones. */
const CURVE: [number, number][] = [[-9.7, -1.0], [-8.2, -2.0], [-6.6, -0.5], [-5.2, 0.05], [-3.4, 0.45], [-1.6, 0.1], [0.4, -0.55], [2.6, -0.75], [4.6, -0.55], [6.4, -0.05], [7.6, 0.2], [9.4, 0.15], [15, 0.3]];
const curveAt = (y: number): number => {
  let k = 0;
  while (k < CURVE.length - 2 && CURVE[k + 1][0] < y) k++;
  const [a, b] = CURVE[k], [c, d] = CURVE[k + 1];
  return b + (d - b) * smooth(a, c, y);
};

// ---------------------------------------------------------------- shaders

const BONE_VS = `
attribute vec3 aPos; attribute vec2 aInfo; attribute vec3 aNor;
uniform mat4 uProj, uModel; uniform float uSize, uJaw, uBreath, uOpen, uPulseAt, uArrive;
uniform float uLit[${AREAS}]; uniform float uSolid[${AREAS}];
uniform vec3 uKnee, uElbow; uniform vec2 uHead;
varying vec3 vN, vP; varying float vOpen, vWarm, vSolid, vDisc, vPulse, vHere;
vec3 turnX(vec3 v, float a){ float c = cos(a), s = sin(a); return vec3(v.x, v.y * c - v.z * s, v.y * s + v.z * c); }
vec3 turnY(vec3 v, float a){ float c = cos(a), s = sin(a); return vec3(v.x * c + v.z * s, v.y, v.z * c - v.x * s); }
void main(){
  vec3 p = aPos * uSize, n = aNor; int area = int(aInfo.y + 0.5);
  float lit = uLit[area];
  if (area == 6) lit = p.y > 6.7 ? uLit[2] : p.y > -1.9 ? uLit[3] : uLit[4];
  vec3 q = vec3(abs(p.x), p.yz);
  if (area >= 13 && area <= 15) lit = max(lit, uKnee.z * (1.0 - smoothstep(1.2, 4.2, abs(q.y + 20.9))));
  vDisc = area == 6 ? 1.0 : 0.0;
  // the jaw hinges just in front of the ear
  if (area == 1) { vec3 h = vec3(0.0, 10.15, 0.62); p = turnX(p - h, uJaw) + h; n = turnX(n, uJaw); }
  // the head turns on the neck, each neck bone taking its share
  float w = area < 2 ? 1.0 : smoothstep(6.4, 9.6, p.y) * (area == 2 || area == 6 ? 1.0 : 0.0);
  if (w > 0.0) {
    // looking down curls the neck along an arc of its own length, so it bends and never folds
    float A = max(abs(uHead.y), 0.0005) * (uHead.y < 0.0 ? -1.0 : 1.0), t = area < 2 ? 1.0 : clamp((p.y - 6.4) / 3.4, 0.0, 1.0), a = A * t;
    vec3 along = vec3(0.0, 6.4 + 3.4 * t, -0.35), bent = vec3(0.0, 6.4 + 3.4 / A * sin(a), -0.35 + 3.4 / A * (1.0 - cos(a)));
    p = turnX(p - along, a) + bent; n = turnX(n, a);
    vec3 c = vec3(0.0, 0.0, -0.35); p = turnY(p - c, uHead.x * w) + c; n = turnY(n, uHead.x * w);
  }
  if (area == 7) {
    p.xz *= 1.0 + uBreath * 0.016;
    // a followed breath: the ribs swing up and out, the lower ones furthest, hinged at the spine
    float low = 1.0 - smoothstep(-2.0, 6.5, p.y), front = smoothstep(-1.6, 2.6, p.z);
    p.x *= 1.0 + uOpen * (0.05 + 0.10 * low); p.z += uOpen * front * (0.32 + 0.25 * low); p.y += uOpen * (0.18 + 0.30 * front);
  }
  float s = (14.0 - aPos.y * uSize) / 26.0;
  vPulse = exp(-pow((s - uPulseAt) * 8.0, 2.0)) * 0.85 * uArrive;
  vHere = smoothstep(s * 0.46, s * 0.46 + 0.12, uArrive);
  vWarm = lit; vSolid = max(uSolid[area], lit); vOpen = aInfo.x;
  vec4 e = uModel * vec4(p, 1.0); vN = mat3(uModel) * n; vP = e.xyz;
  gl_Position = uProj * e;
}`;
const BONE_FS = `
precision highp float;
varying vec3 vN, vP; varying float vOpen, vWarm, vSolid, vDisc, vPulse, vHere;
uniform float uDim, uGlass; uniform vec2 uFade;
void main(){
  if (vHere < 0.004) discard;
  vec3 n = normalize(vN), v = normalize(-vP);
  if (dot(n, v) < 0.0) n = normalize(n - 1.02 * dot(n, v) * v);
  vec3 key = normalize(vec3(-0.45, 0.62, 0.64)), back = normalize(vec3(0.75, 0.15, -0.65));
  float open = clamp(vOpen * 1.18, 0.0, 1.0); open = mix(open * open, open, 0.6);
  float d = clamp(dot(n, key) * 0.62 + 0.38, 0.0, 1.0);
  float sky = n.y * 0.5 + 0.5;
  float rim = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.6);
  float edge = clamp(dot(n, back), 0.0, 1.0);
  vec3 h = normalize(key + v);
  float spec = pow(clamp(dot(n, h), 0.0, 1.0), 46.0);
  vec3 deep = vec3(0.03, 0.24, 0.28), chalk = vec3(1.12, 1.1, 1.04), aqua = vec3(0.32, 0.93, 0.92), coral = vec3(1.0, 0.52, 0.36);
  vec3 col = mix(deep, chalk, pow(d, 1.45) * (0.42 + 0.58 * open));
  col += vec3(0.05, 0.2, 0.22) * sky * open * 0.75;
  col += aqua * (rim * 0.62 + edge * edge * 0.42) * (0.35 + 0.65 * open);
  col += vec3(1.0) * spec * 0.42 * open;
  float pulse = vPulse + (1.0 - vHere) * 1.6, dim = uDim * (1.0 - vWarm);
  // light passing down the body
  col += (aqua * 0.75 + 0.25) * pulse * (0.35 + 0.8 * rim + 0.25 * open);
  // the place that hurts: warmth, like a hand on it
  col = mix(col, col * vec3(1.05, 0.6, 0.47) + coral * (0.2 + 0.7 * rim), vWarm);
  col *= 1.0 - 0.45 * dim;
  if (vDisc > 0.5) col = mix(vec3(0.05, 0.42, 0.46), vec3(0.42, 0.93, 0.92), d * 0.6 + rim * 0.7) + aqua * pulse * 0.8 + coral * vWarm * 0.55;
  col = 1.0 - exp(-col * 2.05);
  float a = vHere;
  if (uGlass > 0.5) {
    // clear glass: light gathers at the edges, and you see through the middle
    float face = 1.0 - clamp(dot(n, v), 0.0, 1.0);
    float g = 0.1 + 0.62 * face * face + 0.3 * spec + pulse * 0.22;
    vec3 glass = mix(vec3(0.2, 0.72, 0.76), vec3(0.86, 1.0, 0.99), face * 0.9 + spec);
    col = mix(glass, col, vSolid); a *= mix(g * (1.0 - 0.5 * dim), 1.0, vSolid);
  }
  a *= smoothstep(uFade.x, uFade.y, gl_FragCoord.y);
  gl_FragColor = vec4(col, 1.0) * a;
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

function program(gl: WebGLRenderingContext, vs: string, fs: string) {
  const p = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('body: this device cannot draw it');
  const u: Record<string, WebGLUniformLocation | null> = {};
  const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) as number;
  for (let i = 0; i < n; i++) { const name = gl.getActiveUniform(p, i)!.name; u[name] = gl.getUniformLocation(p, name); }
  return { p, u, a: (name: string) => gl.getAttribLocation(p, name) };
}


/** Unpacks the bones, and mirrors the side that was left out. */
function unpack(data: ArrayBuffer) {
  const view = new DataView(data), bytes = new Uint8Array(data);
  if (view.getUint32(0, true) !== 0x31444f42) throw new Error('body: not a model');
  const count = view.getUint32(4, true), size = view.getFloat32(8, true);
  let at = 12 + count * 12;
  const next = () => { let r = 0, s = 0, b; do { b = bytes[at++]; r |= (b & 127) << s; s += 7; } while (b & 128); return r >>> 0; };
  const heads = Array.from({ length: count }, (_, i) => {
    const o = 12 + i * 12;
    return { area: bytes[o], both: bytes[o + 1] === 1, nv: view.getUint32(o + 4, true), ni: view.getUint32(o + 8, true) };
  });
  const verts = heads.reduce((n, h) => n + h.nv * (h.both ? 2 : 1), 0), indices = heads.reduce((n, h) => n + h.ni * (h.both ? 2 : 1), 0);
  const buf = new ArrayBuffer(verts * 12), i16 = new Int16Array(buf), i8 = new Int8Array(buf), u8 = new Uint8Array(buf), index = new Uint16Array(indices);
  /** Where each area starts in the index list, and how long it is. */
  const ranges: [number, number][] = Array.from({ length: AREAS }, () => [0, 0]);
  let v0 = 0, i0 = 0;
  for (const h of heads) {
    const p = [0, 0, 0];
    for (let i = 0; i < h.nv; i++) for (let k = 0; k < 3; k++) { const z = next(); p[k] += (z >>> 1) ^ -(z & 1); i16[(v0 + i) * 6 + k] = p[k] * 2; }
    for (let i = 0; i < h.nv; i++) {
      let x = view.getInt8(at++) / 127, y = view.getInt8(at++) / 127;
      const z = 1 - Math.abs(x) - Math.abs(y);
      if (z < 0) { const t = x; x = (1 - Math.abs(y)) * (x >= 0 ? 1 : -1); y = (1 - Math.abs(t)) * (y >= 0 ? 1 : -1); }
      const l = Math.hypot(x, y, z) || 1, o = (v0 + i) * 12 + 8;
      i8[o] = (x / l) * 127; i8[o + 1] = (y / l) * 127; i8[o + 2] = (z / l) * 127;
    }
    for (let i = 0; i < h.nv; i++) { u8[(v0 + i) * 12 + 6] = bytes[at++]; u8[(v0 + i) * 12 + 7] = h.area; }
    if (!ranges[h.area][1]) ranges[h.area][0] = i0;
    let high = 0;
    for (let i = 0; i < h.ni; i++) { const v = high - next(); if (v >= high) high = v + 1; index[i0 + i] = v0 + v; }
    ranges[h.area][1] += h.ni * (h.both ? 2 : 1);
    if (h.both) {
      const w = v0 + h.nv;
      u8.copyWithin(w * 12, v0 * 12, w * 12);
      for (let i = 0; i < h.nv; i++) { i16[(w + i) * 6] *= -1; i8[(w + i) * 12 + 8] *= -1; }
      for (let i = 0; i < h.ni; i += 3) for (let k = 0; k < 3; k++) index[i0 + h.ni + i + k] = index[i0 + i + 2 - k] + h.nv;
    }
    v0 += h.nv * (h.both ? 2 : 1);
    i0 += h.ni * (h.both ? 2 : 1);
  }
  return { buf, index, ranges, size: (size / 2) * 32767 };
}

const RIBBON_TOP = 14.9, RIBBON_END = -13.5;
/** The ribbon: five strands winding round the back, unwound at both ends. */
function ribbonPath(strand: number, u: number): Vec3 {
  const y = RIBBON_TOP + (RIBBON_END - RIBBON_TOP) * u;
  const turn = u * Math.PI * 2 * 2.1 + 0.2 + strand * 0.2 + Math.sin(u * 9 + strand * 1.7) * 0.09;
  const swell = 2.15 + 1.75 * smooth(7.5, 11.5, y) + 0.5 * Math.sin(u * Math.PI * 1.7 + 0.5) + 0.9 * smooth(-5, -9, y) + strand * 0.11 * Math.sin(u * 7 + strand * 2);
  const open = 1 + 0.55 * smooth(0.88, 1, u) + 0.3 * smooth(0.1, 0, u);
  return [Math.cos(turn) * swell * open, y + Math.sin(turn + 0.8) * 0.55 + strand * 0.09, curveAt(y) + Math.sin(turn) * swell * open];
}

let file: Promise<ArrayBuffer> | null = null;
/** One download however many figures a visit shows. */
const bones = () => (file ??= fetch('/models/body.bin').then((r) => { if (!r.ok) throw new Error('body: model missing'); return r.arrayBuffer(); }).catch((e) => { file = null; throw e; }));

export async function startBody(canvas: HTMLCanvasElement, options: Options): Promise<BodyHandle> {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power' });
  if (!gl) throw new Error('body: no WebGL');
  const model = unpack(await bones());
  const bone = program(gl, BONE_VS, BONE_FS), ribbon = program(gl, RIBBON_VS, RIBBON_FS), glow = program(gl, GLOW_VS, GLOW_FS), mote = program(gl, MOTE_VS, MOTE_FS);
  const buffer = (d: ArrayBuffer | ArrayBufferView, target: number) => { const b = gl.createBuffer()!; gl.bindBuffer(target, b); gl.bufferData(target, d as ArrayBuffer, gl.STATIC_DRAW); return b; };
  const boneVB = buffer(model.buf, gl.ARRAY_BUFFER), boneIB = buffer(model.index, gl.ELEMENT_ARRAY_BUFFER);

  // ribbon geometry: position, how far along, a point just ahead, which side + strand
  const STEPS = 300, STRANDS = 5;
  const strip: number[] = [], stripIndex: number[] = [];
  for (let k = 0; k < STRANDS; k++) {
    const base = strip.length / 8;
    for (let i = 0; i <= STEPS; i++) {
      const u = i / STEPS, a = ribbonPath(k, u), b = ribbonPath(k, u + 0.002);
      for (const side of [-1, 1]) strip.push(...a, u, ...b, side * (1 + k * 2));
      if (i < STEPS) { const o = base + i * 2; stripIndex.push(o, o + 1, o + 2, o + 2, o + 1, o + 3); }
    }
  }
  const ribbonVB = buffer(new Float32Array(strip), gl.ARRAY_BUFFER), ribbonIB = buffer(new Uint16Array(stripIndex), gl.ELEMENT_ARRAY_BUFFER);
  const quadVB = buffer(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.ARRAY_BUFFER);
  const MOTES = 54;
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const moteData = new Float32Array(MOTES * 4);
  for (let i = 0; i < MOTES; i++) moteData.set([(rnd() - 0.5) * 20, (rnd() - 0.5) * 22, (rnd() - 0.5) * 9, rnd()], i * 4);
  const moteVB = buffer(moteData, gl.ARRAY_BUFFER);

  let still = options.still, destroyed = false, visible = true, raf = 0, last = 0, clock = 0, slow = 0, sharp = 1;
  let lit: readonly BodyPlace[] = [], look: BodyPlace | null = null;
  let arrive = still ? 1 : 0; // 0 nothing yet, 1 the figure is all there
  const warm = new Float32Array(AREAS), solid = new Float32Array(AREAS).map((_, i) => (i <= LAST_SOLID ? 1 : i === Area.Pelvis ? 0.12 : 0));
  let opened = 0; // how far a followed breath has the ribs open
  let knee = 0, tummy = 0, jaw = 0, dim = 0, px = 0, py = 0, tx = 0, ty = 0;
  const head = [0, 0], headTo = [0, 0];
  const cam = { ...options.home(), at: [...options.home().at] as Vec3, pitch: options.home().pitch ?? 0.03 };
  const anchors = new Float32Array(BODY_PLACES.length * 2);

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
  const parts = (from: number, to: number) => {
    let start = -1, n = 0;
    for (let a = from; a <= to; a++) { const [s, c] = model.ranges[a]; if (!c) continue; if (start < 0) start = s; n = s + c - start; }
    if (n) gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_SHORT, start * 2);
  };

  const draw = () => {
    resize();
    const cw = canvas.clientWidth || 1, ch = canvas.clientHeight || 1, aspect = cw / ch;
    const room = Math.min(0.3, (options.headroom?.() ?? 0) / ch);
    const FOV = 0.42, dist = cam.tall / (1 - room) / (2 * Math.tan(FOV / 2));
    const proj = perspective(FOV, aspect, Math.max(1, dist - 24), dist + 40);
    proj[9] = room;
    proj[8] = -((options.centre?.() ?? 0.5) * 2 - 1); // slide the figure sideways without tilting the view of it
    const breath = still ? 0 : Math.sin(clock * 0.55);
    const yaw = cam.yaw + breath * 0.06 + px * 0.34 + (1 - smooth(0, 1, arrive)) * 0.8;
    const world = mul(mul(mul(translate(0, 0, -dist), rotX((cam.pitch ?? 0) + py * 0.09)), rotY(yaw)), translate(-cam.at[0], -cam.at[1], -cam.at[2]));

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const pulseAt = still ? -1 : ((clock * 0.17) % 1.9) - 0.2;

    // soft light behind the bones
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(glow.p);
    gl.uniformMatrix4fv(glow.u.uProj, false, proj);
    gl.bindBuffer(gl.ARRAY_BUFFER, quadVB);
    attrib(glow.a('aC'), 2, gl.FLOAT, false, 8, 0);
    const halo = (x: number, y: number, z: number, size: number, w: number, a: number) => {
      const m = mul(world, translate(x, y, z));
      gl.uniform3f(glow.u.uAt, m[12], m[13], m[14] - 1);
      gl.uniform1f(glow.u.uSize, size);
      gl.uniform4f(glow.u.uCol, 0.25 + w * 0.75, 0.85 - w * 0.4, 0.88 - w * 0.6, a);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    for (let y = 12; y > -10; y -= 1.7) {
      const w = y > 9.5 ? warm[Area.Head] : y > 6.6 ? warm[Area.Neck] : y > -1.9 ? warm[Area.Chest] : warm[Area.Back];
      halo(0, y, curveAt(y), y > 9 ? 5 : 3.9, w, (0.085 * (1 - dim * 0.5) + w * 0.12) * smooth(0, 0.6, arrive));
    }
    BODY_PLACES.forEach((id) => {
      const p = PLACES[id], w = id === 'tummy' ? 0 : id === 'knees' ? knee : warm[p.areas[0]];
      if (w > 0.01 && p.at[0] > 1.3) for (const s of [1, -1]) halo(p.at[0] * s, p.at[1], p.at[2], 4, 1, w * 0.3);
    });

    // bones: first the ones that are always solid, then the glass over them
    gl.enable(gl.DEPTH_TEST);
    const useBones = () => {
      gl.useProgram(bone.p);
      gl.bindBuffer(gl.ARRAY_BUFFER, boneVB);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, boneIB);
      attrib(aPos, 3, gl.SHORT, true, 12, 0);
      attrib(aInfo, 2, gl.UNSIGNED_BYTE, false, 12, 6);
      attrib(aNor, 3, gl.BYTE, true, 12, 8);
    };
    const aPos = bone.a('aPos'), aInfo = bone.a('aInfo'), aNor = bone.a('aNor');
    useBones();
    gl.uniformMatrix4fv(bone.u.uProj, false, proj);
    gl.uniformMatrix4fv(bone.u.uModel, false, world);
    gl.uniform1f(bone.u.uSize, model.size);
    gl.uniform1f(bone.u.uJaw, jaw * (still ? 0.2 : 0.13 - 0.13 * Math.cos(clock * 1.5)));
    gl.uniform1f(bone.u.uBreath, breath);
    gl.uniform1f(bone.u.uOpen, still ? 0 : opened);
    gl.uniform1f(bone.u.uPulseAt, pulseAt);
    gl.uniform1f(bone.u.uArrive, arrive);
    gl.uniform1fv(bone.u['uLit[0]'], warm);
    gl.uniform1fv(bone.u['uSolid[0]'], solid);
    gl.uniform3f(bone.u.uKnee, 0, 0, knee);
    gl.uniform2f(bone.u.uHead, head[0], head[1]);
    gl.uniform1f(bone.u.uDim, dim);
    gl.uniform2f(bone.u.uFade, 0, canvas.height * 0.13);
    gl.uniform1f(bone.u.uGlass, 0);
    parts(0, LAST_SOLID);
    for (const l of [aPos, aInfo, aNor]) if (l >= 0) gl.disableVertexAttribArray(l);
    // the ribbon passes in front of the solid bones and behind them, and shines through the glass
    if (options.ribbon !== false) {
      gl.depthMask(false);
      gl.useProgram(ribbon.p);
      gl.uniformMatrix4fv(ribbon.u.uProj, false, proj);
      gl.uniformMatrix4fv(ribbon.u.uModel, false, world);
      gl.uniform1f(ribbon.u.uDraw, still ? 1 : Math.min(1, arrive * 1.15));
      gl.uniform1f(ribbon.u.uTime, still ? 4.2 : clock);
      gl.uniform1f(ribbon.u.uDim, Math.min(1.7, dim * 1.7));
      gl.bindBuffer(gl.ARRAY_BUFFER, ribbonVB);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ribbonIB);
      const rp = ribbon.a('aP'), rq = ribbon.a('aQ');
      attrib(rp, 4, gl.FLOAT, false, 32, 0);
      attrib(rq, 4, gl.FLOAT, false, 32, 16);
      gl.drawElements(gl.TRIANGLES, stripIndex.length, gl.UNSIGNED_SHORT, 0);
      for (const l of [rp, rq]) if (l >= 0) gl.disableVertexAttribArray(l);
      gl.depthMask(true);
    }
    useBones();
    gl.uniform1f(bone.u.uGlass, 1);
    // only the nearest pane of glass is drawn, so layers never muddy each other
    gl.colorMask(false, false, false, false);
    parts(LAST_SOLID + 1, AREAS - 1);
    gl.colorMask(true, true, true, true);
    gl.depthFunc(gl.LEQUAL);
    parts(LAST_SOLID + 1, AREAS - 1);
    gl.depthFunc(gl.LESS);
    for (const l of [aPos, aInfo, aNor]) if (l >= 0) gl.disableVertexAttribArray(l);

    gl.depthMask(false);
    if (tummy > 0.01) {
      // no bone to light here, so the warmth itself is shown
      gl.disable(gl.DEPTH_TEST);
      gl.useProgram(glow.p);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadVB);
      attrib(glow.a('aC'), 2, gl.FLOAT, false, 8, 0);
      halo(0, -4.4, 1.6, 4.6 + breath * 0.25, 1, 0.62 * tummy);
      halo(0, -4.4, 1.6, 2.4 + breath * 0.2, 0.8, 0.5 * tummy);
      gl.enable(gl.DEPTH_TEST);
    }
    // specks of light drifting up through the water
    gl.useProgram(mote.p);
    gl.uniformMatrix4fv(mote.u.uProj, false, proj);
    gl.uniformMatrix4fv(mote.u.uModel, false, mul(world, translate(0, cam.at[1], 0)));
    gl.uniform1f(mote.u.uTime, still ? 3 : clock);
    gl.uniform1f(mote.u.uPx, canvas.width / cw);
    gl.bindBuffer(gl.ARRAY_BUFFER, moteVB);
    attrib(mote.a('aM'), 4, gl.FLOAT, false, 16, 0);
    gl.drawArrays(gl.POINTS, 0, MOTES);
    gl.disableVertexAttribArray(mote.a('aM'));
    gl.depthMask(true);

    if (!options.onAnchors) return;
    const all = mul(proj, world);
    BODY_PLACES.forEach((id, i) => {
      const { at, side } = PLACES[id], m = mul(all, translate(at[0] * side, at[1], at[2]));
      anchors[i * 2] = ((m[12] / m[15]) * 0.5 + 0.5) * cw;
      anchors[i * 2 + 1] = (0.5 - (m[13] / m[15]) * 0.5) * ch;
    });
    options.onAnchors(anchors);
  };

  const settle = (dt: number) => {
    const ease = still ? 1 : 1 - Math.exp(-dt * 6), glide = still ? 1 : 1 - Math.exp(-dt * 3.1);
    const on = (id: BodyPlace) => (lit.includes(id) ? 1 : 0);
    const want = new Float32Array(AREAS);
    for (const id of lit) for (const a of PLACES[id].areas) want[a] = 1;
    const follow = options.breathing?.() ?? null;
    if (follow !== null) want[Area.Ribs] = 0.85;
    opened += ((follow ?? 0) - opened) * ease;
    for (let a = 0; a < AREAS; a++) warm[a] += (want[a] - warm[a]) * ease;
    knee += (on('knees') - knee) * ease;
    tummy += (on('tummy') - tummy) * ease;
    jaw += (on('jaw') - jaw) * ease;
    dim += ((lit.length ? 1 : 0) - dim) * ease;
    const to = look ? PLACES[look].view : options.home();
    for (let k = 0; k < 3; k++) cam.at[k] += (to.at[k] - cam.at[k]) * glide;
    cam.tall += (to.tall - cam.tall) * glide;
    cam.yaw += (to.yaw - cam.yaw) * glide;
    cam.pitch = (cam.pitch ?? 0) + ((to.pitch ?? 0.03) - (cam.pitch ?? 0)) * glide;
    for (let k = 0; k < 2; k++) head[k] += (headTo[k] - head[k]) * (still ? 1 : 1 - Math.exp(-dt * 9));
    px += (tx - px) * (still ? 1 : 1 - Math.exp(-dt * 2.4));
    py += (ty - py) * (still ? 1 : 1 - Math.exp(-dt * 2.4));
  };

  const frame = (now: number) => {
    raf = 0;
    if (destroyed || !visible || document.hidden) { last = 0; return; }
    const real = last ? Math.min(0.5, (now - last) / 1000) : 0.016;
    const dt = Math.min(0.06, real);
    // a struggling device gets a softer picture, not a stuttering one
    // (45ms: a phone saving its battery holds itself to 30 frames a second, 33ms apart, and is not struggling)
    if (last && now - last > 45) slow++; else if (slow > 0) slow -= 0.5;
    if (slow > 24 && sharp > 0.55) { sharp *= 0.78; slow = 0; }
    last = now;
    clock += dt;
    arrive = Math.min(1, arrive + real / 2.4);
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
  const lost = (e: Event) => { e.preventDefault(); destroyed = true; cancelAnimationFrame(raf); canvas.dispatchEvent(new CustomEvent('body-lost')); };
  canvas.addEventListener('webglcontextlost', lost);
  wake();

  return {
    show(places, at) { lit = places; look = at; wake(); },
    setHead(turn, nod = 0) { headTo[0] = (turn * Math.PI) / 180; headTo[1] = (nod * Math.PI) / 180; wake(); },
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
