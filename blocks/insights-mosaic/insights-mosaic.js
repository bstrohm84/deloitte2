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

function buildStrip(stories) {
  const strip = div('insights-mosaic-strip');
  const track = div('insights-mosaic-strip-track');
  track.append(...stories);
  strip.append(track);
  if (stories.length > 1) {
    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'insights-mosaic-strip-next';
    next.setAttribute('aria-label', 'Show more stories');
    next.addEventListener('click', () => {
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      track.scrollTo({
        left: atEnd ? 0 : track.scrollLeft + track.clientWidth * 0.8,
        behavior: reduce ? 'auto' : 'smooth',
      });
    });
    strip.append(next);
  }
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
