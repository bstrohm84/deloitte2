/**
 * landing-reveal — purpose band (live card-reveal): eyebrow, title and text on the left, a row of
 * linked story cards (title, link label, picture) on the right, on a grey ground.
 * Authored rows, classified by content:
 *   - a row without a link = the text: eyebrow heading, title heading, paragraphs
 *   - a row with a link = a card: the title (heading), the paragraph holding the card link, the
 *     picture. Each card is one link (card-as-link, EW6).
 * Contract: design/components/landing-reveal.json
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

function buildCard(row) {
  const els = [];
  row.querySelectorAll(':scope > div').forEach((cell) => els.push(...cell.children));
  const isPic = (e) => e.matches('picture') || e.querySelector('picture');
  const linkP = els.find((e) => !isPic(e) && e.querySelector('a'));
  const link = linkP.querySelector('a');
  const a = document.createElement('a');
  a.className = 'landing-reveal-card';
  a.href = link.href;
  const text = div('landing-reveal-card-text');
  els.filter((e) => !isPic(e) && e !== linkP).forEach((e) => {
    text.append(div(e.matches('h1, h2, h3, h4, h5, h6') ? 'landing-reveal-card-title' : 'landing-reveal-card-body', e));
  });
  link.replaceWith(...link.childNodes);
  linkP.className = '';
  text.append(div('landing-reveal-card-more', linkP));
  a.append(text);
  els.filter(isPic).forEach((e) => a.append(div('landing-reveal-card-media', e)));
  const li = document.createElement('li');
  li.append(a);
  return li;
}

export default function decorate(block) {
  if (block.querySelector('.landing-reveal-cards')) return;
  const intro = div('landing-reveal-intro');
  const cards = document.createElement('ul');
  cards.className = 'landing-reveal-cards';
  [...block.children].forEach((row) => {
    if (row.querySelector('a')) {
      cards.append(buildCard(row));
      return;
    }
    const els = [];
    row.querySelectorAll(':scope > div').forEach((cell) => els.push(...cell.children));
    const hs = els.filter((e) => e.matches('h1, h2, h3, h4, h5, h6'));
    els.forEach((e) => {
      let cls = 'landing-reveal-text';
      if (hs.length > 1 && e === hs[0]) cls = 'landing-reveal-eyebrow';
      else if (hs.includes(e)) cls = 'landing-reveal-title';
      intro.append(div(cls, e));
    });
  });
  block.replaceChildren(div('landing-reveal-inner', intro, div('landing-reveal-track', cards)));
}
