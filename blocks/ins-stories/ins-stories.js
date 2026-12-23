/**
 * ins-stories — Deloitte Insights lead stories: linked story cards (image, title, description,
 * content-type label) in three layouts (insights template, global homepage lead section).
 * Contract: design/components/ins-stories.json
 *
 * Authoring: one row per story — an image cell, then a cell with the linked heading, the
 * description paragraph(s) and, optionally, a wholly bold paragraph = the content-type label
 * ("Article • 6-min read"). Cells are read by content, never by position; the story's first
 * link becomes the card link. Two images in a story = art direction: the first shows below
 * 769px, the second from 769px (the source's per-breakpoint renditions).
 * Variants: feature (text left, image right), pair (two up, image on top), strip (a row of
 * small cards that scrolls sideways; a code-made "next" control scrolls it, not authored).
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

function isExternal(href) {
  try {
    const url = new URL(href, window.location.href);
    if (url.hostname === window.location.hostname) return false;
    return !/(^|\.)deloitte\.com$/.test(url.hostname);
  } catch {
    return false;
  }
}

function isTypeLabel(el) {
  const strong = el.matches('p') && el.children.length === 1 && el.querySelector(':scope > strong');
  return !!strong && strong.textContent.trim() === el.textContent.trim() && !!el.textContent.trim();
}

function buildStory(row) {
  const els = [...row.querySelectorAll(':scope > div > *')];
  const media = div('ins-stories-media');
  const title = div('ins-stories-title');
  const desc = div('ins-stories-desc');
  const type = div('ins-stories-type');
  els.forEach((el) => {
    if (el.matches('picture') || (el.matches('p') && el.querySelector('picture, img')
      && !el.textContent.trim())) {
      media.append(el);
    } else if (!title.children.length && el.matches('h1, h2, h3, h4, h5, h6')) {
      title.append(el);
    } else if (isTypeLabel(el)) {
      type.append(el);
    } else {
      desc.append(el);
    }
  });

  const link = title.querySelector('a[href]') || desc.querySelector('a[href]')
    || media.querySelector('a[href]');
  const card = document.createElement('a');
  card.className = 'ins-stories-link';
  if (link) {
    card.href = link.getAttribute('href');
    if (link.target === '_blank' || isExternal(card.href)) {
      card.target = '_blank';
      card.rel = 'noopener';
    }
    link.replaceWith(...link.childNodes);
  }
  const body = div('ins-stories-body');
  if (title.children.length) body.append(title);
  if (desc.children.length) body.append(desc);
  if (type.children.length) body.append(type);
  card.append(body);
  const arts = [...media.querySelectorAll('picture')];
  if (arts.length > 1) {
    // art direction: first image below 769px, second from 769px
    const holders = new Set(arts.map((pic) => pic.parentElement).filter((h) => h !== media));
    arts.slice(0, 2).forEach((pic, i) => {
      media.append(div(i ? 'ins-stories-art-wide' : 'ins-stories-art-narrow', pic));
    });
    holders.forEach((h) => {
      if (!h.children.length && !h.textContent.trim()) h.remove();
    });
  }
  if (media.children.length) {
    card.append(media);
    card.classList.add('has-media');
  }
  return div('ins-stories-item', card);
}

function addNext(block, list) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'ins-stories-next';
  btn.setAttribute('aria-label', 'next');
  btn.addEventListener('click', () => {
    const item = list.querySelector('.ins-stories-item');
    list.scrollBy({ left: item ? item.offsetWidth + 16 : 200, behavior: 'smooth' });
  });
  block.append(btn);
}

export default function decorate(block) {
  if (block.querySelector('.ins-stories-list')) return;
  const items = [...block.children].map((row) => buildStory(row));
  const list = div('ins-stories-list', ...items);
  block.replaceChildren(list);
  if (block.classList.contains('strip')) addNext(block, list);
}
