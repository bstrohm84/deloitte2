// chview.mjs <chrome.json> header|footer — atoms + icons compact
import fs from 'node:fs';
const [f, reg] = process.argv.slice(2);
const r = JSON.parse(fs.readFileSync(f, 'utf8')).regions[reg];
console.log(`${reg} ${r.sel} rect ${JSON.stringify(r.rect)} bg ${r.backgroundColor}`);
for (const a of r.atoms) { const s = a.style || {}; const q = a.rect; const b = a.box || {};
  console.log(`${a.text.slice(0, 40).padEnd(40)} ${a.tag}/${a.boxTag} ${q.x},${q.y} ${q.w}x${q.h} box ${b.x},${b.y} ${b.w}x${b.h} | ${s.fontSize}/${s.lineHeight} ${s.fontWeight} ${s.color} bg ${s.backgroundColor} pad ${s.paddingTop} ${s.paddingRight} ${s.paddingBottom} ${s.paddingLeft} ${s.textDecorationLine} ${a.channel}${a.href ? ' → ' + a.href.slice(0, 50) : ''}`); }
for (const i of r.icons || []) console.log('ICON', JSON.stringify(i).slice(0, 300));
