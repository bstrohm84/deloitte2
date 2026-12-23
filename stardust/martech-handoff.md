# Martech hand-off

Everything below is scaffolded **off**. To ship it, set `enabled: true` on `consent.cmp` and on each route in `stardust/martech-contract.json`, then re-run `deploy/scripts/martech-scaffold.mjs` and `dynamics/scripts/dynamics-check.mjs` to confirm the enabled tags load. Enabled tags load on `www.deloitte.com` only; preview with `?martech=on` (add `&consent=accept` to grant every category).

## Consent

- **CMP:** OneTrust · `data-domain-script` = `0196012b-fc7d-749d-8e76-3b09297be422`
- **Model `owner-decision`:** no evidence of consent gating inside the tag manager. Keep the source behaviour (route `category` null), or set a route `category` to a consent group id to load that tag manager only once the group is granted.
- **Google Consent Mode:** consent-mode calls in `tags/www.googletagmanager.com-gtm-GTM-M3GCS24P.js`, `tags/www.googletagmanager.com-gtm-GTM-5KS878.js`. Check it with the owner before gating a route on a category.
- **Categories** (default rule set of 2 geo rule sets — the CMP applies them, nothing to port): `1` Strictly necessary cookies (always active) · `2` Analytics and performance cookies (inactive) · `3` Functional cookies (inactive) · `5` Social Media Cookies (inactive) · `4` Advertising and targeting cookies (inactive) · `6` Test (inactive)

## Routes

| id | vendor | src | CMP groups listing its host | enabled |
|---|---|---|---|---|
| adobe-launch | Adobe Launch | `https://assets.adobedtm.com/867a1b8828a8/7a15730b46dc/launch-670b0f7c7fb6.min.js` | 2, 4 | false |
| google-tag-manager | Google Tag Manager | `https://www.googletagmanager.com/gtm.js?id=GTM-M3GCS24P&l=psDelDataLayer` | — | false |

Also seen, not routed (loaded by the tag manager or inline on the source — confirm each still fires): analytics: Google Analytics / Ads · analytics: session replay · RUM: Akamai mPulse · feedback: survey / VoC badge · marketing: ad / retargeting pixel.

## Rewrite before go-live

