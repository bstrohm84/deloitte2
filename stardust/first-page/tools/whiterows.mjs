// whiterows.mjs <png> <y0> <y1> <x0> <x1> [thr=235] [minPx=3] — runs of rows containing near-white pixels
import { PNG } from 'pngjs'; import fs from 'node:fs';
const [f, y0, y1, x0, x1, thr = 235, minPx = 3] = process.argv.slice(2);
const p = PNG.sync.read(fs.readFileSync(f)); const runs = []; let cur = null;
for (let y = +y0; y < +y1; y++) {
  let n = 0, minx = 1e9, maxx = -1;
  for (let x = +x0; x < +x1; x++) { const k = (y * p.width + x) * 4; if (p.data[k] > thr && p.data[k + 1] > thr && p.data[k + 2] > thr) { n++; minx = Math.min(minx, x); maxx = Math.max(maxx, x); } }
  if (n >= +minPx) { if (cur && cur.end === y - 1) { cur.end = y; cur.minx = Math.min(cur.minx, minx); cur.maxx = Math.max(cur.maxx, maxx); cur.n += n; } else { cur = { start: y, end: y, minx, maxx, n }; runs.push(cur); } }
}
for (const r of runs) console.log(`y ${r.start}–${r.end} (h ${r.end - r.start + 1})  x ${r.minx}–${r.maxx}  px ${r.n}`);
