// cluster-article-1 (reusable by article-2..4): encode Dbriefs / event detail siblings into
// content/<path>.html with the archetype's ev-* blocks, content read VERBATIM from the hydrated
// capture stardust/current/pages/<slug>.html (+ metadata from <slug>.json).
// Usage: node gen-content.cjs <slug>… [--media-manifest <file>]  (run from the repo root)
// Media: hero renditions, profile photos and resource icons are named here and written to the
// manifest ({file, source}) for da-media-upload.mjs; content authors the content.da.live URL.
const cheerio = require('/app/node_modules/cheerio');
const fs = require('fs');
const path = require('path');

const ROOT = '/workspace/9ca42fe4';
const ORIGIN = 'https://www.deloitte.com';
const DA = 'https://content.da.live/aemcoder/9ca42fe4/media';
const args = process.argv.slice(2);
const mi = args.indexOf('--media-manifest');
const manifestFile = mi >= 0 ? args.splice(mi, 2)[1] : null;
const slugs = args;
const manifest = [];
const MEDIA_DIR = `${ROOT}/stardust/.work/rollout/${process.env.UNIT || 'cluster-article-1'}/media`;
const ledger = fs.readFileSync(`${ROOT}/stardust/deploy/media-ledger.json`, 'utf8');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/ /g, '&nbsp;');
const escAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const norm = (s) => s.replace(/[ \t\r\n\f]+/g, ' ');
const abs = (href) => {
  if (!href) return href;
  if (href.startsWith('//')) return `https:${href}`;
  if (href.startsWith('/')) return ORIGIN + href;
  return href;
};

// whitelist serializer: keeps the authored inline/block structure, drops wrappers + attributes
const KEEP = new Set(['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'br', 'a',
  'strong', 'em', 'b', 'i', 'u', 'sup', 'sub']);
// b / i stay as authored (the archetype's copy kept <b>; DA delivers them as strong / em, and
// delivery-lint's one-cta-per-p only reads strong/em — bold name links are prose, not CTAs)
const MAP = {};
function ser($, nodes) {
  let out = '';
  nodes.forEach((n) => {
    if (n.type === 'text') {
      out += esc(norm(n.data));
      return;
    }
    if (n.type !== 'tag') return;
    const el = $(n);
    let tag = n.tagName.toLowerCase();
    if (['script', 'style', 'noscript', 'svg', 'button', 'img', 'picture'].includes(tag)) return;
    if (tag === 'i' && /icon-/.test(el.attr('class') || '')) return;
    tag = MAP[tag] || tag;
    const inner = ser($, n.children || []);
    if (!KEEP.has(tag)) {
      out += inner;
      return;
    }
    if (tag === 'br') {
      out += '<br>';
      return;
    }
    if (tag === 'a') {
      const href = abs(el.attr('href'));
      if (!href || href.startsWith('javascript:')) {
        out += inner;
        return;
      }
      out += `<a href="${escAttr(href)}">${inner.trim()}</a>`;
      return;
    }
    if (/^(p|h\d|li)$/.test(tag)) {
      // DA drops edge breaks in a list item and nbsp-only paragraphs (checked on delivery), so
      // both are trimmed here; the live blank line they draw stays a residual
      const t = inner.replace(/\s*<br>\s*/g, '<br>').replace(/^(\s|<br>)+|(\s|<br>)+$/g, '');
      if (!t.replace(/&nbsp;/g, '').trim() && tag !== 'li') return;
      out += `\n<${tag}>${t}</${tag}>`;
      return;
    }
    if (/^(strong|em|b|i|u|sup|sub)$/.test(tag) && !inner.trim()) {
      out += inner;
      return;
    }
    if (/^(ul|ol)$/.test(tag)) {
      out += `\n<${tag}>${inner.replace(/>\s+(?=\n<li>|$)/g, '>')}\n</${tag}>`;
      return;
    }
    // DA drops a <br> at the edge of an inline element (`…Inc.<br></b>`): move edge breaks out
    const lead = (inner.match(/^((\s|&nbsp;)*<br>)+/) || [''])[0];
    const trail = (inner.match(/(<br>(\s|&nbsp;)*)+$/) || [''])[0];
    const mid = inner.slice(lead.length, inner.length - trail.length);
    out += mid.trim() ? `${lead}<${tag}>${mid}</${tag}>${trail}` : inner;
  });
  return out;
}
const html = ($, el) => ser($, $(el).toArray().flatMap((e) => e.children || [])).trim();
// loose inline text at the top level of a cell becomes its own paragraph
function blocks(s) {
  const parts = s.split(/\n(?=<(?:p|h\d|ul|ol)>)|(?<=<\/(?:p|h\d|ul|ol)>)\n?/);
  return parts.map((x) => x.trim()).filter(Boolean)
    .map((x) => (/^<(p|h\d|ul|ol)>/.test(x) ? x : `<p>${x}</p>`)).join('\n');
}

