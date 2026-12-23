/**
 * svc-feed — listing feed snapshot (live df-filter-page: events / blog-post feeds): an optional
 * title, the filter tab bar, then a grey band of cards and an optional "Show more" control.
 * The live feed is client-rendered; its settled cards are authored here (dynamic-features
 * "Hub card grids": authored, not index-fed). Contract: design/components/svc-feed.json
 *
 * Authoring rows, classified by content (any may be omitted, order kept):
 *   - a row holding only a heading = the feed title (above the tab bar)
 *   - a row holding only a list without a heading = the tab bar; one item per tab, the count
 *     in bold ("All <strong>2</strong>"); an item without a count is the "More filters" control
 *   - a row with a heading and a picture = a card. Event card: the picture cell may carry the
 *     date badge paragraphs (day, then month); the text cell holds the linked heading, a bold
 *     type paragraph ("Virtual: Webinar"), a list of date parts, the description and one link
 *     paragraph per action. Story card (no date badge, no date list): linked heading,
 *     description, bold type paragraph, read-time paragraph — the whole card is the link.
 *   - a row holding only a paragraph after the cards = the "Show more" control
 * The block reads `svc-feed-events` when any card is an event, else `svc-feed-stories`.
 * @ew-exempt derived — the narrow-screen dropdown button label is a presentational copy of
 *   the active tab (live filter-bar dropdown)
 */
const VISIBLE = 8;

function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

function cellEls(row) {
  const els = [];
  row.querySelectorAll(':scope > div').forEach((cell) => els.push(...cell.children));
  return els;
}

const isPic = (e) => e.matches('picture, img') || !!e.querySelector('picture, img');
const isHeading = (e) => e.matches('h1, h2, h3, h4, h5, h6');
const isBold = (e) => e.matches('p') && !e.querySelector('a')
  && e.textContent.trim() !== ''
  && [...e.querySelectorAll('strong, b')].map((b) => b.textContent).join('').trim()
    === e.textContent.trim();

function buildTabs(list) {
  list.classList.add('svc-feed-tabs');
  const tabs = [...list.children];
  tabs.forEach((li, i) => {
    // the live tabs are anchors; the authored label and count move into one
    const a = li.querySelector(':scope > a') || document.createElement('a');
    if (!a.parentElement) {
      a.href = '#';
      a.append(...li.childNodes);
      li.append(a);
    }
    a.addEventListener('click', (ev) => {
      ev.preventDefault();
      if (li.classList.contains('svc-feed-tab-more')) return;
      tabs.forEach((t) => t.classList.toggle('is-active', t === li));
    });
    const count = li.querySelector('strong, b');
    if (count) {
      li.classList.add('svc-feed-tab');
      count.classList.add('svc-feed-count');
      if (i === 0) li.classList.add('is-active');
    } else {
      li.classList.add('svc-feed-tab', 'svc-feed-tab-more');
    }
  });
  // below 1024px the live bar collapses the tabs into a dropdown button showing the active tab
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'svc-feed-toggle';
  toggle.setAttribute('aria-expanded', 'false');
  const active = list.querySelector('.is-active a');
  if (active) {
    const copy = active.cloneNode(true);
    toggle.append(...copy.childNodes);
  }
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    list.classList.toggle('is-open', open);
  });
  return div('svc-feed-bar', div('svc-feed-bar-inner', toggle, list));
}

function buildEvent(row) {
  const cells = [...row.querySelectorAll(':scope > div')];
  const mediaCell = cells.find((c) => c.querySelector('picture, img'));
  const media = div('svc-feed-media');
  const badge = div('svc-feed-date');
  if (mediaCell) {
    [...mediaCell.children].forEach((el) => {
      if (isPic(el)) media.append(el);
      else badge.append(div(badge.children.length ? 'svc-feed-month' : 'svc-feed-day', el));
    });
  }
  if (badge.children.length) media.append(badge);
  const top = div('svc-feed-top');
  const links = div('svc-feed-links');
  cells.filter((c) => c !== mediaCell).forEach((cell) => {
    [...cell.children].forEach((el) => {
      if (isHeading(el)) top.append(div('svc-feed-title', el));
      else if (el.matches('ul, ol')) top.append(div('svc-feed-dates', el));
      else if (isBold(el)) top.append(div('svc-feed-type', el));
      else if (el.querySelector('a')) {
        const a = el.querySelector('a');
        if (/^https?:/.test(a.getAttribute('href') || '')
          && new URL(a.href).hostname !== window.location.hostname
          && !/(^|\.)deloitte\.com$/.test(new URL(a.href).hostname)) {
          a.target = '_blank';
          a.rel = 'noopener';
          a.classList.add('svc-feed-external');
        }
        links.append(el);
      } else if (el.textContent.trim()) top.append(div('svc-feed-desc', el));
    });
  });
  const bottom = div('svc-feed-bottom');
  if (links.children.length) bottom.append(links);
  if (media.children.length) bottom.append(media);
  const li = document.createElement('li');
  li.className = 'svc-feed-card svc-feed-event';
  li.append(top, bottom);
  return li;
}

