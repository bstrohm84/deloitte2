/* eslint-disable */
/* global WebImporter */

/**
 * Deloitte Insights "Top 10" ranked-list page (ranked-list template).
 *
 * beforeTransform (early; attribute changes and data-excat-drop marks only,
 * so the catalog selectors still match the unchanged page):
 *   - The ranked cards are rendered by the page's own script from a CSV data
 *     file (title, popupDesc, readArticleLink per rank); the article link and
 *     summary only appear in a click popup. The CSV URL is read from the
 *     page's top-10 common script, both fetched synchronously (same origin),
 *     and each .article-box gets data-excat-href / data-excat-desc for the
 *     cards-teaser parser. On any failure the cards import without links.
 *   - Page-widget chrome inside the HTML fragment is marked for removal
 *     (deloitte-drop-hidden.js removes it after block discovery): loader,
 *     fragment nav bar, newsletter overlay form, sticky table of contents,
 *     editor animation line, decorative parallax band, sort control, popup.
 * afterTransform: removes the Google reCAPTCHA challenge frame the newsletter
 * form injects (it becomes a link on import) and the page's broken og:image
 * meta (".../is/image/null..."), so no broken Image metadata is written.
 */

const DROP = [
  '#diclWrapper #loader-overlay',
  '#diclWrapper #dicl-nav',
  '#diclWrapper #newsletter',
  '#diclWrapper #dicl-sticky-menu',
  '#diclWrapper #editor',
  '#diclWrapper #topParallax',
  '#diclWrapper #dicl-leader-container',
  '#diclWrapper #top-articles .sort',
  '#diclWrapper .popup',
  '#diclWrapper .popup-backdrop',
];

function syncGet(url) {
  try {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', url, false);
    xhr.send(null);
    return xhr.status >= 200 && xhr.status < 300 ? xhr.responseText : '';
  } catch (e) {
    return '';
  }
}

// RFC 4180 CSV (quoted fields with commas, quotes and line breaks).
function parseCsv(textIn) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  const s = textIn.replace(/^\uFEFF/, '');
  for (let i = 0; i < s.length; i += 1) {
    const c = s[i];
    if (quoted) {
      if (c === '"' && s[i + 1] === '"') { field += '"'; i += 1; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && s[i + 1] === '\n') i += 1;
      row.push(field); field = '';
      if (row.some((f) => f !== '')) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some((f) => f !== '')) rows.push(row);
  if (!rows.length) return [];
  const head = rows.shift().map((h) => h.trim());
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, (r[i] || '').trim()])));
}

function csvUrl(document) {
  const inPage = (document.documentElement.innerHTML.match(/https?:\/\/[^"'\s)]+top-10[^"'\s)]*\.csv/) || [])[0];
  if (inPage) return inPage;
  const scripts = [...document.querySelectorAll('script[src*="/top-10/js/"]')].map((s) => s.src);
  for (let i = 0; i < scripts.length; i += 1) {
    const js = syncGet(scripts[i]);
    const m = js.match(/https?:\/\/[^"'\s)]+\.csv/);
    if (m) return m[0];
  }
  return '';
}

function attachCardData(document) {
  const boxes = [...document.querySelectorAll('#top-articles .article-box[data-key]')];
  if (!boxes.length || typeof XMLHttpRequest === 'undefined') return;
  const url = csvUrl(document);
  if (!url) return;
  const data = parseCsv(syncGet(url));
  boxes.forEach((box) => {
    const entry = data.find((d) => String(d.key) === box.getAttribute('data-key'));
    if (!entry) return;
    const href = entry.readArticleLink || '';
    if (href && !/^javascript:/i.test(href)) box.setAttribute('data-excat-href', href);
    if (entry.popupDesc) box.setAttribute('data-excat-desc', entry.popupDesc.replace(/<[^>]+>/g, '').trim());
  });
}

function afterTransform(document) {
  document.querySelectorAll('iframe[src*="google.com/recaptcha"], a[href*="google.com/recaptcha"]').forEach((el) => {
    const p = el.parentElement;
    el.remove();
    if (p && p.tagName === 'P' && !p.textContent.trim() && !p.children.length) p.remove();
  });
  document.querySelectorAll('meta[content*="/is/image/null"]').forEach((m) => m.remove());
}

export default function transform(hookName, element, payload) {
  const document = (element && element.ownerDocument) || (payload && payload.document);
  if (!document) return;
  if (hookName === 'afterTransform') {
    if (payload && payload.template && payload.template.name === 'ranked-list') afterTransform(document);
    return;
  }
  if (hookName !== 'beforeTransform' || !document.querySelector('#diclWrapper')) return;
  attachCardData(document);
  DROP.forEach((selector) => {
    try {
      document.querySelectorAll(selector).forEach((el) => el.setAttribute('data-excat-drop', ''));
    } catch (e) { /* invalid selector */ }
  });
}
