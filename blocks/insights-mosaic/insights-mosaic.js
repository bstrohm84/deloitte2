import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * insights-mosaic — Insights home mosaic: a main column of story tiles and a side rail of
 * text panels (Featured, Trending insights, Trending topics, ...).
 * Rows with a picture are stories (picture | heading link, dek, meta line). The first two
 * stories render wide (text beside image), the next two as a half-width pair, the rest as
 * a horizontally scrolling strip. Rows without a picture are rail panels, kept in order.
 */

function optimizePictures(block) {
  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '900' }]));
  });
}

function div(className) {
  const d = document.createElement('div');
  d.className = className;
  return d;
}

function buildStory(row, kind) {
  const story = div(`insights-mosaic-story insights-mosaic-story-${kind}`);
  const media = div('insights-mosaic-story-image');
  const body = div('insights-mosaic-story-body');
  const picture = row.querySelector('picture');
  const pictureCell = picture && [...row.children].find((c) => c.contains(picture));
  media.append(picture);
  [...row.children].forEach((cell) => {
    if (cell !== pictureCell) body.append(...cell.childNodes);
    else body.append(...[...cell.childNodes].filter((n) => n.textContent.trim()));
  });
  const paras = [...body.querySelectorAll(':scope > p')];
  const last = paras[paras.length - 1];
  if (last && paras.length > 1 && !last.querySelector('a')) last.classList.add('insights-mosaic-meta');
  const link = body.querySelector('h1 a, h2 a, h3 a, h4 a, h5 a, h6 a') || body.querySelector('a[href]');
  if (link) {
    const imgLink = document.createElement('a');
    imgLink.href = link.href;
    imgLink.tabIndex = -1;
    imgLink.setAttribute('aria-hidden', 'true');
    imgLink.append(...media.childNodes);
    media.append(imgLink);
  }
  story.append(media, body);
  return story;
}

function stripButton(dir, label) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `insights-mosaic-strip-${dir}`;
  btn.setAttribute('aria-label', label);
  return btn;
}

/**
 * Small stories scroll sideways one card per click (source: slick, 1 slide per step,
 * bookends). Previous is unavailable at the start and Next at the end; touch/trackpad
 * scrolling keeps working and keeps the controls in sync.
 */
function buildStrip(stories) {
  const strip = div('insights-mosaic-strip');
  const track = div('insights-mosaic-strip-track');
  track.append(...stories);
  strip.append(track);
  if (stories.length < 2) return strip;

  const prev = stripButton('prev', 'Show previous stories');
  const next = stripButton('next', 'Show more stories');
  const maxScroll = () => Math.max(0, track.scrollWidth - track.clientWidth);
  const step = () => (stories[1].offsetLeft - stories[0].offsetLeft) || stories[0].offsetWidth || 1;

  const setDisabled = (btn, other, disabled) => {
    if (btn.disabled === disabled) return;
    const hadFocus = document.activeElement === btn;
    btn.disabled = disabled;
    // a control that disappears under the keyboard hands focus to the other one
    if (disabled && hadFocus && !other.disabled) other.focus();
  };
  const update = () => {
    const left = track.scrollLeft;
    const max = maxScroll();
    setDisabled(prev, next, left <= 1);
    setDisabled(next, prev, max <= 1 || left >= max - 1);
  };
  const go = (dir) => {
    const s = step();
    const index = Math.round(track.scrollLeft / s) + dir;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({
      left: Math.max(0, Math.min(maxScroll(), index * s)),
      behavior: reduce ? 'auto' : 'smooth',
    });
  };

  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  let frame = 0;
  track.addEventListener('scroll', () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  }, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(track);
  else window.addEventListener('resize', update);
  prev.disabled = true;
  strip.append(prev, next);
  return strip;
}

export default function decorate(block) {
  if (block.querySelector('.insights-mosaic-main')) return;
  optimizePictures(block);

  const rows = [...block.children];
  const storyRows = rows.filter((r) => r.querySelector('picture'));
  const railRows = rows.filter((r) => !r.querySelector('picture'));

  const main = div('insights-mosaic-main');
  const halfs = div('insights-mosaic-pair');
  const stripStories = [];
  storyRows.forEach((row, i) => {
    if (i < 2) main.append(buildStory(row, 'wide'));
    else if (i < 4) halfs.append(buildStory(row, 'half'));
    else stripStories.push(buildStory(row, 'small'));
  });
  if (halfs.children.length) main.append(halfs);
  if (stripStories.length) main.append(buildStrip(stripStories));

  const rail = document.createElement('aside');
  rail.className = 'insights-mosaic-rail';
  railRows.forEach((row) => {
    const panel = div('insights-mosaic-panel');
    [...row.children].forEach((cell) => panel.append(...cell.childNodes));
    const first = panel.firstElementChild;
    if (first && first.tagName === 'P' && !first.querySelector('a')) first.classList.add('insights-mosaic-label');
    rail.append(panel);
  });

  block.replaceChildren(main);
  if (rail.children.length) {
    block.append(rail);
    block.classList.add('has-rail');
  }
}
