/* stardust replica — program archetype behaviours (careers / executive jobs). Only what fired on the live
   page (stardust/replica/motion/us-en-careers-executive-jobs-html.json): accordion collapse/expand
   (accordion-v3), mosaic tile open + story dialog (modal-v2), in-page-navigation scroll-spy, the sticky
   share bar (sticky-bar--top .is-sticky) and the back-to-top button. */
(() => {
  /* accordion: the head toggles its panel (opacity .35 s, head colour .1 s); aria-expanded mirrors it */
  document.querySelectorAll('.pg-acc__button').forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    const toggle = () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      btn.classList.toggle('is-expanded', open);
      if (panel) panel.classList.toggle('is-hidden', !open);
    };
    btn.addEventListener('click', toggle);
    btn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  });

  /* mosaic tiles: a click opens the tile (panel slides up .4 s) and its story dialog; closing resets */
  document.querySelectorAll('[data-dialog]').forEach((a) => {
    const dlg = document.getElementById(a.dataset.dialog);
    if (!dlg) return;
    a.addEventListener('click', (e) => { e.preventDefault(); a.classList.add('is-open'); dlg.showModal(); });
    dlg.querySelector('.pg-modal__close').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => { a.classList.remove('is-open'); a.focus(); });
  });

  /* in-page navigation scroll-spy: link and dot of the section in view get the active state */
  const nav = document.querySelector('.pg-ipn');
  const links = nav ? [...nav.querySelectorAll('.pg-ipn__links li')] : [];
  const dots = nav ? [...nav.querySelectorAll('.pg-ipn__dots li')] : [];
  const targets = links.map((li) => document.querySelector(li.querySelector('a').getAttribute('href')));
  dots.forEach((d, i) => d.addEventListener('click', () => targets[i] && targets[i].scrollIntoView({ behavior: 'smooth' })));

  /* sticky share bar: in once the page's share bar has scrolled out of view */
  const sticky = document.querySelector('.pg-sticky');
  const share = document.querySelector('.pg-share:not(.pg-share--sticky)');
  /* back to top: active past the first screen */
  const top = document.querySelector('.pg-back-to-top');
  if (top) top.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  const update = () => {
    let k = -1;
    targets.forEach((t, i) => { if (t && t.getBoundingClientRect().top < innerHeight * 0.4) k = i; });
    links.forEach((li, i) => li.classList.toggle('active', i === k));
    dots.forEach((d, i) => d.classList.toggle('is-active', i === k));
    if (sticky && share) sticky.classList.toggle('is-sticky', share.getBoundingClientRect().bottom < 0);
    if (top) top.classList.toggle('is-active', scrollY > innerHeight);
  };
  addEventListener('scroll', update, { passive: true });
  update();
})();
