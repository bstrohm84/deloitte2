import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * story-hub — client stories hub: an intro banner (title, text, optional video), a sticky
 * category bar that filters the stories, and a mosaic of image tiles with overlaid titles.
 * Row 1 = intro. A row holding only a list = category bar (first entry "All" shows every
 * tile). Every other row = a tile: picture | linked heading, text | optional categories
 * (comma separated; without it the tile text is matched). Text beside the picture in the
 * picture cell is a badge (.story-hub-badge). Filter labels and categories are compared
 * without commas, so a label "Engineering, AI & Data" matches the category "Engineering AI & Data".
 * Intro video: a link to an .mp4/.webm file plays as a muted, looping background video
 * (paused under prefers-reduced-motion; a toggle button plays/pauses it). A YouTube/Vimeo
 * link becomes a play button that opens the player in the intro.
 * The first tile is the featured (wide) tile. A generated arrow button scrolls to the stories.
 */

function el(tag, className) {
  const n = document.createElement(tag);
  if (className) n.className = className;
  return n;
}

function optimizePictures(block) {
  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
}

const VIDEO_RE = /\.(mp4|webm)(\?|#|$)|youtube\.com|youtu\.be|vimeo\.com/i;
const FILE_RE = /\.(mp4|webm)(\?|#|$)/i;
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* muted, looping background video with an accessible play/pause toggle; the toggle also
 * stops the intro's other motion (the bouncing arrow) via the intro's is-still class */
function backgroundVideo(href, intro) {
  const media = el('div', 'story-hub-intro-video');
  const video = el('video');
  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = 'metadata';
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('aria-hidden', 'true');
  video.tabIndex = -1;
  video.src = href;
  media.append(video);

  const toggle = el('button', 'story-hub-intro-toggle');
  toggle.type = 'button';
  let moving = false;
  const setMoving = (on) => {
    moving = on;
    toggle.classList.toggle('is-paused', !on);
    intro.classList.toggle('is-still', !on);
    toggle.setAttribute('aria-label', on ? 'Pause background video' : 'Play background video');
    if (!on) {
      video.pause();
      return;
    }
    const p = video.play();
    if (p && p.catch) p.catch(() => {});
  };
  toggle.addEventListener('click', () => setMoving(!moving));
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (e) => {
    if (e.matches) setMoving(false);
  });
  const autoplay = !reducedMotion();
  video.autoplay = autoplay;
  setMoving(autoplay);
  return [media, toggle];
}

/* tiles rise in as they scroll into view; visible by default when unsupported */
function revealTiles(block, tiles) {
  if (!('IntersectionObserver' in window) || reducedMotion()) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -40px 0px' });
  [...tiles.children].forEach((tile) => io.observe(tile));
  block.classList.add('has-reveal');
}

let idCount = 0;

/* floating "Back to top" pill; fades in once the page is scrolled past the threshold */
const TOP_THRESHOLD = 400;
function backToTop(block) {
  const button = el('button', 'story-hub-top');
  button.type = 'button';
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 20 20');
  svg.setAttribute('width', '16');
  svg.setAttribute('height', '16');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', 'M10 16V4M4 10l6-6 6 6');
  svg.append(path);
  button.append(svg, 'Back to top');
  let ticking = false;
  const update = () => {
    ticking = false;
    button.classList.toggle('is-visible', window.scrollY > TOP_THRESHOLD);
  };
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }, { passive: true });
  update();
  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reducedMotion() ? 'instant' : 'smooth' });
    const heading = block.querySelector('h1');
    if (heading) {
      if (!heading.hasAttribute('tabindex')) heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  });
  return button;
}