function buildStory(row) {
  const els = cellEls(row);
  const heading = els.find(isHeading);
  const link = heading && heading.querySelector('a[href]');
  const a = document.createElement('a');
  a.className = 'svc-feed-link';
  if (link) {
    a.href = link.getAttribute('href');
    link.replaceWith(...link.childNodes);
  }
  if (heading) a.setAttribute('aria-label', heading.textContent.trim());
  const top = div('svc-feed-top');
  const meta = div('svc-feed-meta');
  const media = div('svc-feed-media');
  els.forEach((el) => {
    if (el === heading) top.append(div('svc-feed-title', el));
    else if (isPic(el)) media.append(el);
    else if (isBold(el)) meta.append(div('svc-feed-type', el));
    else if (meta.children.length) {
      const divider = document.createElement('span');
      divider.className = 'svc-feed-divider';
      meta.append(divider, div('svc-feed-info', el));
    } else if (el.textContent.trim()) top.append(div('svc-feed-desc', el));
  });
  const bottom = div('svc-feed-bottom');
  if (meta.children.length) bottom.append(meta);
  if (media.children.length) bottom.append(media);
  a.append(top, bottom);
  const li = document.createElement('li');
  li.className = 'svc-feed-card svc-feed-story';
  li.append(a);
  return li;
}

function isEventRow(row) {
  const els = cellEls(row);
  const mediaCell = [...row.querySelectorAll(':scope > div')]
    .find((c) => c.querySelector('picture, img'));
  const badge = mediaCell && [...mediaCell.children].some((e) => !isPic(e) && e.textContent.trim());
  return !!badge || els.some((e) => e.matches('ul, ol'));
}

export default function decorate(block) {
  if (block.querySelector('.svc-feed-band')) return;
  const head = div('svc-feed-head');
  let bar = null;
  const grid = document.createElement('ul');
  grid.className = 'svc-feed-grid';
  grid.setAttribute('role', 'list');
  const more = div('svc-feed-more');
  let events = false;

  [...block.children].forEach((row) => {
    const els = cellEls(row);
    const heading = els.find(isHeading);
    const pic = els.some(isPic);
    if (heading && pic) {
      const ev = isEventRow(row);
      events = events || ev;
      grid.append(ev ? buildEvent(row) : buildStory(row));
    } else if (heading) {
      els.forEach((el) => head.append(el));
    } else if (!bar && els.some((e) => e.matches('ul, ol'))) {
      els.forEach((el) => {
        if (el.matches('ul, ol')) bar = buildTabs(el);
        else head.append(el);
      });
    } else {
      els.forEach((el) => more.append(el));
    }
  });

  block.classList.add(events ? 'svc-feed-events' : 'svc-feed-stories');
  const band = div('svc-feed-band', div('svc-feed-inner', grid));
  const cards = [...grid.children];
  if (more.children.length) {
    more.setAttribute('role', 'button');
    more.tabIndex = 0;
    cards.slice(VISIBLE).forEach((c) => { c.hidden = true; });
    const reveal = () => {
      cards.forEach((c) => { c.hidden = false; });
      more.hidden = true;
    };
    more.addEventListener('click', reveal);
    more.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        reveal();
      }
    });
    band.firstElementChild.append(more);
  }
  const parts = [];
  if (head.children.length) parts.push(head);
  if (bar) parts.push(bar);
  parts.push(band);
  block.replaceChildren(...parts);
}