These read the old URLs or DOM and will not match the migrated pages:
- rule `RL013a7f0b1ddf4791913428b911b9ebde` ACDL search page, search results click, no search results — selectors `.cmp-oe-search-page__search .cmp-search-list .cmp-search-list__item .cmp-search-list__content a, .cmp-di-search-list__headline a, .cmp-search-list li .cmp-search-list__item.BI-search\u2014result a`
- rule `RL09c082927e8f40babd66dfb318a46520` ACDL - mydeloitte unsubFeedback — selectors `#unsubscribe-modal-button.aac-unsubscribe-survey`
- rule `RL0a6cf6dc2e7b489a91af4d93a89f41de` SDK -promo animation slider - button click — selectors `.cmp-promo .cmp-btn .button-container a`
- rule `RL15ee99d3316d4bb8bb668727fafa6a86` ACDL - mydeloitte ProgressiveProfileSaveClick — selectors `.progressive-profile-wrapper .progressive-profile-form #email-updates-btn-finish,.progressive-profile-wrapper .progressive-profile-form #email-updates-btn-continue`, `#complete-reg-btn`
- rule `RL315fb3c3e13847bbab084d65b60f1b57` SDK - Hamburger Navigation - L1, L2, L3, L4  Clicks Tracking - DI — selectors `.cmp-di-header--hamburger-menu__list > .cmp-di-header--hamburger-menu__list-item > a, .cmp-di-header--hamburger-menu__accordion-trigger, .cmp-di-header--hamburger-menu-sub__list > .cmp-di-header--hamburger-menu__list-item > a, .cmp-di-header--hamburger-menu__accordion-trigger-child, .cmp-di-header--hamburger-menu-tertiary__list > .cmp-di-header--hamburger-menu-tertiary__list-item > a`
- rule `RL3261042c5a584cafa6b9143b56c2669d` ACDL - Accordion, Tab, Slider, Dual-slider, Mosaic, filter load more ,show more — selectors `.cmp-premium-event-speaker__load-more-button, .cmp-sessions__load-more-button, .cmp-press-releases__loadmore-button, .cmp-blog-post__load-more-button,.cmp-di-aside__control__label.js-cmp-di-aside__control__label, .cmp-event-details__load-more-button`, `.cmp-di-accordion__item cmp-di-accordion__item--icon-right.active`, `.cmp-slider__controls .cmp-slider__prevnext .cmp-slider__next, .cmp-slider__controls .cmp-slider__prevnext .cmp-slider__prev, .cmp-dual-slider-v2__prevnext .cmp-dual-slider-v2__prev ,  .cmp-dual-slider-v2__prevnext .cmp-dual-slider-v2__next`
- rule `RL34c3d0aab7904c98943de2490c9b21cd` ACDL -MyDEmailSubscriptionsonSubPage — selectors `#collapseEmailPref .card-body .Primary-button`
- rule `RL3f67dcf293ec4fc5a20d8356d0aa5ca3` ACDL - mydDbrief Retry click — selectors `#dbriefModal #retry-button`
- rule `RL4314adb2386a40dfa69c4af6f2a8d5c0` ACDL - profile modal DI — selectors `.cmp-di-profile-promo__name a`
- rule `RL46c3da9c8a4b480e9c9399caf50f347e` ACDL - MyDAcctDeactivate &deactivate survey — selectors `#modal-close-account .aac-close-account`, `#modal-close-account-survey .aac-close-account-survey`
- rule `RL4d2f9d6c00cd4df09cd196ff0f6fc5f2` ACDL - disable motion — selectors `.custom--playpause--icon, .reduce-motion-toggle .cmp-reduce-motion__toggle-button`
- rule `RL5deba2f29c0445bbb20a90a99f6fed8b` SDK Mosaic — selectors `.cmp-mosaic-grid__cell a:not([data-bs-toggle]), .cmp-modal__basic .cmp-modal__footer a, .cmp-mosaic-grid__panel__inner .cmp-mosaic-grid__title h4`
- rule `RL6bdcb5af28904215bee06ffdbd727191` ACDL multimedia promo video end — selectors `.cmp-multimedia-promo__container-video video`
- rule `RL79b315cfca8d4d3b9f2db2796e77203b` ACDL Multi-step Form |  Complete — selectors `.guideFieldWidget button.submit`
- rule `RL7ee0fbbc6e1548aebfe50ede0242d598` ACDL - Nudge Impression — selectors `.cmp-cta__img--popover.cmp-cta--visible`
- rule `RL881ac368bb4d4f4581252c37982b878f` SDK local and footer nav — selectors `.cmp-local-nav__subnav-item a,.cmp-linklist-multinav__subnav-item a`
- rule `RL8fa3ec1cc4e94aa7b7fe4fc973bad021` ACDL filter apply button — selectors `.cmp-floating-filter__btn, .cmp-filter-popup__footer-button`
- rule `RL93656eafa4334647bc98fcec2a722baf` SDK|Multistep form Start — selectors `.col-md-1.col-sm-1.wizard-nav-arrow.wizard-nav-next`
- rule `RL9437d0c3612f4b92bcbd3775476b7dc0` ACDL - mydeloitte standardRecommendation&targetedPromoClick — selectors `a[href*='?icid=mf_sr']`, `a[href*='?icid=md_']`, `a[href*='?mdc=Feed_Click']`
- rule `RL9b9e1d530b1340608b4c67c9a1e77187` ACDL - Search Pagination — selectors `.cmp-search-pagination .cmp-search-pagination__item`
- rule `RLa4dfefd47eeb4c689120c0368eafbc12` ACDL - myD Bookmark click — selectors `.aac-bookmark`, `.aac-unbookmark`
- rule `RLacf3675230a94792956b663582a4765c` ACDL - mydeloitte progressiveProfileSubSave — selectors `.progressive-profile-wrapper .progressive-profile-form #profile-subscriptions #save-new-profile-page`
- rule `RLc59d11d0a12946aa98127c7e358dd99b` ACDL - Search Facet — selectors `.cmp-search-page-facets__item`
- rule `RLc6894deae82948e09c6ff37a806b657a` SDK - Nudge CTA Click — selectors `.cmp-cta__img--popover .cmp-cta__button-container a`
- rule `RLc6f69d3612844f2892a9059710e7cc8b` ContactUs submit - emailHash — selectors `#guideContainer-rootPanel-submit___widget`
- rule `RLcd7fdf0dd3e146cd862ffeec80293e62` ACDL Multi Use Filter Facet — selectors `.cmp-advanced-filter-bar__nav-list-item a`
- rule `RLceeaf3ea8bf8465fa8ce42ee397e7731` SDK CTA & promo — selectors `a.promo-focus,a.cmp-promo-tracking,.headerBanner a.cmp-promo-tracking,#filter-results a.cmp-promo-tracking,.featuredauthor a.cmp-promo-tracking, #section-trending  .img-container a,  #section-trending .details-list a, .multimediapromov2 .cmp-multimedia-promo__link a, .cmp-header__featured-articles .promo a, .promocontainerv2  .cmp-multimedia-promo__container-text a, .multimedia-promo a, .dynamic-promo-container .cmp-promo-container__content .cmp-promo-container__content-item, .eventspromo .cmp-events-promo__links a.cmp-events-promo__view-details ,#filterV2 .cmp-all-content-events__card-wrapper .promo a, .cmp-profile-promo__name a, .cmp-profile-promo__image a, .cmp-profile-promo__container .cmp-profile-promo__speaker-link`, `.cmp-cta__.cmp-cta .button-container a, .cmp-sticky-bar__inner .button-container a:not([data-eventtype]), .cmp-cta__button-container .cmp-btn .button-container a, .button-container a[data-btn-linktype], .cmp-btn__link .button-container a`, `.standard-copy-call-to-action a`
- rule `RLcf71f553054345c98d62775b1794ce91` SDK - Primary Navigation - L1, L2, L3, L4  Clicks Tracking — selectors `.cmp-header__primary-nav-link, .cmp-header__subnav-tab ul li a, .cmp-header__subnav-tab-content-list a[href], .cmp-local-nav__list a, a.cmp-link-list-v3__content__list-item-label, .cmp-linklist-multinav__list-item a[href]`
- rule `RLd76d4d2bd32b4a508a841951ee576b89` ACDL Custom Form | Start — selectors `#guideContainerForm`
- rule `RLd990b6a0b3b34a15bb2243d562425c5a` ACDL Clear Filter — selectors `.cmp-filter-popup__footer-button.cmp-filter-popup__footer-button--outline`
- rule `RLeb7f4b5613f24449912827a2c53f89f2` SDK - Primary Navigation - L1, L2, L3, L4  Clicks Tracking - DI — selectors `.cmp-di-header__primary-nav-link, .cmp-di-header__subnav-link`
- rule `RLf3d80dfb67e6464eba9e333eee8b6584` ACDL - MyDEmailUnsubscriptiononSubPage — selectors `#unsubscribe-button`, `#collapseEmailPref .card-body .Primary-button`
- rule `RLf52d2b904881452fbf320c2c58421785` MyDsub/unsub direct call — selectors `.email-subscriptions .aac-subscriptions-page-save`
- rule `RLf80406c82184420bb69d6bff7d45e39b` Session storage event registration start — selectors `.event-details-header-banner .button-container a,.eventspromo .cmp-events-promo__links a, .events-sticky-bar-btn .button-container a, .dynamic-promo-container .eventspromo .cmp-events-promo__link`
- rule `RLf946caaa1f9b4f33bb2ea5f319a3ed7b` ACDL inpage nav, breadcrumbs,linklist — selectors `.cmp-breadcrumbs .cmp-breadcrumbs__list .cmp-breadcrumbs__list-item a `, `.cmp-in-page-nav__links li a`
- rule `RLfb172c5f304a428badcd1b0f5fa51d31` session storage link list — selectors `.cmp-link-list-v3__content__list-container .cmp-link-list-v3__content__list-item-label, .cmp-link-list-v3__dropdown-item a, .cmp-link-list-v3__content__list-item a`
- data element `sliderpromopostion` — selectors `.cmp-promo .cmp-btn .button-container a`
- data element `formSubmissionError` — selectors `.guideFieldError`
- data element `duplicate-step-tracker` — selectors `.wizard-navigators li[aria-selected=`

