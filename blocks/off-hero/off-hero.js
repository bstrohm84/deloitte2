/**
 * off-hero — office locator top band: background image, intro (h1 + text), region numbers,
 * and the "Primary offices of Deloitte Global" box (shown under 768 px only, as live).
 * Contract: design/components/off-hero.json
 *
 * Authoring rows (classified by content, any order, cells may be omitted):
 *   - image row: 1–3 pictures = all widths | desktop + mobile | desktop + tablet + mobile
 *   - intro row: h1 + paragraph(s)
 *   - stat rows: two cells, number | label (one row per stat)
 *   - promo row: a heading (h2–h6) alone — the primary offices title
 *
 * The primary offices slides hydrate empty on live (two address/phone slots): they are
 * generated as empty presentational containers.
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

function bgUrl(img, width) {
  const url = new URL(img.currentSrc || img.src, window.location.href);
  if (url.searchParams.has('width')) url.searchParams.set('width', String(width));
  return `url('${url.href}')`;
}

function slide(n) {
  const s = div('off-hero-slide');
  s.setAttribute('role', 'group');
  s.setAttribute('aria-label', `${n} / 2`);
  const address = document.createElement('address');
  address.append(document.createElement('p'));
  const phone = div('', document.createElement('p'));
  s.append(div('', address), phone);
  return s;
}

// a single-paragraph cell is delivered unwrapped (bare text in the cell div)
const contentOf = (cell) => (cell.children.length ? [...cell.children] : [...cell.childNodes]);

export default function decorate(block) {
  if (block.querySelector('.off-hero-inner')) return;
  const pictures = [];
  const intro = div('off-hero-intro');
  const stats = div('off-hero-stats');
  const promo = div('off-hero-primary-title');
  const leftovers = [];

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const pics = [...row.querySelectorAll('picture, img')]
      .filter((p) => p.tagName === 'PICTURE' || !p.closest('picture'));
    if (pics.length && !row.querySelector('h1, h2, h3, h4, h5, h6')) {
      pictures.push(...pics);
      return;
    }
    const h1 = row.querySelector('h1');
    if (h1) {
      cells.forEach((c) => intro.append(...contentOf(c)));
      return;
    }
    const heading = row.querySelector('h2, h3, h4, h5, h6');
    if (heading) {
      cells.forEach((c) => promo.append(...contentOf(c)));
      return;
    }
    if (cells.length >= 2) {
      const [num, ...label] = cells;
      const stat = div('off-hero-stat', div('off-hero-stat-num', ...contentOf(num)));
      stat.append(div('off-hero-stat-label', ...label.flatMap(contentOf)));
      stats.append(stat);
      return;
    }
    cells.forEach((c) => leftovers.push(...contentOf(c)));
  });
  intro.append(...leftovers);

  const media = div('off-hero-media', ...pictures);
  const imgs = pictures.map((p) => (p.tagName === 'IMG' ? p : p.querySelector('img')));
  const [lg, md, sm] = [imgs[0], imgs[imgs.length === 3 ? 1 : 0], imgs[imgs.length - 1]];
  if (lg) {
    const apply = () => {
      block.style.setProperty('--off-bg-lg', bgUrl(lg, 2000));
      block.style.setProperty('--off-bg-md', bgUrl(md, 1200));
      block.style.setProperty('--off-bg-sm', bgUrl(sm, 750));
    };
    apply();
    imgs.forEach((img) => img.setAttribute('loading', 'eager'));
  }

  const row1 = div(
    'off-hero-row',
    div('off-hero-col off-hero-col-intro', intro),
    div('off-hero-col off-hero-col-numbers', stats),
  );
  const aside = document.createElement('aside');
  aside.className = 'off-hero-primary';
  aside.append(promo, div('off-hero-slides', slide(1), slide(2)));
  const label = promo.textContent.trim();
  if (label) aside.setAttribute('aria-label', label);
  const row2 = div('off-hero-row', div('off-hero-col off-hero-col-promo', aside));
  block.replaceChildren(media, div('off-hero-inner', row1, row2));
}
