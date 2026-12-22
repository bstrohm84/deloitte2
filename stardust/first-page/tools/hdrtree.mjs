import * as cheerio from 'cheerio';
import fs from 'node:fs';
const [file, sel, idx, max] = process.argv.slice(2);
const $ = cheerio.load(fs.readFileSync(file, 'utf8'));
const t = (s) => s.replace(/\s+/g, ' ').trim();
const root = $(sel).eq(+idx || 0);
const walk = (el, d) => {
  $(el).children().each((_, c) => {
    const cls = ($(c).attr('class') || '').split(/\s+/).filter(Boolean).filter((x) => !/aem-|GridColumn|no-padding/.test(x)).slice(0, 2).join('.');
    const own = c.tagName === 'a' ? `"${t($(c).text())}" → ${($(c).attr('href') || '').slice(0, 60)}` : (/^h\d|p|span|button$/.test(c.tagName) ? `"${t($(c).text()).slice(0, 50)}"` : '');
    if (c.tagName !== 'i') console.log('  '.repeat(d) + c.tagName + (cls ? '.' + cls : '') + (own ? ' ' + own : ''));
    if (c.tagName !== 'a') walk(c, d + 1);
  });
};
walk(root, 0);
