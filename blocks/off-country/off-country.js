/**
 * off-country — one country of the office locator: title + location count, language / about /
 * contact links, social links, lead line, then groups of office cards (3 / 2 / 1 per row).
 * The region variant (africa, asia, europe, northamerica, oceania, southamerica, …) is what the
 * off-filter tabs filter on.
 * Contract: design/components/off-country.json
 *
 * Authoring rows (classified by content; cells may be omitted):
 *   - title row: h3 "Country" with the count in <em> ("| 3 Locations")
 *   - links row: cell 1 a list (languages joined by "|", "About …", "Contact …"),
 *                cell 2 a list of social links (link text = accessible name, shown as icon)
 *   - lead row: a paragraph alone ("Offices in …")
 *   - group rows (one per office group): optional h3 city subtitle, then per office:
 *     h5 (office link), address paragraph(s), "Phone:" paragraph (tel: link),
 *     a paragraph of links ("View map", "Office details")
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

const SOCIAL = [
  ['facebook', /facebook/i],
  ['twitter', /twitter|via x$|x\.com/i],
  ['linkedin', /linkedin/i],
  ['youtube', /youtube/i],
  ['instagram', /instagram/i],
];

function wrapText(a) {
  if (a.querySelector(':scope > span')) return;
  const span = document.createElement('span');
  span.append(...a.childNodes);
  a.append(span);
}

function decorateLinks(ul) {
  [...ul.children].forEach((li) => {
    const links = [...li.querySelectorAll('a')];
    const first = links[0] ? links[0].textContent.trim() : '';
    if (/^about\b/i.test(first)) links[0].classList.add('off-country-about');
    else if (/^contact\b/i.test(first)) links[0].classList.add('off-country-contact');
    else li.classList.add('off-country-langs');
    links.forEach(wrapText);
    // bare "|" separators between language links
    [...li.childNodes].filter((n) => n.nodeType === Node.TEXT_NODE && n.textContent.includes('|'))
      .forEach((n) => {
        const sep = document.createElement('span');
        sep.className = 'off-country-sep';
        n.before(sep);
        sep.append(n);
      });
  });
}

function decorateSocial(ul) {
  ul.querySelectorAll('a').forEach((a) => {
    const name = a.textContent.trim();
    const hit = SOCIAL.find(([, re]) => re.test(name) || re.test(a.href));
    if (hit) a.classList.add(`icon-${hit[0]}`);
    a.setAttribute('aria-label', name);
    a.target = '_blank';
    a.rel = 'noopener';
    a.removeAttribute('title');
    const span = document.createElement('span');
    span.className = 'sr-only';
    span.append(...a.childNodes);
    a.append(span);
  });
}

function buildOffice(els) {
  const art = document.createElement('article');
  art.className = 'off-country-office';
  const [heading, ...rest] = els;
  art.append(div('off-country-name', heading));
  heading.querySelectorAll('a').forEach(wrapText);
  const isLinks = (p) => {
    const links = p.querySelectorAll('a');
    if (!links.length || p.querySelector('a[href^="tel:"]')) return false;
    const linkText = [...links].map((a) => a.textContent).join('');
    return p.textContent.replace(/\s/g, '') === linkText.replace(/\s/g, '');
  };
  const links = rest.filter((e) => e.tagName === 'P' && isLinks(e)).pop();
  const phones = rest.filter((e) => e !== links && e.querySelector('a[href^="tel:"]'));
  const address = rest.filter((e) => e !== links && !phones.includes(e));
  const body = div('off-country-body', div('off-country-address', ...address));
  if (phones.length) body.append(div('off-country-phone', ...phones));
  art.append(body);
  if (links) {
    links.querySelectorAll('a').forEach((a) => {
      const map = /maps|goo\.gl/i.test(a.getAttribute('href') || '');
      wrapText(a);
      const i = document.createElement('i');
      i.className = map ? 'icon-map-pointer' : 'icon-office';
      i.setAttribute('aria-hidden', 'true');
      a.prepend(i);
      a.removeAttribute('title');
    });
    art.append(div('off-country-links', links));
  }
  return art;
}

function buildGroup(cell) {
  const frag = [];
  const els = [...cell.children];
  let i = 0;
  const subtitle = div('off-country-subtitle');
  while (i < els.length && !els[i].matches('h5, h6, h4')) {
    subtitle.append(els[i]);
    i += 1;
  }
  if (!subtitle.children.length) subtitle.setAttribute('aria-hidden', 'true');
  frag.push(subtitle);
  const grid = div('off-country-offices');
  let current = null;
  for (; i < els.length; i += 1) {
    if (els[i].matches('h4, h5, h6')) {
      if (current) grid.append(buildOffice(current));
      current = [els[i]];
    } else if (current) current.push(els[i]);
  }
  if (current) grid.append(buildOffice(current));
  frag.push(grid);
  return frag;
}

// a single-paragraph cell is delivered unwrapped (bare text in the cell div)
const contentOf = (cell) => (cell.children.length ? [...cell.children] : [...cell.childNodes]);

export default function decorate(block) {
  if (block.querySelector('.off-country-head')) return;
  const head = div('off-country-head');
  const info = div('off-country-info');
  const groups = [];
  let titled = false;

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const kids = cells.flatMap(contentOf);
    if (row.querySelector('h4, h5, h6')) {
      cells.forEach((c) => groups.push(...buildGroup(c)));
      return;
    }
    if (!titled && row.querySelector('h1, h2, h3')) {
      titled = true;
      head.append(div('off-country-title', ...kids));
      return;
    }
    const isList = (e) => e.nodeType === Node.ELEMENT_NODE && e.matches('ul, ol');
    const lists = kids.filter(isList);
    if (lists.length) {
      const isSocial = (ul) => [...ul.querySelectorAll('a')]
        .every((a) => SOCIAL.some(([, re]) => re.test(a.href)));
      const social = lists.filter(isSocial);
      const plain = lists.filter((ul) => !social.includes(ul));
      if (plain.length) {
        plain.forEach(decorateLinks);
        info.append(div('off-country-links-list', ...plain));
      }
      if (social.length) {
        social.forEach(decorateSocial);
        info.append(div('off-country-social', ...social));
      }
      kids.filter((e) => !isList(e)).forEach((e) => info.append(e));
      return;
    }
    if (row.querySelector('h1, h2, h3')) {
      // a group without offices (subtitle only)
      cells.forEach((c) => groups.push(...buildGroup(c)));
      return;
    }
    head.append(div('off-country-lead', ...kids));
  });

  const lead = head.querySelector('.off-country-lead');
  if (info.children.length) {
    if (lead) lead.before(info);
    else head.append(info);
  }
  block.replaceChildren(head, ...groups);
}
