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

  // tools/importer/import-legal-info.js
  var import_legal_info_exports = {};
  __export(import_legal_info_exports, {
    default: () => import_legal_info_default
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

  // tools/importer/parsers/accordion-expand.js
  function pagePath(params) {
    let p = "/index";
    try {
      const u = new URL(params && params.originalURL || "", "https://www.deloitte.com/");
      p = u.pathname.replace(/\/$/, "").replace(/\.html?$/i, "") || "/index";
    } catch (e) {
    }
    if (WebImporter.FileUtils && WebImporter.FileUtils.sanitizePath) {
      p = WebImporter.FileUtils.sanitizePath(p);
    }
    return p;
  }
  function labelOf(item, document) {
    const head = item.querySelector(".cmp-accordion__item-head, .cmp-accordion__button");
    if (!head) return "";
    const heading = head.querySelector("h1, h2, h3, h4, h5, h6");
    if (heading) {
      const h = document.createElement(heading.tagName.toLowerCase());
      h.textContent = heading.textContent.trim();
      return h;
    }
    const title = head.querySelector(".cmp-title, .title-v2") || head;
    const p = document.createElement("p");
    p.textContent = title.textContent.trim();
    return p;
  }
  function panelContent(item) {
    const panel = item.querySelector(".cmp-accordion__panel, .cmp-accordion__item-body");
    if (!panel) return [];
    const out = [];
    const texts = [...panel.querySelectorAll(".cmp-text")];
    const seen = /* @__PURE__ */ new Set();
    [...panel.querySelectorAll(".cmp-text, img, picture, video, iframe, table")].forEach((el) => {
      if ([...seen].some((s) => s.contains(el))) return;
      if (el.tagName === "IMG" && el.closest("picture")) return;
      seen.add(el);
      if (el.classList && el.classList.contains("cmp-text")) {
        out.push(...[...el.children]);
      } else {
        out.push(el);
      }
    });
    if (!out.length && !texts.length) {
      const txt = panel.textContent.trim();
      if (txt) out.push(...[...panel.children]);
    }
    return out;
  }
  function isComplex(nodes) {
    return nodes.some((n) => n.matches && (n.matches("img, picture, video, iframe, table") || n.querySelector("img, picture, video, iframe, table")));
  }
  function parseDiAccordion(element, document) {
    const items = [...element.querySelectorAll(".cmp-di-accordion__item")].filter((it) => !it.parentElement.closest(".cmp-di-accordion__item"));
    const cells = [];
    items.forEach((item) => {
      const head = item.querySelector(".cmp-di-accordion__item-head");
      const heading = head && head.querySelector("h1, h2, h3, h4, h5, h6");
      const title = document.createElement(heading ? heading.tagName.toLowerCase() : "p");
      title.textContent = (heading || head || item).textContent.replace(/\s+/g, " ").trim();
      const panel = item.querySelector(".cmp-di-accordion__item-body");
      const content = [];
      if (panel) {
        panel.querySelectorAll("p, ul, ol, h2, h3, h4, h5, h6, table").forEach((n) => {
          if (n.parentElement.closest("p, ul, ol, table")) return;
          if (!n.textContent.trim() && !n.querySelector("img")) return;
          content.push(n);
        });
      }
      if (title.textContent && content.length) cells.push([title, content]);
    });
    if (!cells.length) return false;
    element.replaceWith(WebImporter.Blocks.createBlock(document, { name: "accordion-expand (endnotes)", cells }));
    return true;
  }
  function parse2(element, { document, params }) {
    if (!element.querySelector(".cmp-accordion__item")) {
      if (element.querySelector(".cmp-di-accordion__item")) {
        if (parseDiAccordion(element, document)) return;
      } else if (element.querySelector("nav.cmp-di-subnav, div.cmp-di-share-bar")) {
        return;
      }
    }
    const root = element.querySelector(".cmp-accordion") || element;
    const items = [...root.querySelectorAll(".cmp-accordion__item")].filter((it) => !it.parentElement.closest(".cmp-accordion__item"));
    const firstBtn = items[0] && items[0].querySelector(".cmp-accordion__button");
    const firstOpen = !!(firstBtn && firstBtn.classList.contains("cmp-accordion__button--expanded")) || !!(items[0] && items[0].querySelector(".cmp-accordion__panel--expanded"));
    const cells = [];
    items.forEach((item) => {
      const label = labelOf(item, document);
      const body = panelContent(item);
      let bodyCell = body;
      if (body.length && isComplex(body) && params && Array.isArray(params.fragments)) {
        const container = document.createElement("div");
        body.forEach((n) => container.append(n));
        const path = `/fragments${pagePath(params)}/accordion-expand-${params.fragments.length + 1}`;
        params.fragments.push({ element: container, path });
        const a = document.createElement("a");
        a.href = path;
        a.textContent = path;
        bodyCell = a;
      }
      cells.push([label, bodyCell]);
    });
    const header = root.querySelector(":scope > .cmp-accordion__header");
    const headerText = header ? header.textContent.trim() : "";
    const name = firstOpen ? "accordion-expand (cyan, open-first)" : "accordion-expand";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    if (headerText) {
      const h = document.createElement("h2");
      h.textContent = headerText;
      element.before(h);
    }
    element.replaceWith(block);
  }

  // tools/importer/parsers/static-text.js
  function text2(el) {
    return (el && el.textContent ? el.textContent : "").replace(/\s+/g, " ").trim();
  }
  function absoluteDam2(root) {
    root.querySelectorAll('a[href^="/content/dam/"]').forEach((a) => {
      a.setAttribute("href", `https://www.deloitte.com${a.getAttribute("href")}`);
    });
  }
  function fixAnchors(root) {
    root.querySelectorAll("a[data-excat-anchor]").forEach((a) => {
      a.setAttribute("href", `#${a.getAttribute("data-excat-anchor")}`);
      a.removeAttribute("data-excat-anchor");
    });
  }
  function parseDiText(element, document) {
    const nodes = [];
    if (element.matches(".cmp-di-link-list") || !element.querySelector(".cmp-di-text") && element.querySelector(".cmp-di-link-list")) {
      element.querySelectorAll(".cmp-di-link-list__content").forEach((list) => {
        const t = text2(list.querySelector(".cmp-di-link-list__content__title"));
        if (t) {
          const h4 = document.createElement("h4");
          h4.textContent = t;
          nodes.push(h4);
        }
        const ul = document.createElement("ul");
        list.querySelectorAll("li").forEach((li) => {
          const a = li.querySelector("a[href]");
          const label = text2(li);
          if (!label) return;
          const item = document.createElement("li");
          if (a) {
            const link = document.createElement("a");
            link.setAttribute("href", a.getAttribute("href"));
            if (a.hasAttribute("data-excat-anchor")) link.setAttribute("data-excat-anchor", a.getAttribute("data-excat-anchor"));
            link.textContent = label;
            item.append(link);
          } else {
            item.textContent = label;
          }
          ul.append(item);
        });
        if (ul.children.length) nodes.push(ul);
      });
    } else {
      element.querySelectorAll(".cmp-di-text .cmp-text").forEach((body) => {
        [...body.children].forEach((n) => {
          if (!text2(n) && !n.querySelector("img, picture, table")) return;
          if (n.tagName === "H2") {
            const h3 = document.createElement("h3");
            h3.innerHTML = n.innerHTML;
            nodes.push(h3);
          } else {
            nodes.push(n);
          }
        });
      });
    }
    if (!nodes.length) {
      element.remove();
      return;
    }
    const cell = document.createElement("div");
    nodes.forEach((n) => cell.append(n));
    cell.querySelectorAll('i[class^="icon-"], i[class*=" icon-"]').forEach((i) => i.remove());
    absoluteDam2(cell);
    fixAnchors(cell);
    element.replaceWith(WebImporter.Blocks.createBlock(document, {
      name: "static-text",
      cells: [[[...cell.childNodes]]]
    }));
  }
  function parse3(element, { document }) {
    if (element.matches(".cmp-di-link-list") || element.querySelector(".cmp-di-text, .cmp-di-link-list")) {
      parseDiText(element, document);
      return;
    }
    if (element.classList.contains("subtitle-v2")) {
      const t = text2(element.querySelector(".cmp-subtitle__text, h1, h2, h3, h4, h5, h6"));
      if (!t) {
        element.remove();
        return;
      }
      const h3 = document.createElement("h3");
      h3.textContent = t;
      element.replaceWith(WebImporter.Blocks.createBlock(document, {
        name: "static-text (legal, subtitle)",
        cells: [[h3]]
      }));
      return;
    }
    const body = element.querySelector(".cmp-text") || element;
    if (!text2(body) && !body.querySelector("img, picture, table")) {
      element.remove();
      return;
    }
    body.querySelectorAll('i[class^="icon-"], i[class*=" icon-"]').forEach((i) => i.remove());
    absoluteDam2(body);
    const nodes = [...body.children];
    if (nodes.length === 1 && nodes[0].tagName === "P" && [...nodes[0].childNodes].every((n) => n.nodeType === 3 && !n.textContent.trim() || n.tagName && /^(SUB|SMALL)$/.test(n.tagName))) {
      const prev = element.previousElementSibling;
      const head = prev && prev.tagName === "TABLE" && prev.querySelector("tr th, tr td");
      const cellEl = head && /^static[\s-]text\s*\(legal\)$/i.test(text2(head)) && prev.querySelector("tr:last-child > td:last-child");
      if (cellEl) {
        cellEl.append(nodes[0]);
        element.remove();
        return;
      }
    }
    element.replaceWith(WebImporter.Blocks.createBlock(document, {
      name: "static-text (legal)",
      cells: [[nodes.length ? nodes : body]]
    }));
  }

  // tools/importer/transformers/deloitte-legal-page.js
  function transform(hookName, element, payload) {
    if (hookName !== "beforeTransform") return;
    const document = element && element.ownerDocument || payload && payload.document;
    if (!document) return;
    document.querySelectorAll("div.bodyresponsivegridcontainer div.dcom-theme2-14 div.button div.cmp-button__modal").forEach((el) => {
      el.classList.remove("cmp-button__modal");
      el.classList.add("cmp-button__inline");
    });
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
  function transform2(hookName, element, payload) {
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
  function transform3(hookName, element, payload) {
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
  function transform4(hookName, element, payload) {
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

  // tools/importer/import-legal-info.js
  var PAGE_TEMPLATE = {
    "name": "legal-info",
    "urls": [
      "https://www.deloitte.com/us/en/legal/accessibility-statement.html",
      "https://www.deloitte.com/us/en/legal/deloitte-ethics-contacts.html",
      "https://www.deloitte.com/us/en/legal/global-report-legal.html",
      "https://www.deloitte.com/us/en/legal/predictrisk-privacy-notice.html",
      "https://www.deloitte.com/us/en/legal/sustainability-fusion-framework-terms-of-use.html"
    ],
    "description": "Text-led page with long-form copy followed by teaser card rows",
    "blocks": [
      {
        "name": "hero-title",
        "instances": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid.dcom-theme2-14:has(div.title-v2 h1)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/legal/accessibility-statement.html": [
            "#page-70c4149321 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-14.mb-5.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/legal/deloitte-ethics-contacts.html": [
            "#page-9458a33200 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-14.mb-5.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/legal/global-report-legal.html": [
            "#page-1b7c7885e0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-14.mb-5.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/legal/predictrisk-privacy-notice.html": [
            "#page-2013193d9a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-14.mb-5.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/legal/sustainability-fusion-framework-terms-of-use.html": [
            "#page-4840d6144a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-14.mb-5.aem-GridColumn.aem-GridColumn--default--12"
          ]
        }
      },
      {
        "name": "accordion-expand",
        "instances": [
          "div.accordionv3.cmp-accordion-v3:not(.cmp-layout-container--hide):not(.cmp-layout-container--hide *):has(.cmp-accordion__item)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/legal/deloitte-ethics-contacts.html": [
            "#page-9458a33200 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(4)",
            "#page-9458a33200 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(6)",
            "#page-9458a33200 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(8)",
            "#page-9458a33200 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(10)"
          ]
        }
      },
      {
        "name": "static-text",
        "instances": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-900--with-padding > div.aem-Grid > div.subtitle-v2",
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-900--with-padding > div.aem-Grid > div.text-v2"
        ]
      }
    ],
    "sections": [
      {
        "id": "title-band",
        "name": "Title band",
        "selector": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid.dcom-theme2-14:has(div.title-v2 h1)"
        ],
        "style": null,
        "blocks": [
          "hero-title"
        ],
        "defaultContent": []
      },
      {
        "id": "legal-body",
        "name": "Legal body",
        "selector": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-900--with-padding"
        ],
        "style": null,
        "blocks": [
          "static-text",
          "accordion-expand"
        ],
        "defaultContent": []
      }
    ],
    "pageCleanup": {
      "https://www.deloitte.com/us/en/legal/accessibility-statement.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/legal/deloitte-ethics-contacts.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/legal/global-report-legal.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/legal/predictrisk-privacy-notice.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/legal/sustainability-fusion-framework-terms-of-use.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog"
      ]
    }
  };
  var parsers = {
    "hero-title": parse,
    "accordion-expand": parse2,
    "static-text": parse3
  };
  var sectionTransformers = [transform4, transform3];
  var fragmentTransformers = [];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var correctionTransformers = [];
  var transformers = [transform, transform2, ...lateTransformers, ...correctionTransformers];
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
  var import_legal_info_default = {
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
  return __toCommonJS(import_legal_info_exports);
})();
