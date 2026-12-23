/* Dbriefs event-detail page behaviours — only what fired on the live page
   (stardust/replica/motion/us-en-dbriefs-webcasts-tech-trends-2026-what-cfo-should-know-html{,-360}.json);
   mechanisms and thresholds lifted from the source JS (sticky-bar, scroll-to-top, link-list clientlibs). */
(() => {
  const mobile = window.matchMedia('(max-width: 767px)');

  /* sticky event bar: .is-sticky on scroll-down once the previous scrollY passed the bar's offset top
     (250 px on mobile); removed on any scroll-up; also shown while focus is inside it. */
  const bar = document.querySelector('.ev-sticky');
  if (bar) {
    const top = bar.getBoundingClientRect().top + window.scrollY;
    let last = window.scrollY;
    let state = 0;
    const onScroll = () => {
      if (last >= window.scrollY) {
        if (state !== -1) { state = -1; bar.classList.remove('is-sticky'); }
      } else {
        const t = mobile.matches ? 250 : top;
        if (last > t && state !== 1) { state = 1; bar.classList.add('is-sticky'); }
      }
      last = window.scrollY;
    };
    window.addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
    document.addEventListener('focusin', (e) => { if (bar.contains(e.target)) bar.classList.add('is-sticky'); });
    document.addEventListener('focusout', () => setTimeout(() => {
      if (!bar.contains(document.activeElement)) bar.classList.remove('is-sticky');
    }, 10));
  }

  /* back to top: active while scrollY >= innerHeight and the viewport bottom is > 500 px above the body end */
  const btt = document.querySelector('.back-to-top');
  if (btt) {
    let queued = false;
    const update = () => {
      const on = window.scrollY >= window.innerHeight
        && window.scrollY + window.innerHeight < document.body.offsetHeight - 500;
      btt.classList.toggle('back-to-top--active', on);
    };
    window.addEventListener('scroll', () => {
      if (!queued) { queued = true; requestAnimationFrame(() => { update(); queued = false; }); }
    }, { passive: true });
    btt.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const first = document.querySelector('a[href], button:not([disabled])');
      if (first) first.focus({ preventScroll: true });
    });
  }

  /* "Learn more about": under 768 the items fold into the dropdown; the toggle opens the menu and flips the
     chevron (icon-chevron-down ↔ icon-chevron-up, menu --opened). */
  const learn = document.querySelector('.ev-learn');
  if (learn) {
    const toggle = learn.querySelector('.ev-learn__toggle');
    const menu = learn.querySelector('.ev-learn__menu');
    const arrow = toggle.querySelector('i');
    const setOpen = (open) => {
      if (open && !menu.children.length) {
        learn.querySelectorAll('.ev-learn__item > a').forEach((a) => {
          const li = document.createElement('li');
          li.className = 'ev-learn__menu-item';
          const link = a.cloneNode(true);
          link.className = 'ev-learn__menu-link';
          li.append(link);
          menu.append(li);
        });
      }
      menu.classList.toggle('cmp-link-list-v3__dropdown-menu--opened', open);
      toggle.setAttribute('aria-expanded', String(open));
      arrow.className = open ? 'icon-chevron-up' : 'icon-chevron-down';
    };
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('click', (e) => { if (!learn.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.focus(); }
    });
  }
})();
