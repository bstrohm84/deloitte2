/* Dbriefs CPE information (static archetype) behaviours — only what fired on the live page
   (stardust/replica/motion/us-en-dbriefs-webcasts-dbriefs-cpe-information-html{,-360}.json). The sticky bar
   (is-sticky) and back-to-top come from the article layer's shared motion file; this adds the page progress bar
   and the in-page-nav quick-link toggle (mechanisms from the page-progress and in-page-nav clientlibs). */
(() => {
  /* page progress: the bar's width follows the scrolled share of the document (transition width .1s) */
  const bar = document.querySelector('.pi-progress__bar');
  if (bar) {
    let queued = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
      queued = false;
    };
    window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  }

  /* in-page nav (≤1200px): the round toggle shows (--active) on scroll-down (once past the sticky-bar threshold) while the
     page-end band is below the viewport and hides (--hidden) on scroll-up or once the footer is reached; a click expands the quick links
     (aria-expanded, toggle rotated 45deg, backdrop fades in). Escape or a backdrop click closes it. */
  const fab = document.querySelector('.pi-fab');
  if (fab) {
    const toggle = fab.querySelector('.pi-fab__toggle');
    const button = toggle.querySelector('button');
    const backdrop = document.querySelector('.pi-fab__backdrop');
    const end = document.querySelector('.pi-band') || document.querySelector('.site-footer');
    const mobile = window.matchMedia('(max-width: 767px)');
    let last = window.scrollY;
    const setOpen = (open) => {
      fab.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-expanded', String(open));
      button.classList.toggle('active', open);
      if (backdrop) {
        if (open) { backdrop.style.display = 'block'; requestAnimationFrame(() => { backdrop.style.opacity = '1'; }); }
        else { backdrop.style.opacity = '0'; setTimeout(() => { if (fab.getAttribute('aria-expanded') !== 'true') backdrop.style.display = ''; }, 300); }
      }
    };
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => setOpen(fab.getAttribute('aria-expanded') !== 'true'));
    if (backdrop) backdrop.addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && fab.getAttribute('aria-expanded') === 'true') { setOpen(false); button.focus(); }
    });
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      const footerIn = end && end.getBoundingClientRect().top < window.innerHeight;
      const show = y > last && last > (mobile.matches ? 250 : 48) && !footerIn;
      if (show) {
        toggle.classList.add('pi-fab__toggle--active');
        toggle.classList.remove('pi-fab__toggle--hidden');
      } else if (toggle.classList.contains('pi-fab__toggle--active')) {
        toggle.classList.remove('pi-fab__toggle--active');
        toggle.classList.add('pi-fab__toggle--hidden');
      }
      if (!show && fab.getAttribute('aria-expanded') === 'true' && footerIn) setOpen(false);
      last = y;
    }, { passive: true });
  }
})();
