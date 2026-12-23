// role-count check: hydrated capture body grid vs encoded content main (headings, links, imgs)
const cheerio = require('/app/node_modules/cheerio');
const fs = require('fs');
const R = '/workspace/9ca42fe4';
const n = (s) => s.replace(/\s+/g, ' ').trim();
process.argv.slice(2).forEach((slug) => {
  const d = JSON.parse(fs.readFileSync(`${R}/stardust/current/pages/${slug}.json`, 'utf8'));
  const p = new URL(d.url).pathname.replace(/\.html$/, '');
  const $ = cheerio.load(fs.readFileSync(`${R}/stardust/current/pages/${slug}.html`, 'utf8'));
  const g = $('.bodyresponsivegridcontainer').first();
  g.find('script, style, .in-page-navigation, .share-container, .cmp-share-bar, [hidden], .cmp-link-list-v3__dropdown').remove();
  const c = cheerio.load(fs.readFileSync(`${R}/content${p}.html`, 'utf8'));
  c('.metadata, .ev-inpage').remove();
  const hs = (x, r) => x(r).find('h1,h2,h3,h4,h5,h6').toArray().map((h) => n(x(h).text())).filter(Boolean);
  const as = (x, r) => x(r).find('a[href]').toArray().filter((a) => n(x(a).text()) && !/^javascript|^#$/.test(x(a).attr('href'))).map((a) => n(x(a).text()));
  const src = { h: hs($, g), a: as($, g), img: g.find('img').length };
  const dst = { h: hs(c, 'main'), a: as(c, 'main'), img: c('main img').length };
  const miss = (A, B) => A.filter((x) => !B.includes(x));
  console.log(slug.slice(0, 50), `h ${src.h.length}/${dst.h.length} a ${src.a.length}/${dst.a.length} img ${src.img}/${dst.img}`,
    'missingH', JSON.stringify(miss(src.h, dst.h)), 'missingA', JSON.stringify([...new Set(miss(src.a, dst.a))]));
});
