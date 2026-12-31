/*
 * Renders the opening films and moving wallpapers.
 *   node scripts/films/render.mjs <scene> <wide|tall> <out.mp4>        a film
 *   node scripts/films/render.mjs <scene> <wide|tall> <out.jpg> 1.2    one still
 * Needs the site running (it reads the clinic's pictures and bones from it),
 * Microsoft Edge and ffmpeg.
 */
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '../..');
const need = createRequire(path.join(root, 'package.json'));
let pw; for (const m of ['playwright-core', 'C:/Users/darre/OneDrive/Desktop/DEFROST-WORLD/node_modules/playwright-core']) { try { pw = need(m); break; } catch { /* next */ } }
const BASE = process.env.BASE ?? 'http://127.0.0.1:4611';
const [scene, shape, out, ...stills] = process.argv.slice(2);
const FPS = 30, q = process.env.DRAFT ? 2 : 1, small = process.env.SMALL ? 1.5 : 1, [W, H] = (shape === 'tall' ? [1080, 1920] : [1920, 1080]).map((v) => v / q / small), SUB = Number(process.env.SUB ?? 5);
// The bones are unpacked by the site's own code, so the two can never disagree.
const ts = fs.readFileSync(path.join(root, 'src/lib/bodyEngine.ts'), 'utf8').replace(/^import .*painMap';$/m, 'const BODY_PLACES: any = [];').replace(/^import type .*$/gm, '');
const js = need('esbuild').transformSync(ts + '\n;(window as any).unpack = unpack;', { loader: 'ts', format: 'iife' }).code;
const png = fs.readFileSync(path.join(here, 'emblem-mask.png'));
const CARDS = ['treatments/osteopathy', 'gallery-05', 'treatments/indian-head-massage', 'gallery-12', 'treatments/hot-stone-massage', 'gallery-20', 'treatments/acupuncture', 'gallery-27', 'treatments/swedish-massage', 'gallery-34', 'treatments/footcare', 'gallery-40', 'treatments/thai-foot-massage'].map((n) => `/images/${n}.webp`);
const browser = await pw.chromium.launch({ channel: 'msedge', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--force_high_performance_gpu'] });
const page = await browser.newPage({ bypassCSP: true, serviceWorkers: 'block' });
page.on('pageerror', (e) => console.error(e.message));
await page.route('**/__studio', (r) => r.fulfill({ contentType: 'text/html', body: '<!doctype html><body style="margin:0">' }));
await page.goto(BASE + '/__studio');
await page.evaluate(async ([m, c]) => { const im = new Image(); im.src = 'data:image/png;base64,' + m; await im.decode(); const g = Object.assign(document.createElement('canvas'), { width: 512, height: 512 }).getContext('2d'); g.drawImage(im, 0, 0); const d = g.getImageData(0, 0, 512, 512).data; window.emblemMask = Uint8Array.from({ length: 262144 }, (_, i) => (d[i * 4] > 127 ? 1 : 0)); window.cardList = c; }, [png.toString('base64'), CARDS]);
await page.addScriptTag({ content: js });
await page.addScriptTag({ content: fs.readFileSync(path.join(here, 'studio.js'), 'utf8') });
await page.evaluate(([w, h]) => window.studio.open(w, h), [W, H]);
const shot = async (t) => Buffer.from(await page.evaluate(([s, t, n]) => window.studio.frame(s, t, n), [scene, t, SUB]), 'base64');
if (stills.length) for (const t of stills) fs.writeFileSync(stills.length > 1 ? out.replace('.jpg', `-${t}.jpg`) : out, await shot(+t));
else {
  const dur = await page.evaluate((s) => window.scenes[s].dur, scene), n = Math.round(dur * FPS);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', process.env.CRF ?? '23', '-pix_fmt', 'yuv420p', '-threads', '6', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < n; i++) if (!ff.stdin.write(await shot(i / FPS))) await once(ff.stdin, 'drain');
  ff.stdin.end(); await once(ff, 'close'); console.log(scene, shape, n, 'frames', (fs.statSync(out).size / 1e6).toFixed(1) + 'MB');
}
await browser.close();