function media(scope, file, source) {
  const key = `media/${scope}/${file}`;
  if (!ledger.includes(`"${key}"`) && !manifest.some((m) => m.key === key)) {
    manifest.push({ key, scope, file: `${MEDIA_DIR}/${scope}/${file}`, name: file, source });
  }
  return `${DA}/${scope}/${file.split('/').map(encodeURIComponent).join('/')}`;
}
const img = (src, alt = '') => `<p><img src="${escAttr(src)}" alt="${escAttr(alt)}"></p>`;
const row = (...cells) => `<div>${cells.map((c) => `<div>\n${c}\n</div>`).join('')}</div>`;
const block = (name, rows) => `<div class="${name}">\n${rows.join('\n')}\n</div>`;

function largest(srcset) {
  const c = (srcset || '').split(/,(?=https?:|\/)/).map((s) => s.trim().split(/\s+/))
    .map(([u, w]) => [u, parseInt(w, 10) || 0]).sort((a, b) => b[1] - a[1]);
  return c[0] ? c[0][0] : null;
}

function encode(slug) {
  const meta = JSON.parse(fs.readFileSync(`${ROOT}/stardust/current/pages/${slug}.json`, 'utf8'));
  const $ = cheerio.load(fs.readFileSync(`${ROOT}/stardust/current/pages/${slug}.html`, 'utf8'));
  const url = new URL(meta.url);
  const pagePath = url.pathname.replace(/\.html$/, '');
  const scope = pagePath.split('/')[3]; // dbriefs-webcasts | events
  const grid = $('.bodyresponsivegridcontainer > .aem-Grid').first();
  const top = grid.children();
  const variants = [];

  // sticky bar
  const td = $('.title-date-container').first();
  const sTitle = norm(td.find('.cmp-small-title__text').text()).trim();
  const dSpans = td.find('span').toArray().map((s) => norm($(s).text()).trim()).filter(Boolean);
  const sDate = dSpans.length ? `${dSpans[0]} | ${dSpans.slice(1).join(' ')}`.trim() : '';
  const reg = $('.register-container a[href]').first();
  const cta = (a) => `<p><strong><a href="${escAttr(abs(a.attr('href')))}">${esc(norm(a.text()).trim())}</a></strong></p>`;
  const sticky = block('ev-sticky', [
    row(`<p>${esc(sTitle)}</p>\n<p>${esc(sDate)}</p>`),
    ...(reg.length ? [row(cta(reg))] : []),
  ]);

  // hero renditions (Desktop, Tablet, Mobile) — the image's own dynamic-media name
  const himg = $('.image--hero img').first();
  const set = (himg.attr('srcset') || '').split(/,(?=https?:)/).map((s) => s.trim().split(/\s+/)[0]);
  let heroImgs = ['Desktop', 'Tablet', 'Mobile'].map((r) => {
    const u = set.find((x) => x.includes(`:${r}?`));
    if (!u) return null;
    const name = u.split('/').pop().split(':')[0];
    return img(media(scope, `${name}-${r}.webp`, u), himg.attr('alt') || '');
  }).filter(Boolean);
  if (!heroImgs.length && set.length) {
    // generic smart-crop renditions (`:1920-x-880`, `:480-x-720`, …): the one the browser picks
    // at each slot width (smallest candidate ≥ the width) — desktop 1920, tablet 768, mobile 360
    const cands = (himg.attr('srcset') || '').split(/,(?=https?:)/).map((x) => x.trim().split(/\s+/))
      .map(([u, w]) => [u, parseInt(w, 10) || 0]).sort((a, b) => a[1] - b[1]);
    const pick = (w) => (cands.find(([, cw]) => cw >= w) || cands[cands.length - 1])[0];
    heroImgs = [1920, 768, 360].map(pick).map((u) => {
      const [name, rend] = u.split('/').pop().split('?')[0].split(':');
      return img(media(scope, `${name}-${rend}.webp`, u), himg.attr('alt') || '');
    });
  }
  const hero = block('ev-hero', [row(heroImgs.join('\n'))]);

  // banner
  const bn = $('.event-details-header-banner').first();
  if (/dcom-theme3-8/.test(bn.attr('class') || '')) variants.push('ev-banner teal');
  const bRows = [];
  const badge = norm(bn.find('.cmp-event-details__past-event').text()).trim();
  if (badge) bRows.push(row(`<p>${esc(badge)}</p>`));
  const et = bn.find('.cmp-event-details__event-type').first();
  const kind = norm(et.find('p').first().text()).trim();
  const subs = et.find('span[class*="cmp-event-details__event-type__"]').toArray()
    .filter((s) => !/divider/.test($(s).attr('class')))
    .map((s) => norm($(s).text()).trim()).filter(Boolean);
  bRows.push(row([kind, ...subs].map((t) => `<p>${esc(t)}</p>`).join('\n')));
  const h4 = bn.find('h4').first();
  const day = norm(h4.find('span').first().text()).trim();
  const rest = norm(h4.text()).trim().slice(day.length).trim();
  const timeP = h4.closest('.title-v2, .title').nextAll().find('p').first();
  const time = norm((timeP.length ? timeP : h4.parent().parent().parent().find('p').first()).text()).trim();
  bRows.push(row(`<h4><strong>${esc(day)}</strong> ${esc(rest)}</h4>\n<p>${esc(time)}</p>`));
  const h1 = norm(bn.find('h1').first().text()).trim();
  const bcta = bn.find('a[href]').filter((i, a) => norm($(a).text()).trim()).first();
  bRows.push(row(`<h1>${esc(h1)}</h1>${bcta.length ? `\n${cta(bcta)}` : ''}`));
  const banner = block(variants.includes('ev-banner teal') ? 'ev-banner teal' : 'ev-banner', bRows);

  // learn-more link list (optional; title optional)
  const ll = top.filter('.content-width-900--with-padding').not('.cmp-event-details__link-list--padding-top-bottom')
    .find('.cmp-link-list-v3__horizontal-list').first();
  let learn = '';
  if (ll.length) {
    const t = norm(ll.find('.cmp-link-list-v3__content__title').text()).trim();
    const lis = ll.find('.cmp-link-list-v3__content__list > li').not('.cmp-link-list-v3__dropdown')
      .toArray().map((li) => {
        const a = $(li).find('a[href]').first();
        return `<li><a href="${escAttr(abs(a.attr('href')))}">${esc(norm(a.text()).trim())}</a></li>`;
      });
    learn = block('ev-learn', [row(`${t ? `<h4>${esc(t)}</h4>\n` : ''}<ul>\n${lis.join('\n')}\n</ul>`)]);
  }

  // body: intro text, then the copy container (an aside CTA card when the copy is two columns)
  const b7 = top.filter('.content-width-700--with-padding').first();
  const intro = blocks(html($, b7.find('.aem-Grid').first().children('.text-v2').first().find('.cmp-text').first()));
  const cont = b7.find('.aem-Grid').first().children('.container').first();
  const aside = cont.find('.cta-v3, .cta').first();
  const bodyRows = [];
  if (intro) bodyRows.push(row(intro));
  let bodyName = 'ev-body';
  if (aside.length) {
    const copy = cont.find('.cmp-text').toArray().filter((t) => !$(t).closest('.cta-v3, .cta').length)
      .map((t) => blocks(html($, t))).join('\n');
    bodyRows.push(row(copy));
    const at = norm(aside.find('h1,h2,h3,h4,h5,h6').first().text()).trim();
    const aa = aside.find('a[href]').first();
    bodyRows.push(row(`<h4>${esc(at)}</h4>${aa.length ? `\n${cta(aa)}` : ''}`));
    bodyName = 'ev-body aside';
    variants.push('ev-body aside');
  } else {
    bodyRows.push(row(cont.find('.cmp-text').toArray().map((t) => blocks(html($, t))).join('\n')));
  }
  const body = block(bodyName, bodyRows);

  // resources: speaker text, "Get in touch" profile promos, icon link list
  const rs = top.filter('.cmp-event-details__link-list--padding-top-bottom').first();
  const rRows = [];
  rs.find('.text-v2 .cmp-text').each((i, t) => {
    const s = blocks(html($, t));
    if (s) rRows.push(row(s));
  });
  const promos = rs.find('.cmp-profile-promo');
  if (promos.length) {
    const t = norm(rs.find('.promocontainerv2 .cmp-title__text').first().text()).trim();
    if (t) rRows.push(row(`<h3>${esc(t)}</h3>`));
    promos.each((i, p) => {
      const pi = $(p).find('.cmp-profile-promo__image img').first();
      const src = largest(pi.attr('srcset')) || pi.attr('data-src');
      const name = $(p).find('.cmp-profile-promo__name a').first();
      const nm = norm(name.text()).trim();
      const file = `${(src.split('/').pop().split('?')[0]).replace(/[^a-z0-9-]/gi, '-')}.webp`;
      const loc = norm($(p).find('.cmp-profile-promo__title').text()).trim();
      const bio = norm($(p).find('.cmp-profile-promo__bio').text()).trim();
      rRows.push(row(img(media('people', file, src.replace(/wid=\d+/, 'wid=200')), pi.attr('alt') || nm),
        `<h4><a href="${escAttr(abs(name.attr('href')))}">${esc(nm)}</a></h4>\n<p>${esc(loc)}</p>\n<p>${esc(bio)}</p>`));
    });
  }
  rs.find('.linklist-v3 .cmp-link-list-v3__content__list > li').not('.cmp-link-list-v3__dropdown')
    .each((i, li) => {
      const a = $(li).find('a[href]').first();
      const im = $(li).find('img').first();
      const label = norm($(li).find('.cmp-link-list-v3__content__list-item-label').text()).trim();
      const file = decodeURIComponent((im.attr('src') || '').split('/').pop());
      const icon = im.length ? img(media(scope === 'events' ? 'dbriefs-webcasts' : scope, file, abs(im.attr('src')))) : '';
      const lab = a.length ? `<p><a href="${escAttr(abs(a.attr('href')))}">${esc(label)}</a></p>` : `<p>${esc(label)}</p>`;
      rRows.push(row(icon, lab));
    });
  const rClass = ['ev-resources'];
  // no empty accordion in the region → no accordion spacer (`flush`)
  if (!rs.find('.accordionv3').length && !rs.find('.text-v2 .cmp-text').text().trim()) {
    rClass.push('flush');
  }
  // an empty grey theme2-13 CTA band right before the region → `banded`
  const before = rs.prevAll().filter((i, e) => !/cmp-layout-container--hide/.test($(e).attr('class') || '')).first();
  if (/dcom-theme2-13/.test(before.attr('class') || '') && !norm(before.text()).trim()) rClass.push('banded');
  if (rClass.length > 1) variants.push(rClass.join(' '));
  const resources = block(rClass.join(' '), rRows);

  // related band: an authored title (live "Our thinking"); the card ships empty
  const rel = top.filter('.dcom-theme2-11').last();
  const relTitle = norm(rel.find('.title-v2 .cmp-title__text').first().text()).trim();
  const related = block('ev-related', [row(relTitle ? `<h3>${esc(relTitle)}</h3>` : '')]);

  const og = meta.og || {};
  const md = [['Title', meta.title], ['Description', meta.description], ['og:title', og.title],
    ['Image', og.image]].filter(([, v]) => v)
    .map(([k, v]) => `<div><div><p>${k}</p></div><div><p>${esc(v.trim())}</p></div></div>`);

  const out = `<body>
<header></header>
<main>
<div>
<div class="ev-inpage">
<div><div><p>Jump to:</p></div></div>
</div>
${sticky}
${hero}
${banner}
</div>
<div>
${[learn, body, resources, related].filter(Boolean).join('\n')}
</div>
<div>
<div class="metadata">
${md.join('\n')}
</div>
</div>
</main>
<footer></footer>
</body>
`;
  const file = `${process.env.OUT || `${ROOT}/content`}${pagePath}.html`;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, out);
  console.log(`${slug} -> content${pagePath}.html ${out.length}b variants=[${variants.join(', ')}]`
    + ` learn=${!!learn} profiles=${promos.length} resources=${rRows.length}`);
}

slugs.forEach(encode);
if (manifestFile) {
  // one manifest per DA media scope (da-media-upload takes one --scope per run)
  [...new Set(manifest.map((m) => m.scope))].forEach((sc) => {
    const list = manifest.filter((m) => m.scope === sc)
      .map(({ file, name, source }) => ({ file, name, source }));
    list.forEach((m) => fs.mkdirSync(path.dirname(m.file), { recursive: true }));
    fs.writeFileSync(manifestFile.replace(/\.json$/, `-${sc}.json`), JSON.stringify(list, null, 2));
    console.log(`media manifest ${sc}: ${list.length} new file(s)`);
  });
}
