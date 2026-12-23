import { createOptimizedPicture } from '../../scripts/aem.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function optimizeImages(block) {
  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '1200' }]));
  });
}

/** Tags the text cell's children so CSS never needs positional or adjacency selectors. */
function decorateContent(cell, linksOnly) {
  let seenHeading = false;
  let seenCta = linksOnly;
  [...cell.children].forEach((child) => {
    if (/^H[1-6]$/.test(child.tagName)) {
      seenHeading = true;
      return;
    }
    if (child.tagName !== 'P') return;
    const links = child.querySelectorAll('a[href]');
    const text = child.textContent.trim();
    const isLinkOnly = links.length === 1 && text === links[0].textContent.trim();
    if (isLinkOnly) {
      child.classList.add(seenCta ? 'carousel-stories-link' : 'carousel-stories-cta');
      seenCta = true;
    } else if (!seenHeading) {
      child.classList.add('carousel-stories-eyebrow');
    }
  });
}

function buildSlide(row, index, linksOnly) {
  const slide = document.createElement('li');
  slide.className = 'carousel-stories-slide';
  slide.dataset.index = index;
  [...row.children].forEach((cell) => {
    const hasMedia = cell.querySelector('picture, img, video, iframe');
    const hasText = cell.textContent.trim() !== '';
    if (!hasText) {
      cell.className = hasMedia ? 'carousel-stories-image' : 'carousel-stories-image carousel-stories-image-empty';
    } else {
      cell.className = 'carousel-stories-content';
      decorateContent(cell, linksOnly);
    }
    slide.append(cell);
  });
  return slide;
}

function chevron(direction) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 11 20');
  svg.setAttribute('width', '8');
  svg.setAttribute('height', '14');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const line = document.createElementNS(SVG_NS, 'polyline');
  line.setAttribute('points', direction === 'prev' ? '10,1 1,10 10,19' : '1,1 10,10 1,19');
  line.setAttribute('fill', 'none');
  line.setAttribute('stroke', 'currentColor');
  line.setAttribute('stroke-width', '2');
  line.setAttribute('stroke-linecap', 'round');
  line.setAttribute('stroke-linejoin', 'round');
  svg.append(line);
  return svg;
}

function navButton(direction, label) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `carousel-stories-${direction}`;
  button.setAttribute('aria-label', label);
  button.append(chevron(direction));
  return button;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export default function decorate(block) {
  const linksOnly = block.classList.contains('green');
  const track = el('ul', 'carousel-stories-slides');
  [...block.children].forEach((row, i) => {
    track.append(buildSlide(row, i, linksOnly));
    row.remove();
  });
  block.append(track);
  optimizeImages(block);

  const slides = [...track.children];
  if (slides.length < 2) {
    slides.forEach((s) => {
      s.classList.add('active');
      s.style.setProperty('--offset', '0');
    });
    return;
  }

  const controls = el('div', 'carousel-stories-controls');
  const progress = el('div', 'carousel-stories-progress');
  const bar = el('span');
  progress.append(bar);
  const prev = navButton('prev', 'Previous slide');
  const next = navButton('next', 'Next slide');
  const counter = el('span', 'carousel-stories-counter');
  counter.setAttribute('aria-hidden', 'true');
  const currentEl = el('span', 'carousel-stories-current');
  const totalEl = el('span', 'carousel-stories-total', String(slides.length));
  counter.append(currentEl, el('span', 'carousel-stories-sep', '/'), totalEl);
  const status = el('span', 'sr-only');
  status.setAttribute('aria-live', 'polite');
  status.setAttribute('aria-atomic', 'true');
  controls.append(progress, prev, counter, next, status);
  block.append(controls);

  bar.style.width = `${100 / slides.length}%`;
  let current = 0;

  const show = (i, announce = true) => {
    current = Math.max(0, Math.min(i, slides.length - 1));
    slides.forEach((s, idx) => {
      const offset = idx - current;
      const active = offset === 0;
      s.style.setProperty('--offset', String(offset));
      s.classList.toggle('active', active);
      s.classList.toggle('is-next', offset === 1);
      s.classList.toggle('is-prev', offset < 0);
      s.setAttribute('aria-hidden', String(!active));
      s.inert = !active;
    });
    currentEl.textContent = String(current + 1);
    bar.style.transform = `translateX(${current * 100}%)`;
    const focused = document.activeElement;
    prev.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    // keep keyboard focus inside the controls when the focused arrow becomes disabled
    if (focused === prev && prev.disabled) next.focus();
    if (focused === next && next.disabled) prev.focus();
    if (announce) status.textContent = `Slide ${current + 1} of ${slides.length}`;
  };

  prev.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  controls.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(current - 1);
    else if (e.key === 'ArrowRight') show(current + 1);
  });

  let startX = null;
  track.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) show(current + (dx < 0 ? 1 : -1));
    startX = null;
  });
  track.addEventListener('touchcancel', () => { startX = null; });

  show(0, false);
}
