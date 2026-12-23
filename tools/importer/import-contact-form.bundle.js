/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-contact-form.js
  var import_contact_form_exports = {};
  __export(import_contact_form_exports, {
    default: () => import_contact_form_default
  });

  // tools/importer/parsers/hero-title.js
  function text(el) {
    return (el && el.textContent ? el.textContent : "").replace(/\s+/g, " ").trim();
  }
  function absoluteDam(href) {
    if (href && href.startsWith("/content/dam/")) return `https://www.deloitte.com${href}`;
    return href;
  }
  function parse(element, { document }) {
    const title = text(element.querySelector(".cmp-title__text, h1"));
    if (!title) return;
    const cell = [];
    const h1 = document.createElement("h1");
    h1.textContent = title;
    cell.push(h1);
    const updated = text(element.querySelector(".cmp-last-updated-title"));
    if (updated) {
      const p = document.createElement("p");
      p.textContent = updated;
      cell.push(p);
    }
    element.querySelectorAll("div.button").forEach((btn) => {
      const link = btn.querySelector("a[href]");
      const label = text(link || btn);
      if (!label) return;
      const p = document.createElement("p");
      if (link) {
        const a = document.createElement("a");
        a.setAttribute("href", absoluteDam(link.getAttribute("href")));
        a.textContent = label;
        p.append(a);
      } else {
        p.textContent = label;
      }
      cell.push(p);
    });
    const name = element.classList.contains("dcom-theme2-14") ? "hero-title" : "hero-title (light)";
    element.replaceWith(WebImporter.Blocks.createBlock(document, { name, cells: [[cell]] }));
  }

  // tools/importer/parsers/contact-form.js
  var HIDDEN_LABELS = /^(form id|form name|dcom form .*|notification email recipient|empty)$/i;
  function text2(el) {
    return (el && el.textContent ? el.textContent : "").replace(/\s+/g, " ").trim();
  }
  function isHidden(node, form) {
    let x = node;
    while (x && x !== form) {
      if (x.classList && (x.classList.contains("hidden") || x.classList.contains("guideHidden"))) return true;
      const style = x.getAttribute && x.getAttribute("style") || "";
      if (/display:\s*none/.test(style) && x.classList && x.classList.contains("guideFieldNode")) return true;
      x = x.parentElement;
    }
    return false;
  }
  function optionsList(document, values) {
    const ul = document.createElement("ul");
    values.forEach((v) => {
      const li = document.createElement("li");
      li.textContent = v;
      ul.append(li);
    });
    return ul;
  }
  function selectOptions(node) {
    const select = node.querySelector("select");
    let values = select ? [...select.querySelectorAll("option")].filter((o) => o.getAttribute("value") && !o.hasAttribute("data-empty-option")).map((o) => text2(o)) : [];
    if (!values.length) {
      values = [...node.querySelectorAll('li.custom-option, [role="option"]')].map((o) => text2(o));
    }
    return values.filter((v) => v && !/^select\b/i.test(v));
  }
  function isRequired(node) {
    return [...node.querySelectorAll('select, textarea, input:not([type="hidden"])')].some((c) => c.getAttribute("aria-required") === "true" || c.hasAttribute("required"));
  }
  function markRequired(row, node, label) {
    if (/\*\s*$/.test(label) || !isRequired(node)) return row;
    while (row.length < 4) row.push("");
    row.push("required");
    return row;
  }
  function introRows(document, element) {
    const rows = [];
    let prev = element.previousElementSibling;
    const intro = [];
    while (prev && prev.matches("div.title-v2, div.subtitle-v2, div.text-v2")) {
      intro.unshift(prev);
      prev = prev.previousElementSibling;
    }
    intro.forEach((el) => {
      if (!text2(el)) {
        el.remove();
        return;
      }
      const nodes = [];
      if (el.matches("div.text-v2")) {
        const body = el.querySelector(".cmp-text") || el;
        nodes.push(...body.children);
      } else {
        const h = document.createElement(el.matches("div.title-v2") ? "h2" : "h3");
        h.textContent = text2(el);
        nodes.push(h);
      }
      rows.push([nodes]);
      el.remove();
    });
    return rows;
  }
  function parse2(element, { document }) {
    const form = element.querySelector("form") || element;
    const rows = introRows(document, element);
    const nodes = [...form.querySelectorAll(".guideFieldNode")].filter((n) => !n.parentElement.closest(".guideFieldNode"));
    let submit = "";
    nodes.forEach((node) => {
      if (isHidden(node, form)) return;
      const labelEl = node.querySelector(":scope > .guideFieldLabel label, :scope > .guideFieldLabel");
      const label = text2(labelEl);
      const cls = node.classList;
      if (cls.contains("guideButton")) {
        submit = text2(node.querySelector("button")) || submit;
        return;
      }
      if (cls.contains("guideTermsAndConditions")) {
        const content = node.querySelector(".guide-tnc-content");
        if (!text2(content)) return;
        const cell = [...content.querySelectorAll("p")];
        rows.push([cell.length ? cell : content, "checkbox"]);
        return;
      }
      if (!label || HIDDEN_LABELS.test(label)) return;
      if (cls.contains("guideCheckBox") || cls.contains("guideRadioButton")) {
        const opts = [...node.querySelectorAll(".guideWidgetLabel label")].map((l) => text2(l)).filter(Boolean);
        if (opts.length) rows.push(markRequired([label, "radio", optionsList(document, opts)], node, label));
        else rows.push(markRequired([label, "checkbox"], node, label));
        return;
      }
      if (cls.contains("guideDropDownList")) {
        const opts = selectOptions(node);
        rows.push(markRequired(opts.length ? [label, "select", optionsList(document, opts)] : [label, "select"], node, label));
        return;
      }
      const control = node.querySelector('textarea, input:not([type="hidden"])');
      let type = "text";
      if (control && control.tagName === "TEXTAREA") type = "textarea";
      else if (control && control.getAttribute("type") === "email") type = "email";
      else if (/phone/i.test(label)) type = "tel";
      rows.push(markRequired([label, type], node, label));
    });
    rows.push([submit || "Submit", "submit"]);
    const width = Math.max(...rows.map((r) => r.length));
    rows.forEach((r) => {
      while (r.length < width) r.push("");
    });
    element.replaceWith(WebImporter.Blocks.createBlock(document, { name: "contact-form", cells: rows }));
  }

  // tools/importer/parsers/cards-link.js
  function text3(el) {
    return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
  }
  function makeLink(document, a) {
    const link = document.createElement("a");
    link.setAttribute("href", a.getAttribute("href"));
    link.textContent = text3(a);
    return link;
  }
  function linksParagraphs(document, root) {
    const out = [];
    [...root.querySelectorAll("a[href]")].filter((a) => text3(a)).forEach((a) => {
      const p = document.createElement("p");
      p.append(makeLink(document, a));
      out.push(p);
    });
    return out;
  }
  function fromDownload(document, item) {
    const body = [];
    const title = item.querySelector(".cmp-download__title");
    if (text3(title)) {
      const h = document.createElement("h3");
      h.textContent = text3(title);
      body.push(h);
    }
    const desc = item.querySelector(".cmp-download__description, .cmp-download__text");
    if (text3(desc)) {
      const p = document.createElement("p");
      p.textContent = text3(desc);
      body.push(p);
    }
    const linkRoot = item.querySelector(".cmp-download__text-links, .cmp-download__action") || item;
    body.push(...linksParagraphs(document, linkRoot));
    return body;
  }
  function fromGeneric(document, item) {
    const body = [];
    const heading = item.querySelector('h1, h2, h3, h4, h5, h6, [class*="__title"], [class*="__name"]');
    if (text3(heading)) {
      const h = document.createElement("h3");
      const a = heading.querySelector("a[href]");
      if (a) h.append(makeLink(document, a));
      else h.textContent = text3(heading);
      body.push(h);
    }
    const lines = [...item.querySelectorAll('p, [class*="__title"], [class*="__subtitle"], [class*="__desc"], [class*="__bio"]')].filter((el) => text3(el) && el !== heading && !(heading && (heading.contains(el) || el.contains(heading)))).filter((el) => !el.querySelector("a") || text3(el) !== [...el.querySelectorAll("a")].map(text3).join(" "));
    lines.filter((el, i, all) => !all.some((o) => o !== el && o.contains(el))).forEach((el) => {
      if (el.tagName === "P") {
        body.push(el);
        return;
      }
      const p = document.createElement("p");
      p.textContent = text3(el);
      body.push(p);
    });
    [...item.querySelectorAll("a[href]")].filter((a) => text3(a) && !(heading && heading.contains(a)) && !a.closest("p")).forEach((a) => {
      const p = document.createElement("p");
      p.append(makeLink(document, a));
      body.push(p);
    });
    return body;
  }
  var HYPERLINKED_CTA = "div.cta.cmp-cta__standard-img--hyperlinked";
  function ctaImage(document, cta) {
    const img = cta.querySelector(".cmp-cta__img-container img");
    let src = img && img.getAttribute("src");
    if (!src || src.startsWith("data:")) {
      const dm = cta.querySelector("[data-asset-path][data-imageserver]");
      if (dm) {
        const mods = dm.getAttribute("data-urlmodifiers") || "";
        src = `${dm.getAttribute("data-imageserver")}${dm.getAttribute("data-asset-path")}?$Responsive$${mods ? `&${mods}` : ""}&wid=400&dpr=off`;
      }
    }
    if (!src) return "";
    const image = document.createElement("img");
    image.setAttribute("src", src);
    image.setAttribute("alt", img && img.getAttribute("alt") || "");
    return image;
  }
  function fromHyperlinkedCta(document, cta) {
    const title = text3(cta.querySelector(".cmp-title__text, h1, h2, h3, h4, h5, h6"));
    if (!title) return null;
    const a = cta.querySelector("a[href]");
    const body = [];
    const h = document.createElement("h3");
    if (a) {
      const link = document.createElement("a");
      link.setAttribute("href", a.getAttribute("href"));
      link.textContent = title;
      h.append(link);
    } else {
      h.textContent = title;
    }
    body.push(h);
    const desc = text3(cta.querySelector(".element__secondary, .cmp-cta__description"));
    if (desc) {
      const p = document.createElement("p");
      p.textContent = desc;
      body.push(p);
    }
    return [ctaImage(document, cta), body];
  }
  function parseHyperlinkedCtas(element, document) {
    let ctas;
    if (element.matches(HYPERLINKED_CTA)) {
      ctas = [element];
      let next = element.nextElementSibling;
      while (next) {
        const after = next.nextElementSibling;
        if (next.matches(HYPERLINKED_CTA)) ctas.push(next);
        next = after;
      }
    } else {
      ctas = [...element.querySelectorAll(HYPERLINKED_CTA)];
    }
    const cells = ctas.map((c) => fromHyperlinkedCta(document, c)).filter(Boolean);
    ctas.forEach((c) => {
      if (c !== element) c.remove();
    });
    if (!cells.length) {
      element.remove();
      return;
    }
    const width = Math.max(...cells.map((r) => r.length));
    cells.forEach((r) => {
      while (r.length < width) r.unshift("");
    });
    element.replaceWith(WebImporter.Blocks.createBlock(document, { name: "cards-link", cells }));
  }
  function parse3(element, { document, params }) {
    if ((element.matches(HYPERLINKED_CTA) || element.querySelector(HYPERLINKED_CTA)) && !element.querySelector(".cmp-download__container, .swiper-slide")) {
      parseHyperlinkedCtas(element, document);
      return;
    }
    let items = [...element.querySelectorAll(".cmp-download__container")].filter((c, i, all) => !all.some((o) => o !== c && o.contains(c)));
    let build = fromDownload;
    if (!items.length) {
      items = [...element.querySelectorAll(".swiper-slide")];
      build = fromGeneric;
    }
    const cells = [];
    items.forEach((item) => {
      const body = build(document, item);
      if (!body.length) return;
      const img = build === fromGeneric ? item.querySelector("img") : null;
      if (img && img.getAttribute("src") && !img.getAttribute("src").startsWith("data:")) {
        const image = document.createElement("img");
        image.setAttribute("src", img.getAttribute("src"));
        image.setAttribute("alt", img.getAttribute("alt") || "");
        cells.push([image, body]);
      } else {
        cells.push(build === fromGeneric ? ["", body] : [body]);
      }
    });
    const width = Math.max(1, ...cells.map((r) => r.length));
    cells.forEach((r) => {
      while (r.length < width) r.unshift("");
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-link", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/deloitte-cleanup.js
  var CATALOG_CLEANUP_RULES = [
    { rule: '[id*="onetrust"]', type: "cookie-banner", exclude: [] },
    { rule: '[role="dialog"]', type: "popup", exclude: [] },
    { rule: 'body [class*="modal"]:not(nav *)', type: "popup", exclude: [] },
    { rule: 'body [class*="popup"]:not(nav *)', type: "popup", exclude: [] }
  ];
  var HIDDEN_AND_WIDGET_SELECTORS = [
    ".cmp-layout-container--hide",
    ".cmp-cta--hide",
    ".display-none",
    "div.configpage",
    '[id^="ZN_"]',
    ".QSIWebResponsive",
    // Pilot fix: analytics tracker (loaded live, absent from the catalog capture).
    '[src*="o11.tech"]',
    '[href*="o11.tech"]',
    // Pilot fix: ad/analytics tracking pixels injected at runtime.
    'img[src*="bat.bing.com"]',
    'img[src*="facebook.com/tr"]',
    'img[src*="doubleclick.net"]',
    'img[src*="px.ads.linkedin.com"]',
    'img[src*="analytics.twitter.com"]',
    'img[src*="t.co/i/adsct"]',
    // Validation fix: The Trade Desk tracker iframe (becomes a link on import).
    '[src*="adsrvr.org"]',
    '[href*="adsrvr.org"]',
    // Validation fix: hidden screen-reader helpers and the feedback widget.
    "#open-in-newwindow",
    "#open-in-newtab",
    '[data-component~="feedback-banner"]',
    ".cmp-feedback-banner"
  ];
  function markForDrop(root, selectors) {
    selectors.forEach((selector) => {
      const matches = safeQueryAll(root, selector);
      if (matches) matches.forEach((el) => el.setAttribute("data-excat-drop", ""));
    });
  }
  function removeTrackerImages(root) {
    const trackers = HIDDEN_AND_WIDGET_SELECTORS.filter((s) => s.startsWith("img["));
    trackers.forEach((selector) => {
      const matches = safeQueryAll(root, selector);
      if (!matches) return;
      matches.forEach((img) => {
        let node = img.closest("picture") || img;
        let parent = node.parentElement;
        node.remove();
        while (parent && parent.tagName === "P" && !parent.textContent.trim() && !parent.querySelector("img, picture, a, video, iframe")) {
          node = parent;
          parent = node.parentElement;
          node.remove();
        }
      });
    });
  }
  var MAIN_SELECTOR = 'main, [role="main"]';
  function normalizePath(url) {
    if (!url || typeof url !== "string") return null;
    try {
      const u = new URL(url, "https://www.deloitte.com/");
      let p = u.pathname.replace(/\/+$/, "");
      p = p.replace(/\.(plain\.)?html?$/i, "");
      return p.toLowerCase() || "/";
    } catch (e) {
      return null;
    }
  }
  function candidatePageUrls(document, payload) {
    const urls = [];
    const params = payload && payload.params || {};
    if (params.originalURL) urls.push(params.originalURL);
    if (payload && typeof payload.url === "string") urls.push(payload.url);
    const og = document.querySelector('meta[property="og:url"]');
    if (og && og.getAttribute("content")) urls.push(og.getAttribute("content"));
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && canonical.getAttribute("href")) urls.push(canonical.getAttribute("href"));
    try {
      const href = document.location && document.location.href;
      if (href && /^https?:/i.test(href)) urls.push(href);
    } catch (e) {
    }
    return urls;
  }
  function findPageKey(keys, document, payload) {
    if (!keys || !keys.length) return null;
    const byPath = /* @__PURE__ */ new Map();
    keys.forEach((k) => {
      const p = normalizePath(k);
      if (p && !byPath.has(p)) byPath.set(p, k);
    });
    const candidates = candidatePageUrls(document, payload);
    for (let i = 0; i < candidates.length; i += 1) {
      if (keys.includes(candidates[i])) return candidates[i];
      const p = normalizePath(candidates[i]);
      if (p && byPath.has(p)) return byPath.get(p);
    }
    return null;
  }
  function safeQueryAll(root, selector) {
    try {
      return [...root.querySelectorAll(selector)];
    } catch (e) {
      return null;
    }
  }
  function replayPageCleanup(document, payload) {
    const template = payload && payload.template || {};
    const pageCleanup = template.pageCleanup;
    if (!pageCleanup || typeof pageCleanup !== "object") return null;
    const key = findPageKey(Object.keys(pageCleanup), document, payload);
    if (!key) return null;
    const selectors = Array.isArray(pageCleanup[key]) ? pageCleanup[key] : [];
    selectors.forEach((selector) => {
      const matches = safeQueryAll(document, selector);
      if (!matches || matches.length !== 1) return;
      const [el] = matches;
      if (el === document.documentElement || el === document.body || el === document.head) return;
      const main = document.querySelector(MAIN_SELECTOR);
      if (main && el.contains(main)) return;
      el.remove();
    });
    return key;
  }
  function isExcluded(rule, pageKey, document, payload) {
    const list = rule.exclude || rule.excludePages || rule.excludedPages || [];
    if (!list.length) return false;
    if (pageKey && list.includes(pageKey)) return true;
    return !!findPageKey(list, document, payload);
  }
  function removeCatalogRulesOutsideMain(document, payload, pageKey) {
    const main = document.querySelector(MAIN_SELECTOR);
    CATALOG_CLEANUP_RULES.forEach((rule) => {
      if (isExcluded(rule, pageKey, document, payload)) return;
      const matches = safeQueryAll(document, rule.rule);
      if (!matches) return;
      matches.forEach((el) => {
        if (!el.isConnected) return;
        if (el === document.documentElement || el === document.body || el === document.head) return;
        if (main && (main === el || main.contains(el) || el.contains(main))) return;
        el.remove();
      });
    });
  }
  function removeAll(root, selectors) {
    selectors.forEach((selector) => {
      const matches = safeQueryAll(root, selector);
      if (matches) matches.forEach((el) => {
        if (el.isConnected) el.remove();
      });
    });
  }
  function transform(hookName, element, payload) {
    const document = element && element.ownerDocument || payload && payload.document;
    if (!document) return;
    if (hookName === "beforeTransform") {
      const pageKey = replayPageCleanup(document, payload);
      removeCatalogRulesOutsideMain(document, payload, pageKey);
      markForDrop(document, HIDDEN_AND_WIDGET_SELECTORS);
    }
    if (hookName === "afterTransform") {
      removeTrackerImages(document);
      removeAll(document, ["[data-excat-drop]"]);
      removeAll(document, [
        "a.cmp-skip-navigation-link",
        "header#header",
        "header",
        "footer",
        "div.breadcrumb-language-container",
        // Pilot fix: header welcome/geo notice and tracker helpers that sit outside <header>.
        "div.cmp-header__welcome",
        "div#header-default",
        "#open-in-newtab",
        // Pilot fix: the floating "Jump to" in-page nav is page chrome, not content.
        "div.in-page-navigation",
        'a[href*="o11.tech"]',
        'img[src*="o11.tech"]',
        'iframe[src*="o11.tech"]',
        '[src*="o11.tech"]',
        '[href*="o11.tech"]',
        "div.cmp-breadcrumbs",
        "nav.cmp-breadcrumbs__container",
        "div.sitelanguageselector",
        "div.cmp-sticky-bar",
        // In-page-nav widget: keep its links (catalog default content),
        // drop the decorative controls.
        "div.cmp-in-page-nav__mobile-backdrop",
        "div.cmp-in-page-nav__dots",
        "div.cmp-in-page-nav__bg-shape",
        "div.cmp-in-page-nav__section--device-toggle",
        // Video.js player chrome left inside media components.
        "div.vjs-control-bar",
        "div.vjs-text-track-display",
        "div.vjs-loading-spinner",
        "div.vjs-modal-dialog",
        "div.vjs-error-display",
        // Non-authorable nodes.
        "script",
        "style",
        "noscript",
        "link",
        "iframe.frc-i-agent",
        'iframe[id^="_hjSafeContext"]',
        'iframe[title="Api Service"]',
        "template"
      ]);
      const ATTRS = ["data-clientlibs", "data-component", "data-tracking", "data-analytics", "onclick", "data-original-title"];
      document.querySelectorAll(ATTRS.map((a) => `[${a}]`).join(",")).forEach((el) => {
        ATTRS.forEach((a) => el.removeAttribute(a));
      });
    }
  }

  // tools/importer/transformers/deloitte-sections.js
  var MARK_ATTR = "data-excat-section-id";
  var FIRST_ATTR = "data-excat-section-first";
  function queryFirst(document, selector) {
    try {
      return document.querySelector(selector);
    } catch (e) {
      return null;
    }
  }
  function isTaken(el, taken) {
    return taken.some((t) => t === el || t.contains(el) || el.contains(t));
  }
  function resolveSections(document, sections) {
    const taken = [];
    const resolved = [];
    sections.forEach((section) => {
      const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
      for (let i = 0; i < selectors.length; i += 1) {
        const sel = selectors[i];
        if (sel) {
          const el = queryFirst(document, sel);
          if (el && !isTaken(el, taken)) {
            taken.push(el);
            resolved.push({ section, el });
            return;
          }
        }
      }
    });
    resolved.sort((a, b) => {
      if (a.el === b.el) return 0;
      return a.el.compareDocumentPosition(b.el) & 4 ? -1 : 1;
    });
    return resolved;
  }
  function sectionEnd(marker) {
    let node = marker.nextElementSibling;
    while (node && node.tagName !== "HR") node = node.nextElementSibling;
    return node;
  }
  function transform2(hookName, element, payload) {
    const template = payload && payload.template || {};
    const sections = Array.isArray(template.sections) ? template.sections : [];
    if (sections.length < 2) return;
    const document = element && element.ownerDocument || payload && payload.document;
    if (!document) return;
    if (hookName === "beforeTransform") {
      const resolved = resolveSections(document, sections);
      for (let i = resolved.length - 1; i >= 0; i -= 1) {
        const { section, el } = resolved[i];
        if (!el.parentNode) continue;
        if (i > 0) {
          const hr = document.createElement("hr");
          if (section.style) hr.setAttribute(MARK_ATTR, section.id);
          el.parentNode.insertBefore(hr, el);
        } else if (section.style) {
          const hr = document.createElement("hr");
          hr.setAttribute(MARK_ATTR, section.id);
          hr.setAttribute(FIRST_ATTR, "true");
          el.parentNode.insertBefore(hr, el);
        }
      }
    }
    if (hookName === "afterTransform") {
      const byId = new Map(sections.map((s) => [s.id, s]));
      const markers = [...document.querySelectorAll(`hr[${MARK_ATTR}]`)];
      for (let i = markers.length - 1; i >= 0; i -= 1) {
        const marker = markers[i];
        const section = byId.get(marker.getAttribute(MARK_ATTR));
        if (section && section.style && marker.parentNode) {
          const meta = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          const before = sectionEnd(marker);
          if (before) before.parentNode.insertBefore(meta, before);
          else marker.parentNode.appendChild(meta);
        }
        if (marker.hasAttribute(FIRST_ATTR)) {
          marker.remove();
        } else {
          marker.removeAttribute(MARK_ATTR);
        }
      }
    }
  }

  // tools/importer/transformers/deloitte-drop-hidden.js
  function transform3(hookName, element, payload) {
    if (hookName !== "beforeTransform") return;
    const document = element && element.ownerDocument || payload && payload.document;
    if (!document) return;
    document.querySelectorAll("[data-excat-drop]").forEach((el) => {
      if (!el.isConnected) return;
      if (el === document.body || el === document.documentElement) return;
      let node = el.tagName === "IMG" ? el.closest("picture") || el : el;
      let parent = node.parentElement;
      node.remove();
      while (parent && parent.tagName === "P" && !parent.textContent.trim() && !parent.querySelector("img, picture, a, video, iframe")) {
        node = parent;
        parent = node.parentElement;
        node.remove();
      }
    });
  }

  // tools/importer/import-contact-form.js
  var PAGE_TEMPLATE = {
    "name": "contact-form",
    "urls": [
      "https://www.deloitte.com/us/en/contact/contact-us.html"
    ],
    "description": "Form page with an inquiry form and link cards",
    "blocks": [
      {
        "name": "hero-title",
        "instances": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid.dcom-theme2-11:has(> div.aem-Grid > div.content-width-1400--with-padding > div.aem-Grid > div.title-v2 h1):not(:has(div.aemformV2))"
        ]
      },
      {
        "name": "contact-form",
        "instances": [
          "div.bodyresponsivegridcontainer div.aemformV2:has(form)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/contact/contact-us.html": [
            "#page-89f6681350 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.layout--rtl.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0 > div > div.responsivegrid.layout--rtl.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.aemformV2.no-padding-left-right.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--7.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
          ]
        }
      },
      {
        "name": "cards-link",
        "instances": [
          "div.bodyresponsivegridcontainer div.cta.cmp-cta__standard-img--hyperlinked:has(.cmp-title__text)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/contact/contact-us.html": [
            "#page-89f6681350 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.layout--rtl.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0 > div > div:nth-child(2) > div > div:nth-child(2)",
            "#page-89f6681350 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.layout--rtl.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0 > div > div:nth-child(2) > div > div:nth-child(3)",
            "#page-89f6681350 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.layout--rtl.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0 > div > div:nth-child(2) > div > div:nth-child(4)"
          ]
        }
      }
    ],
    "sections": [
      {
        "id": "title-band",
        "name": "Title band",
        "selector": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid.dcom-theme2-11:has(> div.aem-Grid > div.content-width-1400--with-padding > div.aem-Grid > div.title-v2 h1):not(:has(div.aemformV2))"
        ],
        "style": null,
        "blocks": [
          "hero-title"
        ],
        "defaultContent": []
      },
      {
        "id": "contact-body",
        "name": "Form and quick links",
        "selector": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-1400--with-padding.layout--rtl:has(div.aemformV2)"
        ],
        "style": null,
        "blocks": [
          "contact-form",
          "cards-link"
        ],
        "defaultContent": [
          "div.text-v2"
        ]
      }
    ],
    "pageCleanup": {
      "https://www.deloitte.com/us/en/contact/contact-us.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ]
    }
  };
  var parsers = {
    "hero-title": parse,
    "contact-form": parse2,
    "cards-link": parse3
  };
  var sectionTransformers = [transform3, transform2];
  var fragmentTransformers = [];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var correctionTransformers = [];
  var transformers = [transform, ...lateTransformers, ...correctionTransformers];
  var earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
  var CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));
  function executeTransformers(hookName, element, payload, list = transformers) {
    var _a, _b;
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), { template: ((_b = (_a = payload.params) == null ? void 0 : _a.targets) == null ? void 0 : _b.template) || PAGE_TEMPLATE });
    list.forEach((fn) => {
      try {
        fn(hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template, url) {
    const pageBlocks = [];
    const pageKey = (u) => {
      try {
        const { origin, pathname } = new URL(u);
        return `${origin}${pathname.replace(/\/$/, "")}`;
      } catch (e) {
        return u;
      }
    };
    const key = pageKey(url);
    const claim = (blockDef, selector) => {
      let matches = [];
      try {
        matches = document.querySelectorAll(selector);
      } catch (e) {
        return;
      }
      matches.forEach((element) => {
        if (pageBlocks.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
        pageBlocks.push({ name: blockDef.name, selector, element });
      });
    };
    template.blocks.forEach((blockDef) => {
      const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey(u) === key);
      (entry ? entry[1] : []).forEach((selector) => claim(blockDef, selector));
    });
    template.blocks.forEach((blockDef) => (blockDef.instances || []).forEach((selector) => claim(blockDef, selector)));
    return pageBlocks;
  }
  function markPageTargets(payload) {
    const { document, params } = payload;
    executeTransformers("beforeTransform", document.body, payload, earlyTransformers);
    const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
      element.setAttribute("data-excat-block", String(i));
      return { name, selector };
    });
    const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
      const target = (section.selector || []).map((s) => {
        try {
          return document.querySelector(s);
        } catch (e) {
          return null;
        }
      }).find(Boolean);
      if (!target) return section;
      target.setAttribute("data-excat-section", String(i));
      return __spreadProps(__spreadValues({}, section), { selector: [`[data-excat-section="${i}"]`] });
    });
    params.targets = { blocks, template: __spreadProps(__spreadValues({}, PAGE_TEMPLATE), { sections }) };
  }
  var import_contact_form_default = {
    preprocess: (payload) => {
      if (CATALOG) markPageTargets(payload);
    },
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      params.fragments = [];
      if (!params.targets) markPageTargets(payload);
      const pageBlocks = params.targets.blocks.map((block, i) => __spreadProps(__spreadValues({}, block), { element: document.querySelector(`[data-excat-block="${i}"]`) })).filter((block) => block.element);
      executeTransformers("beforeTransform", main, __spreadProps(__spreadValues({}, payload), { pageBlocks }), lateTransformers);
      pageBlocks.forEach((block) => {
        if (!main.contains(block.element)) return;
        const parser = parsers[block.name];
        if (!parser) return;
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      });
      executeTransformers("afterTransform", main, payload);
      main.appendChild(document.createElement("hr"));
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      params.fragments.forEach(({ element }) => {
        executeTransformers("afterTransform", element, payload, earlyTransformers);
        WebImporter.rules.transformBackgroundImages(element, document);
        WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
      });
      const rawPath = new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html?$/, "");
      const path = WebImporter.FileUtils.sanitizePath(rawPath === "" ? "/index" : rawPath);
      return [{
        element: main,
        path,
        report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) }
      }, ...params.fragments];
    }
  };
  return __toCommonJS(import_contact_form_exports);
})();
