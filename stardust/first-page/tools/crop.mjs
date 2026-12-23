// crop.mjs <in.png> <out.png> <x> <y> <w> <h> [scale=1]  — nearest/box downscale by integer factor
import { PNG } from 'pngjs';
import fs from 'node:fs';
const [inp, out, x, y, w, h, s = '1'] = process.argv.slice(2);
const src = PNG.sync.read(fs.readFileSync(inp));
const X = +x, Y = +y, W = Math.min(+w, src.width - X), H = Math.min(+h, src.height - Y), S = +s;
const ow = Math.floor(W / S), oh = Math.floor(H / S);
const dst = new PNG({ width: ow, height: oh });
for (let j = 0; j < oh; j++) for (let i = 0; i < ow; i++) {
  const acc = [0, 0, 0, 0];
  for (let b = 0; b < S; b++) for (let a = 0; a < S; a++) {
    const k = ((Y + j * S + b) * src.width + (X + i * S + a)) * 4;
    for (let c = 0; c < 4; c++) acc[c] += src.data[k + c];
  }
  const o = (j * ow + i) * 4; for (let c = 0; c < 4; c++) dst.data[o + c] = acc[c] / (S * S);
}
fs.writeFileSync(out, PNG.sync.write(dst));
console.log(`${out} ${ow}x${oh}`);
