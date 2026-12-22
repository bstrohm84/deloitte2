/* stardust replica motion layer — only behaviours observed firing on the live page
   (stardust/replica/motion/us-en.json); mechanisms and thresholds lifted from the source JS. */
(() => {
  /* hero-fixed: entrance (cta.js: bg fades in over 600 ms after 1 s, then title/text/button
     get anim-end; past 2 s after navigation it is immediate) and the non-visible toggle
     once scrollY passes the hero's bottom (offsetTop + offsetHeight). */
  const heroes = [...document.querySelectorAll('.hero-fixed')];
  const start = () => heroes.forEach((hero) => {
    const media = hero.querySelector('.hero-fixed__media');
    const parts = hero.querySelectorAll('.hero-fixed__text > *');
    const finish = () => { parts.forEach((p) => p.classList.add('anim-end')); media.classList.add('anim-end'); };
    if (performance.now() > 2000) { finish(); return; }
    setTimeout(() => {
      let done = false;
      const end = () => { if (!done) { done = true; finish(); } };
      media.style.transition = 'opacity 600ms';
      media.style.opacity = '1';
      media.addEventListener('transitionend', end, { once: true });
      setTimeout(end, 650);
    }, 1000);
  });
  heroes.forEach((hero) => {
    const bg = getComputedStyle(hero).getPropertyValue(matchMedia('(max-width: 1023px)').matches ? '--hero-bg-sm' : '--hero-bg-lg');
    const src = (bg.match(/url\(['"]?([^'")]+)/) || [])[1];
    if (!src) { start(); return; }
    const img = new Image();
    img.addEventListener('load', start, { once: true });
    img.addEventListener('error', start, { once: true });
    img.src = src;
  });
  const onScroll = () => requestAnimationFrame(() => {
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    heroes.forEach((h) => h.classList.toggle('non-visible', y > h.offsetTop + h.offsetHeight));
  });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('pageshow', onScroll);
  onScroll();
  /* loop video: the live player (video.js) starts playback from script, so it plays even off-screen
     (motion-observe: playing, currentTime advancing, not in viewport) — mirror with an explicit play(). */
  document.querySelectorAll('.video-hero video').forEach((v) => { v.muted = true; const p = v.play(); if (p) p.catch(() => {}); });

  /* AOS (once: false, offset 120 — AOS defaults; the live re-adds aos-animate after an up-scroll):
     aos-animate while the element's top + 120 px is above the viewport bottom. */
  const aos = [...document.querySelectorAll('[data-aos]')];
  // observed at load (measure.mjs, no scroll): the CTA row is already animated, the heading and text are not
  aos.forEach((el) => { el.classList.add('aos-init'); if (el.hasAttribute('data-aos-at-load')) el.classList.add('aos-animate'); });
  const aosTop = (el) => { let y = 0; for (let n = el; n; n = n.offsetParent) y += n.offsetTop; return y; };
  const aosCheck = () => aos.forEach((el) => {
    el.classList.toggle('aos-animate', window.scrollY + window.innerHeight > aosTop(el) + 120);
  });
  window.addEventListener('scroll', () => requestAnimationFrame(aosCheck), { passive: true });
  window.addEventListener('load', () => aos.forEach((el) => { if (!el.hasAttribute('data-aos-at-load')) el.classList.toggle('aos-animate', window.scrollY + window.innerHeight > aosTop(el) + 120); }));

  /* story slider (Swiper on live: prev / active / next slide classes, fraction, scrollbar, disabled prev) */
  document.querySelectorAll('[data-slider]').forEach((root) => {
    const slides = [...root.querySelectorAll('.story-slide')];
    const prev = root.querySelector('.story-slider__prev');
    const next = root.querySelector('.story-slider__next');
    const current = root.querySelector('.story-slider__current');
    const drag = root.querySelector('.story-slider__drag');
    const status = root.querySelector('.story-slider__status');
    let i = 0;
    const render = () => {
      slides.forEach((s, k) => {
        s.classList.toggle('is-active', k === i);
        s.classList.toggle('is-next', k === i + 1);
        s.classList.toggle('is-after', k > i + 1);
        s.classList.toggle('is-prev', k < i);
      });
      if (current) current.textContent = String(i + 1);
      if (current) current.parentElement.setAttribute('aria-label', `Go to slide ${i + 1}`);
      if (drag) drag.style.transform = `translateX(${i * 100}%)`;
      prev.disabled = i === 0; next.disabled = i === slides.length - 1;
      if (status) status.textContent = `Slide ${i + 1} of ${slides.length}. ${slides[i].innerText.replace(/\s+/g, ' ').trim()}`;
    };
    prev.addEventListener('click', () => { if (i > 0) { i -= 1; render(); } });
    next.addEventListener('click', () => { if (i < slides.length - 1) { i += 1; render(); } });
  });

  /* header: mega menu (click toggles; first tab shown), tabs, search, site selector, mobile drawer */
  const header = document.querySelector('.site-header');
  if (!header) return;
  const root = document.documentElement;
  const reflow = (el) => (el ? el.offsetWidth : 0); // a style flush, so a class added next transitions from the closed state
  const items = [...header.querySelectorAll('.site-header__nav-item')];
  const trigger = (li) => li.querySelector('.site-header__nav-link');
  const closeMega = () => {
    items.forEach((li) => { li.classList.remove('active'); trigger(li).setAttribute('aria-expanded', 'false'); });
    header.classList.remove('cmp-header--menuOpen');
  };
  items.forEach((li) => {
    const link = trigger(li);
    const mega = li.querySelector('.mega');
    const tabs = [...li.querySelectorAll('.mega__tabs li')];
    const sections = [...li.querySelectorAll('.mega__section')];
    const show = (k) => { tabs.forEach((t, j) => t.classList.toggle('active', j === k)); sections.forEach((s, j) => s.classList.toggle('show-content', j === k)); };
    tabs.forEach((t, k) => {
      const a = t.querySelector('a');
      if (!a || !a.hasAttribute('aria-controls')) return;
      a.addEventListener('click', (e) => { e.preventDefault(); show(k); });
      // Tab from the selected tab goes into its pane, as on the source
      a.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab' || e.shiftKey || !t.classList.contains('active')) return;
        const first = sections[k] && sections[k].querySelector('a[href]');
        if (first) { e.preventDefault(); first.focus(); }
      });
    });
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const open = !li.classList.contains('active');
      closeMega();
      if (!open) return;
      li.classList.add('active'); link.setAttribute('aria-expanded', 'true'); header.classList.add('cmp-header--menuOpen');
      reflow(mega); show(0);
    });
  });

  /* search: opens over the header bar, focus in the field */
  const searchLi = header.querySelector('.site-header__search');
  const searchPanel = searchLi && searchLi.querySelector('.site-search');
  const closeSearch = () => { if (searchPanel) searchPanel.classList.remove('is-shown', 'is-in'); };
  if (searchPanel) {
    searchLi.querySelector(':scope > button').addEventListener('click', () => {
      closeMega();
      searchPanel.classList.add('is-shown'); reflow(searchPanel); searchPanel.classList.add('is-in');
      searchPanel.querySelector('input').focus();
    });
    searchPanel.querySelector('.site-search__close').addEventListener('click', closeSearch);
  }

  /* site selector: a dialog sliding in from the right; the field filters the list */
  const selector = header.querySelector('.site-selector');
  const overlay = header.querySelector('.site-selector__overlay');
  const selTrigger = header.querySelector('.site-header__locale > button');
  const selectorOpen = () => !!selector && selector.classList.contains('is-shown');
  const closeSelector = () => {
    if (!selectorOpen()) return false;
    [selector, overlay].forEach((el) => el && el.classList.remove('is-shown', 'is-in'));
    selTrigger.setAttribute('aria-expanded', 'false');
    return true;
  };
  if (selector && selTrigger) {
    selTrigger.addEventListener('click', () => {
      if (closeSelector()) return;
      closeMega();
      [selector, overlay].forEach((el) => el && el.classList.add('is-shown'));
      reflow(selector);
      [selector, overlay].forEach((el) => el && el.classList.add('is-in'));
      selTrigger.setAttribute('aria-expanded', 'true');
    });
    selector.querySelector('.site-selector__close').addEventListener('click', () => { closeSelector(); selTrigger.focus(); });
    if (overlay) overlay.addEventListener('click', closeSelector);
    const field = selector.querySelector('.site-selector__input');
    const rows = [...selector.querySelectorAll('.site-selector__list li')];
    field.addEventListener('input', () => {
      const q = field.value.trim().toLowerCase();
      let shown = 0;
      rows.forEach((r) => { const hit = !q || r.textContent.toLowerCase().includes(q); r.classList.toggle('is-hidden', !hit); shown += hit ? 1 : 0; });
      selector.classList.toggle('is-empty', shown === 0);
    });
  }

  /* close paths: Escape (focus back on the trigger), a click outside the header */
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const li = items.find((x) => x.classList.contains('active'));
    if (li) { closeMega(); trigger(li).focus(); }
    if (closeSelector()) selTrigger.focus();
    closeSearch();
  });
  document.addEventListener('click', (e) => { if (!header.contains(e.target)) closeMega(); });

  /* mobile drawer: slides in, locks the page scroll, focus moves into it; one level shown at a time */
  const burger = header.querySelector('.site-header__menu-btn');
  const nav = header.querySelector('.site-header__nav');
  const drawerLevels = () => header.querySelectorAll('.site-header__drawer li.is-open');
  const closeDrawer = () => {
    header.classList.remove('is-drawer-open', 'is-drawer-in'); root.classList.remove('has-drawer-open');
    drawerLevels().forEach((li) => { li.classList.remove('is-open'); li.firstElementChild.setAttribute('aria-expanded', 'false'); });
    burger.setAttribute('aria-expanded', 'false');
  };
  if (burger && nav) {
    burger.addEventListener('click', () => {
      if (header.classList.contains('is-drawer-open')) { closeDrawer(); return; }
      header.classList.add('is-drawer-open'); root.classList.add('has-drawer-open');
      reflow(nav); header.classList.add('is-drawer-in');
      burger.setAttribute('aria-expanded', 'true');
      const first = nav.querySelector('.site-header__drawer > li > a');
      if (first) first.focus();
    });
  }
  header.querySelectorAll('.site-header__drawer a.has-levels').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault(); a.parentElement.classList.add('is-open'); a.setAttribute('aria-expanded', 'true');
  }));
  header.querySelectorAll('.site-header__drawer .drawer__back a').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    const li = a.closest('li.is-open');
    if (li) { li.classList.remove('is-open'); li.firstElementChild.setAttribute('aria-expanded', 'false'); li.firstElementChild.focus(); }
  }));
})();
