/**
 * svc-carousel — story carousel on a grey band (live interactive-container carousel-cta):
 * head (title + intro), one slide at a time (text left, image right; image on top on narrow
 * screens), a scrollbar and previous / next controls.
 * Contract: design/components/svc-carousel.json
 *
 * Authoring rows, classified by content (cells may be omitted):
 *   - a row without a picture = the head (heading + intro paragraphs)
 *   - a row with a picture = a slide: heading, text paragraph(s), action paragraph (a link,
 *     or bold text when the story has no page), and the picture.
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

function el(tag, attrs, ...children) {
  const n = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
  n.append(...children);
  return n;
}

const isPic = (e) => e.matches('picture, img') || !!e.querySelector('picture, img');

function buildSlide(row, index, total) {
  const els = [];
  row.querySelectorAll(':scope > div').forEach((cell) => els.push(...cell.children));
  const text = div('svc-carousel-text');
  const media = div('svc-carousel-media');
  els.forEach((e) => {
    if (isPic(e)) media.append(e);
    else if (e.matches('h1, h2, h3, h4, h5, h6')) text.append(div('svc-carousel-title', e));
    else if (e.querySelector('a') || (e.matches('p') && e.querySelector('strong, b')
      && e.querySelector('strong, b').textContent.trim() === e.textContent.trim())) {
      text.append(div('svc-carousel-action', e));
    } else text.append(div('svc-carousel-body', e));
  });
  return el('li', {
    class: 'svc-carousel-slide',
    role: 'group',
    'aria-roledescription': 'slide',
    'aria-label': `${index + 1} / ${total}`,
  }, text, media);
}

export default function decorate(block) {
  if (block.querySelector('.svc-carousel-track')) return;
  const head = div('svc-carousel-head');
  const slideRows = [];
  [...block.children].forEach((row) => {
    if (row.querySelector('picture, img')) slideRows.push(row);
    else row.querySelectorAll(':scope > div > *').forEach((e) => head.append(e));
  });
  const slides = slideRows.map((r, i) => buildSlide(r, i, slideRows.length));
  const track = el('ul', { class: 'svc-carousel-track', 'aria-live': 'polite' }, ...slides);
  const drag = div('svc-carousel-drag');
  const prev = el('button', {
    type: 'button', class: 'svc-carousel-prev', 'aria-label': 'Previous slide',
  });
  const next = el('button', {
    type: 'button', class: 'svc-carousel-next', 'aria-label': 'Next slide',
  });
  const controls = div(
    'svc-carousel-controls',
    div('svc-carousel-bar', drag),
    div('svc-carousel-nav', prev, next),
  );
  drag.style.width = `${slides.length ? 100 / slides.length : 100}%`;
  const parts = [];
  if (head.children.length) parts.push(head);
  parts.push(div('svc-carousel-viewport', track), controls);
  block.replaceChildren(div('svc-carousel-inner', ...parts));

  let i = 0;
  const render = () => {
    track.style.transform = `translateX(${-i * 100}%)`;
    slides.forEach((s, k) => {
      s.classList.toggle('is-active', k === i);
      s.setAttribute('aria-hidden', k === i ? 'false' : 'true');
      s.querySelectorAll('a').forEach((a) => { a.tabIndex = k === i ? 0 : -1; });
    });
    drag.style.transform = `translateX(${i * 100}%)`;
    prev.disabled = i === 0;
    next.disabled = i >= slides.length - 1;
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
