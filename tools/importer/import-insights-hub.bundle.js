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

  // tools/importer/import-insights-hub.js
  var import_insights_hub_exports = {};
  __export(import_insights_hub_exports, {
    default: () => import_insights_hub_default
  });

  // tools/importer/parsers/ins-intro.js
  function text(el) {
    return (el && el.textContent ? el.textContent : "").replace(/\s+/g, " ").trim();
  }
  function parse(element, { document }) {
    const titleEl = element.querySelector(".cmp-title__text, h1");
    const title = text(titleEl);
    if (!title) return;
    const subtitle = text(element.querySelector(".cmp-subtitle__text, .cmp-di-subtitle h2, h2"));
    const cell = [];
    const h1 = document.createElement("h1");
    h1.textContent = title;
    cell.push(h1);
    if (subtitle) {
      const h2 = document.createElement("h2");
      h2.textContent = subtitle;
      cell.push(h2);
    }
    const article = element.querySelector('div[class*="__container__article-info"], div[class*="__container__diauthors"]');
    if (article) {
      const names = [...element.querySelectorAll('div[class*="__container__diauthors"] .cmp-di-authors__name')].map(text).filter(Boolean);
      if (names.length) {
        const p = document.createElement("p");
        p.textContent = `By ${names.join(", ")}`;
        cell.push(p);
      }
      const info = text(element.querySelector('div[class*="__container__article-info"]'));
      if (info) {
        const p = document.createElement("p");
        p.textContent = info;
        cell.push(p);
      }
      element.replaceWith(WebImporter.Blocks.createBlock(document, { name: "ins-intro", cells: [[cell]] }));
      return;
    }
    const home = !element.querySelector(".cmp-di-title__page-intro, .cmp-eyebrow__text");
    const name = home ? "ins-intro (global)" : "ins-intro";
    element.replaceWith(WebImporter.Blocks.createBlock(document, { name, cells: [[cell]] }));
  }

  // tools/importer/parsers/cards-recognition.js
  var ITEM_SELECTORS = [
    ".cmp-list-image-v2__body",
    ".cmp-statistics__content--number-container",
    ".cmp-expanding-img__content-item",
    ".swiper-slide",
    // Deloitte Insights promo containers (insights-hub): one card per promo.
    "div.promo:has(div.cmp-di-promo)"
  ];
  var DI_PROMO_ITEM = "div.promo:has(div.cmp-di-promo)";
  var BLOCK_TAGS = /* @__PURE__ */ new Set(["DIV", "P", "H1", "H2", "H3", "H4", "H5", "H6", "UL", "OL", "BLOCKQUOTE", "TABLE", "SECTION", "ARTICLE", "FIGURE", "PICTURE", "IMG", "NAV", "FORM"]);
  var SKIP_TAGS = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "NOSCRIPT", "BUTTON", "svg", "SVG", "TEMPLATE", "IFRAME", "INPUT", "SELECT", "LINK", "META"]);
  var KEEP_TAGS = /* @__PURE__ */ new Set(["H1", "H2", "H3", "H4", "H5", "H6", "P", "UL", "OL", "BLOCKQUOTE", "TABLE"]);
  function text2(el) {
    return (el.textContent || "").replace(/\s+/g, " ").trim();
  }
  function realHref(a) {
    if (!a) return null;
    const href = (a.getAttribute("href") || "").trim();
    if (!href || href === "#" || /^javascript:/i.test(href)) return null;
    return href;
  }
  function bestSrc(img) {
    const src = img.getAttribute("src") || "";
    if (src && !src.startsWith("data:")) return src;
    const set = img.getAttribute("srcset") || img.getAttribute("data-srcset") || "";
    const candidates = set.split(/,\s+/).map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
    if (candidates.length) {
      candidates.sort((a, b) => (parseFloat(b[1]) || 0) - (parseFloat(a[1]) || 0));
      return candidates[0][0];
    }
    return img.getAttribute("data-src") || "";
  }
  function makeImage(img, document) {
    const url = bestSrc(img);
    if (!url) return null;
    const out = document.createElement("img");
    out.src = url;
    out.alt = img.getAttribute("alt") || "";
    return out;
  }
  function clean(node) {
    node.querySelectorAll('img, picture, svg, i[class*="icon"], script, style, button').forEach((n) => n.remove());
    node.querySelectorAll("a").forEach((a) => {
      if (!text2(a)) a.remove();
    });
    [node, ...node.querySelectorAll("*")].forEach((n) => {
      [...n.attributes].forEach((attr) => {
        if (!["href", "target", "title", "colspan", "rowspan"].includes(attr.name)) n.removeAttribute(attr.name);
      });
    });
    return node;
  }
  function collect(root, document, skip = []) {
    const out = [];
    const walk = (el) => {
      if (skip.some((s) => s === el)) return;
      if (SKIP_TAGS.has(el.tagName)) return;
      if (el.tagName === "IMG" || el.tagName === "PICTURE") return;
      if (KEEP_TAGS.has(el.tagName)) {
        if (!text2(el)) return;
        if (skip.some((s) => el.contains(s))) {
          [...el.children].forEach(walk);
          return;
        }
        out.push(clean(el.cloneNode(true)));
        return;
      }
      if (el.matches && el.matches(".cmp-di-promo__content__details, .cmp-di-article-info__content")) {
        const t = text2(el);
        if (t) {
          const p = document.createElement("p");
          p.textContent = t;
          out.push(p);
        }
        return;
      }
      if (el.classList && el.classList.contains("cmp-title") && !el.querySelector("h1, h2, h3, h4, h5, h6") && text2(el)) {
        const h = document.createElement("h3");
        h.textContent = text2(el);
        out.push(h);
        return;
      }
      const hasBlockChild = [...el.children].some((c) => BLOCK_TAGS.has(c.tagName));
      if (!hasBlockChild) {
        if (!text2(el)) return;
        if (el.tagName === "A") {
          const href = realHref(el);
          const p2 = document.createElement("p");
          if (href) {
            const a = document.createElement("a");
            a.href = href;
            a.textContent = text2(el);
            p2.append(a);
          } else {
            p2.textContent = text2(el);
          }
          out.push(p2);
          return;
        }
        const p = document.createElement("p");
        [...el.childNodes].forEach((n) => p.append(n.cloneNode(true)));
        clean(p);
        if (text2(p)) out.push(p);
        return;
      }
      [...el.children].forEach(walk);
    };
    walk(root);
    return out;
  }
  function diPromoColumns(items) {
    return items.map((item) => {
      const col = item.parentElement;
      if (col && col.querySelectorAll(DI_PROMO_ITEM).length === 1 && col.querySelector(":scope > .cmp-di-link-list")) return col;
      return item;
    });
  }
  function findItems(element) {
    for (let i = 0; i < ITEM_SELECTORS.length; i += 1) {
      const sel = ITEM_SELECTORS[i];
      const all = [...element.querySelectorAll(sel)];
      if (element.matches(sel)) all.unshift(element);
      let items = all.filter((el) => !all.some((o) => o !== el && o.contains(el)));
      if (items.length === 1) {
        const leaves = all.filter((el) => !all.some((o) => o !== el && el.contains(o)));
        if (leaves.length > 1) items = leaves;
      }
      if (items.length && sel === DI_PROMO_ITEM) items = diPromoColumns(items);
      if (items.length) return { items, kind: sel };
    }
    return { items: [element], kind: "single" };
  }
  function cardRow(item, document, kind) {
    const srcImg = [...item.querySelectorAll("img")].find((img2) => bestSrc(img2));
    const img = srcImg ? makeImage(srcImg, document) : null;
    if (img && kind === DI_PROMO_ITEM && /media\.deloitte\.com\/is\/image\/[^?]+:\d+-x-\d+/.test(img.src)) {
      img.src = img.src.replace(/:(\d+)-x-(\d+)/, ":660-x-660").replace(/&(wid|hei)=\d+/g, "");
    }
    const contentRoot = kind === DI_PROMO_ITEM ? item.querySelector("div.cmp-di-promo__content") || item : item;
    const body = collect(contentRoot, document);
    if (!body.some((n) => n.querySelector && n.querySelector("a[href]")) && !body.some((n) => n.tagName === "A")) {
      const href = [...item.querySelectorAll("a")].map(realHref).find(Boolean);
      const heading = body.find((n) => /^H[1-6]$/.test(n.tagName));
      if (href && heading) {
        const a = document.createElement("a");
        a.href = href;
        a.textContent = text2(heading);
        heading.replaceChildren(a);
      }
    }
    if (kind === DI_PROMO_ITEM && item !== contentRoot) {
      item.querySelectorAll(".cmp-di-link-list ul, .cmp-di-link-list ol").forEach((list) => {
        if (list.parentElement && list.parentElement.closest(".cmp-di-link-list ul, .cmp-di-link-list ol")) return;
        if (text2(list)) body.push(clean(list.cloneNode(true)));
      });
    }
    if (!body.length && !img) return null;
    return [img ? [img] : [], body];
  }
  function parseEmailColumns(element, document) {
    const cols = [...element.querySelectorAll('.row > div[class*="col-"]')].filter((c) => c.querySelector(".email-heading"));
    if (!cols.length) return false;
    const cells = cols.map((col) => {
      const body = [];
      const h = document.createElement("h3");
      h.textContent = text2(col.querySelector(".email-heading"));
      body.push(h);
      col.querySelectorAll(".email-subheading").forEach((p) => {
        if (!text2(p)) return;
        const c = document.createElement("p");
        c.textContent = text2(p);
        body.push(c);
      });
      col.querySelectorAll("a[href]").forEach((a) => {
        if (!text2(a)) return;
        const p = document.createElement("p");
        const link = document.createElement("a");
        link.setAttribute("href", a.getAttribute("href"));
        link.textContent = text2(a);
        p.append(link);
        body.push(p);
      });
      return [body];
    });
    element.replaceWith(WebImporter.Blocks.createBlock(document, { name: "cards-recognition (connected)", cells }));
    return true;
  }
  function parse2(element, { document, params }) {
    if (element.querySelector(".email-heading") && !element.querySelector(".cmp-list-image-v2, .cmp-statistics, div.promo") && parseEmailColumns(element, document)) return;
    const { items, kind } = findItems(element);
    let cells = items.map((item) => cardRow(item, document, kind)).filter(Boolean);
    if (!cells.length) return;
    if (cells.every(([media]) => !media.length)) cells = cells.map(([, body]) => [body]);
    let variant = null;
    const singleCard = kind === "single" || kind === ".swiper-slide" && items.length === 1 && element.querySelector(".cmp-profile-promo");
    if (kind === DI_PROMO_ITEM) {
      variant = "promo";
      if (items.some((item) => !item.matches(DI_PROMO_ITEM))) variant = "promo, spotlight";
      else if (element.querySelector(".cmp-di-promo--featured-detailed-opt3")) variant = "related";
    } else if (singleCard) {
      variant = "alt";
    } else if (kind === ".cmp-statistics__content--number-container") {
      const logoTiles = items.every((item) => {
        const fig = item.querySelector(".cmp-title");
        return item.querySelector("img") && (!fig || !text2(fig)) && item.querySelector("a[href]");
      });
      if (logoTiles) variant = "boxed";
    }
    const preamble = kind === "single" ? [] : collect(element, document, items);
    const name = variant ? `cards-recognition (${variant})` : "cards-recognition";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    if (preamble.length) {
      const frag = document.createElement("div");
      preamble.forEach((n) => frag.append(n));
      element.before(...frag.childNodes);
    }
    element.replaceWith(block);
  }

  // tools/importer/parsers/list-filter.js
  function text3(el) {
    return (el && el.textContent ? el.textContent : "").replace(/\s+/g, " ").trim();
  }
  function realHref2(a) {
    if (!a) return null;
    const href = (a.getAttribute("href") || "").trim();
    if (!href || href === "#" || /^javascript:/i.test(href)) return null;
    return href;
  }
  function bestSrc2(img) {
    const src = img.getAttribute("src") || "";
    if (src && !src.startsWith("data:")) return src;
    const set = img.getAttribute("srcset") || img.getAttribute("data-srcset") || "";
    const candidates = set.split(/,\s+/).map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
    if (candidates.length) {
      candidates.sort((a, b) => (parseFloat(b[1]) || 0) - (parseFloat(a[1]) || 0));
      return candidates[0][0];
    }
    return img.getAttribute("data-src") || "";
  }
  function cardType(card, link) {
    const read = card.querySelector(".element-read, h5");
    return text3(read) || link && link.getAttribute("data-promocontenttype") || "";
  }
  function itemRow(card, document) {
    const link = card.matches("a") ? card : card.querySelector("a[href]");
    const href = realHref2(link);
    const heading = card.querySelector(".element-heading, h1, h2, h3, h4");
    const title = text3(heading) || link && link.getAttribute("data-promoname") || "";
    if (!title) return null;
    const imgEl = [...card.querySelectorAll("img")].find((i) => bestSrc2(i));
    const media = [];
    if (imgEl) {
      const img = document.createElement("img");
      img.src = bestSrc2(imgEl);
      img.alt = imgEl.getAttribute("alt") || "";
      media.push(img);
    }
    const body = [];
    const h = document.createElement("h3");
    if (href) {
      const a = document.createElement("a");
      a.href = href;
      a.textContent = title;
      h.append(a);
    } else {
      h.textContent = title;
    }
    body.push(h);
    const dek = text3(card.querySelector(".element-content, p"));
    if (dek) {
      const p = document.createElement("p");
      p.textContent = dek;
      body.push(p);
    }
    const type = cardType(card, link);
    if (type) {
      const p = document.createElement("p");
      p.textContent = type;
      body.push(p);
    }
    return { cells: [media, body, type ? [type] : [""]], type: type.toLowerCase() };
  }
  function dropdownRows(element, document, tags) {
    const rows = [];
    element.querySelectorAll(".custom-dropdown, .dropdown").forEach((dd) => {
      if (dd.parentElement && dd.parentElement.closest(".custom-dropdown, .dropdown")) return;
      const label = text3(dd.querySelector(".dropdown-name"));
      const values = [...dd.querySelectorAll("input[value]")].map((i) => (i.getAttribute("value") || "").trim()).filter(Boolean);
      if (!label || !values.length) return;
      if (!values.some((v) => tags.has(v.toLowerCase()))) return;
      const ul = document.createElement("ul");
      values.forEach((v) => {
        const li = document.createElement("li");
        li.textContent = v;
        ul.append(li);
      });
      rows.push([label, ul]);
    });
    return rows;
  }
  function parse3(element, { document }) {
    let cards = [...element.querySelectorAll(".card-rows a.cmp-promo-tracking")];
    if (!cards.length) cards = [...element.querySelectorAll('.card-rows [class*="col-md-"]')];
    const items = cards.map((c) => itemRow(c, document)).filter(Boolean);
    const cells = [];
    const titleText = text3(element.querySelector(".topHeading, h2, h3"));
    if (titleText) {
      const h = document.createElement("h2");
      h.textContent = titleText;
      cells.push([h]);
    }
    const tags = new Set(items.map((i) => i.type).filter(Boolean));
    cells.push(...dropdownRows(element, document, tags));
    items.forEach((i) => cells.push(i.cells));
    if (!cells.length) return;
    const block = WebImporter.Blocks.createBlock(document, { name: "list-filter", cells });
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

  // tools/importer/transformers/deloitte-insights-chrome.js
  var CHROME_SELECTORS = [
    "div.headerexperiencefragment",
    "div.footerexperiencefragment",
    "div.cmp-di-header",
    "div.di-main__popup",
    "a.cmp-skip-navigation-link",
    'a[href="#maincontent"]',
    "span#maincontent",
    "div#gigya-container",
    // My Deloitte subscription banner (hidden fixed bar, owned by the insights footer fragment).
    "div.experiencefragment:has(div.di-subscription-banner)",
    "div.di-subscription-banner",
    'img[src*="/insights/icons/svg/icon-alert"]',
    // The Trade Desk universal pixel (an iframe the importer turns into a link).
    'iframe[src*="adsrvr.org"]',
    'img[src*="adsrvr.org"]'
  ];
  function removeAll2(root, selectors) {
    selectors.forEach((selector) => {
      let matches = [];
      try {
        matches = [...root.querySelectorAll(selector)];
      } catch (e) {
        return;
      }
      matches.forEach((el) => {
        if (!el.isConnected) return;
        if (el === root.body || el === root.documentElement) return;
        el.remove();
      });
    });
  }
  function transform4(hookName, element, payload) {
    if (hookName !== "afterTransform") return;
    const document = element && element.ownerDocument || payload && payload.document;
    if (!document) return;
    removeAll2(document, CHROME_SELECTORS);
    document.querySelectorAll('a[href*="adsrvr.org"]').forEach((a) => {
      const p = a.parentElement;
      a.remove();
      if (p && p.tagName === "P" && !p.textContent.trim() && !p.children.length) p.remove();
    });
    document.querySelectorAll("p, div").forEach((el) => {
      if (!el.isConnected || el.children.length) return;
      if (/^please enable javascript to view the site\.?$/i.test((el.textContent || "").trim())) el.remove();
    });
  }

  // tools/importer/import-insights-hub.js
  var PAGE_TEMPLATE = {
    "name": "insights-hub",
    "urls": [
      "https://www.deloitte.com/us/en/insights/industry.html",
      "https://www.deloitte.com/us/en/insights/multimedia.html",
      "https://www.deloitte.com/us/en/insights/topics.html"
    ],
    "description": "Hub page with a large video or promo hero, recognition and teaser card rows, story carousel and filterable listing",
    "blocks": [
      {
        "name": "ins-intro",
        "instances": [
          "div.bodyresponsivegridcontainer div.content-width-di:has(div.cmp-di-title__page-intro)"
        ]
      },
      {
        "name": "cards-recognition",
        "instances": [
          "div.bodyresponsivegridcontainer div.promocontainer:has(div.cmp-di-promo)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/insights/multimedia.html": [
            "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(2)"
          ],
          "https://www.deloitte.com/us/en/insights/topics.html": [
            "#promo-container--b915545b > div > div > div > div:nth-child(1)",
            "#promo-container--b915545b > div > div > div > div:nth-child(2)"
          ]
        }
      },
      {
        "name": "list-filter",
        "instances": [
          "div.bodyresponsivegridcontainer section.filter-section:has(div.result-container)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/insights/industry.html": [
            "#diclWrapper > section"
          ]
        }
      }
    ],
    "sections": [
      {
        "id": "page-intro",
        "name": "Page intro (eyebrow, title, subtitle)",
        "selector": [
          "div.bodyresponsivegridcontainer div.content-width-di:has(div.cmp-di-title__page-intro)"
        ],
        "style": null,
        "blocks": [
          "ins-intro"
        ],
        "defaultContent": [
          "div.cmp-eyebrow__text",
          "div.cmp-di-title__page-intro",
          "div.cmp-di-subtitle"
        ]
      },
      {
        "id": "hub-listing",
        "name": "Hub listing (promo cards or filterable list)",
        "selector": [
          "div.bodyresponsivegridcontainer div.content-width-di:has(div.promocontainer div.cmp-di-promo, section.filter-section)"
        ],
        "style": null,
        "blocks": [
          "cards-recognition",
          "list-filter"
        ],
        "defaultContent": []
      }
    ],
    "pageCleanup": {
      "https://www.deloitte.com/us/en/insights/industry.html": [
        "div.cmp-di-header.dcom-theme2-5",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.di-main__popup",
        "div.cmp-di-profile-promo-container__content > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(3) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(4) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
        "div.di-promo-modal-container"
      ],
      "https://www.deloitte.com/us/en/insights/multimedia.html": [
        "div.cmp-di-header.dcom-theme2-5",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-di-profile-promo-container__content > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(3) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(4) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
        "div.di-promo-modal-container"
      ],
      "https://www.deloitte.com/us/en/insights/topics.html": [
        "div.cmp-di-header.dcom-theme2-5",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-di-profile-promo-container__content > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(3) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(4) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-di-profile-promo-container__content > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
        "div.di-promo-modal-container"
      ]
    }
  };
  function insightsMetadata(url) {
    let path = "";
    try {
      path = new URL(url).pathname;
    } catch (e) {
      path = "";
    }
    return {
      Template: "insights",
      nav: "/insights-nav",
      footer: path.startsWith("/global/") ? "/insights-footer-global" : "/insights-footer"
    };
  }
  var parsers = {
    "ins-intro": parse,
    "cards-recognition": parse2,
    "list-filter": parse3
  };
  var sectionTransformers = [transform3, transform2];
  var fragmentTransformers = [];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var correctionTransformers = [];
  var transformers = [transform, transform4, ...lateTransformers, ...correctionTransformers];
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
  var import_insights_hub_default = {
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
      const meta = __spreadValues(__spreadValues({}, WebImporter.Blocks.getMetadata(document)), insightsMetadata(params.originalURL));
      main.append(WebImporter.Blocks.getMetadataBlock(document, meta));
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
  return __toCommonJS(import_insights_hub_exports);
})();
