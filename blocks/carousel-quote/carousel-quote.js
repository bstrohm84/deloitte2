import { createOptimizedPicture } from '../../scripts/aem.js';

function optimizeImages(block) {
  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '400' }]));
  });
}

function buildSlide(row, index) {
  const slide = document.createElement('li');
  slide.className = 'carousel-quote-slide';
  slide.dataset.index = index;
  const cells = [...row.children];
  cells.forEach((cell) => {
    const onlyMedia = cell.querySelector('picture, img')
      && !cell.textContent.trim();
    cell.className = onlyMedia ? 'carousel-quote-image' : 'carousel-quote-content';
    if (!onlyMedia) {
      const paras = [...cell.querySelectorAll(':scope > p')];
      const text = cell.querySelector('blockquote, p');
      if (text) text.classList.add('carousel-quote-text');
      if (paras.length > 1) paras[paras.length - 1].classList.add('carousel-quote-attribution');
    }
    slide.append(cell);
  });
  return slide;
}

export default function decorate(block) {
  const rows = [...block.children];
  const track = document.createElement('ul');
  track.className = 'carousel-quote-slides';
  rows.forEach((row, i) => {
    track.append(buildSlide(row, i));
    row.remove();
  });
  block.append(track);
  optimizeImages(block);

  const slides = [...track.children];
  if (slides.length < 2) return;

  const controls = document.createElement('div');
  controls.className = 'carousel-quote-controls';
  controls.innerHTML = `
    <div class="carousel-quote-progress"><span></span></div>
    <button type="button" class="carousel-quote-prev" aria-label="Previous quote"></button>
    <span class="carousel-quote-counter" aria-live="polite"></span>
    <button type="button" class="carousel-quote-next" aria-label="Next quote"></button>`;
  block.append(controls);

  const bar = controls.querySelector('.carousel-quote-progress span');
  const counter = controls.querySelector('.carousel-quote-counter');
  const prev = controls.querySelector('.carousel-quote-prev');
  const next = controls.querySelector('.carousel-quote-next');
  let current = 0;

  const show = (i) => {
    current = (i + slides.length) % slides.length;
    slides.forEach((s, idx) => {
      const active = idx === current;
      s.classList.toggle('active', active);
      s.setAttribute('aria-hidden', String(!active));
    });
    counter.textContent = `${current + 1} / ${slides.length}`;
    bar.style.width = `${((current + 1) / slides.length) * 100}%`;
    prev.disabled = current === 0;
    next.disabled = current === slides.length - 1;
  };

  prev.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  show(0);
}
