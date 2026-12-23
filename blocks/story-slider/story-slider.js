/**
 * story-slider — client stories: text left, image right, the next image peeking in.
 * Contract: design/components/story-slider.json
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

function el(tag, attrs = {}, ...children) {
  const n = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') n.className = v;
    else n.setAttribute(k, v);
  });
  n.append(...children);
  return n;
}

function buildSlide(row, index) {
  const els = [];
  row.querySelectorAll(':scope > div').forEach((cell) => els.push(...cell.children));
  if (!els.length) return null;
  const isPic = (e) => e.matches('picture, img') || e.querySelector('picture, img');
  const pics = els.filter(isPic);
  const textEls = els.filter((e) => !isPic(e));
  const text = div('story-slide-text');
  textEls.forEach((e) => {
    if (e.matches('h1, h2, h3, h4, h5, h6')) text.append(div('story-slide-title', e));
    else if (e.querySelector('a')) {
      // live markup: an sr-only copy of the label leads the link text (Swiper a11y)
      const a = e.querySelector('a');
      if (!a.querySelector('.sr-only')) {
        const sr = document.createElement('span');
        sr.className = 'sr-only';
        sr.textContent = a.textContent;
        a.setAttribute('aria-label', a.textContent);
        a.prepend(sr, ' ');
      }
      text.append(div('story-slide-action', e));
    } else text.append(div('story-slide-body', e));
  });
  const media = div('story-slide-media');
  pics.forEach((p, i) => {
    media.append(div(i === 0 ? 'story-slide-image-lg' : 'story-slide-image-sm', p));
  });
  if (pics.length === 1) media.classList.add('story-slide-media-single');
  const li = el('li', { class: 'story-slide', 'aria-label': `Slide ${index + 1}` }, text, media);
  return li;
}

export default function decorate(block) {
  if (block.querySelector('.story-slider-track')) return;
  const slides = [...block.children].map(buildSlide).filter(Boolean);
  const track = el('ul', { class: 'story-slider-track', 'aria-live': 'polite' }, ...slides);
  const viewport = div('story-slider-viewport', track, div('story-slider-peek'));
  const status = div('sr-only story-slider-status');
  status.setAttribute('aria-live', 'polite');
  const drag = div('story-slider-drag');
  const prev = el('button', {
    type: 'button', class: 'story-slider-prev', 'aria-label': 'Previous slide',
  }, el('i', { class: 'icon-chevron-left', 'aria-hidden': 'true' }));
  const next = el('button', {
    type: 'button', class: 'story-slider-next', 'aria-label': 'Next slide',
  }, el('i', { class: 'icon-chevron-right', 'aria-hidden': 'true' }));
  const current = el('span', { class: 'story-slider-current' }, '1');
  const count = div('story-slider-count', current, el('span', {}, '/'), el('span', {}, String(slides.length)));
  const controls = div(
    'story-slider-controls',
    status,
    div('story-slider-bar', drag),
    div('story-slider-nav', prev, count, next),
  );
  drag.style.width = `${slides.length ? 100 / slides.length : 100}%`;
  block.replaceChildren(viewport, controls);

  let i = 0;
  let announce = false; // the live region speaks after a navigation, not at rest
  const render = () => {
    slides.forEach((s, k) => {
      s.classList.toggle('is-active', k === i);
      s.classList.toggle('is-next', k === i + 1);
      s.classList.toggle('is-after', k > i + 1);
      s.classList.toggle('is-prev', k < i);
    });
    current.textContent = String(i + 1);
    count.setAttribute('aria-label', `Go to slide ${i + 1}`);
    drag.style.transform = `translateX(${i * 100}%)`;
    prev.disabled = i === 0;
    next.disabled = i === slides.length - 1;
    const summary = slides[i] ? slides[i].textContent.replace(/\s+/g, ' ').trim() : '';
    let edge = '';
    if (i === 0) edge = 'This is the first slide. ';
    else if (i === slides.length - 1) edge = 'This is the last slide. ';
    if (announce) status.textContent = `Slide ${i + 1} of ${slides.length}. ${edge}${summary}`;
    announce = true;
  };
  prev.addEventListener('click', () => {
    if (i > 0) {
      i -= 1;
      render();
    }
  });
  next.addEventListener('click', () => {
    if (i < slides.length - 1) {
      i += 1;
      render();
    }
  });
  render();
}