## Data layer

The source pages expose `adobeDataLayer`, `dataLayer`, `psDelDataLayer`; keep the same global names.
Adobe Launch rules fire on data-layer pushes; the migrated pages must push the same events: `contact us completes` (2) · `custom form completes` (2) · `rfp completes` (2) · `nudge view` (1) · `nudge close` (1) · `phone number clicks` (1) · `email link click` (1) · `social interactions` (1) · `get in touch starts` (1) · `get in touch completes` (1) · `contact us starts` (1) · `rfp starts` (1) · `event registration completes` (1) · `event registration starts` (1) · `forms|form error` (1) · `custom form starts` (1) · `event registration external` (1) · `profile modal open` (1) · `office location phone click` (1) · `view webinar` (1) · `multi step form complete` (1) · `multi step form start` (1) · `subscribe starts` (1) · `subscribe complete` (1) · `podcast starts` (1) · `podcast completes` (1) · `video complete` (1) · `file downloads` (1) · `video starts` (1) · `infographic interactions` (1) · `print` (1) · `video transcript downloads` (1) · `50% video view` (1) · `unsubscriptions` (1) · `social share` (1) · `tab click` (1) · `accordion click` (1) · `slider click` (1) · `dual animation slider click` (1) · `mosaic click` (1) · `filter show more click` (1) · `breadcrumbs click` (1) · `apply filter click` (1) · `internal search result clicks` (1) · `in-page navigation click` (1) · `show more click` (1) · `link list click` (1) · `play motion button` (1) · `pause motion button` (1) · `enable motion` (1) · `disable motion` (1) · `useful poll-yes` (1) · `useful poll-no` (1) · `internal search pagination click` (1) · `internal search facet click` (1) · `filter facet click` (1) · `Account Login Start` (1) · `Account Registration Start` (1) · `Dbrief Signin` (1) · `mydeloitte login` (1) · `mydeloitte registration success` (1) · `bookmark` (1) · `unbookmark` (1) · `dbriefs retry click` (1) · `dbriefs registration success` (1) · `dbriefs login success` (1) · `profile additional details submit` (1) · `profile error` (1) · `profile save` (1) · `myd thank you form load` (1) · `mydeloitte promo click` (1) · `subscription error` (1) · `unsubscribe survey` (1) · `myDeloitte Account Deactivation survey` (1) · `myDeloitte Account Deactivation` (1) · `Dashboard` (1) · `subscribe start` (1) · `subscriptions` (1) · `scroll 25%` (1) · `scroll 50%` (1) · `scroll 75%` (1) · `internal searches` (1) · `no search results` (1) · `pageload` (1).
GTM-M3GCS24P (read by the model, not parsed) rules fire on data-layer pushes; the migrated pages must push the same events: `gtm.js` (2) · `gtm.click` (1) · `gtm.linkClick` (1) · `gtm.scrollDepth` (1) · `gtm.video` (1) · `gtm.timer` (1).
GTM-5KS878 (read by the model, not parsed) rules fire on data-layer pushes; the migrated pages must push the same events: `gtm.js` (1).
Rules in Google Tag Manager were not parsed. Read each library listed in `martech/tags.json` and record its rules and data elements in the contract's `tagNotes`, keyed by tag manager, each citing where it was read (`from`); until then their triggers and events come from the tagging plan.
Ask the owner for the tagging plan (solution design reference): each event, its payload and the interaction that pushes it. With it, add each push in the block that owns the interaction.

