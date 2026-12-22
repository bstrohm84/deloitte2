/**
 * static-hero — perspective hero image band (live image--hero) (376px cover, 200px on mobile).
 * Authored: one to three images in viewport order desktop, tablet, mobile. One image serves
 * every width; two are desktop + mobile; a third sits between them for tablets.
 * Contract: design/components/static-hero.json
 */
const SLOTS = {
  1: ['all'],
  2: ['desktop', 'mobile'],
  3: ['desktop', 'tablet', 'mobile'],
};

export default function decorate(block) {
  if (block.querySelector('.static-hero-media')) return;
  const pictures = [...block.querySelectorAll('picture, img')]
    .filter((el) => el.matches('picture') || !el.closest('picture'));
  const media = document.createElement('div');
  media.className = 'static-hero-media';
  const used = pictures.slice(0, 3);
  const names = SLOTS[used.length] || [];
  used.forEach((pic, i) => {
    const wrap = document.createElement('div');
    wrap.className = `static-hero-image static-hero-image-${names[i]}`;
    wrap.append(pic);
    const img = pic.matches('img') ? pic : pic.querySelector('img');
    if (img) {
      img.loading = 'eager';
      img.fetchPriority = 'high';
    }
    media.append(wrap);
  });
  // further pictures (authored extras) stay rendered rather than dropped
  pictures.slice(3).forEach((pic) => {
    const wrap = document.createElement('div');
    wrap.className = 'static-hero-image static-hero-image-extra';
    wrap.append(pic);
    media.append(wrap);
  });
  block.replaceChildren(media);
}
