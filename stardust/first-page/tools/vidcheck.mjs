import { chromium } from 'playwright';
const [url, channel] = process.argv.slice(2);
const b = await chromium.launch(channel ? { channel } : {});
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto(url, { waitUntil: 'load' }); await p.waitForTimeout(3000);
console.log(await p.evaluate(() => [...document.querySelectorAll('video')].map((v) => ({ rs: v.readyState, err: v.error && v.error.code, t: v.currentTime, w: v.videoWidth, canMp4: v.canPlayType('video/mp4; codecs="avc1.640028"') }))));
await b.close();