- rule `RL1582c0ca32c14bf59ac970a33a751cb3` SDK - Nudge - Impression & Dismiss — listens for `nudge view`, `nudge close`
- rule `RL19a4256c5bca4d56a95fb922f51bce77` Target - Custom Form Complete - Render Proposition — listens for `contact us completes`, `custom form completes`, `rfp completes`
- rule `RL1f0e31ef022643d0b9af98a8e30ae9e6` SDK (profile,phone,email) &forms(start&complete)&form error — listens for `phone number clicks`, `email link click`, `social interactions`, `get in touch starts`, `get in touch completes`, `contact us starts`, `rfp starts`, `contact us completes`, `rfp completes`, `custom form completes`, `event registration completes`, `event registration starts`, `forms|form error`, `custom form starts`, `event registration external`, `profile modal open`, `office location phone click`, `view webinar`, `multi step form complete`, `multi step form start`, `subscribe starts`, `subscribe complete`
- rule `RL2734dc7d838140b7b522f323711a2afb` SDK call(video ,podcast,infogram,download) — listens for `podcast starts`, `podcast completes`, `video complete`, `file downloads`, `video starts`, `infographic interactions`, `print`, `video transcript downloads`, `50% video view`
- rule `RL41099ecb62f34b5da29ba31749004ae2` SDK call(MyDeloitte - Unsubscriptions)  — listens for `unsubscriptions`
- rule `RL5cdeba2abbf542698cb7a7a09b9df58c` SDK call(usability &navigation actions,polls) — listens for `social share`, `tab click`, `accordion click`, `slider click`, `dual animation slider click`, `mosaic click`, `filter show more click`, `breadcrumbs click`, `apply filter click`, `internal search result clicks`, `in-page navigation click`, `show more click`, `link list click`, `play motion button`, `pause motion button`, `enable motion`, `disable motion`, `useful poll-yes`, `useful poll-no`, `internal search pagination click`, `internal search facet click`, `filter facet click`
- rule `RL63b72273d9c04605ba2765837ed06e4a` SDK call(MyDeloitte) — listens for `Account Login Start`, `Account Registration Start`, `Dbrief Signin`, `mydeloitte login`, `mydeloitte registration success`, `bookmark`, `unbookmark`, `dbriefs retry click`, `dbriefs registration success`, `dbriefs login success`, `profile additional details submit`, `profile error`, `profile save`, `myd thank you form load`, `mydeloitte promo click`, `subscription error`, `unsubscribe survey`, `myDeloitte Account Deactivation survey`, `myDeloitte Account Deactivation`, `Dashboard`, `subscribe start`
- rule `RL68666089749e4b6198658d763df72f5b` SDK call(MyDeloitte - Subscriptions) — listens for `subscriptions`
- rule `RLa37aff8f4dd04c76a33e0b4e3d12e53b` SDK call(scroll&Search) — listens for `scroll 25%`, `scroll 50%`, `scroll 75%`, `internal searches`, `no search results`
- rule `RLe1d237bee64a433a8c19f3aec4b86d33` SDK call(pageload) — listens for `pageload`
- GTM-M3GCS24P rule Floodlight counter tags (42 × __flc) — listens for `gtm.click`, `gtm.linkClick`, `gtm.scrollDepth` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-M3GCS24P.js resource.tags[function=__flc], triggers __cl (43) / __lcl (30) / __sdl (5)
- GTM-M3GCS24P rule Google Ads conversion linker + Google tag (AW-933697776, AW-11469236030, AW-1070328667) — listens for `gtm.js` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-M3GCS24P.js resource.tags[function=__googtag|__gclidw]
- GTM-M3GCS24P rule Bing UET (2 × __baut) and LinkedIn Insight (2 × __bzi) — listens for `gtm.js` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-M3GCS24P.js resource.tags[function=__baut|__bzi]
- GTM-M3GCS24P rule YouTube video listener (__ytl) and timer (__tl) — listens for `gtm.video`, `gtm.timer` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-M3GCS24P.js resource.tags[function=__ytl|__tl]
- GTM-5KS878 rule Google tag G-VCBZ6K45WC + Ads conversion (__awct) + conversion linker — listens for `gtm.js` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-5KS878.js resource.tags[function=__googtag|__awct|__gclidw]

