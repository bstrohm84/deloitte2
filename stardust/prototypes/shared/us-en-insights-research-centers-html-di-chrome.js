/* DI header disclosure behaviour (burger drawer + its accordions, SPOTLIGHT/TOPICS/MORE dropdowns,
   For You panel). Plain disclosure buttons: aria-expanded mirrors the controlled panel's hidden state. */
(() => {
  const header = document.querySelector('.di-header');
  if (!header) return;
  const panelOf = (btn) => document.getElementById(btn.getAttribute('aria-controls'));
  const set = (btn, open) => {
    const panel = panelOf(btn);
    if (!panel) return;
    btn.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    const item = btn.closest('li');
    if (item && !btn.classList.contains('di-burger__trigger')) item.classList.toggle('active', open);
    if (btn.classList.contains('di-burger__btn')) {
      const i = btn.querySelector('i');
      if (i) i.className = open ? 'icon-remove' : 'icon-navicon';
    }
  };
  // top-level disclosures are mutually exclusive
  const topLevel = [...header.querySelectorAll('.di-burger__btn, .di-nav__link, .di-foryou__btn')];
  const mobileForYou = document.getElementById('di-for-you-mobile');
  const closeAll = (except) => topLevel.forEach((b) => { if (b !== except) set(b, false); });

  header.addEventListener('click', (e) => {
    const ctl = e.target.closest('[aria-controls]');
    if (ctl && header.contains(ctl)) {
      if (ctl.tagName === 'A') e.preventDefault();
      if (ctl.classList.contains('di-burger__foryou')) {
        // the drawer's "For You" row opens the mobile For You dialog over the drawer
        mobileForYou.hidden = false;
        ctl.setAttribute('aria-expanded', 'true');
        mobileForYou.querySelector('.di-foryou__close').focus();
        return;
      }
      const open = ctl.getAttribute('aria-expanded') !== 'true';
      if (topLevel.includes(ctl)) closeAll(ctl);
      set(ctl, open);
      return;
    }
    const close = e.target.closest('.di-foryou__close');
    if (close && mobileForYou.contains(close)) {
      mobileForYou.hidden = true;
      const trig = header.querySelector('.di-burger__foryou');
      trig.setAttribute('aria-expanded', 'false');
      trig.focus();
    } else if (close) {
      const fy = header.querySelector('.di-foryou__btn');
      set(fy, false);
      fy.focus();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!mobileForYou.hidden) { mobileForYou.hidden = true; header.querySelector('.di-burger__foryou').focus(); return; }
    const open = topLevel.find((b) => b.getAttribute('aria-expanded') === 'true');
    if (open) { closeAll(); open.focus(); }
  });
  document.addEventListener('click', (e) => { if (!header.contains(e.target)) closeAll(); });
})();

/* "My Deloitte" subscription banner — same state machine as the live DI script: fixed bottom bar, shown
   (.show) while scrollY > innerHeight / 2 and the footer is not in view; the Dropdown button toggles the
   expanded state (.is-active, on at load). */
(() => {
  const bar = document.querySelector('.di-subscribe');
  if (!bar) return;
  const footer = document.querySelector('.di-footer');
  const toggle = bar.querySelector('.di-subscribe__toggle button');
  const inView = (el) => {
    const r = el.getBoundingClientRect();
    return r.top < window.innerHeight && r.bottom > 0 && r.left < window.innerWidth && r.right > 0;
  };
  const update = () => {
    const show = window.scrollY > window.innerHeight / 2 && !(footer && inView(footer));
    bar.classList.toggle('show', show);
  };
  toggle.addEventListener('click', () => {
    const active = bar.classList.toggle('is-active');
    toggle.setAttribute('aria-expanded', String(active));
  });
  window.addEventListener('scroll', update, { passive: true });
})();
