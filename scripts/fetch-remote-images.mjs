// One-off, hand-run: self-host the clinic's own website photos.
//
// WHY: the site currently hot-links 14 distinct photos from
// osteopathyandwellbeing.co.uk/wp-content/uploads/... (six practitioner
// portraits and eight treatment images). Launch day points the clinic's own
// domain at THIS host, which retires WordPress and its uploads folder, so every
// one of those would turn into a broken image the moment the site goes live
// (and public/.htaccess answers unknown paths with the app shell, so it would
// not even 404 cleanly). This downloads each once, converts it to webp capped
// at 1400px with the ffmpeg already on the founder's machine, and writes
// public/images/{treatments,people}/<id>.webp. src/data/index.ts is then
// pointed at the local paths by a separate line-based edit.
//
// The five Unsplash treatment images and the two Home-page photos are NOT here:
// they belong to the image-register item (#16).
//
// Run:  node scripts/fetch-remote-images.mjs
// Needs: ffmpeg (FFMPEG env var overrides the default Windows path below).

import { mkdir, writeFile, rm, stat } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const FFMPEG =
  process.env.FFMPEG ||
  'C:/Users/darre/AppData/Local/Programs/ffmpeg/ffmpeg-master-latest-win64-gpl/bin/ffmpeg.exe';

const BASE = 'https://osteopathyandwellbeing.co.uk/wp-content/uploads/';

// id -> original file (under BASE). Named by id so the data can point at
// /images/<group>/<id>.webp; shared sources (4590924, foot) are written once
// per id on purpose.
const TREATMENTS = {
  osteopathy: '2018/02/4590922.jpg',
  'swedish-massage': '2018/02/4590924.jpg',
  'indian-head-massage': '2023/04/Indian-Head-Mass-pic.webp',
  'thai-foot-massage': '2018/02/foot.jpg',
  'hot-stone-massage': '2018/02/4590924.jpg',
  'sports-massage': '2019/03/57134432-sports-massage-image.jpg',
  acupuncture: '2018/03/needles.jpg',
  hypnotherapy: '2022/06/combined-hypno.webp',
  footcare: '2018/02/4591974.jpg',
  physiotherapy: '2018/02/foot.jpg', // parked, but kept local so no wp-content URL remains
};

const PEOPLE = {
  'adrian-hatcher': '2022/03/gm-adrian600-topaz-enhance-6x-faceai-2.webp',
  'leon-benning': '2023/04/Leon-Picture.jpg',
  'keri-browne': '2025/04/Keri-Picture-1-scaled.jpg',
  'clare-rogers': '2022/06/Clare-Rogers.webp',
  'magdalena-lius-youard': '2025/04/Magdalena-Pic-1.jpg',
  'alexandra-gibson': '2022/06/hypnotherapy-anxiety-insomnia-768x1024.jpg',
};

const tmp = join(tmpdir(), 'ct6-remote-images');

async function convert(group, id, rel) {
  const url = BASE + rel;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
  const bytes = Buffer.from(await res.arrayBuffer());
  const ext = rel.split('.').pop();
  const src = join(tmp, `${group}-${id}.${ext}`);
  await writeFile(src, bytes);

  const outDir = join('public', 'images', group);
  await mkdir(outDir, { recursive: true });
  const out = join(outDir, `${id}.webp`);

  const r = spawnSync(
    FFMPEG,
    [
      '-y',
      '-i', src,
      '-vf', "scale='min(1400,iw)':'min(1400,ih)':force_original_aspect_ratio=decrease",
      '-c:v', 'libwebp',
      '-quality', '82',
      out,
    ],
    { encoding: 'utf8' },
  );
  if (r.status !== 0) throw new Error(`ffmpeg failed for ${id}: ${r.stderr?.slice(-400)}`);
  const { size } = await stat(out);
  return { id, from: rel, out: out.replace(/\\/g, '/'), kb: Math.round(size / 1024) };
}

const run = async () => {
  await mkdir(tmp, { recursive: true });
  const rows = [];
  for (const [id, rel] of Object.entries(TREATMENTS)) rows.push(await convert('treatments', id, rel));
  for (const [id, rel] of Object.entries(PEOPLE)) rows.push(await convert('people', id, rel));
  await rm(tmp, { recursive: true, force: true });
  let total = 0;
  for (const row of rows) {
    total += row.kb;
    console.log(`${row.out.padEnd(40)} ${String(row.kb).padStart(5)} KB   <- ${row.from}`);
  }
  console.log(`\n${rows.length} images, ${total} KB total`);
};

run().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