## Tag-manager notes (read by the model, not parsed)

**GTM-M3GCS24P:**
- [object Object]

**GTM-5KS878:**

Confirm everything read by the model against the owner's tagging plan.

## Web SDK (aem-martech)

The source runs the Adobe Experience Platform Web SDK from the Launch extension 2.38.0 (managed library, self-hosted build supported). The `aem-martech` plugin can load it on the migrated site instead. It is off; the routes above stay the default.

- **orgId:** `BEAD1EB7647ED25F0A495C7C@AdobeOrg` · **instance:** `alloy` · **edge domain:** **not found — fill it in the contract**
- **datastreamId:** `58313e33-9188-4f2a-930a-f1a46a5db721`
- **defaultConsent:** source `%Cookie consent%`; the plugin defaults to `pending` and sends nothing until `updateUserConsent`. With `aemMartech.category` set, the scaffold starts the SDK `pending` whatever this value and grants `collect` once the CMP grants that group; without a category, this value applies as is. Launch rules that call `setConsent` on the source are not read — set the category to keep a consent gate.

To switch: (1) `git subtree add --squash --prefix plugins/martech https://github.com/adobe-rnd/aem-martech.git main`; (2) in Launch, set the Web SDK extension to the self-hosted build with the same instance name and publish — otherwise the SDK loads twice; (3) set `aemMartech.enabled` and leave the `adobe-launch` route disabled (the plugin loads `launchUrls`); (4) re-run the scaffold.

## Personalization (Target)

Target decisions come through the Web SDK (rules `RLd0802c883d724e86be936a911296baf4` render them). To keep them: with `aemMartech` switched on, set `target.enabled` and re-run the scaffold. The plugin then fetches decisions in the eager phase and hides the page until they apply; check LCP and flicker on preview.
`target` stays off until then.
