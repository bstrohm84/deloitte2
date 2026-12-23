// vidframes.mjs <video-url> <out.png> <t1,t2,...> — contact sheet of decoded frames (canvas readback)
import { chromium } from 'playwright';
import fs from 'node:fs';
const [url, out, ts] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage();
await p.goto('http://localhost:8791/us-en-proposed.html');
const data = await p.evaluate(async ({ url, ts }) => {
  const v = document.createElement('video'); v.muted = true; v.src = url; v.preload = 'auto';
  await new Promise((r) => v.addEventListener('loadeddata', r, { once: true }));
  const times = ts.split(',').map(Number); const W = 192, H = 108;
  const c = document.createElement('canvas'); c.width = W * times.length; c.height = H; const x = c.getContext('2d');
  for (let i = 0; i < times.length; i++) {
    v.currentTime = times[i]; await new Promise((r) => v.addEventListener('seeked', r, { once: true }));
    x.drawImage(v, i * W, 0, W, H); x.fillStyle = '#f00'; x.font = '14px sans-serif'; x.fillText(String(times[i]), i * W + 4, 14);
  }
  return c.toDataURL('image/png');
}, { url, ts });
fs.writeFileSync(out, Buffer.from(data.split(',')[1], 'base64'));
await b.close();