function embed(href) {
  if (/\.(mp4|webm)(\?|#|$)/i.test(href)) {
    const v = el('video');
    v.controls = true;
    v.autoplay = true;
    v.playsInline = true;
    v.src = href;
    return v;
  }
  const url = new URL(href, window.location.href);
  let src = url.href;
  if (url.hostname.includes('youtu')) {
    const id = url.searchParams.get('v') || url.pathname.split('/').pop();
    src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
  } else if (url.hostname.includes('vimeo')) {
    src = `https://player.vimeo.com/video/${url.pathname.split('/').filter(Boolean).pop()}?autoplay=1`;
  }
  const f = el('iframe');
  f.src = src;
  f.allow = 'autoplay; fullscreen; picture-in-picture';
  f.allowFullscreen = true;
  f.title = 'Video';
  return f;
}

function buildIntro(row) {
  const intro = el('div', 'story-hub-intro');
  const content = el('div', 'story-hub-intro-content');
  [...row.children].forEach((cell) => content.append(...cell.childNodes));
  const picture = content.querySelector('picture');
  if (picture) {
    const bg = el('div', 'story-hub-intro-media');
    const holder = picture.closest('p') || picture;
    bg.append(picture);
    if (holder !== picture && !holder.textContent.trim()) holder.remove();
    intro.append(bg);
  }
  const videoLink = [...content.querySelectorAll('a[href]')].find((a) => VIDEO_RE.test(a.href));
  if (videoLink && FILE_RE.test(videoLink.href)) {
    const holder = videoLink.closest('p');
    if (holder && holder.textContent.trim() === videoLink.textContent.trim()) holder.remove();
    else videoLink.remove();
    intro.append(...backgroundVideo(videoLink.href, intro));
    intro.classList.add('has-video');
  } else if (videoLink) {
    const holder = videoLink.closest('p');
    const play = el('button', 'story-hub-intro-play');
    play.type = 'button';
    play.setAttribute('aria-label', videoLink.textContent.trim() || 'Play video');
    const href = videoLink.getAttribute('href');
    play.addEventListener('click', () => {
      const player = el('div', 'story-hub-intro-player');
      player.append(embed(href));
      intro.append(player);
      intro.classList.add('is-playing');
    });
    const linkOnly = holder && holder.textContent.trim() === videoLink.textContent.trim();
    if (linkOnly) holder.replaceWith(play);
    else videoLink.replaceWith(play);
  }
  intro.append(content);
  return intro;
}

function buildTile(row) {
  const cells = [...row.children];
  const pictureCell = cells.find((c) => c.querySelector('picture'));
  const bodyCell = cells.find((c) => c !== pictureCell);
  const tagCell = cells.find((c) => c !== pictureCell && c !== bodyCell);
  const tile = el('li', 'story-hub-tile');
  if (pictureCell) {
    const media = el('div', 'story-hub-tile-image');
    media.append(pictureCell.querySelector('picture'));
    tile.append(media);
  }
  const body = el('div', 'story-hub-tile-body');
  if (bodyCell) body.append(...bodyCell.childNodes);
  if (pictureCell) {
    const badges = [...pictureCell.childNodes].filter((n) => n.textContent.trim()).map((n) => {
      const badge = el('p', 'story-hub-badge');
      badge.textContent = n.textContent.trim();
      if (/special edition/i.test(badge.textContent)) badge.classList.add('is-special');
      return badge;
    });
    if (badges.length) {
      /* pinned to the tile's top-left corner, outside the bottom-anchored body */
      const holder = el('div', 'story-hub-badges');
      holder.append(...badges);
      tile.append(holder);
    }
  }
  tile.append(body);
  const link = body.querySelector('a[href]');
  if (link) tile.classList.add('has-link');
  tile.dataset.tags = (tagCell ? tagCell.textContent : '')
    .split(',').map((t) => t.trim().toLowerCase()).filter(Boolean).join('|');
  tile.dataset.text = tile.textContent.toLowerCase();
  return tile;
}

export default function decorate(block) {
  if (block.querySelector('.story-hub-tiles')) return;
  optimizePictures(block);

  const rows = [...block.children];
  const [first, ...rest] = rows;
  const intro = first && !first.querySelector('ul, ol') ? buildIntro(first) : null;
  const bodyRows = intro ? rest : rows;

  const tiles = el('ul', 'story-hub-tiles');
  let nav = null;
  let trigger = null;
  let panel = null;
  bodyRows.forEach((row) => {
    const isNav = row.querySelector('ul, ol') && !row.querySelector('picture, h1, h2, h3, h4, h5, h6');
    if (isNav && !nav) {
      nav = el('nav', 'story-hub-nav');
      nav.setAttribute('aria-label', 'Filter stories');
      const uid = `story-hub-${idCount += 1}`;
      /* condensed intro title on the left of the bar (decorative repeat of the h1/h2) */
      const h1 = intro && intro.querySelector('h1');
      if (h1) {
        const title = el('p', 'story-hub-nav-title');
        title.setAttribute('aria-hidden', 'true');
        title.textContent = h1.textContent.trim();
        const h2 = intro.querySelector('h2');
        if (h2) {
          const sub = el('span');
          sub.textContent = h2.textContent.trim();
          title.append(' ', sub);
        }
        nav.append(title);
      }
      const controls = el('div', 'story-hub-nav-controls');
      const labelText = [...row.querySelectorAll('p')].map((p) => p.textContent.trim()).find(Boolean);
      const label = el('span', 'story-hub-nav-label');
      label.id = `${uid}-label`;
      label.textContent = labelText || 'Filter stories:';
      if (!labelText) label.classList.add('is-sr');
      /* every option sits in a disclosure panel under the bar, so all of them stay reachable */
      trigger = el('button', 'story-hub-nav-trigger');
      trigger.type = 'button';
      trigger.id = `${uid}-trigger`;
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute('aria-controls', `${uid}-panel`);
      trigger.setAttribute('aria-labelledby', `${label.id} ${trigger.id}`);
      controls.append(label, trigger);
      nav.append(controls);
      panel = el('div', 'story-hub-nav-panel');
      panel.id = `${uid}-panel`;
      panel.hidden = true;
      const list = el('ul', 'story-hub-nav-list');
      row.querySelectorAll('li').forEach((li, i) => {
        const text = li.textContent.trim();
        if (!text) return;
        const item = el('li');
        const button = el('button', 'story-hub-nav-button');
        button.type = 'button';
        button.textContent = text;
        button.dataset.filter = i === 0 && /^all\b/i.test(text) ? '' : text.toLowerCase().replace(/,/g, '');
        button.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
        item.append(button);
        list.append(item);
      });
      const firstButton = list.querySelector('.story-hub-nav-button');
      trigger.textContent = firstButton ? firstButton.textContent : '';
      panel.append(list);
      nav.append(panel);
      return;
    }
    tiles.append(buildTile(row));
  });

  if (tiles.firstElementChild) tiles.firstElementChild.classList.add('is-featured');
  const status = el('p', 'story-hub-status');
  status.setAttribute('role', 'status');

  if (nav) {
    const setOpen = (open, focusTrigger) => {
      panel.hidden = !open;
      trigger.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      if (!open && focusTrigger) trigger.focus();
    };
    trigger.addEventListener('click', () => {
      const open = trigger.getAttribute('aria-expanded') !== 'true';
      setOpen(open);
      if (open) {
        const current = panel.querySelector('[aria-pressed="true"]') || panel.querySelector('button');
        if (current) current.focus();
      }
    });
    nav.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panel.hidden) {
        e.preventDefault();
        setOpen(false, true);
      }
    });
    document.addEventListener('click', (e) => {
      if (!panel.hidden && !nav.contains(e.target)) setOpen(false);
    });
    nav.addEventListener('focusout', (e) => {
      if (!panel.hidden && e.relatedTarget && !nav.contains(e.relatedTarget)) setOpen(false);
    });
    nav.addEventListener('click', (e) => {
      const button = e.target.closest('.story-hub-nav-button');
      if (!button) return;
      trigger.textContent = button.textContent;
      setOpen(false, true);
      nav.querySelectorAll('.story-hub-nav-button').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      const v = button.dataset.filter;
      [...tiles.children].forEach((tile) => {
        const match = !v || (tile.dataset.tags
          ? tile.dataset.tags.split('|').includes(v) : tile.dataset.text.includes(v));
        tile.hidden = !match;
      });
      const count = [...tiles.children].filter((t) => !t.hidden).length;
      status.textContent = `${count} ${count === 1 ? 'story' : 'stories'} shown`;
    });
  }

  block.replaceChildren();
  if (intro) block.append(intro);
  if (intro) {
    const jump = el('button', 'story-hub-intro-jump');
    jump.type = 'button';
    jump.setAttribute('aria-label', 'Scroll to stories');
    jump.addEventListener('click', () => {
      const target = nav || tiles;
      const offset = parseFloat(getComputedStyle(target).top) || 0;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - offset,
        behavior: reducedMotion() ? 'instant' : 'smooth',
      });
      const focusable = target.querySelector('button, a[href]');
      if (focusable) focusable.focus({ preventScroll: true });
    });
    intro.querySelector('.story-hub-intro-content').append(jump);
  }
  if (nav) block.append(nav, status);
  block.append(tiles);
  block.append(backToTop(block));
  revealTiles(block, tiles);
}
