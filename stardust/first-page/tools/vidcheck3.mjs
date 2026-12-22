import { chromium } from 'playwright';
const [url, channel] = process.argv.slice(2);
const b = await chromium.launch(channel ? { channel } : {});
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto(url, { waitUntil: 'load' }); await p.waitForTimeout(2500);
console.log(await p.evaluate(async () => {
  const v = document.querySelector('video');
  const c = document.createElement('canvas'); c.width = 64; c.height = 36; const x = c.getContext('2d');
  x.drawImage(v, 0, 0, 64, 36); const d = x.getImageData(0, 0, 64, 36).data;
  let sum = 0; for (let i = 0; i < d.length; i += 4) sum += d[i] + d[i + 1] + d[i + 2];
  const r = v.getBoundingClientRect(); const cs = getComputedStyle(v);
  const top = document.elementFromPoint(700, r.top + 300 - window.scrollY > 0 ? 300 : 300);
  return { avg: sum / (d.length / 4) / 3, rect: [r.x, r.y, r.width, r.height], vis: cs.visibility, op: cs.opacity, disp: cs.display, err: v.error, play: v.paused };
}));
await b.close();
