// Harvest the page's own responses (fonts, css, images, svgs, video posters) at given widths.
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
const [url, outDir, widthsArg = '1440,360'] = process.argv.slice(2);
const widths = widthsArg.split(',').map(Number);
const manifest = [];
const seen = new Set();
const browser = await chromium.launch({ headless: true });
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, locale: 'en-US',
    userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' });
  const page = await ctx.newPage();
  page.on('response', async (r) => {
    try {
      const u = r.url(); if (seen.has(u) || r.status() >= 300) return;
      const ct = (r.headers()['content-type'] || '').split(';')[0];
      let kind = null;
      if (/font|woff|ttf|otf/.test(ct) || /\.(woff2?|ttf|otf)(\?|$)/.test(u)) kind = 'fonts';
      else if (ct === 'text/css') kind = 'css';
      else if (/image\//.test(ct)) kind = 'img';
      if (!kind) return;
      seen.add(u);
      const body = await r.body();
      let name = decodeURIComponent(new URL(u).pathname.split('/').filter(Boolean).slice(-1)[0] || 'index');
      name = name.replace(/[^\w.\-]+/g, '_').slice(0, 120);
      if (kind === 'img' && !/\.\w{2,5}$/.test(name)) name += '.' + (ct.split('/')[1] || 'bin').replace('svg+xml', 'svg').replace('jpeg', 'jpg');
      let file = path.join(outDir, kind, name); let i = 1;
      while (manifest.some((m) => m.file === file)) file = path.join(outDir, kind, `${i++}-${name}`);
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, body);
      manifest.push({ width: w, kind, url: u, file, bytes: body.length, ct });
    } catch { /* body unavailable */ }
  });
  const resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  console.log(`w${w} status ${resp && resp.status()}`);
  await page.waitForTimeout(4000);
  const btn = await page.$('#onetrust-accept-btn-handler'); if (btn) { await btn.click().catch(() => {}); console.log('consent accepted'); }
  for (let y = 0; y < 9000; y += 600) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(250); }
  await page.waitForTimeout(2500);
  await ctx.close();
}
await browser.close();
await writeFile(path.join(outDir, 'harvest-manifest.json'), JSON.stringify(manifest, null, 1));
const by = manifest.reduce((a, m) => ((a[m.kind] = (a[m.kind] || 0) + 1), a), {});
console.log('harvested', JSON.stringify(by));
