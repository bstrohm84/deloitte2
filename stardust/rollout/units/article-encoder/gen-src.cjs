// cluster-article-1 (reusable): Path A' structural clones — the archetype's migrated HTML forked,
// head metadata from stardust/current/pages/<slug>.json, main = this page's ev-* blocks (from the
// encoded content/<path>.html, data-module per block). Usage: node gen-src.cjs <slug>…
const fs = require('fs');

const ROOT = '/workspace/9ca42fe4';
const UNIT = process.env.UNIT || 'cluster-article-1';
const A = fs.readFileSync(`${ROOT}/stardust/migrated/us/en/dbriefs-webcasts/tech-trends-2026-what-cfo-should-know.html`, 'utf8')
  .replace(/<!-- stardust:migrate[\s\S]*?-->\n/, '');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const headEnd = A.indexOf('<script type="application/ld+json">');
const metaEnd = A.indexOf('<link rel="stylesheet" href="../../../assets/shared/canon.css">');
const ms = A.indexOf('<main');
const me = A.indexOf('</main>') + '</main>'.length;

process.argv.slice(2).forEach((slug) => {
  const d = JSON.parse(fs.readFileSync(`${ROOT}/stardust/current/pages/${slug}.json`, 'utf8'));
  const p = new URL(d.url).pathname.replace(/\.html$/, '');
  const c = fs.readFileSync(`${ROOT}/content${p}.html`, 'utf8');
  let main = c.slice(c.indexOf('<main>') + 6, c.indexOf('</main>'));
  main = main.replace(/<div>\s*<div class="metadata">[\s\S]*?<\/div>\s*<\/div>\s*$/, '').trim();
  main = main.replace(/<div class="([a-z0-9-]+)((?: [a-z0-9-]+)*)">/g,
    (m, n, v) => `<div class="${n}${v}" data-module="${n}">`);
  const t = d.title || '';
  const desc = (d.description || '').trim();
  const og = d.og || {};
  const meta = '<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
    + `<title>${esc(t)}</title>\n<meta name="description" content="${esc(desc)}">\n`
    + `<link rel="canonical" href="https://www.deloitte.com${p}">\n`
    + `<meta property="og:description" content="${esc(og.description || desc)}">\n`
    + `<meta property="og:image" content="${esc(og.image || '')}">\n`
    + `<meta property="og:title" content="${esc(og.title || t)}">\n`
    + '<meta property="og:type" content="website">\n';
  const out = `${A.slice(0, headEnd)}${meta}${A.slice(metaEnd, ms)}`
    + `<main class="bodyresponsivegridcontainer ev-page" id="main" role="main">\n${main}\n</main>`
    + A.slice(me);
  const f = `${ROOT}/stardust/.work/rollout/${UNIT}/src/${slug}.html`;
  fs.writeFileSync(f, out);
  console.log(slug, out.length);
});
