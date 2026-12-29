import { KX, KY } from './tunnelBend';

/**
 * THE TUNNEL OF SEA LIGHT, drawn live behind the fly-through on the front page.
 *
 * One rectangle and one shader: every pixel looks down a bending tube, finds
 * where it meets the wall, and paints water light, ribs and the emblem's
 * running line there. The pictures are ordinary page elements placed by
 * FlyThrough.tsx with the SAME bend (`bend` in tunnelBend.ts), so they hang in the tube
 * instead of floating in front of it. Change one and you must change the other.
 */

export interface TunnelFrame {
  /** Where the eye is along the tunnel, in CSS pixels. */
  eye: number;
  /** Distance from the eye at which things are life size. */
  lens: number;
  /** Middle of the view, CSS pixels from the top left. */
  cx: number;
  cy: number;
  /** How far the eye has been nudged by the pointer. */
  nudgeX: number;
  nudgeY: number;
  /** Lean, in radians. */
  roll: number;
  /** 0 at rest, about 1 at a fast scroll. */
  speed: number;
  /** 0 treatments, 1 people, 2 guides. */
  mood: number;
  bendX: number;
  bendY: number;
  radius: number;
}

export interface TunnelHandle {
  /** False while the device is still getting ready, or has given up. */
  draw: (f: TunnelFrame, seconds: number) => boolean;
  resize: (w: number, h: number) => void;
  /** Call when drawing starts again after a pause, so the gap is not taken for slowness. */
  wake: () => void;
  destroy: () => void;
}

const VS = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }';

const FS = `
precision highp float;
uniform vec2 uMid, uNudge, uAmp; uniform vec4 uSin;
uniform float uPx, uLens, uEye, uRoll, uSpeed, uMood, uTime, uRadius;
const float TAU = 6.2831853;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
// the middle of the tube, d in front of the eye. uSin holds sin and cos at the eye.
vec2 mid(float d){
  float a = d * ${KX.toFixed(5)}, b = d * ${KY.toFixed(5)};
  return uAmp * vec2(uSin.x * (cos(a) - 1.0) + uSin.y * (sin(a) - a), uSin.z * (cos(b) - 1.0) + uSin.w * (sin(b) - b));
}
// light through moving water; repeats exactly once round the tube, so there is no seam
float water(vec2 uv, float t){
  vec2 p = mod(uv * TAU, TAU) - 250.0, i = p; float c = 1.0;
  for (int n = 0; n < 4; n++) {
    float k = t * (1.0 - 3.5 / float(n + 1));
    i = p + vec2(cos(k - i.x) + sin(k + i.y), sin(k - i.y) + cos(k + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + k) / 0.005), p.y / (cos(i.y + k) / 0.005)));
  }
  c = 1.17 - pow(c / 4.0, 1.4);
  return pow(abs(c), 8.0);
}
void main(){
  vec2 q = (gl_FragCoord.xy / uPx - uMid) / uLens; q.y = -q.y;
  float cr = cos(uRoll), sr = sin(uRoll); q = mat2(cr, -sr, sr, cr) * q;
  float d = clamp(uRadius / max(length(q), 0.02), 0.0, 14000.0);
  for (int n = 0; n < 6; n++) {
    float want = uRadius / max(length(q - (mid(d) - uNudge) / max(d, 1.0)), 0.02);
    d = mix(d, clamp(want, 0.0, 14000.0), 0.7);
  }
  vec2 at = q * d - mid(d) + uNudge;
  float a = atan(at.y, at.x), z = uEye + d, turn = a / TAU + 0.5;
  float far = 1.0 - exp(-d / (uRadius * 5.2));
  float near = smoothstep(uRadius * 0.55, uRadius * 1.7, d);

  vec3 deep = vec3(0.004, 0.062, 0.082), sea = vec3(0.012, 0.19, 0.225);
  vec3 aqua = vec3(0.40, 0.93, 0.90), sand = vec3(1.0, 0.80, 0.58), sky = vec3(0.48, 0.76, 1.0);
  float people = 1.0 - min(abs(uMood - 1.0), 1.0), pages = clamp(uMood - 1.0, 0.0, 1.0);
  vec3 lamp = mix(mix(aqua, sand, people * 0.55), sky, pages * 0.6);

  vec3 col = mix(deep, sea, 0.35 + 0.35 * sin(a + 1.4));
  // two sheets of water light sliding over each other
  float w = water(vec2(turn * 3.0, z / (uRadius * 2.1)), uTime * 0.42 + 23.0) + 0.6 * water(vec2(turn * 5.0 + 0.37, z / (uRadius * 1.25)), uTime * 0.3 + 71.0);
  col += lamp * w * 0.34 * (1.0 - 0.75 * far);
  // ribs, scalloped like the edge of a vertebra
  float gap = uRadius * 0.92, rib = z + uRadius * 0.05 * cos(a * 3.0 + z * 0.0004);
  float r = abs(fract(rib / gap) - 0.5) * gap, thin = uRadius * 0.012 + d * 0.0034;
  col += lamp * (exp(-r * r / (thin * thin)) * 0.7 + exp(-r / (uRadius * 0.09)) * 0.17) * (0.55 + 0.45 * sin(a * 2.0 + floor(rib / gap) * 1.7)) * (1.0 - 0.6 * far);
  // the emblem's one unbroken line, wound along the wall in three strands
  for (int n = 0; n < 3; n++) {
    float off = abs(fract(turn - z / (uRadius * 13.0) - float(n) / 3.0 + 0.5) - 0.5) * TAU * uRadius;
    float wide = uRadius * 0.012 + d * 0.0013;
    float run = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(z / (uRadius * 1.9) - uTime * 1.1 + float(n) * 2.1), 3.0);
    col += mix(lamp, vec3(1.0), 0.35) * (exp(-off * off / (wide * wide)) * 1.15 + exp(-off / (uRadius * 0.07)) * 0.2) * run * (1.0 - 0.55 * far);
  }
  // bubbles of light that stretch into streaks as you speed up
  for (int n = 0; n < 2; n++) {
    float lanes = 26.0 + float(n) * 17.0, reach = uRadius * (1.5 + float(n) * 0.7);
    float lane = turn * lanes, id = floor(lane), run = z / reach + hash(vec2(id, float(n) + 3.0)) * 9.0 - uTime * 0.05;
    float seed = hash(vec2(id + float(n) * 31.0, floor(run)));
    float side = abs(fract(lane) - 0.5) * TAU * uRadius / lanes, body = abs(fract(run) - 0.5) * reach;
    float len = uRadius * (0.02 + 0.55 * uSpeed), fat = uRadius * 0.006 + d * 0.0011;
    col += mix(lamp, vec3(1.0), 0.5) * step(0.72, seed) * exp(-side * side / (fat * fat)) * exp(-body * body / (len * len)) * (0.75 + 0.5 * uSpeed) * (1.0 - far);
  }
  // open water ahead. Kept dark enough that white words over it always read.
  vec3 ahead = mix(vec3(0.02, 0.25, 0.29), lamp * vec3(0.12, 0.30, 0.33), 0.55);
  col = mix(col, ahead, far * 0.92);
  col *= 0.25 + 0.75 * near;
  col = 1.0 - exp(-col * 1.35);
  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 160.0;
  gl_FragColor = vec4(col, 1.0);
}`;

