import * as cheerio from 'cheerio';
import fs from 'node:fs';
const $ = cheerio.load(fs.readFileSync(process.argv[2], 'utf8'));
const h = $('header#header');
// top-level structure: print element tree to depth N with class and counts of links
const walk = (el, d, max) => {
  if (d > max) return;
  $(el).children().each((_, c) => {
    const cls = ($(c).attr('class') || '').split(/\s+/).filter((x) => x.startsWith('cmp-') || /nav|menu|selector|search|login/.test(x)).slice(0, 3).join('.');
    const n = $(c).find('a').length;
    if (n || d < 3) console.log('  '.repeat(d) + c.tagName + (cls ? '.' + cls : '') + ` [a:${n}]`);
    walk(c, d + 1, max);
  });
};
walk(h, 0, +process.argv[3] || 6);
