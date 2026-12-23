import { chromium } from 'playwright';
const [url] = process.argv.slice(2);
const b = await chromium.launch(process.argv[3] ? { channel: process.argv[3] } : {});
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto(url, { waitUntil: 'load' });
for (const t of [1000, 3000, 6000]) { await p.waitForTimeout(t);
  console.log(await p.evaluate(() => { const v = document.querySelector('video'); return { rs: v.readyState, ns: v.networkState, t: v.currentTime, paused: v.paused, buf: v.buffered.length ? [v.buffered.start(0), v.buffered.end(0)] : [], dur: v.duration }; })); }
await p.evaluate(() => { const v = document.querySelector('video'); v.pause(); v.currentTime = 0; window.scrollTo(0, 948); });
await p.waitForTimeout(1500);
const buf = await p.screenshot({ clip: { x: 0, y: 0, width: 1440, height: 900 } });
await (await import('node:fs/promises')).writeFile('stardust/first-page/thumbs/vid-seek.png', buf);
console.log(await p.evaluate(() => { const v = document.querySelector('video'); return { rs: v.readyState, t: v.currentTime, seeking: v.seeking }; }));
await b.close();
