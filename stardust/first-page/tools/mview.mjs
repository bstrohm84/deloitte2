// mview.mjs <measure.json> [selector-regex] — compact view: rect + non-trivial props
import fs from 'node:fs';
const [f, re] = process.argv.slice(2);
const j = JSON.parse(fs.readFileSync(f, 'utf8'));
const skip = { position: 'static', boxSizing: 'content-box', maxWidth: 'none', margin: '0px', padding: '0px', gap: 'normal', backgroundColor: 'rgba(0, 0, 0, 0)', backgroundImage: 'none', letterSpacing: 'normal', textTransform: 'none', borderRadius: '0px', boxShadow: 'none', opacity: '1', objectFit: 'fill', textAlign: 'start' };
const short = (v) => String(v).replace(/"Open Sans", Aptos, Helvetica, sans-serif/, 'OS').replace(/url\("([^"]{0,60})[^)]*\)/g, 'url($1…)');
for (const [url, page] of Object.entries(j.pages)) {
  const walk = (o, path = []) => {
    if (o && typeof o === 'object' && 'rect' in o) { // a match
      const key = path.join(' ');
      if (re && !new RegExp(re).test(key)) return;
      const r = o.rect || {}; const s = o.style || o.computed || o.props || {};
      const props = Object.entries(s).filter(([k, v]) => skip[k] !== v && !(k === 'border' && /^0px none/.test(v))).map(([k, v]) => `${k}:${short(v)}`).join('; ');
      console.log(`${key} | ${r.x},${r.y} ${r.w}x${r.h} ${o.visible === false ? 'HID' : ''}| ${props}`);
      return;
    }
    if (Array.isArray(o)) o.forEach((x, i) => walk(x, [...path, `#${i}`]));
    else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) walk(v, [...path, k]);
  };
  walk(page);
}