export function startTunnel(canvas: HTMLCanvasElement, onLost: () => void): TunnelHandle | null {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  /* The device prepares the shader in its own time, up to seconds on a slow
     phone. Asking for the result early would freeze the page until it is done,
     pictures and all, so `draw` asks only whether it is ready yet. */
  const later = gl.getExtension('KHR_parallel_shader_compile');
  let at: ReturnType<typeof findUniforms> | null = null;
  const findUniforms = () => {
    const u = (n: string) => gl.getUniformLocation(prog, n);
    return { mid: u('uMid'), nudge: u('uNudge'), amp: u('uAmp'), sin: u('uSin'), px: u('uPx'), lens: u('uLens'), eye: u('uEye'), roll: u('uRoll'), speed: u('uSpeed'), mood: u('uMood'), time: u('uTime'), radius: u('uRadius') };
  };
  const ready = () => {
    if (at) return true;
    if (later && !gl.getProgramParameter(prog, later.COMPLETION_STATUS_KHR)) return false;
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      if (import.meta.env.DEV) console.error(gl.getProgramInfoLog(prog));
      onLost();
      return false;
    }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    at = findUniforms();
    return true;
  };

  const lost = (e: Event) => { e.preventDefault(); onLost(); };
  canvas.addEventListener('webglcontextlost', lost);

  /* The picture is soft water, so it can be drawn small and stretched. Start
     sharp and step down only on a device that cannot keep up. */
  const steps = [1, 0.7, 0.48, 0.32];
  let step = window.matchMedia('(pointer: coarse)').matches ? 1 : 0, w = 1, h = 1, px = 1, last = -1e9, slow = 0, bad = 0;
  const size = () => {
    px = Math.min(window.devicePixelRatio || 1, 1.5) * steps[step];
    canvas.width = Math.max(1, Math.round(w * px));
    canvas.height = Math.max(1, Math.round(h * px));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  return {
    wake() { last = -1e9; },
    resize(nw, nh) { w = nw; h = nh; size(); },
    draw(f, seconds) {
      if (!ready() || !at) { last = -1e9; return false; }
      const now = performance.now(), took = now - last;
      last = now;
      if (took < 4000) {
        // A little slow for a while, or badly slow three times running: draw it smaller.
        slow = slow * 0.9 + (took > 24 ? 1 : 0) * 0.1;
        bad = took > 60 ? bad + 1 : 0;
        if (step < steps.length - 1) {
          if (slow > 0.7 || bad > 2) { step++; slow = 0; bad = 0; size(); }
        } else if (bad > 30) {
          // As small as it goes and still dragging, not just a stumble: the painted sea behind takes over.
          onLost();
          return false;
        }
      }
      gl.uniform2f(at.mid, f.cx, h - f.cy);
      gl.uniform2f(at.nudge, f.nudgeX, f.nudgeY);
      gl.uniform2f(at.amp, f.bendX, f.bendY);
      gl.uniform4f(at.sin, Math.sin(f.eye * KX), Math.cos(f.eye * KX), Math.sin(f.eye * KY + 1), Math.cos(f.eye * KY + 1));
      gl.uniform1f(at.px, px);
      gl.uniform1f(at.lens, f.lens);
      gl.uniform1f(at.eye, f.eye);
      gl.uniform1f(at.roll, f.roll);
      gl.uniform1f(at.speed, f.speed);
      gl.uniform1f(at.mood, f.mood);
      gl.uniform1f(at.time, seconds);
      gl.uniform1f(at.radius, f.radius);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return true;
    },
    destroy() {
      canvas.removeEventListener('webglcontextlost', lost);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
