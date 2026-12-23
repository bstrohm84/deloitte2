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

  // tools/importer/import-content-landing.js
  var import_content_landing_exports = {};
  __export(import_content_landing_exports, {
    default: () => import_content_landing_default
  });

  // tools/importer/parsers/hero-banner.js
  var SKIP = [
    "script",
    "style",
    "noscript",
    "template",
    "button",
    "video",
    "source",
    ".video-js",
    '[class*="vjs-"]',
    ".cmp-video",
    ".sr-only",
    ".visually-hidden",
    ".cmp-layout-container--hide",
    ".cmp-cta--hide",
    ".display-none",
    "#list_image_newWindowAlert",
    "[hidden]"
  ].join(",");
  var VIDEO_RE = /\.(mp4|webm|ogg|mov)(\?|#|$)/i;
  function text(el) {
    return (el ? el.textContent : "").replace(/\s+/g, " ").trim();
  }
  function styleUrl(el) {
    const m = (el.getAttribute("style") || "").match(/background-image:\s*url\((['"]?)([^'")]+)\1\)/i);
    return m ? m[2].replace(/&quot;/g, "") : "";
  }
  function absolutize(url) {
    if (!url) return "";
    if (url.startsWith("//")) return `https:${url}`;
    if (url.startsWith("/")) return `https://www.deloitte.com${url}`;
    return url;
  }
  function looksValid(url) {
    return url && !/\/2f\/2f|%20/i.test(url) && !url.startsWith("data:");
  }
  function findBackground(element) {
    const nodes = [element, ...element.querySelectorAll('[data-desktop-img-path], [data-img-path], [style*="background-image"]')];
    for (const n of nodes) {
      if (n.closest && n !== element && n.closest(".cmp-layout-container--hide")) continue;
      const candidates = [
        n.getAttribute("data-desktop-img-path"),
        n.getAttribute("data-tablet-img-path"),
        n.getAttribute("data-img-path"),
        styleUrl(n)
      ].map(absolutize).filter(looksValid);
      if (candidates.length) return candidates[0];
    }
    return "";
  }
  function bestSrc(img) {
    const src = img.getAttribute("src") || "";
    if (src && !src.startsWith("data:")) return src;
    const set = img.getAttribute("srcset") || img.getAttribute("data-srcset") || "";
    const candidates = set.split(/,\s+(?=https?:|\/)/).map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
    if (!candidates.length) return img.getAttribute("data-src") || "";
    candidates.sort((a, b) => (parseInt(b[1], 10) || 0) - (parseInt(a[1], 10) || 0));
    return candidates[0][0];
  }
  function isRealHref(href) {
    return href && !/^(#|javascript:)/i.test(href.trim());
  }
  function label(a) {
    const c = a.cloneNode(true);
    c.querySelectorAll(SKIP).forEach((n) => n.remove());
    return text(c);
  }
  function link(document, a) {
    const out = document.createElement("a");
    out.href = a.getAttribute("href");
    out.textContent = label(a);
    return out;
  }
  function inline(document, src, target) {
    [...src.childNodes].forEach((n) => {
      if (n.nodeType === 3) target.append(document.createTextNode(n.textContent.replace(/\s+/g, " ")));
      else if (n.nodeType === 1 && !n.matches(SKIP) && !n.matches('i[class^="icon-"]')) {
        if (n.tagName === "A") {
          if (!text(n)) return;
          if (isRealHref(n.getAttribute("href"))) target.append(link(document, n));
          else target.append(document.createTextNode(text(n)));
        } else if (["STRONG", "B", "EM", "SUP", "SUB", "BR"].includes(n.tagName)) {
          const c = document.createElement(n.tagName.toLowerCase());
          inline(document, n, c);
          target.append(c);
        } else inline(document, n, target);
      }
    });
    return target;
  }
  function collectContent(document, element) {
    const out = [];
    let h1Seen = false;
    const seen = /* @__PURE__ */ new Set();
    element.querySelectorAll("h1, h2, h3, h4, h5, h6, p, img, a[href]").forEach((n) => {
      if (n.closest(SKIP)) return;
      if ([...seen].some((s) => s.contains(n))) return;
      if (n.tagName === "IMG") {
        const src = bestSrc(n);
        if (!src || src.startsWith("data:")) return;
        const img = document.createElement("img");
        img.src = src;
        img.alt = n.getAttribute("alt") || "";
        const p = document.createElement("p");
        p.append(img);
        out.push(p);
        return;
      }
      if (n.tagName === "A") {
        if (n.closest("h1, h2, h3, h4, h5, h6, p")) return;
        const href = n.getAttribute("href");
        if (!label(n)) return;
        const p = document.createElement("p");
        if (isRealHref(href)) p.append(link(document, n));
        else p.textContent = label(n);
        out.push(p);
        seen.add(n);
        return;
      }
      if (n.tagName === "P" && n.closest("h1, h2, h3, h4, h5, h6")) return;
      if (!text(n)) return;
      let tag = n.tagName.toLowerCase();
      if (tag === "h1") {
        if (h1Seen) tag = "h2";
        h1Seen = true;
      }
      const el = inline(document, n, document.createElement(tag));
      out.push(el);
      seen.add(n);
    });
    if (!out.some((e) => e.tagName === "H1")) {
      const firstHeading = out.find((e) => /^H[2-6]$/.test(e.tagName));
      if (firstHeading) {
        const h1 = document.createElement("h1");
        h1.append(...firstHeading.childNodes);
        firstHeading.replaceWith(h1);
        out[out.indexOf(firstHeading)] = h1;
      }
    }
    return out;
  }
  function parse(element, { document, params }) {
    const cells = [];
    const mediaCell2 = [];
    const bg = findBackground(element);
    if (bg) {
      const img = document.createElement("img");
      img.src = bg;
      img.alt = "";
      mediaCell2.push(img);
    }
    const videoSrc = [...element.querySelectorAll("video[src], source[src], a[href]")].map((n) => n.getAttribute("src") || n.getAttribute("href")).find((u) => u && VIDEO_RE.test(u));
    if (videoSrc) {
      const a = document.createElement("a");
      a.href = absolutize(videoSrc);
      a.textContent = absolutize(videoSrc);
      const p = document.createElement("p");
      p.append(a);
      mediaCell2.push(p);
    }
    if (mediaCell2.length) cells.push([mediaCell2]);
    const content = collectContent(document, element);
    cells.push([content.length ? content : ""]);
    const block2 = WebImporter.Blocks.createBlock(document, { name: "hero-banner", cells });
    element.replaceWith(block2);
  }

  // tools/importer/parsers/share-bar.js
  var NETWORKS = [
    { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/" },
    { key: "twitter", label: "X", href: "https://x.com/" },
    { key: "facebook", label: "Facebook", href: "https://www.facebook.com/" },
    { key: "pinterest", label: "Pinterest", href: "https://www.pinterest.com/" },
    { key: "email", label: "Email", href: "mailto:" }
  ];
  function networkOf(el) {
    const cls = `${el.className || ""} ${[...el.querySelectorAll("[class]")].map((c) => c.className).join(" ")}`;
    return NETWORKS.find((n) => new RegExp(`icon-${n.key}\\b`).test(cls) || n.key === "twitter" && /icon-x\b/.test(cls)) || null;
  }
  function parse2(element, { document, params }) {
    const links = [];
    const addLink = (text23, href) => {
      const p = document.createElement("p");
      const a = document.createElement("a");
      a.href = href;
      a.textContent = text23;
      p.append(a);
      links.push(p);
    };
    const hasPrint = element.querySelector('.cmp-share-bar__print, .cmp-share-bar__print-link, [class*="icons-print"]');
    if (hasPrint) addLink("Print", "#print");
    const seen = /* @__PURE__ */ new Set();
    const items = [...element.querySelectorAll(".cmp-share-bar__item, .cmp-share-bar__list a")];
    items.forEach((item) => {
      const net = networkOf(item);
      if (!net || seen.has(net.key)) return;
      seen.add(net.key);
      addLink(net.label, net.href);
    });
    if (!seen.size && element.querySelector(".cmp-share-bar__list")) {
      NETWORKS.forEach((n) => addLink(n.label, n.href));
    }
    if (!links.length) return;
    const cells = [[links]];
    const block2 = WebImporter.Blocks.createBlock(document, { name: "share-bar", cells });
    element.replaceWith(block2);
  }

  // tools/importer/parsers/cards-teaser.js
  var ITEM_SELECTORS = [
    ".cmp-promo-container__content-item",
    ".swiper-slide",
    ".cmp-mosaic-grid__cell",
    ".cmp-list-image-v2__body",
    ".promo, .cmp-promo"
  ];
  var BLOCK_TAGS = /* @__PURE__ */ new Set(["DIV", "P", "H1", "H2", "H3", "H4", "H5", "H6", "UL", "OL", "BLOCKQUOTE", "TABLE", "SECTION", "ARTICLE", "FIGURE", "PICTURE", "IMG", "NAV", "FORM", "A"]);
  var SKIP_TAGS = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "NOSCRIPT", "BUTTON", "svg", "SVG", "TEMPLATE", "IFRAME", "INPUT", "SELECT", "LINK", "META"]);
  var KEEP_TAGS = /* @__PURE__ */ new Set(["H1", "H2", "H3", "H4", "H5", "H6", "P", "UL", "OL", "BLOCKQUOTE", "TABLE"]);
  var CHROME_SEL = ".cmp-slider__controls, .swiper-pagination, .swiper-scrollbar, .cmp-promo-container__filter, .cmp-advanced-filter-bar, .cmp-promo__image__format-tag, .cmp-mosaic-grid__title__arrow";
  function text2(el) {
    return (el && el.textContent || "").replace(/\s+/g, " ").trim();
  }
  function realHref(a) {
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
  function makeImage(img, document) {
    const url = bestSrc2(img);
    if (!url) return null;
    const out = document.createElement("img");
    out.src = url;
    out.alt = img.getAttribute("alt") || "";
    return out;
  }
  function cardImage(item, document) {
    const imgs = [...item.querySelectorAll("img")];
    const promo = item.ownerDocument.querySelector("div.cmp-sticky-bar--homepage") && item.closest(".hide-promo-lc") && imgs.find((i) => i.closest(".cmp-promo__image") && !i.closest(".cmp-promo__image__format-tag, .cmp-co-branding") && bestSrc2(i));
    if (promo) return makeImage(promo, document);
    const img = imgs.find((i) => !i.closest('.cmp-promo__image__format-tag, [class*="icon"]') && bestSrc2(i));
    return img ? makeImage(img, document) : null;
  }
  function clean(node) {
    node.querySelectorAll("img, picture, svg, i, script, style, button").forEach((n) => n.remove());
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
  function para(document, content) {
    const p = document.createElement("p");
    if (typeof content === "string") p.textContent = content;
    else p.append(content);
    return p;
  }
  function dedupe(label4) {
    const words = label4.split(" ");
    if (words.length % 2 === 0) {
      const half = words.length / 2;
      const a = words.slice(0, half).join(" ");
      if (a === words.slice(half).join(" ")) return a;
    }
    return label4;
  }
  function link2(document, href, label4) {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = dedupe(label4);
    return a;
  }
  function collect(root, document, skip = []) {
    const out = [];
    const walk = (el) => {
      if (skip.includes(el)) return;
      if (SKIP_TAGS.has(el.tagName) || el.tagName === "IMG" || el.tagName === "PICTURE") return;
      if (el.matches && el.matches(CHROME_SEL)) return;
      if (KEEP_TAGS.has(el.tagName) && !skip.some((s) => el.contains(s))) {
        if (text2(el)) out.push(clean(el.cloneNode(true)));
        return;
      }
      if (el.classList && el.classList.contains("cmp-title") && !el.querySelector("h1, h2, h3, h4, h5, h6") && text2(el)) {
        const h = document.createElement("h3");
        h.textContent = text2(el);
        out.push(h);
        return;
      }
      if (el.tagName === "A") {
        const label4 = text2(el);
        const href = realHref(el);
        const hasBlocks = [...el.children].some((c) => BLOCK_TAGS.has(c.tagName) && c.tagName !== "A");
        if (!hasBlocks) {
          if (label4) out.push(para(document, href ? link2(document, href, label4) : label4));
          return;
        }
        [...el.children].forEach(walk);
        return;
      }
      const hasBlockChild = [...el.children].some((c) => BLOCK_TAGS.has(c.tagName));
      if (!hasBlockChild) {
        if (!text2(el)) return;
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
  function promoBody(item, document, href) {
    const body = [];
    const titleEl = item.querySelector(".cmp-promo__content__title");
    const title = text2(titleEl);
    if (title) {
      const h = document.createElement(/^H[1-6]$/.test(titleEl.tagName) ? titleEl.tagName.toLowerCase() : "h3");
      if (href) h.append(link2(document, href, title));
      else h.textContent = title;
      body.push(h);
    }
    item.querySelectorAll(".cmp-promo__content__subtitle, .cmp-promo__content__desc").forEach((d) => {
      collect(d, document).forEach((n) => body.push(n));
    });
    const loc = [...item.querySelectorAll(".cmp-promo__content__location, .cmp-promo__content__date")].map(text2).filter(Boolean);
    if (loc.length) body.push(para(document, loc.join(" | ")));
    const type = text2(item.querySelector(".cmp-promo__content__type"));
    const readTime = text2(item.querySelector(".cmp-promo__content__read-time"));
    if (type || readTime) {
      const p = document.createElement("p");
      if (type) {
        const strong = document.createElement("strong");
        strong.textContent = type;
        p.append(strong);
      }
      if (readTime) p.append(`${type ? " | " : ""}${readTime}`);
      body.push(p);
    }
    const label4 = text2(item.querySelector(".cmp-promo__content__link-label"));
    if (label4 && href) body.push(para(document, link2(document, href, label4)));
    item.querySelectorAll(".cmp-promo__content a[href], .cmp-promo__cta a[href]").forEach((a) => {
      const h = realHref(a);
      if (h && h !== href && text2(a)) body.push(para(document, link2(document, h, text2(a))));
    });
    return body;
  }
  function mosaicBody(item, document, href) {
    const body = [];
    const heading2 = item.querySelector(".cmp-mosaic-grid__title h1, .cmp-mosaic-grid__title h2, .cmp-mosaic-grid__title h3, .cmp-mosaic-grid__title h4, .cmp-mosaic-grid__title h5, .cmp-mosaic-grid__title h6, .cmp-mosaic-grid__title .cmp-title");
    const title = text2(heading2);
    if (title) {
      const tag = heading2 && /^H[1-6]$/.test(heading2.tagName) ? heading2.tagName.toLowerCase() : "h3";
      const h = document.createElement(tag);
      if (href) h.append(link2(document, href, title));
      else h.textContent = title;
      body.push(h);
    }
    const textScope = item.querySelector(".cmp-mosaic-grid__text");
    if (textScope) collect(textScope, document).forEach((n) => body.push(n));
    const cta = text2(item.querySelector(".cmp-mosaic-grid__link"));
    if (cta && href) body.push(para(document, link2(document, href, cta)));
    return body;
  }
  function cardRow(item, document) {
    const wrapper = item.tagName === "A" ? item : item.querySelector("a.cmp-promo-tracking, :scope > a, .cmp-mosaic-grid__cell > a") || item.closest("a");
    let href = realHref(wrapper);
    let body;
    if (item.querySelector(".cmp-promo__content__title, .cmp-promo__content") || item.matches(".cmp-promo__content")) {
      body = promoBody(item, document, href);
    } else if (item.querySelector(".cmp-mosaic-grid__panel, .cmp-mosaic-grid__title")) {
      body = mosaicBody(item, document, href);
    } else {
      body = collect(item, document);
      if (!href) href = [...item.querySelectorAll("a")].map(realHref).find(Boolean) || null;
      const hasLink = body.some((n) => n.querySelector("a[href]"));
      const heading2 = body.find((n) => /^H[1-6]$/.test(n.tagName));
      if (!hasLink && href && heading2) heading2.replaceChildren(link2(document, href, text2(heading2)));
    }
    const img = cardImage(item, document);
    if (!body.length && !img) return null;
    return [img ? [img] : [], body];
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
      if (items.length) return { items, kind: sel };
    }
    return { items: [element], kind: "single" };
  }
  function findTitleColumn(element, items) {
    const row2 = element.querySelector(".cmp-container__row");
    if (!row2) return null;
    const cols = [...row2.children].filter((c) => c.matches(".aem-GridColumn, .valign-top"));
    if (cols.length < 2) return null;
    const withItems = cols.filter((c) => items.some((it) => c.contains(it)));
    if (withItems.length !== 1) return null;
    const titleCol = cols.find((c) => !withItems.includes(c) && text2(c));
    return titleCol || null;
  }
  function parseMosaicParts(element, document) {
    const cell = element.closest(".cmp-mosaic-grid__cell");
    if (!cell || element === cell || element.querySelector(".cmp-mosaic-grid__cell")) return false;
    let cellsUsed = [cell];
    const tiles = cell.closest(".cmp-mosaic-grid__tiles");
    if (tiles && element.hasAttribute("data-excat-block")) {
      cellsUsed = [...tiles.querySelectorAll(".cmp-mosaic-grid__cell")].filter((c) => c === cell || c.matches("[data-excat-block]") || c.querySelector("[data-excat-block]"));
    }
    const rows = cellsUsed.map((c) => cardRow(c, document)).filter(Boolean);
    if (!rows.length) return false;
    const anyImage = rows.some(([media]) => media.length);
    const cells = anyImage ? rows : rows.map(([, body]) => [body]);
    const dark = cellsUsed.some((c) => c.matches(".cmp-mosaic-grid__cell--image-tile"));
    const block2 = WebImporter.Blocks.createBlock(document, { name: dark ? "cards-teaser (dark)" : "cards-teaser", cells });
    cellsUsed[0].before(block2);
    cellsUsed.forEach((c) => c.remove());
    return true;
  }
  function parseTop10(element, document) {
    const boxes = [...element.querySelectorAll(".article-box[data-key]")].filter((b) => b.querySelector(".article-hover")).sort((a, b) => Number(a.getAttribute("data-key")) - Number(b.getAttribute("data-key")));
    if (!boxes.length) return false;
    const cells = boxes.map((box) => {
      const ps = [...box.querySelectorAll(".article-hover p")];
      const rank = text2(ps[0]);
      const title = text2(ps[ps.length - 1]);
      const img = box.querySelector(".article-img img");
      const media = [];
      if (img && img.getAttribute("src") && !img.getAttribute("src").startsWith("data:")) {
        const i = document.createElement("img");
        i.setAttribute("src", img.getAttribute("src"));
        i.setAttribute("alt", title);
        media.push(i);
      }
      const body = [];
      const h = document.createElement("h3");
      const href = box.getAttribute("data-excat-href");
      if (href) {
        const a = document.createElement("a");
        a.setAttribute("href", href);
        a.textContent = title;
        h.append(a);
      } else {
        h.textContent = title;
      }
      body.push(h);
      const desc = box.getAttribute("data-excat-desc");
      if (desc) {
        const p = document.createElement("p");
        p.textContent = desc;
        body.push(p);
      }
      const like = text2(box.querySelector(".likeText"));
      if (rank || like) {
        const meta = document.createElement("p");
        if (rank) {
          const strong = document.createElement("strong");
          strong.textContent = rank;
          meta.append(strong);
        }
        if (like) meta.append(document.createTextNode(`${rank ? " | " : ""}${like}`));
        body.push(meta);
      }
      return media.length ? [media, body] : ["", body];
    });
    const before = [];
    const heading2 = element.querySelector(".article-head-left h2, .article-head-left h1");
    if (text2(heading2)) {
      const h2 = document.createElement("h2");
      h2.textContent = text2(heading2);
      before.push(h2);
    }
    const sub = element.querySelector(".article-head-right h4");
    if (text2(sub)) {
      const p = document.createElement("p");
      p.textContent = text2(sub);
      before.push(p);
    }
    element.before(...before);
    element.replaceWith(WebImporter.Blocks.createBlock(document, { name: "cards-teaser (mosaic-2)", cells }));
    return true;
  }
  function parse3(element, { document, params }) {
    if (element.querySelector(".article-box[data-key] .article-hover") && parseTop10(element, document)) return;
    if (parseMosaicParts(element, document)) return;
    const { items, kind } = findItems(element);
    let cells = items.map((item) => cardRow(item, document)).filter(Boolean);
    if (!cells.length) return;
    const anyImage = cells.some(([media]) => media.length);
    if (!anyImage) cells = cells.map(([, body]) => [body]);
    const titleCol = kind === "single" ? null : findTitleColumn(element, items);
    const outside = kind === "single" ? [] : collect(element, document, items);
    let variant = null;
    if (element.matches(".cmp-blog-post__card-wrapper, .cmp-blog-post") || element.querySelector(".cmp-blog-post__card-wrapper")) {
      variant = "filterable";
    } else if (titleCol) {
      variant = "title-left";
    } else if (kind === ".swiper-slide" && items.length > 1) {
      variant = "slider";
    } else if (kind === "single" && element.closest(".cmp-mosaic-grid__cell--image-tile")) {
      variant = "dark";
    } else if (kind === "single" && element.matches(".title-v2, .cmp-title") && !element.querySelector("img")) {
      variant = "yellow";
    } else if (kind === "single" && element.matches(".cmp-cta__button-container, .cmp-btn, .button")) {
      variant = "cyan-light";
    } else if (!anyImage && cells.every((row2) => row2[row2.length - 1].some((n) => n.querySelector && n.querySelector("a[href]")))) {
      variant = "link-tile";
    }
    if (variant === "cyan-light") {
      const links = [...element.querySelectorAll("a[href]")].filter((a) => realHref(a) && text2(a));
      if (links.length > 1) cells = links.map((a) => [[para(document, link2(document, realHref(a), text2(a)))]]);
    }
    if (variant === "title-left") {
      const intro = collect(titleCol, document);
      if (intro.length) {
        const width = cells[0].length;
        cells.unshift([intro]);
        if (width > 1) {
        }
      }
    }
    const name = variant ? `cards-teaser (${variant})` : "cards-teaser";
    const block2 = WebImporter.Blocks.createBlock(document, { name, cells });
    if (variant !== "title-left" && outside.length) {
      element.before(...outside);
    } else if (variant === "title-left") {
      const rest = collect(element, document, [...items, titleCol]);
      if (rest.length) element.before(...rest);
    }
    element.replaceWith(block2);
  }

  // tools/importer/parsers/cards-tile.js
  function text3(el) {
    return (el && el.textContent || "").replace(/\s+/g, " ").trim();
  }
  function realHref2(a) {
    if (!a) return null;
    const href = (a.getAttribute("href") || "").trim();
    if (!href || href === "#" || href.startsWith("#") || /^javascript:/i.test(href)) return null;
    return href;
  }
  function bestSrc3(img) {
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
  function makeImage2(scope, document) {
    const img = [...scope.querySelectorAll("img")].find((i) => !i.closest('[class*="icon"], .cmp-promo__image__format-tag') && bestSrc3(i));
    if (!img) return null;
    const out = document.createElement("img");
    out.src = bestSrc3(img);
    out.alt = img.getAttribute("alt") || "";
    return out;
  }
  function makeLink(document, href, label4) {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = label4;
    return a;
  }
  function heading(document, source, href) {
    const title = text3(source);
    if (!title) return null;
    const h = /^H[1-6]$/.test(source.tagName) ? source : source.querySelector("h1, h2, h3, h4, h5, h6");
    const out = document.createElement(h ? h.tagName.toLowerCase() : "h3");
    if (href) out.append(makeLink(document, href, title));
    else out.textContent = title;
    return out;
  }
  function richText(scope, document) {
    const out = [];
    if (!scope) return out;
    const blocks = [...scope.querySelectorAll("p, ul, ol")].filter((n) => !n.parentElement.closest("p, ul, ol") && text3(n));
    if (!blocks.length) {
      const t = text3(scope);
      if (t) {
        const p = document.createElement("p");
        p.textContent = t;
        out.push(p);
      }
      return out;
    }
    blocks.forEach((n) => {
      const c = n.cloneNode(true);
      c.querySelectorAll("img, picture, svg, i, script, style, button").forEach((x) => x.remove());
      c.querySelectorAll("a").forEach((a) => {
        if (!text3(a)) a.remove();
      });
      [c, ...c.querySelectorAll("*")].forEach((e) => {
        [...e.attributes].forEach((attr) => {
          if (!["href", "title"].includes(attr.name)) e.removeAttribute(attr.name);
        });
      });
      out.push(c);
    });
    return out;
  }
  function mosaicRow(cell, document) {
    const toggle = cell.querySelector("a.cmp-mosaic-grid__toggle") || cell.querySelector(":scope > a") || cell.closest("a");
    const href = realHref2(toggle) || [...cell.querySelectorAll("a")].map(realHref2).find(Boolean) || null;
    const body = [];
    const titleScope = cell.querySelector(".cmp-mosaic-grid__title .cmp-title, .cmp-mosaic-grid__title h1, .cmp-mosaic-grid__title h2, .cmp-mosaic-grid__title h3, .cmp-mosaic-grid__title h4, .cmp-mosaic-grid__title h5, .cmp-mosaic-grid__title h6, .cmp-mosaic-grid__title");
    const h = titleScope ? heading(document, titleScope, href) : null;
    if (h) body.push(h);
    richText(cell.querySelector(".cmp-mosaic-grid__text"), document).forEach((n) => body.push(n));
    const cta = text3(cell.querySelector(".cmp-mosaic-grid__link"));
    if (cta && href) {
      const p = document.createElement("p");
      p.append(makeLink(document, href, cta));
      body.push(p);
    }
    const img = makeImage2(cell.querySelector(".cmp-mosaic-grid__img") || cell, document);
    if (!body.length && !img) return null;
    return [img ? [img] : "", body];
  }
  function promoRow(item, document) {
    const wrapper = item.querySelector("a.cmp-promo-tracking") || item.closest("a");
    const href = realHref2(wrapper);
    const body = [];
    const titleEl = item.querySelector(".cmp-promo__content__title, h1, h2, h3, h4, h5, h6, .cmp-download__title");
    const h = titleEl ? heading(document, titleEl, href) : null;
    if (h) body.push(h);
    item.querySelectorAll(".cmp-promo__content__desc, .cmp-promo__content__subtitle").forEach((d) => {
      richText(d, document).forEach((n) => body.push(n));
    });
    const label4 = text3(item.querySelector(".cmp-promo__content__link-label"));
    if (label4 && href) {
      const p = document.createElement("p");
      p.append(makeLink(document, href, label4));
      body.push(p);
    }
    if (!item.querySelector(".cmp-promo__content")) {
      item.querySelectorAll(".cmp-download__description, .cmp-profile-promo__role, .cmp-text p").forEach((d) => {
        richText(d, document).forEach((n) => body.push(n));
      });
      item.querySelectorAll("a[href]").forEach((a) => {
        const h2 = realHref2(a);
        if (!h2 || a === wrapper && body[0] && body[0].querySelector("a") || !text3(a)) return;
        const p = document.createElement("p");
        p.append(makeLink(document, h2, text3(a)));
        body.push(p);
      });
    }
    const img = makeImage2(item.querySelector(".cmp-promo__image") || item, document);
    if (!body.length && !img) return null;
    return [img ? [img] : "", body];
  }
  function detectVariant(element, cells) {
    const scope = element.closest(".cmp-mosaic-grid") || element.querySelector(".cmp-mosaic-grid") || element;
    const ancestry = [];
    for (let a = scope, i = 0; a && i < 6; a = a.parentElement, i += 1) ancestry.push(a);
    const has2 = (cls) => ancestry.some((a) => a.classList && a.classList.contains(cls)) || !!element.querySelector(`.${cls}`);
    if (element.matches(".cmp-carousel-scrollbar__download, .promocontainerv2") || element.closest(".cmp-carousel-scrollbar__download")) return "cyan";
    if (has2("theme__surface--accessible-green")) return "green";
    if (has2("theme__surface--accessible-teal") || cells.some((c) => c.matches(".cmp-mosaic-grid__cell--blue, .cmp-mosaic-grid__cell--teal"))) return "teal";
    if (has2("cmp-mosaic-grid--no-gap")) return "cyan-2";
    if (cells.some((c) => c.querySelector(".cmp-mosaic-grid__panel--with-gradient, .cmp-mosaic-grid__tile-gradient") || c.matches(".cmp-mosaic-grid__tile-gradient"))) {
      return has2("theme__surface--black") ? "image" : "overlay";
    }
    return null;
  }
  function parse4(element, { document, params }) {
    let mosaicCells = [...element.querySelectorAll(".cmp-mosaic-grid__cell")];
    if (element.matches(".cmp-mosaic-grid__cell")) mosaicCells = [element];
    const extraColumns = [];
    if (mosaicCells.length === 1 && element.parentElement && element.parentElement.classList.contains("cmp-mosaic-grid__tiles")) {
      let next = element.nextElementSibling;
      while (next && next.hasAttribute("data-excat-block") && next.querySelectorAll(".cmp-mosaic-grid__cell").length === 1 && !next.querySelector("[data-excat-block]")) {
        extraColumns.push(next);
        mosaicCells.push(next.querySelector(".cmp-mosaic-grid__cell"));
        next = next.nextElementSibling;
      }
    }
    const rows = [];
    if (mosaicCells.length) {
      mosaicCells.forEach((c) => {
        const r = mosaicRow(c, document);
        if (r) rows.push(r);
      });
    } else {
      let items = [...element.querySelectorAll(".swiper-slide")];
      if (!items.length) items = [...element.querySelectorAll(".promo, .cmp-promo-container__content-item")];
      items.forEach((it) => {
        const r = promoRow(it, document);
        if (r) rows.push(r);
      });
    }
    if (!rows.length) return;
    const variant = detectVariant(element, mosaicCells);
    const name = variant ? `cards-tile (${variant})` : "cards-tile";
    const block2 = WebImporter.Blocks.createBlock(document, { name, cells: rows });
    element.replaceWith(block2);
    extraColumns.forEach((c) => c.remove());
  }

  // tools/importer/parsers/cards-news.js
  var ITEM_SEL = ".cmp-press-releases__news-list, .cmp-list-image-v2__body";
  function realHref3(a) {
    if (!a) return null;
    const href = (a.getAttribute("href") || "").trim();
    if (!href || href === "#" || /^javascript:/i.test(href)) return null;
    return href;
  }
  function imageFrom(scope, document) {
    const src = scope.querySelector("img");
    if (!src) return null;
    let url = src.getAttribute("src") || src.getAttribute("data-src") || "";
    if (!url || url.startsWith("data:")) {
      const set = src.getAttribute("srcset") || src.getAttribute("data-srcset") || "";
      const first = set.split(",")[0];
      if (first) url = first.trim().split(/\s+/)[0];
    }
    if (!url) return null;
    const img = document.createElement("img");
    img.src = url;
    img.alt = src.getAttribute("alt") || "";
    return img;
  }
  function headingFrom(scope, document, fallbackHref) {
    const h = scope.querySelector("h1, h2, h3, h4, h5, h6");
    if (!h) return null;
    const text23 = h.textContent.replace(/\s+/g, " ").trim();
    if (!text23) return null;
    const out = document.createElement(h.tagName.toLowerCase());
    const link5 = h.querySelector("a");
    const href = realHref3(link5) || fallbackHref;
    if (href) {
      const a = document.createElement("a");
      a.href = href;
      a.textContent = text23;
      if (link5 && link5.getAttribute("target")) a.setAttribute("target", link5.getAttribute("target"));
      out.append(a);
    } else {
      out.textContent = text23;
    }
    return out;
  }
  function pressRow(item, document) {
    const meta = [];
    const date = item.querySelector(".cmp-press-releases__date");
    const loc = item.querySelector(".cmp-press-releases__location");
    [date, loc].forEach((el) => {
      const t = el && el.textContent.replace(/\s+/g, " ").trim();
      if (t) {
        const p = document.createElement("p");
        p.textContent = t;
        meta.push(p);
      }
    });
    const body = [];
    const content = item.querySelector(".cmp-press-releases__news-list-release-content") || item;
    const h = headingFrom(content, document, null);
    if (h) body.push(h);
    content.querySelectorAll("p, .cmp-press-releases__press-content").forEach((p) => {
      if (p.closest("h1, h2, h3, h4, h5, h6")) return;
      if (p.tagName !== "P" && p.querySelector("p")) return;
      const t = p.textContent.trim();
      if (!t) return;
      const np = document.createElement("p");
      np.innerHTML = p.innerHTML;
      body.push(np);
    });
    return [meta, body];
  }
  function listImageRow(item, document) {
    const imgWrap = item.querySelector(".cmp-list-image-v2__body-vertical-image-div, .cmp-image") || item;
    const img = imageFrom(imgWrap, document);
    const imgHref = realHref3(imgWrap.querySelector("a"));
    const textScope = item.querySelector(".cmp-list-image-v2__text") || item;
    const body = [];
    const h = headingFrom(textScope, document, imgHref);
    if (h) body.push(h);
    textScope.querySelectorAll(".cmp-text, .text-v2").forEach((t) => {
      if (t.parentElement && t.parentElement.closest(".cmp-text")) return;
      if (t.classList.contains("text-v2") && t.querySelector(".cmp-text")) return;
      [...t.children].forEach((c) => {
        if (!c.textContent.trim() && !c.querySelector("img")) return;
        body.push(c.cloneNode(true));
      });
    });
    textScope.querySelectorAll(".cmp-button, a.cmp-button, .button a").forEach((a) => {
      const link5 = a.tagName === "A" ? a : a.querySelector("a");
      const href = realHref3(link5);
      const text23 = link5 && link5.textContent.replace(/\s+/g, " ").trim();
      if (!href || !text23) return;
      const p = document.createElement("p");
      const na = document.createElement("a");
      na.href = href;
      na.textContent = text23;
      p.append(na);
      body.push(p);
    });
    return [img ? [img] : [], body];
  }
  function rowFor(item, document) {
    if (item.matches(".cmp-press-releases__news-list")) return pressRow(item, document);
    return listImageRow(item, document);
  }
  function itemsIn(root) {
    const all = [...root.querySelectorAll(ITEM_SEL)];
    if (root.matches(ITEM_SEL)) all.unshift(root);
    return all.filter((el) => !all.some((o) => o !== el && o.contains(el)));
  }
  function parse5(element, { document, params }) {
    let roots = [element];
    const isSingleItem = itemsIn(element).length === 1 && !element.querySelector(".cmp-press-releases");
    if (isSingleItem && element.hasAttribute("data-excat-block")) {
      let sib = element.nextElementSibling;
      while (sib && sib.hasAttribute("data-excat-block") && itemsIn(sib).length === 1) {
        roots.push(sib);
        sib = sib.nextElementSibling;
      }
    }
    const cells = [];
    roots.forEach((root) => {
      itemsIn(root).forEach((item) => {
        const [meta, body] = rowFor(item, document);
        if (!body.length && !meta.length) return;
        cells.push([meta, body]);
      });
    });
    if (!cells.length) return;
    const filterTabs = !!(element.matches("df-filter-page") || element.querySelector("df-filter-bar, .cmp-advanced-filter-bar")) && !!element.querySelector(".cmp-press-releases");
    const name = filterTabs ? "cards-news (filter-tabs)" : "cards-news";
    const block2 = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block2);
    roots.slice(1).forEach((r) => r.remove());
  }

  // tools/importer/parsers/embed-iframe.js
  var CHROME = [
    "script",
    "style",
    "noscript",
    "svg",
    "button",
    "iframe",
    "template",
    ".cmp-skip-infogram-navigation-link",
    ".cmp-infogram__header-share",
    ".social-share-anchor",
    ".cmp-share-bar",
    ".share",
    ".infogram-embed",
    ".sr-only",
    ".ghost"
  ].join(", ");
  function text4(el) {
    return (el && el.textContent || "").replace(/\s+/g, " ").trim();
  }
  function embedUrl(element) {
    const iframe = element.querySelector('iframe[src*="infogram"]') || [...element.querySelectorAll("iframe[src]")].find((f) => /^https?:/i.test(f.getAttribute("src") || "") && !/gigya|_hjSafeContext|about:blank/i.test(f.getAttribute("src")));
    let href = iframe ? iframe.getAttribute("src") : "";
    if (!href) {
      const embed = element.querySelector(".infogram-embed[data-id]");
      if (embed) href = `https://e.infogram.com/${embed.getAttribute("data-id").replace(/^\/+/, "")}`;
    }
    if (!href) return "";
    try {
      const u = new URL(href, "https://e.infogram.com/");
      u.searchParams.delete("parent_url");
      u.searchParams.delete("src");
      u.hash = "";
      return u.href;
    } catch (e) {
      return href;
    }
  }
  function embedTitle(element) {
    const embed = element.querySelector(".infogram-embed[data-title]");
    const iframe = element.querySelector("iframe[title]");
    return (embed && embed.getAttribute("data-title") || iframe && iframe.getAttribute("title") || "").replace(/\s+/g, " ").trim();
  }
  function headerContent(document, element) {
    const clone = element.cloneNode(true);
    clone.querySelectorAll(CHROME).forEach((n) => n.remove());
    const out = [];
    [...clone.querySelectorAll("h1, h2, h3, h4, h5, h6, p, ul, ol")].filter((n) => !n.parentElement.closest("h1, h2, h3, h4, h5, h6, p, ul, ol")).forEach((n) => {
      if (!text4(n)) return;
      let node;
      if (/^H[1-6]$/.test(n.tagName)) {
        node = document.createElement(n.tagName === "H1" ? "h2" : n.tagName.toLowerCase());
        node.textContent = text4(n);
      } else {
        node = n.cloneNode(true);
        [node, ...node.querySelectorAll("*")].forEach((e) => {
          [...e.attributes].forEach((a) => {
            if (!["href", "title"].includes(a.name)) e.removeAttribute(a.name);
          });
        });
        node.querySelectorAll("a").forEach((a) => {
          if (!text4(a)) a.remove();
        });
      }
      out.push(node);
    });
    return out;
  }
  function parse6(element, { document, params }) {
    const href = embedUrl(element);
    const header = headerContent(document, element);
    if (!href && !header.length) return;
    const cells = [];
    if (header.length) cells.push([header]);
    if (href) {
      const a = document.createElement("a");
      a.href = href;
      a.textContent = href;
      if (!header.length) {
        const title = embedTitle(element);
        if (title) {
          const h = document.createElement("h3");
          h.textContent = title;
          cells.push([[h]]);
        }
      }
      cells.push([[a]]);
    }
    const block2 = WebImporter.Blocks.createBlock(document, { name: "embed-iframe", cells });
    element.replaceWith(block2);
  }

  // tools/importer/parsers/columns-media.js
  var JUNK = [
    "script",
    "style",
    "noscript",
    "svg",
    "button",
    "template",
    ".cmp-video__cookie-fallback",
    '[class*="youtube-fallback"]',
    ".video-js",
    ".cmp-video-dm",
    ".vjs-control-bar",
    ".vjs-text-track-display",
    ".cmp-sticky-bar__breaker",
    ".sr-only",
    ".swiper-notification",
    ".swiper-pagination",
    ".swiper-button-prev",
    ".swiper-button-next",
    ".swiper-scrollbar",
    ".cmp-dual-slider__controls",
    ".cmp-dual-slider__peek",
    'i[class*="icon"]',
    ".ghost"
  ].join(", ");
  function text5(el) {
    return (el && el.textContent || "").replace(/\s+/g, " ").trim();
  }
  function realHref4(a) {
    if (!a) return null;
    const href = (a.getAttribute("href") || "").trim();
    if (!href || href.startsWith("#") || /^javascript:/i.test(href)) return null;
    return href;
  }
  function bestSrc4(img) {
    const src = img.getAttribute("src") || "";
    if (src && !src.startsWith("data:") && !src.startsWith("blob:")) return src;
    const set = img.getAttribute("srcset") || img.getAttribute("data-srcset") || "";
    const candidates = set.split(/,\s+/).map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
    if (candidates.length) {
      candidates.sort((a, b) => (parseFloat(b[1]) || 0) - (parseFloat(a[1]) || 0));
      return candidates[0][0];
    }
    return img.getAttribute("data-src") || "";
  }
  function cleanImg(document, img) {
    const src = bestSrc4(img);
    if (!src) return null;
    const out = document.createElement("img");
    out.src = src;
    out.alt = img.getAttribute("alt") || "";
    return out;
  }
  function isFallbackImg(img) {
    return !!img.closest('.cmp-video__cookie-fallback, [class*="youtube-fallback"]') || /\/fallback_v/i.test(img.getAttribute("src") || "");
  }
  function videoLd(scope) {
    const scripts = [...scope.querySelectorAll('script[type="application/ld+json"]')];
    for (let i = 0; i < scripts.length; i += 1) {
      try {
        const j = JSON.parse(scripts[i].textContent);
        if (j && (j.embedUrl || j.contentUrl)) return j;
      } catch (e) {
      }
    }
    return null;
  }
  function youtubeWatch(url) {
    const m = (url || "").match(/youtube(?:-nocookie)?\.com\/embed\/([\w-]+)/);
    return m ? `https://www.youtube.com/watch?v=${m[1]}` : url;
  }
  function hasVideo(scope) {
    return !!scope.querySelector('video, .cmp-video-dm, .cmp-video__container-video, iframe[src*="youtube"], iframe[src*="vimeo"]');
  }
  function mediaCell(document, col) {
    const out = [];
    const dm = col.querySelector("video, .cmp-video-dm");
    const iframe = col.querySelector('iframe[src*="youtube"], iframe[src*="vimeo"]');
    const ld = videoLd(col);
    const poster = dm && (dm.getAttribute("poster") || col.querySelector("video[poster]") && col.querySelector("video[poster]").getAttribute("poster")) || "";
    const imgs = [...col.querySelectorAll("img")].filter((i) => !isFallbackImg(i) && bestSrc4(i));
    if (dm) {
      const source = col.querySelector("source[src]");
      const src = source && source.getAttribute("src") || "";
      let img = null;
      if (poster) {
        img = document.createElement("img");
        img.src = poster;
        img.alt = "";
      } else if (imgs[0]) {
        img = cleanImg(document, imgs[0]);
      }
      if (src && !src.startsWith("blob:")) {
        const a = document.createElement("a");
        a.href = src;
        if (/\.(mp4|webm)(\?|$)/i.test(src)) {
          if (img) out.push(img);
          a.textContent = text5(col.querySelector("[data-analytics-video-name]")) || "Play video";
          const p = document.createElement("p");
          p.append(a);
          out.push(p);
        } else if (img) {
          a.append(img);
          out.push(a);
        } else {
          a.textContent = src;
          out.push(a);
        }
      } else if (img) {
        out.push(img);
      }
      return out;
    }
    const embed = iframe && iframe.getAttribute("src") || ld && (ld.embedUrl || ld.contentUrl) || "";
    if (embed) {
      const thumb = ld && ld.thumbnailUrl || imgs[0] && bestSrc4(imgs[0]) || "";
      if (thumb) {
        const img = document.createElement("img");
        img.src = Array.isArray(thumb) ? thumb[0] : thumb;
        img.alt = ld && ld.name || "";
        out.push(img);
      }
      const a = document.createElement("a");
      a.href = youtubeWatch(embed);
      a.textContent = ld && ld.name || "Play video";
      const p = document.createElement("p");
      p.append(a);
      out.push(p);
      return out;
    }
    imgs.forEach((i) => {
      const img = cleanImg(document, i);
      if (img) out.push(img);
    });
    return out;
  }
  function stripAttrs(root) {
    [root, ...root.querySelectorAll("*")].forEach((e) => {
      [...e.attributes].forEach((attr) => {
        if (!["href", "title", "src", "alt", "colspan", "rowspan"].includes(attr.name)) e.removeAttribute(attr.name);
      });
    });
  }
  function textCell(document, col) {
    const clone = col.cloneNode(true);
    clone.querySelectorAll(JUNK).forEach((n) => n.remove());
    const out = [];
    const picked = [...clone.querySelectorAll("h1, h2, h3, h4, h5, h6, p, ul, ol, table, blockquote, img, a")].filter((n) => !n.parentElement.closest("h1, h2, h3, h4, h5, h6, p, ul, ol, table, blockquote")).filter((n) => !(n.tagName === "IMG" && n.closest("a")));
    const nodes = picked.filter((n) => !(n.tagName !== "A" && n.closest("a")));
    nodes.forEach((n) => {
      if (n.tagName === "IMG") {
        const img = cleanImg(document, n);
        if (img) out.push(img);
        return;
      }
      if (n.tagName === "A") {
        const href = realHref4(n);
        const label4 = text5(n);
        if (!href) return;
        const a = document.createElement("a");
        a.href = href;
        const img = n.querySelector("img");
        if (label4) {
          a.textContent = label4;
        } else if (img) {
          const ci = cleanImg(document, img);
          if (!ci) return;
          a.append(ci);
        } else return;
        const p = document.createElement("p");
        p.append(a);
        out.push(p);
        return;
      }
      if (!text5(n) && !n.querySelector("img")) return;
      let node = n;
      if (n.tagName === "H1") {
        node = document.createElement("h2");
        node.innerHTML = n.innerHTML;
      } else {
        node = n.cloneNode(true);
      }
      node.querySelectorAll("a").forEach((a) => {
        if (!text5(a) && !a.querySelector("img")) a.remove();
      });
      node.querySelectorAll("img").forEach((i) => {
        const ci = cleanImg(document, i);
        if (ci) i.replaceWith(ci);
        else i.remove();
      });
      stripAttrs(node);
      out.push(node);
    });
    if (!out.length && text5(clone)) {
      const p = document.createElement("p");
      p.textContent = text5(clone);
      out.push(p);
    }
    return out;
  }
  function isMediaColumn(col) {
    const clone = col.cloneNode(true);
    clone.querySelectorAll(JUNK).forEach((n) => n.remove());
    const hasImg = [...col.querySelectorAll("img")].some((i) => !isFallbackImg(i) && bestSrc4(i));
    return (hasImg || hasVideo(col)) && !text5(clone);
  }
  function cellFor(document, col) {
    return isMediaColumn(col) ? mediaCell(document, col) : textCell(document, col);
  }
  function buildRow(document, cols) {
    return cols.map((c) => cellFor(document, c)).filter((c) => c.length);
  }
  function directCols(row2) {
    return [...row2.children].filter((c) => !c.matches(".cmp-sticky-bar__breaker, .ghost, script, style") && (text5(c) || c.querySelector("img, video, iframe, .cmp-video")));
  }
  var HIDDEN = ".cmp-layout-container--hide, .cmp-cta--hide, .display-none";
  function qsa(element, selector) {
    return [...element.querySelectorAll(selector)].filter((n) => {
      const h = n.closest(HIDDEN);
      return !h || !element.contains(h) || h === element;
    });
  }
  function qs(element, selector) {
    return qsa(element, selector)[0] || null;
  }
  function collectRows(document, element) {
    const left = qs(element, ".cmp-dual-slider__left-wrapper");
    const right = qs(element, ".cmp-dual-slider__right-wrapper");
    if (left && right) {
      const ls = [...left.querySelectorAll(".swiper-slide")].filter((s) => !s.classList.contains("swiper-slide-duplicate"));
      const rs = [...right.querySelectorAll(".swiper-slide")].filter((s) => !s.classList.contains("swiper-slide-duplicate"));
      const rows = [];
      ls.forEach((s, i) => {
        const cells = [textCell(document, s)];
        if (rs[i]) cells.push(mediaCell(document, rs[i]));
        const row2 = cells.filter((c) => c.length);
        if (row2.length) rows.push(row2);
      });
      if (rows.length) return rows;
    }
    const v2 = [...qsa(element, ".cmp-dual-slider-v2__slide .swiper-slide, .swiper-slide.cmp-dual-slider-v2__slide-item")].filter((s) => !s.classList.contains("swiper-slide-duplicate"));
    if (element.matches(".cmp-dual-slider-v2__slide") || v2.length) {
      const slides = v2.length ? v2 : [element];
      const rows = [];
      slides.forEach((s) => {
        const media = s.querySelector(".cmp-video, .cmp-image-v3, .image, picture");
        if (media && media !== s) {
          const clone = s.cloneNode(true);
          const idx = [...s.querySelectorAll("*")].indexOf(media);
          const cm = [...clone.querySelectorAll("*")][idx];
          if (cm) cm.remove();
          const row2 = [textCell(document, clone), mediaCell(document, media)].filter((c) => c.length);
          if (row2.length) rows.push(row2);
        } else {
          const row2 = [textCell(document, s)].filter((c) => c.length);
          if (row2.length) rows.push(row2);
        }
      });
      if (rows.length) return rows;
    }
    const ctaContent = qs(element, ".cmp-cta__container-content");
    const imgBox = qs(element, ".cmp-cta__img-container");
    if (ctaContent && imgBox) {
      const textCols = [...ctaContent.children].filter((c) => c !== imgBox && !c.contains(imgBox) && (text5(c) || c.querySelector("a[href]")));
      const holder = document.createElement("div");
      textCols.forEach((c) => holder.append(c.cloneNode(true)));
      const media = mediaCell(document, imgBox);
      const body = textCell(document, holder);
      const right2 = qs(element, ".cmp-cta--image--right");
      const row2 = (right2 ? [body, media] : [media, body]).filter((c) => c.length);
      if (row2.length) return [row2];
    }
    const vText = qs(element, ".cmp-video__container-text");
    const vVideo = qs(element, ".cmp-video__container-video");
    if (vText && vVideo && !qs(element, ".cmp-container__row")) {
      const textFirst = !!qs(element, ".cmp-video__text-left, .cmp-video__text-on-left") || !qs(element, ".video-flex-reverse");
      const t = textCell(document, vText);
      const m = mediaCell(document, vVideo);
      const row2 = (textFirst ? [t, m] : [m, t]).filter((c) => c.length);
      if (row2.length) return [row2];
    }
    const rowEl = element.matches(".cmp-container__row") ? element : qs(element, ".cmp-container__row");
    if (rowEl) {
      const cols = directCols(rowEl);
      if (cols.length >= 2) {
        const row2 = buildRow(document, cols);
        if (row2.length) return [row2];
      }
    }
    const sectional = qs(element, ".cmp-container__sectional-wrapper");
    if (sectional) {
      let cols = directCols(sectional);
      while (cols.length === 1 && cols[0].children.length) cols = directCols(cols[0]);
      if (cols.length >= 2) {
        const row2 = buildRow(document, cols);
        if (row2.length) return [row2];
      }
    }
    const img = [...qsa(element, "img")].find((i) => !isFallbackImg(i) && bestSrc4(i));
    const mediaHost = img && (img.closest(".cmp-image-v3, .cmp-image, .image, picture") || img) || qs(element, ".cmp-video__container-video");
    if (mediaHost && mediaHost !== element) {
      const media = mediaCell(document, mediaHost);
      const clone = element.cloneNode(true);
      const idx = [...element.querySelectorAll("*")].indexOf(mediaHost);
      const cm = [...clone.querySelectorAll("*")][idx];
      if (cm) cm.remove();
      const row2 = [media, textCell(document, clone)].filter((c) => c.length);
      if (row2.length) return [row2];
    }
    const only = textCell(document, element);
    return only.length ? [[only]] : [];
  }
  function has(element, selector) {
    return element.matches(selector) || !!qs(element, selector);
  }
  function detectVariant2(element) {
    const isCta = has(element, ".cmp-cta__img-container");
    if (isCta) {
      if (has(element, ".dcom-theme1-1")) return "image-left-panel-cyan";
      if (has(element, ".dcom-theme4-1")) return "image-left-panel-cyan-light";
      if (has(element, ".cmp-cta__banner--bg-teal1")) return "image-left-panel-light";
      if (has(element, ".cmp-cta__single-btn")) return "image-left";
      if (has(element, ".cmp-cta__standard-img--full-width")) return "image-left-2";
      const ctaRoot = element.matches("div.cta") ? element : qs(element, "div.cta");
      if (ctaRoot && ctaRoot.matches(".cmp-cta__standard-img--large--left-50") && !/\bdcom-theme|\bcmp-cta__banner/.test(ctaRoot.className)) return "image-left, large";
      return "image-left-panel";
    }
    if (has(element, ".cmp-container__sectional-wrapper")) return "image-left-3";
    if (has(element, ".cmp-video__container-text")) {
      if (has(element, ".cmp-video__text-left")) return "panel-2";
      if (has(element, ".cmp-video__without-controls")) return "panel";
    }
    if (has(element, ".cmp-dual-slider__left-wrapper") || has(element, '.cmp-video__cookie-fallback, [class*="youtube-fallback"]')) return "cyan";
    if (has(element, ".cmp-video-dm, video")) return "image-dark";
    return null;
  }
  function parse7(element, { document, params }) {
    const rows = collectRows(document, element);
    if (!rows.length) return;
    const width = Math.max(...rows.map((r) => r.length));
    const cells = rows.map((r) => {
      const row2 = r.slice();
      while (row2.length < width) row2.push("");
      return row2;
    });
    const variant = detectVariant2(element);
    const name = variant ? `columns-media (${variant})` : "columns-media";
    const block2 = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block2);
  }

  // tools/importer/parsers/video-feature.js
  function text6(el) {
    return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
  }
  function absolute(url) {
    if (!url) return "";
    if (url.startsWith("//")) return `https:${url}`;
    return url;
  }
  function findYouTube(element) {
    const iframe = element.querySelector('iframe[src*="youtube"], iframe[data-src*="youtube"]');
    if (iframe) return absolute(iframe.getAttribute("src") || iframe.getAttribute("data-src"));
    const a = element.querySelector('a[href*="youtube.com/watch"], a[href*="youtu.be/"]');
    if (a) return a.getAttribute("href");
    const holder = element.querySelector('[data-video-id][class*="youtube"], [data-youtube-id]');
    if (holder) {
      const id = holder.getAttribute("data-youtube-id") || holder.getAttribute("data-video-id");
      if (id) return `https://www.youtube.com/watch?v=${id}`;
    }
    return "";
  }
  function posterUrl(element) {
    const img = element.querySelector(".vjs-poster img, picture img, img");
    if (img) {
      const src = img.getAttribute("src") || "";
      if (src && !src.startsWith("data:")) return { img, src: absolute(src) };
      const srcset = img.getAttribute("srcset") || "";
      const first = srcset.split(/\s+\d+[wx],?\s*/)[0].trim();
      if (first) return { img, src: absolute(first) };
    }
    const p = element.querySelector("[poster]");
    if (p) return { img: null, src: absolute(p.getAttribute("poster")) };
    return { img: null, src: "" };
  }
  function streamUrl(element, poster) {
    const sources = [...element.querySelectorAll("source[src], video[src]")].map((s) => absolute(s.getAttribute("src"))).filter((s) => s && !s.startsWith("blob:"));
    const mp4 = sources.find((s) => /\.(mp4|webm|m3u8)(\?|$)/i.test(s));
    if (mp4) return mp4;
    if (sources.length) return sources[0];
    const m = poster && poster.match(/^(https?:\/\/[^/]+)\/is\/image\/([^/]+)\/([^?#]+)/);
    if (m) return `${m[1]}/is/content/${m[2]}/${m[3]}.mpd`;
    return "";
  }
  function videoTitle(element, img) {
    const alt = img ? (img.getAttribute("alt") || "").trim() : "";
    if (alt) return alt;
    const named = element.querySelector("[data-analytics-video-name]");
    if (named) {
      const name = named.getAttribute("data-analytics-video-name").split("|")[0].trim();
      if (name) return name;
    }
    return "";
  }
  function captionNodes(element) {
    const nodes = [];
    element.querySelectorAll(".cmp-title, .cmp-text, .cmp-video__title, .cmp-video__description").forEach((c) => {
      if (c.closest(".video-js, .vjs-control-bar")) return;
      if (nodes.some((n) => n.contains(c))) return;
      if (!text6(c)) return;
      const blocks = [...c.querySelectorAll("h1, h2, h3, h4, h5, h6, p")].filter((n) => text6(n));
      if (blocks.length) blocks.forEach((b) => nodes.push(b));
    });
    return nodes;
  }
  function parse8(element, { document, params }) {
    const { img, src } = posterUrl(element);
    const href = findYouTube(element) || streamUrl(element, src);
    const title = videoTitle(element, img);
    const caption = captionNodes(element);
    const cell = [];
    if (src) {
      const picture = document.createElement("picture");
      const image = document.createElement("img");
      image.src = src;
      image.alt = title;
      picture.append(image);
      const p = document.createElement("p");
      p.append(picture);
      cell.push(p);
    }
    if (href) {
      const p = document.createElement("p");
      const a = document.createElement("a");
      a.href = href;
      a.textContent = title || href;
      p.append(a);
      cell.push(p);
    }
    cell.push(...caption);
    if (!cell.length) return;
    const light = element.matches(".dcom-theme3-5") || !!element.querySelector(".dcom-theme3-5");
    const name = light ? "video-feature (light)" : "video-feature";
    const block2 = WebImporter.Blocks.createBlock(document, { name, cells: [[cell]] });
    element.replaceWith(block2);
  }

  // tools/importer/parsers/cards-contact.js
  var SOCIAL_NETWORKS = [
    ["linkedin", "LinkedIn"],
    ["twitter", "X"],
    ["x.com", "X"],
    ["facebook", "Facebook"],
    ["instagram", "Instagram"],
    ["youtube", "YouTube"]
  ];
  function text7(el) {
    return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
  }
  function bestSrcFromSrcset(srcset) {
    if (!srcset) return "";
    const candidates = srcset.split(",").map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
    if (!candidates.length) return "";
    const withWidth = candidates.map(([url, w]) => ({ url, w: parseInt(w, 10) || 0 }));
    const pick = withWidth.find((c) => c.w >= 480) || withWidth[withWidth.length - 1];
    return pick.url;
  }
  function buildImage(document, card) {
    const img = card.querySelector(".cmp-profile-promo__image img, img");
    if (!img) return "";
    const out = document.createElement("img");
    let src = img.getAttribute("src") || "";
    if (!src || src.startsWith("data:")) {
      src = bestSrcFromSrcset(img.getAttribute("srcset") || img.getAttribute("data-srcset")) || img.getAttribute("data-src") || src;
    }
    if (!src || src.startsWith("data:")) return "";
    out.setAttribute("src", src);
    out.setAttribute("alt", img.getAttribute("alt") || "");
    return out;
  }
  function socialLabel(a) {
    const href = a.getAttribute("href") || "";
    const cls = a.className || "";
    const hit = SOCIAL_NETWORKS.find(([key]) => href.includes(key) || cls.includes(key));
    return hit ? hit[1] : a.getAttribute("aria-label") || href;
  }
  function makeLink2(document, href, label4) {
    const a = document.createElement("a");
    a.setAttribute("href", href);
    a.textContent = label4;
    return a;
  }
  function buildBody(document, card) {
    const body = [];
    const nameEl = card.querySelector(".cmp-profile-promo__name");
    if (nameEl && text7(nameEl)) {
      const h = document.createElement("h4");
      const nameLink = nameEl.querySelector("a[href]");
      if (nameLink) h.append(makeLink2(document, nameLink.getAttribute("href"), text7(nameLink)));
      else h.textContent = text7(nameEl);
      body.push(h);
    }
    const role = card.querySelector(".cmp-profile-promo__title");
    if (role && text7(role)) {
      const p = document.createElement("p");
      p.textContent = text7(role);
      body.push(p);
    }
    const bio = card.querySelector(".cmp-profile-promo__bio");
    if (bio && text7(bio)) {
      const paras = [...bio.querySelectorAll("p")].filter((p) => text7(p));
      if (paras.length) paras.forEach((p) => body.push(p));
      else {
        const p = document.createElement("p");
        p.textContent = text7(bio);
        body.push(p);
      }
    }
    card.querySelectorAll('.cmp-profile-promo__email a[href^="mailto:"]').forEach((a) => {
      const p = document.createElement("p");
      p.append(makeLink2(document, a.getAttribute("href"), text7(a) || a.getAttribute("href").replace(/^mailto:/, "")));
      body.push(p);
    });
    card.querySelectorAll('.cmp-profile-promo__phone a[href^="tel:"]').forEach((a) => {
      const label4 = text7(a) || a.getAttribute("aria-label") || decodeURIComponent(a.getAttribute("href").replace(/^tel:/, ""));
      const p = document.createElement("p");
      p.append(makeLink2(document, a.getAttribute("href"), label4));
      body.push(p);
    });
    const social = [...card.querySelectorAll(".cmp-profile-promo__connections a[href]")].filter((a) => /^https?:/i.test(a.getAttribute("href")));
    if (social.length) {
      const p = document.createElement("p");
      social.forEach((a, i) => {
        if (i) p.append(" ");
        p.append(makeLink2(document, a.getAttribute("href").trim(), socialLabel(a)));
      });
      body.push(p);
    }
    return body;
  }
  function parse9(element, { document, params }) {
    let cards = [...element.querySelectorAll(".cmp-profile-promo__container")];
    if (!cards.length && element.matches(".cmp-profile-promo__container")) cards = [element];
    const titleHeading = [...element.querySelectorAll("h1, h2, h3, h4, h5, h6")].find((h) => !h.closest(".cmp-profile-promo") && text7(h));
    const promo = element.matches(".promocontainerv2") ? element : element.querySelector(".promocontainerv2");
    const titleBeside = !!(titleHeading && promo && promo !== element && !promo.contains(titleHeading));
    let variant = "";
    if (titleBeside) {
      variant = "carousel";
    } else if (promo && promo === element) {
      const wrapper = element.querySelector(".swiper-wrapper");
      const visible2 = parseInt(wrapper && wrapper.getAttribute("data-desktop-slides") || "3", 10) || 3;
      if (cards.length > visible2) variant = "slider";
    }
    const cells = [];
    if (titleHeading) {
      const h = document.createElement(titleHeading.tagName.toLowerCase());
      h.textContent = text7(titleHeading);
      cells.push([h]);
    }
    cards.forEach((card) => {
      const image = buildImage(document, card);
      const body = buildBody(document, card);
      if (!image && !body.length) return;
      cells.push([image, body]);
    });
    const name = variant ? `cards-contact (${variant})` : "cards-contact";
    const block2 = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block2);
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
    const heading2 = head.querySelector("h1, h2, h3, h4, h5, h6");
    if (heading2) {
      const h = document.createElement(heading2.tagName.toLowerCase());
      h.textContent = heading2.textContent.trim();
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
      const heading2 = head && head.querySelector("h1, h2, h3, h4, h5, h6");
      const title = document.createElement(heading2 ? heading2.tagName.toLowerCase() : "p");
      title.textContent = (heading2 || head || item).textContent.replace(/\s+/g, " ").trim();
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
  function parse10(element, { document, params }) {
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
      const label4 = labelOf(item, document);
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
      cells.push([label4, bodyCell]);
    });
    const header = root.querySelector(":scope > .cmp-accordion__header");
    const headerText = header ? header.textContent.trim() : "";
    const name = firstOpen ? "accordion-expand (cyan, open-first)" : "accordion-expand";
    const block2 = WebImporter.Blocks.createBlock(document, { name, cells });
    if (headerText) {
      const h = document.createElement("h2");
      h.textContent = headerText;
      element.before(h);
    }
    element.replaceWith(block2);
  }

  // tools/importer/parsers/cards-recognition.js
  var ITEM_SELECTORS2 = [
    ".cmp-list-image-v2__body",
    ".cmp-statistics__content--number-container",
    ".cmp-expanding-img__content-item",
    ".swiper-slide",
    // Deloitte Insights promo containers (insights-hub): one card per promo.
    "div.promo:has(div.cmp-di-promo)"
  ];
  var DI_PROMO_ITEM = "div.promo:has(div.cmp-di-promo)";
  var BLOCK_TAGS2 = /* @__PURE__ */ new Set(["DIV", "P", "H1", "H2", "H3", "H4", "H5", "H6", "UL", "OL", "BLOCKQUOTE", "TABLE", "SECTION", "ARTICLE", "FIGURE", "PICTURE", "IMG", "NAV", "FORM"]);
  var SKIP_TAGS2 = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "NOSCRIPT", "BUTTON", "svg", "SVG", "TEMPLATE", "IFRAME", "INPUT", "SELECT", "LINK", "META"]);
  var KEEP_TAGS2 = /* @__PURE__ */ new Set(["H1", "H2", "H3", "H4", "H5", "H6", "P", "UL", "OL", "BLOCKQUOTE", "TABLE"]);
  function text8(el) {
    return (el.textContent || "").replace(/\s+/g, " ").trim();
  }
  function realHref5(a) {
    if (!a) return null;
    const href = (a.getAttribute("href") || "").trim();
    if (!href || href === "#" || /^javascript:/i.test(href)) return null;
    return href;
  }
  function bestSrc5(img) {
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
  function makeImage3(img, document) {
    const url = bestSrc5(img);
    if (!url) return null;
    const out = document.createElement("img");
    out.src = url;
    out.alt = img.getAttribute("alt") || "";
    return out;
  }
  function clean2(node) {
    node.querySelectorAll('img, picture, svg, i[class*="icon"], script, style, button').forEach((n) => n.remove());
    node.querySelectorAll("a").forEach((a) => {
      if (!text8(a)) a.remove();
    });
    [node, ...node.querySelectorAll("*")].forEach((n) => {
      [...n.attributes].forEach((attr) => {
        if (!["href", "target", "title", "colspan", "rowspan"].includes(attr.name)) n.removeAttribute(attr.name);
      });
    });
    return node;
  }
  function collect2(root, document, skip = []) {
    const out = [];
    const walk = (el) => {
      if (skip.some((s) => s === el)) return;
      if (SKIP_TAGS2.has(el.tagName)) return;
      if (el.tagName === "IMG" || el.tagName === "PICTURE") return;
      if (KEEP_TAGS2.has(el.tagName)) {
        if (!text8(el)) return;
        if (skip.some((s) => el.contains(s))) {
          [...el.children].forEach(walk);
          return;
        }
        out.push(clean2(el.cloneNode(true)));
        return;
      }
      if (el.matches && el.matches(".cmp-di-promo__content__details, .cmp-di-article-info__content")) {
        const t = text8(el);
        if (t) {
          const p = document.createElement("p");
          p.textContent = t;
          out.push(p);
        }
        return;
      }
      if (el.classList && el.classList.contains("cmp-title") && !el.querySelector("h1, h2, h3, h4, h5, h6") && text8(el)) {
        const h = document.createElement("h3");
        h.textContent = text8(el);
        out.push(h);
        return;
      }
      const hasBlockChild = [...el.children].some((c) => BLOCK_TAGS2.has(c.tagName));
      if (!hasBlockChild) {
        if (!text8(el)) return;
        if (el.tagName === "A") {
          const href = realHref5(el);
          const p2 = document.createElement("p");
          if (href) {
            const a = document.createElement("a");
            a.href = href;
            a.textContent = text8(el);
            p2.append(a);
          } else {
            p2.textContent = text8(el);
          }
          out.push(p2);
          return;
        }
        const p = document.createElement("p");
        [...el.childNodes].forEach((n) => p.append(n.cloneNode(true)));
        clean2(p);
        if (text8(p)) out.push(p);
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
  function findItems2(element) {
    for (let i = 0; i < ITEM_SELECTORS2.length; i += 1) {
      const sel = ITEM_SELECTORS2[i];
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
  function cardRow2(item, document, kind) {
    const srcImg = [...item.querySelectorAll("img")].find((img2) => bestSrc5(img2));
    const img = srcImg ? makeImage3(srcImg, document) : null;
    if (img && kind === DI_PROMO_ITEM && /media\.deloitte\.com\/is\/image\/[^?]+:\d+-x-\d+/.test(img.src)) {
      img.src = img.src.replace(/:(\d+)-x-(\d+)/, ":660-x-660").replace(/&(wid|hei)=\d+/g, "");
    }
    const contentRoot = kind === DI_PROMO_ITEM ? item.querySelector("div.cmp-di-promo__content") || item : item;
    const body = collect2(contentRoot, document);
    if (!body.some((n) => n.querySelector && n.querySelector("a[href]")) && !body.some((n) => n.tagName === "A")) {
      const href = [...item.querySelectorAll("a")].map(realHref5).find(Boolean);
      const heading2 = body.find((n) => /^H[1-6]$/.test(n.tagName));
      if (href && heading2) {
        const a = document.createElement("a");
        a.href = href;
        a.textContent = text8(heading2);
        heading2.replaceChildren(a);
      }
    }
    if (kind === DI_PROMO_ITEM && item !== contentRoot) {
      item.querySelectorAll(".cmp-di-link-list ul, .cmp-di-link-list ol").forEach((list) => {
        if (list.parentElement && list.parentElement.closest(".cmp-di-link-list ul, .cmp-di-link-list ol")) return;
        if (text8(list)) body.push(clean2(list.cloneNode(true)));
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
      h.textContent = text8(col.querySelector(".email-heading"));
      body.push(h);
      col.querySelectorAll(".email-subheading").forEach((p) => {
        if (!text8(p)) return;
        const c = document.createElement("p");
        c.textContent = text8(p);
        body.push(c);
      });
      col.querySelectorAll("a[href]").forEach((a) => {
        if (!text8(a)) return;
        const p = document.createElement("p");
        const link5 = document.createElement("a");
        link5.setAttribute("href", a.getAttribute("href"));
        link5.textContent = text8(a);
        p.append(link5);
        body.push(p);
      });
      return [body];
    });
    element.replaceWith(WebImporter.Blocks.createBlock(document, { name: "cards-recognition (connected)", cells }));
    return true;
  }
  function parse11(element, { document, params }) {
    if (element.querySelector(".email-heading") && !element.querySelector(".cmp-list-image-v2, .cmp-statistics, div.promo") && parseEmailColumns(element, document)) return;
    const { items, kind } = findItems2(element);
    let cells = items.map((item) => cardRow2(item, document, kind)).filter(Boolean);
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
        return item.querySelector("img") && (!fig || !text8(fig)) && item.querySelector("a[href]");
      });
      if (logoTiles) variant = "boxed";
    }
    const preamble = kind === "single" ? [] : collect2(element, document, items);
    const name = variant ? `cards-recognition (${variant})` : "cards-recognition";
    const block2 = WebImporter.Blocks.createBlock(document, { name, cells });
    if (preamble.length) {
      const frag = document.createElement("div");
      preamble.forEach((n) => frag.append(n));
      element.before(...frag.childNodes);
    }
    element.replaceWith(block2);
  }

  // tools/importer/parsers/cards-video.js
  function text9(el) {
    return (el && el.textContent || "").replace(/\s+/g, " ").trim();
  }
  function bestSrc6(img) {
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
  function formatDuration(seconds) {
    const s = Math.round(Number(seconds) || 0);
    if (!s) return "";
    const h = Math.floor(s / 3600);
    const m = Math.floor(s % 3600 / 60);
    const sec = String(s % 60).padStart(2, "0");
    return h ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`;
  }
  function readPlaylist(element) {
    let holder = element.closest("[data-dmvideoplaylistarray]");
    if (!holder) {
      const wrapper = element.closest(".cmp-dm-video-wrapper, .cmp-dm-video, .cmp-video__container-video, .video");
      holder = wrapper && (wrapper.matches("[data-dmvideoplaylistarray]") ? wrapper : wrapper.querySelector("[data-dmvideoplaylistarray]"));
    }
    if (!holder) return [];
    try {
      const list = JSON.parse(holder.getAttribute("data-dmvideoplaylistarray"));
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }
  function videoUrl(entry) {
    if (!entry || !Array.isArray(entry.sources) || !entry.sources.length) return "";
    const rank = (s) => {
      const src = s && s.src || "";
      if (/\.mp4(\?|$)/i.test(src)) return 0;
      if (/\.m3u8(\?|$)/i.test(src)) return 1;
      return 2;
    };
    const best = [...entry.sources].filter((s) => s && s.src).sort((a, b) => rank(a) - rank(b))[0];
    return best ? best.src : "";
  }
  function parseDiPromoVideos(element, document) {
    const anchors = [...element.querySelectorAll("a.cmp-promo-tracking")].filter((a) => a.querySelector(".cmp-di-promo"));
    if (!anchors.length) return false;
    const rows = [];
    const intro = [];
    element.querySelectorAll(".cmp-di-text p, .cmp-text p").forEach((p) => {
      if (anchors.some((a) => a.contains(p)) || !text9(p)) return;
      const c = p.cloneNode(true);
      c.querySelectorAll("img, svg, script, style").forEach((n) => n.remove());
      [c, ...c.querySelectorAll("*")].forEach((n) => [...n.attributes].forEach((attr) => {
        if (attr.name !== "href") n.removeAttribute(attr.name);
      }));
      intro.push(c);
    });
    if (intro.length) rows.push([intro]);
    anchors.forEach((a) => {
      const title = text9(a.querySelector(".cmp-di-promo__content__title, h3, h4"));
      const imgEl = [...a.querySelectorAll("img")].find((i) => bestSrc6(i));
      if (!title && !imgEl) return;
      const media = [];
      if (imgEl) {
        const img = document.createElement("img");
        img.src = bestSrc6(imgEl);
        img.alt = imgEl.getAttribute("alt") || title;
        media.push(img);
      }
      const h = document.createElement("h3");
      const href = (a.getAttribute("href") || "").trim();
      if (href && !href.startsWith("#")) {
        const link5 = document.createElement("a");
        link5.href = href;
        link5.textContent = title;
        h.append(link5);
      } else {
        h.textContent = title;
      }
      rows.push([media.length ? media : "", [h]]);
    });
    if (rows.length < 2 && !intro.length) return false;
    const name = intro.length ? "cards-video (intro-left)" : "cards-video";
    element.replaceWith(WebImporter.Blocks.createBlock(document, { name, cells: rows }));
    return true;
  }
  function parseArticleBoxVideos(element, document) {
    const boxes = [...element.querySelectorAll("a.article-box")];
    if (!boxes.length) return false;
    const rows = [];
    const intro = [];
    const heading2 = element.querySelector(".section-heading-col h2, h2");
    if (text9(heading2)) {
      const h2 = document.createElement("h2");
      h2.textContent = text9(heading2);
      intro.push(h2);
    }
    element.querySelectorAll(".col-intro p").forEach((p) => {
      if (!text9(p)) return;
      const c = document.createElement("p");
      [...p.childNodes].forEach((n) => {
        if (n.nodeType === 3) c.append(n.textContent);
        else if (n.tagName === "A" && n.getAttribute("href")) {
          const a = document.createElement("a");
          a.setAttribute("href", n.getAttribute("href"));
          a.textContent = text9(n);
          c.append(a);
        } else c.append(n.textContent || "");
      });
      intro.push(c);
    });
    if (intro.length) rows.push([intro]);
    boxes.forEach((box) => {
      const title = text9(box.querySelector("h3, h4, .promo-col"));
      const imgEl = [...box.querySelectorAll("img")].find((i) => bestSrc6(i));
      if (!title && !imgEl) return;
      const media = [];
      if (imgEl) {
        const img = document.createElement("img");
        img.src = bestSrc6(imgEl);
        img.alt = imgEl.getAttribute("alt") || title;
        media.push(img);
      }
      const body = [];
      const h = document.createElement("h3");
      const href = (box.getAttribute("href") || "").trim();
      if (href && !href.startsWith("#") && !/^javascript:/i.test(href)) {
        const link5 = document.createElement("a");
        link5.href = href;
        link5.textContent = title;
        h.append(link5);
      } else {
        h.textContent = title;
      }
      body.push(h);
      const meta = [...box.querySelectorAll(".article-footer .pub-date, .article-footer .read-time")].map(text9).filter(Boolean);
      if (meta.length) {
        const p = document.createElement("p");
        p.textContent = meta.join(" \u2022 ");
        body.push(p);
      }
      rows.push([media.length ? media : "", body]);
    });
    if (rows.length < 2) return false;
    const name = intro.length ? "cards-video (intro-left, stacked)" : "cards-video (stacked)";
    element.replaceWith(WebImporter.Blocks.createBlock(document, { name, cells: rows }));
    return true;
  }
  function parse12(element, { document, params }) {
    if (!element.querySelector("li.vjs-playlist-item, a.cmp-promo-tracking") && element.querySelector("a.article-box") && parseArticleBoxVideos(element, document)) return;
    if (!element.querySelector("li.vjs-playlist-item") && parseDiPromoVideos(element, document)) return;
    const playlist = readPlaylist(element);
    const used = /* @__PURE__ */ new Set();
    const items = [...element.querySelectorAll("li.vjs-playlist-item")];
    const rows = [];
    items.forEach((item, index) => {
      const name = text9(item.querySelector(".vjs-playlist-name, cite"));
      const imgEl = [...item.querySelectorAll("img")].find((i) => bestSrc6(i));
      if (!name && !imgEl) return;
      let entry = playlist.find((p, i) => !used.has(i) && p && p.name && p.name.trim() === name);
      if (!entry && playlist[index] && !used.has(index)) entry = playlist[index];
      if (entry) used.add(playlist.indexOf(entry));
      const media = [];
      if (imgEl) {
        const img = document.createElement("img");
        img.src = bestSrc6(imgEl);
        img.alt = imgEl.getAttribute("alt") || name;
        media.push(img);
      } else if (entry && (entry.thumbnail || entry.poster)) {
        const img = document.createElement("img");
        img.src = entry.thumbnail || entry.poster;
        img.alt = entry.posterAlt || name;
        media.push(img);
      }
      const body = [];
      const title = name || entry && entry.name || "";
      const href = videoUrl(entry);
      if (title) {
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
      }
      const duration = text9(item.querySelector(".vjs-playlist-duration, time")) || formatDuration(entry && entry.duration);
      if (duration) {
        const p = document.createElement("p");
        p.textContent = duration;
        body.push(p);
      }
      const desc = entry && entry.description ? String(entry.description).trim() : "";
      if (desc) {
        const p = document.createElement("p");
        p.textContent = desc;
        body.push(p);
      }
      rows.push([media.length ? media : "", body]);
    });
    if (!rows.length) return;
    const block2 = WebImporter.Blocks.createBlock(document, { name: "cards-video", cells: rows });
    element.replaceWith(block2);
  }

  // tools/importer/parsers/carousel-stories.js
  var HEADINGS = "h1, h2, h3, h4, h5, h6";
  function text10(el) {
    return (el && el.textContent || "").replace(/\s+/g, " ").trim();
  }
  function realHref6(a) {
    if (!a) return null;
    const href = (a.getAttribute("href") || "").trim();
    if (!href || href.startsWith("#") || /^javascript:/i.test(href)) return null;
    return href;
  }
  function bestSrc7(img) {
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
  function label2(el) {
    const c = el.cloneNode(true);
    c.querySelectorAll("i, svg, script, style").forEach((n) => n.remove());
    const sr = c.querySelectorAll(".sr-only, .visually-hidden");
    if (sr.length) {
      const withoutSr = c.cloneNode(true);
      withoutSr.querySelectorAll(".sr-only, .visually-hidden").forEach((n) => n.remove());
      if (text10(withoutSr)) return text10(withoutSr);
    }
    return text10(c);
  }
  function inline2(src, target, document) {
    src.childNodes.forEach((n) => {
      if (n.nodeType === 3) {
        target.append(n.textContent);
      } else if (n.nodeType === 1) {
        const tag = n.tagName;
        if (["SCRIPT", "STYLE", "IMG", "PICTURE", "SVG", "BUTTON", "I"].includes(tag)) return;
        if (tag === "BR") {
          target.append(document.createElement("br"));
        } else if (tag === "A") {
          const href = realHref6(n);
          const t = label2(n);
          if (!t) return;
          if (href) {
            const a = document.createElement("a");
            a.href = href;
            a.textContent = t;
            target.append(a);
          } else {
            target.append(t);
          }
        } else if (["STRONG", "B", "EM", "U", "SUP", "SUB"].includes(tag)) {
          const e = document.createElement(tag === "B" ? "strong" : tag.toLowerCase());
          inline2(n, e, document);
          if (text10(e)) target.append(e);
        } else {
          inline2(n, target, document);
        }
      }
    });
    while (target.lastChild && (target.lastChild.nodeName === "BR" || target.lastChild.nodeType === 3 && !target.lastChild.textContent.trim())) target.lastChild.remove();
    while (target.firstChild && target.firstChild.nodeType === 3 && !target.firstChild.textContent.trim()) target.firstChild.remove();
    if (target.firstChild && target.firstChild.nodeType === 3) target.firstChild.textContent = target.firstChild.textContent.replace(/^\s+/, "");
    if (target.lastChild && target.lastChild.nodeType === 3) target.lastChild.textContent = target.lastChild.textContent.replace(/\s+$/, "");
  }
  function textCell2(scope, document) {
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    const walk = (el) => {
      if (seen.has(el)) return;
      if (el.matches('script, style, noscript, .sr-only, [class*="cookie-fallback"], [class*="youtube-fallback"]')) return;
      if (el.matches(HEADINGS)) {
        const level = Math.max(2, Number(el.tagName[1]));
        const h = document.createElement(`h${level}`);
        inline2(el, h, document);
        if (text10(h)) out.push(h);
        return;
      }
      if (el.matches(".cmp-title") && !el.querySelector(HEADINGS)) {
        const h = document.createElement("h3");
        h.textContent = text10(el);
        if (text10(h)) out.push(h);
        return;
      }
      if (el.matches("p")) {
        const p = document.createElement("p");
        inline2(el, p, document);
        if (text10(p)) out.push(p);
        return;
      }
      if (el.matches("ul, ol")) {
        const list = document.createElement(el.tagName.toLowerCase());
        el.querySelectorAll(":scope > li").forEach((li) => {
          const item = document.createElement("li");
          inline2(li, item, document);
          if (text10(item)) list.append(item);
        });
        if (list.children.length) out.push(list);
        return;
      }
      if (el.matches(".button-container, .cmp-btn")) {
        const links = [...el.querySelectorAll("a")];
        if (links.length) {
          links.forEach((a) => {
            const t = label2(a);
            const href = realHref6(a);
            if (!t) return;
            const p = document.createElement("p");
            if (href) {
              const link5 = document.createElement("a");
              link5.href = href;
              link5.textContent = t;
              p.append(link5);
            } else {
              p.textContent = t;
            }
            out.push(p);
          });
        } else if (label2(el)) {
          const p = document.createElement("p");
          p.textContent = label2(el);
          out.push(p);
        }
        return;
      }
      if (el.tagName === "A") {
        const t = label2(el);
        const href = realHref6(el);
        if (t && href) {
          const p = document.createElement("p");
          const link5 = document.createElement("a");
          link5.href = href;
          link5.textContent = t;
          p.append(link5);
          out.push(p);
        }
        return;
      }
      const hasElementChildren = el.children.length > 0;
      if (!hasElementChildren) {
        const t = text10(el);
        if (t && !el.matches("img, picture")) {
          const p = document.createElement("p");
          p.textContent = t;
          out.push(p);
        }
        return;
      }
      [...el.children].forEach(walk);
    };
    if (scope) [...scope.children].forEach(walk);
    return out;
  }
  function imageFrom2(scope, document) {
    if (!scope) return null;
    const img = [...scope.querySelectorAll("img")].find((i) => {
      const s = bestSrc7(i);
      return s && !/fallback_video\.svg/i.test(s) && !i.closest('[class*="cookie-fallback"], [class*="youtube-fallback"], [class*="icon"]');
    });
    if (!img) return null;
    const out = document.createElement("img");
    out.src = bestSrc7(img);
    out.alt = img.getAttribute("alt") || "";
    return out;
  }
  function slidesOf(swiperScope) {
    if (!swiperScope) return [];
    return [...swiperScope.querySelectorAll(".swiper-slide")].filter((s) => !s.classList.contains("swiper-slide-duplicate"));
  }
  function row(textScope, imageScope, document) {
    const content = textCell2(textScope, document);
    const img = imageFrom2(imageScope, document);
    if (!content.length && !img) return null;
    return [content, img ? [img] : ""];
  }
  function parse13(element, { document, params }) {
    const rows = [];
    let variant = null;
    const v2 = element.matches(".cmp-dual-slider-v2__container") ? element : element.querySelector(".cmp-dual-slider-v2__container") || (element.matches(".cmp-dual-slider-v2") ? element : null);
    const v1 = !v2 && (element.matches(".cmp-dual-slider__container") ? element : element.querySelector(".cmp-dual-slider__container"));
    if (v2) {
      slidesOf(v2).forEach((slide) => {
        const r = row(
          slide.querySelector('[class*="__left-wrapper"]') || slide,
          slide.querySelector('[class*="__right-wrapper"]') || slide,
          document
        );
        if (r) rows.push(r);
      });
    } else if (v1) {
      variant = "framed-image";
      const left = slidesOf(v1.querySelector(".cmp-dual-slider__left-wrapper"));
      const right = slidesOf(v1.querySelector(".cmp-dual-slider__right-wrapper"));
      const n = Math.max(left.length, right.length);
      for (let i = 0; i < n; i += 1) {
        const r = row(left[i], right[i], document);
        if (r) rows.push(r);
      }
    } else {
      if (element.closest(".cmp-interactive-container--carousel") || element.querySelector(".cmp-interactive-container--carousel") || element.matches(".cmp-interactive-container__content")) variant = "green";
      const slides = slidesOf(element);
      const items = slides.length ? slides : [element];
      items.forEach((slide) => {
        const textScope = slide.querySelector('.cmp-cta__text-wrapper, .cmp-cta__container-text, [class*="__left-wrapper"]') || slide;
        const imgScope = slide.querySelector('.cmp-cta__img-container, [class*="__right-wrapper"]') || slide;
        const content = textCell2(textScope, document);
        const wrapper = slide.querySelector(".cmp-cta__button-wrapper");
        if (wrapper && !textScope.contains(wrapper)) textCell2(wrapper, document).forEach((n) => content.push(n));
        const img = imageFrom2(imgScope, document);
        if (content.length || img) rows.push([content, img ? [img] : ""]);
      });
    }
    if (!rows.length) return;
    const name = variant ? `carousel-stories (${variant})` : "carousel-stories";
    const block2 = WebImporter.Blocks.createBlock(document, { name, cells: rows });
    element.replaceWith(block2);
  }

  // tools/importer/parsers/hero-promo.js
  var SKIP2 = [
    "script",
    "style",
    "noscript",
    "template",
    "button",
    "video",
    "source",
    ".video-js",
    '[class*="vjs-"]',
    ".cmp-video",
    ".sr-only",
    ".visually-hidden",
    ".cmp-layout-container--hide",
    ".cmp-cta--hide",
    ".display-none",
    "#list_image_newWindowAlert",
    "[hidden]"
  ].join(",");
  function text11(el) {
    return (el ? el.textContent : "").replace(/\s+/g, " ").trim();
  }
  function styleUrl2(el) {
    const m = (el.getAttribute("style") || "").match(/background-image:\s*url\((['"]?)([^'")]+)\1\)/i);
    return m ? m[2].replace(/&quot;/g, "") : "";
  }
  function absolutize2(url) {
    if (!url) return "";
    if (url.startsWith("//")) return `https:${url}`;
    if (url.startsWith("/")) return `https://www.deloitte.com${url}`;
    return url;
  }
  function looksValid2(url) {
    return url && !/\/2f\/2f|%20/i.test(url) && !url.startsWith("data:");
  }
  function findBackground2(element) {
    const nodes = [element, ...element.querySelectorAll('[data-desktop-img-path], [data-img-path], [style*="background-image"]')];
    for (const n of nodes) {
      if (n.closest && n !== element && n.closest(".cmp-layout-container--hide")) continue;
      const candidates = [
        n.getAttribute("data-desktop-img-path"),
        n.getAttribute("data-tablet-img-path"),
        n.getAttribute("data-img-path"),
        styleUrl2(n)
      ].map(absolutize2).filter(looksValid2);
      if (candidates.length) return candidates[0];
    }
    return "";
  }
  function bestSrc8(img) {
    const src = img.getAttribute("src") || "";
    if (src && !src.startsWith("data:")) return src;
    const set = img.getAttribute("srcset") || img.getAttribute("data-srcset") || "";
    const candidates = set.split(/,\s+(?=https?:|\/)/).map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
    if (!candidates.length) return img.getAttribute("data-src") || "";
    candidates.sort((a, b) => (parseInt(b[1], 10) || 0) - (parseInt(a[1], 10) || 0));
    return candidates[0][0];
  }
  function isRealHref2(href) {
    return href && !/^(#|javascript:)/i.test(href.trim());
  }
  function label3(a) {
    const c = a.cloneNode(true);
    c.querySelectorAll(SKIP2).forEach((n) => n.remove());
    return text11(c);
  }
  function link3(document, a) {
    const out = document.createElement("a");
    out.href = a.getAttribute("href");
    out.textContent = label3(a);
    return out;
  }
  function inline3(document, src, target) {
    [...src.childNodes].forEach((n) => {
      if (n.nodeType === 3) target.append(document.createTextNode(n.textContent.replace(/\s+/g, " ")));
      else if (n.nodeType === 1 && !n.matches(SKIP2) && !n.matches('i[class^="icon-"]')) {
        if (n.tagName === "A") {
          if (!text11(n)) return;
          if (isRealHref2(n.getAttribute("href"))) target.append(link3(document, n));
          else target.append(document.createTextNode(text11(n)));
        } else if (["STRONG", "B", "EM", "SUP", "SUB", "BR"].includes(n.tagName)) {
          const c = document.createElement(n.tagName.toLowerCase());
          inline3(document, n, c);
          target.append(c);
        } else inline3(document, n, target);
      }
    });
    return target;
  }
  function collectContent2(document, element) {
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    element.querySelectorAll("h1, h2, h3, h4, h5, h6, p, img, a[href]").forEach((n) => {
      if (n.closest(SKIP2)) return;
      if ([...seen].some((s) => s.contains(n))) return;
      if (n.tagName === "IMG") {
        const src = bestSrc8(n);
        if (!src || src.startsWith("data:")) return;
        const img = document.createElement("img");
        img.src = src;
        img.alt = n.getAttribute("alt") || "";
        const p = document.createElement("p");
        p.append(img);
        out.push(p);
        return;
      }
      if (n.tagName === "A") {
        if (n.closest("h1, h2, h3, h4, h5, h6, p")) return;
        const href = n.getAttribute("href");
        if (!label3(n)) return;
        const p = document.createElement("p");
        if (isRealHref2(href)) p.append(link3(document, n));
        else p.textContent = label3(n);
        out.push(p);
        seen.add(n);
        return;
      }
      if (n.tagName === "P" && n.closest("h1, h2, h3, h4, h5, h6")) return;
      if (!text11(n)) return;
      const tag = n.tagName.toLowerCase();
      const el = inline3(document, n, document.createElement(tag));
      out.push(el);
      seen.add(n);
    });
    const earlierH1 = [...document.querySelectorAll("h1")].some((h) => !element.contains(h) && h.compareDocumentPosition(element) & 4 && !h.closest("header, footer, .cmp-layout-container--hide"));
    if (earlierH1 && out.some((e) => e.tagName === "H1")) {
      out.forEach((e, i) => {
        const m = e.tagName.match(/^H([1-5])$/);
        if (!m) return;
        const h = document.createElement(`h${+m[1] + 1}`);
        h.append(...e.childNodes);
        out[i] = h;
      });
    }
    return out;
  }
  function parse14(element, { document, params }) {
    const cells = [];
    const mediaCell2 = [];
    const bg = findBackground2(element);
    if (bg) {
      const img = document.createElement("img");
      img.src = bg;
      img.alt = "";
      mediaCell2.push(img);
    }
    if (mediaCell2.length) cells.push([mediaCell2]);
    const content = collectContent2(document, element);
    cells.push([content.length ? content : ""]);
    const block2 = WebImporter.Blocks.createBlock(document, { name: "hero-promo", cells });
    element.replaceWith(block2);
  }

  // tools/importer/parsers/carousel-quote.js
  function text12(el) {
    return (el && el.textContent || "").replace(/\s+/g, " ").trim();
  }
  function bestSrc9(img) {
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
  function cleanParagraph(p, document) {
    const out = document.createElement("p");
    const walk = (node, target) => {
      node.childNodes.forEach((n) => {
        if (n.nodeType === 3) {
          target.append(n.textContent);
        } else if (n.nodeType === 1) {
          const tag = n.tagName;
          if (["SCRIPT", "STYLE", "IMG", "PICTURE", "SVG", "BUTTON", "I"].includes(tag)) return;
          if (tag === "BR") {
            target.append(document.createElement("br"));
          } else if (tag === "A" && n.getAttribute("href") && text12(n)) {
            const a = document.createElement("a");
            a.href = n.getAttribute("href");
            a.textContent = text12(n);
            target.append(a);
          } else if (["STRONG", "B", "EM", "I", "U", "SUP", "SUB"].includes(tag)) {
            const e = document.createElement(tag.toLowerCase());
            walk(n, e);
            if (text12(e)) target.append(e);
          } else {
            walk(n, target);
          }
        }
      });
    };
    walk(p, out);
    while (out.lastChild && (out.lastChild.nodeName === "BR" || out.lastChild.nodeType === 3 && !out.lastChild.textContent.trim())) out.lastChild.remove();
    return text12(out) ? out : null;
  }
  function quoteRow(scope, document) {
    const imgEl = [...scope.querySelectorAll(".cmp-pull-quote-content__image img, .cmp-pull-quote__image img, img")].find((i) => bestSrc9(i) && !i.closest('[class*="icon"]'));
    const textScope = scope.querySelector(".cmp-pull-quote-content__wrapper") || scope.querySelector(".cmp-text") || scope;
    let paras = [...textScope.querySelectorAll("p, blockquote")].filter((p) => !p.parentElement.closest("p, blockquote"));
    const content = [];
    if (paras.length) {
      paras.forEach((p) => {
        const c = cleanParagraph(p, document);
        if (c) content.push(c);
      });
    } else {
      const t = text12(textScope);
      if (t) {
        const p = document.createElement("p");
        p.textContent = t;
        content.push(p);
      }
    }
    const attribution = scope.querySelector(".cmp-pull-quote__author, .cmp-pull-quote-content__author, .cmp-pull-quote__name");
    if (attribution && !paras.some((p) => p.contains(attribution))) {
      const p = cleanParagraph(attribution, document);
      if (p) content.push(p);
    }
    if (!content.length && !imgEl) return null;
    const row2 = [];
    if (imgEl) {
      const img = document.createElement("img");
      img.src = bestSrc9(imgEl);
      img.alt = imgEl.getAttribute("alt") || "";
      row2.push([img]);
    }
    row2.push(content);
    return row2;
  }
  function infogramRow(element, document) {
    const iframe = element.querySelector('iframe[src*="infogram"], iframe[src]');
    let href = iframe ? iframe.getAttribute("src") : "";
    if (!href) {
      const embed = element.querySelector(".infogram-embed[data-id], [data-id]");
      if (embed) href = `https://e.infogram.com/${embed.getAttribute("data-id")}`;
    }
    if (!href) return null;
    try {
      const u = new URL(href, "https://e.infogram.com/");
      u.searchParams.delete("parent_url");
      u.searchParams.delete("src");
      u.hash = "";
      href = u.href;
    } catch (e) {
    }
    const content = [];
    const title = text12(element.querySelector(".cmp-infogram__header-title"));
    if (title) {
      const p2 = document.createElement("p");
      p2.textContent = title;
      content.push(p2);
    }
    const p = document.createElement("p");
    const a = document.createElement("a");
    a.href = href;
    a.textContent = href;
    p.append(a);
    content.push(p);
    return [content];
  }
  function parse15(element, { document, params }) {
    const rows = [];
    const swiper = element.matches(".swiper, .cmp-carousel-scrollbar") ? element : element.querySelector(".cmp-carousel-scrollbar, .swiper");
    const slides = swiper ? [...swiper.querySelectorAll(".swiper-slide")].filter((s) => !s.classList.contains("swiper-slide-duplicate")) : [];
    if (slides.length) {
      slides.forEach((s) => {
        const r = quoteRow(s, document);
        if (r) rows.push(r);
      });
    } else if (element.querySelector(".cmp-pull-quote") || element.matches(".cmp-pull-quote, .pull-quote")) {
      const quotes = element.matches(".cmp-pull-quote, .pull-quote") ? [element] : [...element.querySelectorAll(".cmp-pull-quote")];
      quotes.forEach((q) => {
        const r = quoteRow(q, document);
        if (r) rows.push(r);
      });
    } else if (element.matches(".infogram, .cmp-infogram") || element.querySelector(".cmp-infogram, .infogram-embed")) {
      const r = infogramRow(element, document);
      if (r) rows.push(r);
    }
    if (!rows.length) return;
    const block2 = WebImporter.Blocks.createBlock(document, { name: "carousel-quote", cells: rows });
    element.replaceWith(block2);
  }

  // tools/importer/parsers/tabs-category.js
  function pagePath2(document, params) {
    let p = "/index";
    const canonical = document.querySelector('link[rel="canonical"]');
    const og = document.querySelector('meta[property="og:url"]');
    const src = params && params.originalURL || canonical && canonical.getAttribute("href") || og && og.getAttribute("content") || "";
    try {
      const u = new URL(src, "https://www.deloitte.com/");
      p = u.pathname.replace(/\/$/, "").replace(/\.html?$/i, "") || "/index";
    } catch (e) {
    }
    if (WebImporter.FileUtils && WebImporter.FileUtils.sanitizePath) {
      p = WebImporter.FileUtils.sanitizePath(p);
    }
    return p;
  }
  var COMPONENT_SELECTOR = [
    "table",
    "video",
    "iframe",
    "[data-excat-block]",
    ".mosaic-grid",
    ".cmp-mosaic-grid",
    ".promocontainerv2",
    ".cmp-promo-container",
    ".list-image",
    ".cmp-list-image-v2",
    ".cta",
    ".video",
    ".cmp-video",
    ".statistics",
    ".accordionv3",
    ".tabs-v2",
    ".swiper"
  ].join(", ");
  function isComplex2(panel) {
    if (panel.querySelector(COMPONENT_SELECTOR)) return true;
    return panel.querySelectorAll("img").length > 1;
  }
  function simpleContent(panel) {
    const out = [];
    const seen = [];
    [...panel.querySelectorAll(".cmp-text, .cmp-title, picture, img")].forEach((el) => {
      if (seen.some((s) => s.contains(el))) return;
      if (el.tagName === "IMG" && el.closest("picture") && panel.contains(el.closest("picture"))) return;
      seen.push(el);
      if (el.classList.contains("cmp-text")) {
        const inner = el.querySelector(":scope > .cmp-text") || el;
        out.push(...[...inner.children]);
      } else if (el.classList.contains("cmp-title")) {
        const h = el.querySelector("h1, h2, h3, h4, h5, h6");
        if (h) out.push(h);
      } else {
        out.push(el);
      }
    });
    return out;
  }
  function parse16(element, { document, params }) {
    const tablist = element.matches(".cmp-tabs__tablist") ? element : element.querySelector(".cmp-tabs__tablist") || element;
    const tabsRoot = tablist === element ? element.closest(".cmp-tabs") || element.closest(".tabs-v2") || element.parentElement || element : element;
    const vertical = tablist.classList.contains("cmp-tabs__tablist--vertical") || !!tablist.querySelector(".cmp-tabs__tablist--vertical") || /cmp-tabs-v2__vertical/.test(tabsRoot.className || "");
    const tabs = [...tablist.querySelectorAll('[role="tab"], li.cmp-tabs__tab')].filter((t, i, arr) => arr.indexOf(t) === i && !arr.some((o) => o !== t && o.contains(t)));
    const panels = [...tabsRoot.querySelectorAll('[role="tabpanel"], .cmp-tabs__tabpanel')].filter((p, i, arr) => arr.indexOf(p) === i && !arr.some((o) => o !== p && o.contains(p))).filter((p) => !tablist.contains(p));
    const canFragment = params && Array.isArray(params.fragments);
    let parking = null;
    const cells = [];
    const claimOf = (panel) => {
      let unit = null;
      for (let n = panel.parentElement; n && n !== tabsRoot; n = n.parentElement) {
        if (n.hasAttribute("data-excat-block") && !n.contains(tablist)) unit = n;
      }
      return unit;
    };
    const unitPaths = /* @__PURE__ */ new Map();
    const toFragment = (unit, desc) => {
      if (unitPaths.has(unit)) return unitPaths.get(unit);
      const container = document.createElement("div");
      if (desc) container.append(desc);
      container.append(unit);
      if (!parking) parking = document.createElement("template");
      parking.appendChild(container);
      const path = `/fragments${pagePath2(document, params)}/tabs-category-${params.fragments.length + 1}`;
      params.fragments.push({ element: container, path });
      unitPaths.set(unit, path);
      return path;
    };
    const isBlockTable = (t) => !t.classList.contains("cmp-table") && t.rows.length > 0 && t.rows[0].cells.length === 1 && !!t.rows[0].textContent.trim();
    const parsedBlocks = [...tabsRoot.querySelectorAll("table")].filter((t) => !tablist.contains(t) && !t.contains(tablist) && isBlockTable(t)).filter((t) => !panels.some((p) => p.contains(t))).filter((t, i, arr) => !arr.some((o) => o !== t && o.contains(t)));
    let parsedPath = null;
    if (parsedBlocks.length && canFragment) {
      const container = document.createElement("div");
      parsedBlocks.forEach((t) => container.append(t));
      if (!parking) parking = document.createElement("template");
      parking.appendChild(container);
      parsedPath = `/fragments${pagePath2(document, params)}/tabs-category-${params.fragments.length + 1}`;
      params.fragments.push({ element: container, path: parsedPath });
    }
    tabs.forEach((tab, i) => {
      const titleEl = tab.querySelector(".cmp-tabs__tablist-title") || tab;
      const label4 = document.createElement("p");
      label4.textContent = titleEl.textContent.replace(/\s+/g, " ").trim();
      const descEl = vertical ? tab.querySelector(".cmp-tabs__tablist-description") : null;
      const desc = descEl && descEl.textContent.trim() ? (() => {
        const p = document.createElement("p");
        p.textContent = descEl.textContent.replace(/\s+/g, " ").trim();
        return p;
      })() : null;
      const panel = panels[i];
      const shared = panel ? claimOf(panel) : null;
      let content = [];
      if (!panel && parsedPath) {
        const a = document.createElement("a");
        a.href = parsedPath;
        a.textContent = parsedPath;
        content = [a];
      } else if (panel && canFragment && (shared || isComplex2(panel))) {
        const path = toFragment(shared || panel, desc);
        const a = document.createElement("a");
        a.href = path;
        a.textContent = path;
        content = [a];
      } else {
        if (desc) content.push(desc);
        if (panel) content.push(...simpleContent(panel));
      }
      cells.push([label4, content]);
    });
    const header = tabsRoot.querySelector(".cmp-tabs__header");
    const headerNodes = [];
    if (header && !tablist.contains(header)) {
      header.querySelectorAll("h1, h2, h3, h4, h5, h6, p").forEach((n) => {
        if (n.textContent.trim()) headerNodes.push(n);
      });
    }
    const name = vertical ? "tabs-category (vertical)" : "tabs-category";
    const block2 = WebImporter.Blocks.createBlock(document, { name, cells });
    headerNodes.forEach((n) => element.before(n));
    if (parking) element.after(parking);
    element.replaceWith(block2);
  }

  // tools/importer/parsers/table-data.js
  function cellContent(cell, document, isHeader) {
    if (isHeader) {
      const text23 = cell.textContent.replace(/\s+/g, " ").trim();
      return text23;
    }
    const texts = [...cell.querySelectorAll(".cmp-text")].filter((t) => !t.parentElement.closest(".cmp-text"));
    if (texts.length) {
      const nodes = [];
      texts.forEach((t) => nodes.push(...[...t.childNodes].filter((n) => n.nodeType === 1 || n.textContent.trim())));
      return nodes;
    }
    return [...cell.childNodes].filter((n) => n.nodeType === 1 || n.textContent.trim());
  }
  function parse17(element, { document, params }) {
    const table = element.matches("table") ? element : element.querySelector("table") || element;
    const headRows = [...table.querySelectorAll(":scope > thead > tr")].filter((tr) => tr.cells.length && tr.textContent.trim());
    const bodyRows = [...table.querySelectorAll(":scope > tbody > tr, :scope > tr, :scope > tfoot > tr")].filter((tr) => tr.cells.length);
    const rows = [];
    headRows.forEach((tr) => rows.push({ tr, header: true }));
    bodyRows.forEach((tr, i) => rows.push({ tr, header: !headRows.length && i === 0 }));
    const width = rows.reduce((max, { tr }) => Math.max(
      max,
      [...tr.cells].reduce((n, c) => n + (parseInt(c.getAttribute("colspan"), 10) || 1), 0)
    ), 0);
    const cells = rows.map(({ tr, header }) => {
      const row2 = [];
      [...tr.cells].forEach((c) => {
        row2.push(cellContent(c, document, header));
        const span = parseInt(c.getAttribute("colspan"), 10) || 1;
        for (let k = 1; k < span; k += 1) row2.push("");
      });
      while (row2.length < width) row2.push("");
      return row2;
    });
    const block2 = WebImporter.Blocks.createBlock(document, { name: "table-data", cells });
    element.replaceWith(block2);
  }

  // tools/importer/parsers/cards-event.js
  function text13(el) {
    return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
  }
  function makeLink3(document, href, label4) {
    const a = document.createElement("a");
    a.setAttribute("href", href);
    a.textContent = label4;
    return a;
  }
  function buildImage2(document, card) {
    const img = card.querySelector(".cmp-events-promo__image img, img");
    if (!img) return "";
    let src = img.getAttribute("src") || "";
    if (!src || src.startsWith("data:")) {
      const srcset = img.getAttribute("srcset") || img.getAttribute("data-srcset") || "";
      const first = srcset.split(",").map((c) => c.trim().split(/\s+/)[0]).filter(Boolean).pop();
      src = first || img.getAttribute("data-src") || src;
    }
    if (!src || src.startsWith("data:")) return "";
    const out = document.createElement("img");
    out.setAttribute("src", src);
    out.setAttribute("alt", img.getAttribute("alt") || "");
    return out;
  }
  function buildBody2(document, card) {
    const body = [];
    const titleEl = card.querySelector(".cmp-events-promo__title");
    if (titleEl && text13(titleEl)) {
      const h = document.createElement("h3");
      const a = titleEl.querySelector("a[href]");
      if (a) h.append(makeLink3(document, a.getAttribute("href"), text13(a)));
      else h.textContent = text13(titleEl);
      body.push(h);
    }
    const type = text13(card.querySelector(".cmp-events-promo__event-type"));
    const subtype = text13(card.querySelector(".cmp-events-promo__event-subtype"));
    if (type || subtype) {
      const p = document.createElement("p");
      const strong = document.createElement("strong");
      strong.textContent = type && subtype ? `${type}: ${subtype}` : type || subtype;
      p.append(strong);
      body.push(p);
    }
    const dateEl = card.querySelector(".cmp-events-promo__event-date");
    if (dateEl) {
      const parts = [
        text13(dateEl.querySelector(".cmp-events-promo__event-day")),
        text13(dateEl.querySelector(".cmp-events-promo__event-month")),
        text13(dateEl.querySelector(".cmp-events-promo__event-time"))
      ].filter(Boolean);
      const line = parts.length ? parts.join(" | ") : text13(dateEl);
      if (line) {
        const p = document.createElement("p");
        p.textContent = line;
        body.push(p);
      }
    }
    const desc = card.querySelector(".cmp-events-promo__description");
    if (desc && text13(desc)) {
      const paras = [...desc.querySelectorAll("p")].filter((p) => text13(p));
      if (paras.length) paras.forEach((p) => body.push(p));
      else {
        const p = document.createElement("p");
        p.textContent = text13(desc);
        body.push(p);
      }
    }
    const links = [...card.querySelectorAll(".cmp-events-promo__links a[href]")].filter((a) => text13(a));
    if (links.length) {
      const p = document.createElement("p");
      links.forEach((a, i) => {
        if (i) p.append(" | ");
        p.append(makeLink3(document, a.getAttribute("href"), text13(a)));
      });
      body.push(p);
    }
    return body;
  }
  function buildBadge(card) {
    const box = card.querySelector(".cmp-events-promo__image__event-date-month");
    if (!box) return "";
    const day = text13(box.querySelector(".cmp-events-promo__image__event-date"));
    const month = text13(box.querySelector(".cmp-events-promo__image__event-month"));
    return [day, month].filter(Boolean).join(" ") || text13(box);
  }
  function parse18(element, { document, params }) {
    const cards = [...element.querySelectorAll(".events-promo, .cmp-events-promo-v2")].filter((c, i, all) => !all.some((o) => o !== c && o.contains(c)));
    const cells = [];
    cards.forEach((card) => {
      const body = buildBody2(document, card);
      if (!body.length) return;
      cells.push([buildImage2(document, card), body, buildBadge(card)]);
    });
    const filterPage = element.closest("df-filter-page");
    const tabs = filterPage ? [...filterPage.querySelectorAll("df-filter-bar .cmp-advanced-filter-bar__nav-tab-label")].map((t) => text13(t)).filter((t) => t && !/^all$/i.test(t)) : [];
    const filterable = tabs.length >= 2;
    const name = filterable ? "cards-event (filterable)" : "cards-event";
    const block2 = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block2);
  }

  // tools/importer/parsers/ev-learn.js
  function text14(el) {
    return (el ? el.textContent : "").replace(/\s+/g, " ").trim();
  }
  function isRealHref3(href) {
    return href && !/^(#|javascript:)/i.test(href.trim());
  }
  function parse19(element, { document }) {
    const list = element.matches(".cmp-link-list-v3") ? element : element.querySelector(".cmp-link-list-v3") || element;
    const cell = [];
    const title = list.querySelector(".cmp-link-list-v3__content__title, h1, h2, h3, h4, h5, h6");
    if (text14(title)) {
      const h = document.createElement("h4");
      h.textContent = text14(title);
      cell.push(h);
    }
    const ul = document.createElement("ul");
    list.querySelectorAll("li.cmp-link-list-v3__content__list-item").forEach((li) => {
      if (li.matches(".cmp-link-list-v3__dropdown") || li.hidden) return;
      const a = [...li.querySelectorAll("a[href]")].find((x) => isRealHref3(x.getAttribute("href")));
      const label4 = text14(a) || text14(li);
      if (!label4) return;
      const item = document.createElement("li");
      if (a) {
        const link5 = document.createElement("a");
        link5.href = a.getAttribute("href");
        link5.textContent = label4;
        item.append(link5);
      } else item.textContent = label4;
      ul.append(item);
    });
    if (ul.children.length) cell.push(ul);
    if (!cell.length) return;
    const block2 = WebImporter.Blocks.createBlock(document, { name: "ev-learn", cells: [[cell]] });
    element.replaceWith(block2);
  }

  // tools/importer/parsers/ev-banner.js
  var NOISE_SELECTOR = [
    "script",
    "style",
    "noscript",
    "template",
    "button",
    "#list_image_newWindowAlert",
    ".sr-only",
    ".visually-hidden",
    ".cmp-advanced-filter-bar__total-count",
    'i[class^="icon-"]'
  ].join(",");
  function text15(el) {
    return (el ? el.textContent : "").replace(/\s+/g, " ").trim();
  }
  function bestSrc10(img) {
    const src = img.getAttribute("src") || "";
    if (src && !src.startsWith("data:")) return src;
    const set = img.getAttribute("srcset") || img.getAttribute("data-srcset") || "";
    const candidates = set.split(/,\s+(?=https?:|\/)/).map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
    if (!candidates.length) return img.getAttribute("data-src") || src;
    candidates.sort((a, b) => (parseInt(b[1], 10) || 0) - (parseInt(a[1], 10) || 0));
    return candidates[0][0];
  }
  function makeImg(document, img) {
    const out = document.createElement("img");
    out.src = bestSrc10(img);
    out.alt = img.getAttribute("alt") || "";
    const p = document.createElement("p");
    p.append(out);
    return p;
  }
  function isRealHref4(href) {
    return href && !/^(#|javascript:)/i.test(href.trim());
  }
  function inlineCopy(document, src) {
    const frag = document.createDocumentFragment();
    [...src.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        frag.append(document.createTextNode(n.textContent.replace(/\s+/g, " ")));
      } else if (n.nodeType === 1) {
        if (n.matches(NOISE_SELECTOR) || n.tagName === "IMG") return;
        if (n.tagName === "A") {
          const label4 = text15(n);
          if (!label4) return;
          const href = n.getAttribute("href");
          if (isRealHref4(href)) {
            const a = document.createElement("a");
            a.href = href;
            a.textContent = label4;
            frag.append(a);
          } else frag.append(document.createTextNode(label4));
        } else if (["STRONG", "B", "EM", "I", "U", "SUP", "SUB", "BR"].includes(n.tagName)) {
          const c = document.createElement(n.tagName.toLowerCase());
          c.append(inlineCopy(document, n));
          frag.append(c);
        } else frag.append(inlineCopy(document, n));
      }
    });
    return frag;
  }
  function block(document, element, cells) {
    const b = WebImporter.Blocks.createBlock(document, { name: "ev-banner", cells });
    element.replaceWith(b);
  }
  function parseFilterBar(document, element, bar) {
    const labels = [...bar.querySelectorAll(".cmp-advanced-filter-bar__nav-tab-label")].map(text15).filter(Boolean);
    if (!labels.length) {
      const btn = bar.querySelector(".cmp-advanced-filter-bar__nav-btn-label");
      if (text15(btn)) labels.push(text15(btn));
    }
    const unique = [...new Set(labels)];
    const cell = unique.map((l) => {
      const p = document.createElement("p");
      p.textContent = l;
      return p;
    });
    block(document, element, [[cell.length ? cell : ""]]);
  }
  function parseContent(document, element) {
    const rows = [];
    let current = null;
    let seenH1 = false;
    let pending = [];
    const start = (first) => {
      current = [...pending, first];
      pending = [];
      rows.push(current);
    };
    const push = (el) => {
      if (!current) start(el);
      else current.push(...pending.splice(0), el);
    };
    const nodes = element.querySelectorAll("h1, h2, h3, h4, h5, h6, p, li, img");
    nodes.forEach((n) => {
      if (n.closest(NOISE_SELECTOR)) return;
      if (n.tagName === "IMG") {
        if (bestSrc10(n)) pending.push(makeImg(document, n));
        return;
      }
      if (n.tagName === "LI" && n.querySelector("p, h1, h2, h3, h4, h5, h6")) return;
      if (n.tagName === "P" && n.closest("h1, h2, h3, h4, h5, h6, li")) return;
      const label4 = text15(n);
      if (!label4) return;
      if (/^H[1-6]$/.test(n.tagName)) {
        let level = n.tagName.toLowerCase();
        if (level === "h1") {
          if (seenH1) level = "h2";
          seenH1 = true;
        }
        const h = document.createElement(level);
        h.append(inlineCopy(document, n));
        start(h);
        return;
      }
      const statText = n.tagName === "P" && n.parentElement && n.parentElement.closest(".cmp-region-numbers") && n.parentElement.querySelector(":scope > p") === n;
      if (n.tagName === "P" && (n.classList.contains("font-size-h1") || statText)) {
        const h = document.createElement("h2");
        h.textContent = label4;
        start(h);
        return;
      }
      const p = document.createElement("p");
      p.append(inlineCopy(document, n));
      if (text15(p)) push(p);
    });
    if (pending.length) {
      if (current) current.push(...pending);
      else rows.push(pending);
    }
    if (!rows.length) {
      block(document, element, [[""]]);
      return;
    }
    block(document, element, rows.map((r) => [r]));
  }
  var EVENT_BANNER = "div.event-details-header-banner";
  function para2(document, content) {
    const p = document.createElement("p");
    if (typeof content === "string") p.textContent = content;
    else p.append(content);
    return p;
  }
  function parseEventBanner(document, element, banner) {
    const rows = [];
    const past = text15(banner.querySelector(".cmp-event-details__past-event"));
    if (past) rows.push([para2(document, past)]);
    const type = banner.querySelector(".cmp-event-details__event-type");
    if (type) {
      const typeCell = [];
      const kind = type.querySelector(":scope > .cmp-text:not(.cmp-event-details__event-type__sub-type)") || type.querySelector(".cmp-text");
      if (text15(kind)) typeCell.push(para2(document, text15(kind)));
      const sub = type.querySelector(".cmp-event-details__event-type__sub-type");
      if (sub) {
        const parts = [...sub.querySelectorAll(".cmp-event-details__event-type__left, .cmp-event-details__event-type__right")].map(text15).filter(Boolean);
        if (parts.length) parts.forEach((t) => typeCell.push(para2(document, t)));
        else if (text15(sub)) typeCell.push(para2(document, text15(sub)));
      }
      if (typeCell.length) rows.push([typeCell]);
    }
    const date = banner.querySelector(".cmp-event-details__date-wrapper");
    if (date) {
      const dateCell = [];
      const dh = date.querySelector("h1, h2, h3, h4, h5, h6");
      if (dh && text15(dh)) {
        const h = document.createElement("h4");
        h.append(inlineCopy(document, dh));
        h.querySelectorAll("b").forEach((b2) => {
          const st = document.createElement("strong");
          st.append(...b2.childNodes);
          b2.replaceWith(st);
        });
        const day = dh.querySelector(".font-weight__semi-bold, .font-weight__bold, b, strong");
        if (day && text15(day) && !h.querySelector("strong")) {
          const dayText = text15(day);
          const rest = text15(dh).replace(dayText, "").trim();
          h.textContent = "";
          const st = document.createElement("strong");
          st.textContent = dayText;
          h.append(st, ` ${rest}`);
        }
        dateCell.push(h);
      }
      date.querySelectorAll("p").forEach((p) => {
        if (p.closest("h1, h2, h3, h4, h5, h6")) return;
        const t = text15(p);
        if (t) dateCell.push(para2(document, t));
      });
      if (dateCell.length) rows.push([dateCell]);
    }
    const titleCell = [];
    const h1 = banner.querySelector("h1");
    if (h1 && text15(h1)) {
      const h = document.createElement("h1");
      h.textContent = text15(h1);
      titleCell.push(h);
    }
    banner.querySelectorAll(".cmp-btn a[href], .button a[href]").forEach((a) => {
      const label4 = text15(a);
      const href = a.getAttribute("href");
      if (!label4 || !isRealHref4(href)) return;
      const link5 = document.createElement("a");
      link5.href = href;
      link5.textContent = label4;
      const st = document.createElement("strong");
      st.append(link5);
      titleCell.push(para2(document, st));
    });
    if (titleCell.length) rows.push([titleCell]);
    const teal = banner.matches(".dcom-theme3-8") || !!banner.closest(".dcom-theme3-8");
    const name = teal ? "ev-banner (teal)" : "ev-banner";
    const b = WebImporter.Blocks.createBlock(document, { name, cells: rows.length ? rows : [[""]] });
    element.replaceWith(b);
  }
  function parse20(element, { document, params }) {
    const eventBanner = element.matches(EVENT_BANNER) ? element : element.querySelector(EVENT_BANNER);
    if (eventBanner) {
      parseEventBanner(document, element, eventBanner);
      return;
    }
    if (element.ownerDocument.querySelector(EVENT_BANNER)) {
      const learn = ".cmp-link-list-v3__horizontal-list-dropdown";
      if (element.matches(learn) || element.querySelector(learn)) parse19(element, { document, params });
      return;
    }
    const bar = element.matches("df-filter-bar, .cmp-advanced-filter-bar") ? element : element.querySelector("df-filter-bar, .cmp-advanced-filter-bar");
    if (bar) {
      parseFilterBar(document, element, bar);
      return;
    }
    parseContent(document, element);
  }

  // tools/importer/parsers/key-figures.js
  function text16(el) {
    return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
  }
  function captionFrom(container, document) {
    const nodes = [];
    container.querySelectorAll(".text-v2 .cmp-text, .cmp-statistics__description").forEach((t) => {
      if (!text16(t)) return;
      const kids = [...t.children].filter((c) => text16(c));
      if (kids.length) {
        kids.forEach((c) => {
          c.removeAttribute("style");
          nodes.push(c);
        });
      } else {
        const p = document.createElement("p");
        p.textContent = text16(t);
        nodes.push(p);
      }
    });
    return nodes;
  }
  function statRows(element, document) {
    const rows = [];
    element.querySelectorAll(".cmp-statistics__content--number-container, .cmp-statistics__text").forEach((item) => {
      if (item.classList.contains("cmp-statistics__text") && item.closest(".cmp-statistics__content--number-container")) return;
      const titleEl = item.querySelector(".cmp-title, .title-v2");
      const figure = text16(titleEl);
      if (!figure) return;
      const value = document.createElement("p");
      const strong = document.createElement("strong");
      strong.textContent = figure;
      value.append(strong);
      rows.push([value, captionFrom(item, document)]);
    });
    return rows;
  }
  function promoRows(element, document) {
    const rows = [];
    element.querySelectorAll(".promo").forEach((promo) => {
      const titleEl = promo.querySelector(".cmp-promo__content__title, h2, h3, h4");
      const title = text16(titleEl);
      if (!title) return;
      const link5 = promo.querySelector("a[href]");
      const value = document.createElement("p");
      const strong = document.createElement("strong");
      if (link5 && link5.getAttribute("href") && !/^(#|javascript:)/i.test(link5.getAttribute("href"))) {
        const a = document.createElement("a");
        a.href = link5.getAttribute("href");
        a.textContent = title;
        strong.append(a);
      } else {
        strong.textContent = title;
      }
      value.append(strong);
      const desc = text16(promo.querySelector(".cmp-promo__content__desc"));
      const p = document.createElement("p");
      p.textContent = desc;
      rows.push([value, desc ? [p] : ""]);
    });
    return rows;
  }
  function parse21(element, { document, params }) {
    let cells = statRows(element, document);
    if (!cells.length) cells = promoRows(element, document);
    if (!cells.length) return;
    const header = element.querySelector(".cmp-statistics__content-header");
    const before = [];
    if (header) {
      header.querySelectorAll("h1, h2, h3, h4, h5, h6, p").forEach((n) => {
        if (text16(n)) before.push(n);
      });
    }
    const block2 = WebImporter.Blocks.createBlock(document, { name: "key-figures", cells });
    if (before.length) {
      const frag = document.createDocumentFragment();
      before.forEach((n) => frag.append(n));
      frag.append(block2);
      element.replaceWith(frag);
    } else {
      element.replaceWith(block2);
    }
  }

  // tools/importer/parsers/columns-text.js
  var JUNK2 = [
    "script",
    "style",
    "noscript",
    "svg",
    "button",
    "template",
    ".sr-only",
    ".cmp-sticky-bar__breaker",
    ".ghost",
    ".swiper-notification",
    ".swiper-pagination",
    ".swiper-button-prev",
    ".swiper-button-next",
    ".cmp-video__cookie-fallback"
  ].join(", ");
  var HIDDEN2 = ".cmp-layout-container--hide, .cmp-cta--hide, .display-none";
  var ICON_LABELS = [
    [/linkedin/i, "LinkedIn"],
    [/twitter|icon-x\b/i, "X"],
    [/facebook/i, "Facebook"],
    [/instagram/i, "Instagram"],
    [/youtube/i, "YouTube"],
    [/mail|envelope/i, "Email"]
  ];
  function text17(el) {
    return (el && el.textContent || "").replace(/\s+/g, " ").trim();
  }
  function realHref7(a) {
    if (!a) return null;
    const href = (a.getAttribute("href") || "").trim();
    if (!href || href.startsWith("#") || /^javascript:/i.test(href)) return null;
    return href;
  }
  function bestSrc11(img) {
    const src = img.getAttribute("src") || "";
    if (src && !src.startsWith("data:") && !src.startsWith("blob:")) return src;
    const set = img.getAttribute("srcset") || img.getAttribute("data-srcset") || "";
    const candidates = set.split(/,\s+/).map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
    if (candidates.length) {
      candidates.sort((a, b) => (parseFloat(b[1]) || 0) - (parseFloat(a[1]) || 0));
      return candidates[0][0];
    }
    return img.getAttribute("data-src") || "";
  }
  function cleanImg2(document, img) {
    const src = bestSrc11(img);
    if (!src) return null;
    const out = document.createElement("img");
    out.src = src;
    out.alt = img.getAttribute("alt") || "";
    return out;
  }
  function iconLabel(a) {
    const sig = `${a.className || ""} ${a.getAttribute("aria-label") || ""} ${a.getAttribute("href") || ""}`;
    const hit = ICON_LABELS.find(([re]) => re.test(sig));
    return hit ? hit[1] : "";
  }
  function stripAttrs2(root) {
    [root, ...root.querySelectorAll("*")].forEach((e) => {
      [...e.attributes].forEach((attr) => {
        if (!["href", "title", "src", "alt", "colspan", "rowspan"].includes(attr.name)) e.removeAttribute(attr.name);
      });
    });
  }
  function hasOwnText(el) {
    return [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
  }
  function isBlockish(el) {
    return !!el.querySelector("h1, h2, h3, h4, h5, h6, p, div, ul, ol, img");
  }
  function cellContent2(document, scope) {
    const clone = scope.cloneNode(true);
    clone.querySelectorAll(JUNK2).forEach((n) => n.remove());
    clone.querySelectorAll(HIDDEN2).forEach((n) => {
      if (n !== clone) n.remove();
    });
    const out = [];
    const walk = (node, href) => {
      [...node.children].forEach((child) => {
        const tag = child.tagName;
        if (tag === "IMG") {
          const img = cleanImg2(document, child);
          if (img) out.push(img);
          return;
        }
        if (/^H[1-6]$/.test(tag)) {
          const label4 = text17(child);
          if (!label4) return;
          const h = document.createElement(tag === "H1" ? "h2" : tag.toLowerCase());
          const inner = child.querySelector("a");
          const link5 = realHref7(inner) || href;
          if (link5) {
            const a = document.createElement("a");
            a.href = link5;
            a.textContent = label4;
            h.append(a);
          } else {
            h.textContent = label4;
          }
          out.push(h);
          return;
        }
        if (["P", "UL", "OL", "TABLE", "BLOCKQUOTE"].includes(tag)) {
          if (!text17(child) && !child.querySelector("img")) return;
          const c = child.cloneNode(true);
          c.querySelectorAll("a").forEach((a) => {
            if (text17(a)) return;
            const label4 = iconLabel(a);
            if (label4 && realHref7(a)) a.textContent = label4;
            else if (!a.querySelector("img")) a.remove();
          });
          c.querySelectorAll("img").forEach((i) => {
            const ci = cleanImg2(document, i);
            if (ci) i.replaceWith(ci);
            else i.remove();
          });
          stripAttrs2(c);
          out.push(c);
          return;
        }
        if (tag === "A") {
          const link5 = realHref7(child);
          if (isBlockish(child)) {
            walk(child, link5 || href);
            return;
          }
          const label4 = text17(child) || iconLabel(child);
          if (!link5 || !label4) return;
          const a = document.createElement("a");
          a.href = link5;
          a.textContent = label4;
          const p = document.createElement("p");
          p.append(a);
          out.push(p);
          return;
        }
        if (hasOwnText(child) && !child.querySelector("h1, h2, h3, h4, h5, h6, p, div, ul, ol")) {
          const p = document.createElement("p");
          p.textContent = text17(child);
          out.push(p);
          return;
        }
        walk(child, href);
      });
    };
    walk(clone, realHref7(clone.tagName === "A" ? clone : null));
    const firstImg = out.findIndex((n) => n.tagName === "IMG");
    if (firstImg > 0) out.unshift(out.splice(firstImg, 1)[0]);
    return out;
  }
  function visible(element, n) {
    const h = n.closest(HIDDEN2);
    return !h || !element.contains(h) || h === element;
  }
  function qsa2(element, selector) {
    return [...element.querySelectorAll(selector)].filter((n) => visible(element, n));
  }
  function directCols2(row2) {
    return [...row2.children].filter((c) => !c.matches(".cmp-sticky-bar__breaker, .ghost, script, style") && (text17(c) || c.querySelector("img")));
  }
  var DI_MARKERS = ".cmp-di-promo, .cmp-di-link-list, .cmp-di-text, .cmp-di-title, .cmp-di-subtitle";
  function gridSpan(col) {
    const m = (col.className || "").match(/aem-GridColumn--default--(\d+)/);
    return m ? Number(m[1]) : 0;
  }
  function diColumns(document, element) {
    if (!qsa2(element, DI_MARKERS).length) return null;
    const grids = [element, ...element.querySelectorAll(".aem-Grid")].filter((g) => visible(element, g) && directCols2(g).length >= 2);
    const grid = grids[0];
    if (!grid) return null;
    element.querySelectorAll("b > br:last-child, strong > br:last-child").forEach((br) => br.parentElement.after(br));
    element.querySelectorAll(".cmp-di-promo__content__details").forEach((d) => {
      const parts = [...d.children].filter((c) => !c.classList.contains("cmp-di-promo-divider")).map(text17).filter(Boolean);
      const p = document.createElement("p");
      p.textContent = parts.join(" \u2022 ");
      d.replaceWith(p);
    });
    const colEls = directCols2(grid);
    const rows = [];
    let row2 = [];
    let used = 0;
    colEls.forEach((c) => {
      const content = cellContent2(document, c);
      if (!content.length) return;
      const span = gridSpan(c);
      if (row2.length && span && used + span > 12) {
        rows.push(row2);
        row2 = [];
        used = 0;
      }
      row2.push(content);
      used += span;
    });
    if (row2.length) rows.push(row2);
    const count = rows.reduce((n, r) => n + r.length, 0);
    if (count < 2) return null;
    let variant = "image-panel";
    if (colEls.some((c) => c.matches(".cmp-di-sectional-divider__vertical-band-right-black"))) variant = "topic-links";
    else if (element.closest(".cmp-di-layout-container-background--light-gray")) variant = "grey";
    return { variant, cols: rows[0], rows };
  }
  function collect3(document, element) {
    const reveal = qsa2(element, ".cmp-card-reveal")[0] || (element.matches(".cmp-card-reveal") ? element : null);
    if (reveal) {
      const cols = [];
      const intro = reveal.querySelector(".cmp-card-reveal__content");
      if (intro) cols.push(cellContent2(document, intro));
      reveal.querySelectorAll(".cmp-card-reveal__item").forEach((item) => cols.push(cellContent2(document, item)));
      return { variant: "image", cols: cols.filter((c) => c.length) };
    }
    const items = qsa2(element, ".cmp-promo-container__content-item").filter((i) => {
      const outer = i.parentElement.closest(".cmp-promo-container__content-item");
      return !outer || !element.contains(outer);
    });
    if (items.length) {
      const cols = items.map((i) => cellContent2(document, i)).filter((c) => c.length);
      let variant = null;
      if (qsa2(element, ".cmp-profile-promo").length) variant = "alt";
      else if (qsa2(element, ".box-shadow, .cmp-promo--featured-primary").length) variant = "shadow";
      return { variant, cols };
    }
    const row2 = element.matches(".cmp-container__row") ? element : qsa2(element, ".cmp-container__row")[0];
    if (row2) {
      const cols = directCols2(row2).map((c) => cellContent2(document, c)).filter((c) => c.length);
      if (cols.length >= 2) return { variant: cols.length >= 3 ? "alt-2" : null, cols };
    }
    const di = diColumns(document, element);
    if (di) return di;
    const only = cellContent2(document, element);
    return { variant: null, cols: only.length ? [only] : [] };
  }
  function parse22(element, { document, params }) {
    const { variant, cols, rows } = collect3(document, element);
    if (!cols.length) return;
    const name = variant ? `columns-text (${variant})` : "columns-text";
    const block2 = WebImporter.Blocks.createBlock(document, { name, cells: rows || [cols] });
    element.replaceWith(block2);
  }

  // tools/importer/parsers/cards-highlight.js
  function text18(el) {
    return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
  }
  function parse23(element, { document, params }) {
    const promos = [...element.querySelectorAll(".promo, .cmp-promo__content")].filter((p, i, all) => !all.some((o) => o !== p && o.contains(p)));
    const cells = [];
    promos.forEach((promo) => {
      const content = [];
      const title = promo.querySelector(".cmp-promo__content__title, h2, h3, h4");
      const desc = promo.querySelector(".cmp-promo__content__desc");
      const link5 = promo.querySelector("a[href]");
      if (text18(title)) {
        const h = document.createElement("h3");
        h.textContent = text18(title);
        content.push(h);
      }
      if (desc && text18(desc)) {
        const paras = [...desc.querySelectorAll("p")].filter((p) => text18(p));
        if (paras.length) paras.forEach((p) => content.push(p));
        else {
          const p = document.createElement("p");
          p.textContent = text18(desc);
          content.push(p);
        }
      }
      if (!content.length) return;
      const href = link5 && link5.getAttribute("href");
      if (href && !href.startsWith("#") && !/^javascript:/i.test(href)) {
        const p = document.createElement("p");
        const a = document.createElement("a");
        a.setAttribute("href", href);
        a.textContent = text18(promo.querySelector(".cmp-promo__content__link, .cmp-promo__link")) || text18(title) || href;
        p.append(a);
        content.push(p);
      }
      cells.push([content]);
    });
    if (!cells.length) return;
    const block2 = WebImporter.Blocks.createBlock(document, { name: "cards-highlight", cells });
    element.replaceWith(block2);
  }

  // tools/importer/parsers/cards-link.js
  function text19(el) {
    return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
  }
  function makeLink4(document, a) {
    const link5 = document.createElement("a");
    link5.setAttribute("href", a.getAttribute("href"));
    link5.textContent = text19(a);
    return link5;
  }
  function linksParagraphs(document, root) {
    const out = [];
    [...root.querySelectorAll("a[href]")].filter((a) => text19(a)).forEach((a) => {
      const p = document.createElement("p");
      p.append(makeLink4(document, a));
      out.push(p);
    });
    return out;
  }
  function fromDownload(document, item) {
    const body = [];
    const title = item.querySelector(".cmp-download__title");
    if (text19(title)) {
      const h = document.createElement("h3");
      h.textContent = text19(title);
      body.push(h);
    }
    const desc = item.querySelector(".cmp-download__description, .cmp-download__text");
    if (text19(desc)) {
      const p = document.createElement("p");
      p.textContent = text19(desc);
      body.push(p);
    }
    const linkRoot = item.querySelector(".cmp-download__text-links, .cmp-download__action") || item;
    body.push(...linksParagraphs(document, linkRoot));
    return body;
  }
  function fromGeneric(document, item) {
    const body = [];
    const heading2 = item.querySelector('h1, h2, h3, h4, h5, h6, [class*="__title"], [class*="__name"]');
    if (text19(heading2)) {
      const h = document.createElement("h3");
      const a = heading2.querySelector("a[href]");
      if (a) h.append(makeLink4(document, a));
      else h.textContent = text19(heading2);
      body.push(h);
    }
    const lines = [...item.querySelectorAll('p, [class*="__title"], [class*="__subtitle"], [class*="__desc"], [class*="__bio"]')].filter((el) => text19(el) && el !== heading2 && !(heading2 && (heading2.contains(el) || el.contains(heading2)))).filter((el) => !el.querySelector("a") || text19(el) !== [...el.querySelectorAll("a")].map(text19).join(" "));
    lines.filter((el, i, all) => !all.some((o) => o !== el && o.contains(el))).forEach((el) => {
      if (el.tagName === "P") {
        body.push(el);
        return;
      }
      const p = document.createElement("p");
      p.textContent = text19(el);
      body.push(p);
    });
    [...item.querySelectorAll("a[href]")].filter((a) => text19(a) && !(heading2 && heading2.contains(a)) && !a.closest("p")).forEach((a) => {
      const p = document.createElement("p");
      p.append(makeLink4(document, a));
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
    const title = text19(cta.querySelector(".cmp-title__text, h1, h2, h3, h4, h5, h6"));
    if (!title) return null;
    const a = cta.querySelector("a[href]");
    const body = [];
    const h = document.createElement("h3");
    if (a) {
      const link5 = document.createElement("a");
      link5.setAttribute("href", a.getAttribute("href"));
      link5.textContent = title;
      h.append(link5);
    } else {
      h.textContent = title;
    }
    body.push(h);
    const desc = text19(cta.querySelector(".element__secondary, .cmp-cta__description"));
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
  function parse24(element, { document, params }) {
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
    const block2 = WebImporter.Blocks.createBlock(document, { name: "cards-link", cells });
    element.replaceWith(block2);
  }

  // tools/importer/parsers/video-playlist.js
  var ORIGIN = "https://www.deloitte.com";
  function text20(el) {
    return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
  }
  function absolute2(url) {
    if (!url) return "";
    if (url.startsWith("//")) return `https:${url}`;
    if (url.startsWith("/")) return `${ORIGIN}${url}`;
    return url;
  }
  function formatDuration2(seconds) {
    const s = Math.round(Number(seconds) || 0);
    if (!s) return "";
    const h = Math.floor(s / 3600);
    const m = Math.floor(s % 3600 / 60);
    const sec = String(s % 60).padStart(2, "0");
    return h ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`;
  }
  function readPlaylist2(element) {
    const holder = element.querySelector("[data-dmvideoplaylistarray]");
    if (!holder) return [];
    try {
      const arr = JSON.parse(holder.getAttribute("data-dmvideoplaylistarray"));
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }
  function sourceOf(entry) {
    if (!entry || !Array.isArray(entry.sources)) return "";
    const srcs = entry.sources.map((s) => absolute2(s && s.src)).filter(Boolean);
    return srcs.find((s) => /\.(mp4|webm|m3u8)(\?|$)/i.test(s)) || srcs[0] || "";
  }
  function isChrome(el) {
    return !!el.closest(".video-js, .vjs-playlist, .playlist-wrapper, .vjs-control-bar, .cmp-video__playlist, script");
  }
  function introNodes(element) {
    const nodes = [];
    element.querySelectorAll("h1, h2, h3, h4, h5, h6, p, ul, ol").forEach((n) => {
      if (isChrome(n)) return;
      if (nodes.some((x) => x.contains(n))) return;
      if (!text20(n)) return;
      nodes.push(n);
    });
    return nodes;
  }
  function episodeRow(document, { thumb, alt, title, duration, href }) {
    const left = [];
    if (thumb) {
      const picture = document.createElement("picture");
      const img = document.createElement("img");
      img.src = thumb;
      img.alt = alt || title || "";
      picture.append(img);
      left.push(picture);
    }
    const right = [];
    const t = document.createElement("p");
    t.textContent = title || alt || "Video";
    right.push(t);
    if (duration) {
      const d = document.createElement("p");
      d.textContent = duration;
      right.push(d);
    }
    if (href) {
      const p = document.createElement("p");
      const a = document.createElement("a");
      a.href = href;
      a.textContent = href;
      p.append(a);
      right.push(p);
    }
    return [left.length ? left : "", right];
  }
  function parse25(element, { document, params }) {
    const playlist = readPlaylist2(element);
    const used = /* @__PURE__ */ new Set();
    const byName = (name) => {
      const i = playlist.findIndex((e, idx) => !used.has(idx) && e && text20({ textContent: e.name || "" }) === name);
      return i;
    };
    const episodes = [];
    const items = [...element.querySelectorAll(".vjs-playlist-item")];
    items.forEach((item, index) => {
      const img = item.querySelector("img");
      const title = text20(item.querySelector(".vjs-playlist-name")) || img && (img.getAttribute("alt") || "").trim() || "";
      const duration = text20(item.querySelector(".vjs-playlist-duration"));
      let idx = byName(title);
      if (idx < 0 && index < playlist.length && !used.has(index)) idx = index;
      const entry = idx >= 0 ? playlist[idx] : null;
      if (idx >= 0) used.add(idx);
      let thumb = img ? img.getAttribute("src") || "" : "";
      if ((!thumb || thumb.startsWith("data:")) && img) {
        thumb = (img.getAttribute("srcset") || "").split(/\s+\d+[wx],?\s*/)[0].trim();
      }
      if ((!thumb || thumb.startsWith("data:")) && entry) thumb = entry.thumbnail || entry.poster || "";
      episodes.push({
        thumb: absolute2(thumb),
        alt: img ? (img.getAttribute("alt") || "").trim() : "",
        title,
        duration: duration || (entry ? formatDuration2(entry.duration) : ""),
        href: sourceOf(entry)
      });
    });
    if (!episodes.length) {
      playlist.forEach((entry) => {
        if (!entry) return;
        episodes.push({
          thumb: absolute2(entry.thumbnail || entry.poster || ""),
          alt: entry.posterAlt || "",
          title: entry.name || "",
          duration: formatDuration2(entry.duration),
          href: sourceOf(entry)
        });
      });
    }
    if (!episodes.length) return;
    const cells = [];
    const intro = introNodes(element);
    if (intro.length) cells.push([intro, ""]);
    episodes.forEach((ep) => cells.push(episodeRow(document, ep)));
    const block2 = WebImporter.Blocks.createBlock(document, { name: "video-playlist", cells });
    element.replaceWith(block2);
  }

  // tools/importer/parsers/ev-resources.js
  function text21(el) {
    return (el ? el.textContent : "").replace(/\s+/g, " ").trim();
  }
  function bestSrc12(img) {
    const src = img.getAttribute("src") || "";
    if (src && !src.startsWith("data:")) return src;
    const set = img.getAttribute("srcset") || img.getAttribute("data-srcset") || "";
    const candidates = set.split(/,\s+(?=https?:|\/)/).map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
    if (!candidates.length) return img.getAttribute("data-src") || src;
    candidates.sort((a, b) => (parseInt(b[1], 10) || 0) - (parseInt(a[1], 10) || 0));
    return candidates[0][0];
  }
  function imageCell(document, img) {
    if (!img) return null;
    const src = bestSrc12(img);
    if (!src || src.startsWith("data:")) return null;
    const out = document.createElement("img");
    out.src = src;
    out.alt = img.getAttribute("alt") || "";
    return out;
  }
  function isRealHref5(href) {
    return href && !/^(#|javascript:)/i.test(href.trim());
  }
  function para3(document, content) {
    const p = document.createElement("p");
    if (typeof content === "string") p.textContent = content;
    else p.append(content);
    return p;
  }
  function link4(document, href, label4) {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = label4;
    return a;
  }
  function parseListItems(document, items) {
    return items.map((item) => {
      const cell = [];
      const img = imageCell(document, item.querySelector("img"));
      if (img) cell.push(img);
      const titleEl = item.querySelector("h1, h2, h3, h4, h5, h6, .cmp-title__text");
      const titleLink = titleEl && titleEl.querySelector("a[href]");
      const anyLink = [...item.querySelectorAll("a[href]")].find((a) => isRealHref5(a.getAttribute("href")));
      const href = titleLink && isRealHref5(titleLink.getAttribute("href")) && titleLink.getAttribute("href") || anyLink && anyLink.getAttribute("href");
      const title = text21(titleEl);
      if (title) cell.push(para3(document, href ? link4(document, href, title) : title));
      item.querySelectorAll(".cmp-text p, .cmp-list-image-v2__text > p").forEach((p) => {
        const t = text21(p);
        if (t) cell.push(para3(document, t));
      });
      item.querySelectorAll(".cmp-btn a[href], .button a[href]").forEach((a) => {
        const t = text21(a);
        if (!t || a.getAttribute("href") === href) return;
        cell.push(para3(document, t));
      });
      return [cell];
    });
  }
  function parseProfiles(document, slides) {
    return slides.map((slide) => {
      const cell = [];
      const img = imageCell(document, slide.querySelector(".cmp-profile-promo__image img, img"));
      if (img) cell.push(img);
      const nameEl = slide.querySelector(".cmp-profile-promo__name, h1, h2, h3, h4, h5, h6");
      const nameLink = slide.querySelector('.cmp-profile-promo__name a[href], a[href*="/profiles."]');
      const name = text21(nameEl) || text21(nameLink) || slide.querySelector("img") && slide.querySelector("img").getAttribute("alt") || "";
      if (name) {
        const h = document.createElement("h3");
        const href = nameLink && nameLink.getAttribute("href");
        if (isRealHref5(href)) h.append(link4(document, href, name));
        else h.textContent = name;
        cell.push(h);
      }
      const role = slide.querySelector(".cmp-profile-promo__title");
      if (text21(role)) cell.push(para3(document, text21(role)));
      slide.querySelectorAll(".cmp-profile-promo__description p, .cmp-profile-promo__text p").forEach((p) => {
        if (text21(p)) cell.push(para3(document, text21(p)));
      });
      slide.querySelectorAll('a[href^="mailto:"], a[href^="tel:"]').forEach((a) => {
        const t = text21(a) || a.getAttribute("href").replace(/^(mailto|tel):/, "");
        cell.push(para3(document, link4(document, a.getAttribute("href"), t)));
      });
      return [cell];
    });
  }
  var EVENT_BAND = "div.cmp-event-details__link-list--padding-top-bottom";
  function headingOf(document, el, level) {
    const h = document.createElement(level);
    h.textContent = text21(el);
    return h;
  }
  function parseEventBand(document, band) {
    const rows = [];
    const accordion = band.querySelector(".accordionv3, .cmp-accordion-v3");
    const pieces = band.querySelectorAll(".cmp-meet-author, .swiper-slide, .text-v2, .cmp-link-list-v3__content__list-item");
    let slides = 0;
    pieces.forEach((piece) => {
      if (piece.matches(".cmp-meet-author")) {
        const h = piece.querySelector("h1, h2, h3, h4, h5, h6");
        if (text21(h)) rows.push([[headingOf(document, h, "h3")]]);
        return;
      }
      if (piece.matches(".swiper-slide")) {
        const promo = piece.querySelector(".cmp-profile-promo");
        if (!promo) return;
        slides += 1;
        const img2 = imageCell(document, promo.querySelector(".cmp-profile-promo__image img, img"));
        const body = [];
        const nameEl = promo.querySelector(".cmp-profile-promo__name");
        const nameLink = nameEl && nameEl.querySelector("a[href]");
        const name2 = text21(nameEl) || img2 && img2.alt || "";
        if (name2) {
          const h = document.createElement("h4");
          const href = nameLink && nameLink.getAttribute("href");
          if (isRealHref5(href)) h.append(link4(document, href, name2));
          else h.textContent = name2;
          body.push(h);
        }
        const role = promo.querySelector(".cmp-profile-promo__title");
        if (text21(role)) body.push(para3(document, text21(role)));
        const bio = promo.querySelector(".cmp-profile-promo__bio");
        if (bio) {
          const ps = [...bio.querySelectorAll("p")].filter((p) => text21(p));
          if (ps.length) ps.forEach((p) => body.push(para3(document, text21(p))));
          else if (text21(bio)) body.push(para3(document, text21(bio)));
        }
        promo.querySelectorAll('a[href^="mailto:"], a[href^="tel:"]').forEach((a2) => {
          const t = text21(a2) || a2.getAttribute("href").replace(/^(mailto|tel):/, "");
          body.push(para3(document, link4(document, a2.getAttribute("href"), t)));
        });
        rows.push(img2 ? [[img2], body] : [body]);
        return;
      }
      if (piece.matches(".text-v2")) {
        if (piece.closest(".swiper-slide, .cmp-meet-author")) return;
        const cell = [];
        piece.querySelectorAll("h1, h2, h3, h4, h5, h6, p, li").forEach((n) => {
          if (n.tagName === "P" && n.closest("li")) return;
          const t = text21(n);
          if (!t) return;
          if (/^H/.test(n.tagName)) {
            cell.push(headingOf(document, n, "h4"));
            return;
          }
          const p = document.createElement("p");
          [...n.cloneNode(true).childNodes].forEach((c) => p.append(c));
          p.querySelectorAll("*").forEach((e) => {
            [...e.attributes].forEach((a2) => {
              if (!(e.tagName === "A" && a2.name === "href")) e.removeAttribute(a2.name);
            });
            if (e.tagName === "SPAN") e.replaceWith(...e.childNodes);
          });
          cell.push(p);
        });
        if (cell.length) rows.push([cell]);
        return;
      }
      if (piece.matches(".cmp-link-list-v3__dropdown") || piece.hidden) return;
      const a = [...piece.querySelectorAll("a[href]")].find((x) => isRealHref5(x.getAttribute("href")));
      const label4 = text21(piece.querySelector(".cmp-link-list-v3__content__list-item-label")) || text21(a);
      if (!label4) return;
      const img = imageCell(document, piece.querySelector("img"));
      const labelP = para3(document, a ? link4(document, a.getAttribute("href"), label4) : label4);
      rows.push(img ? [[img], [labelP]] : [[labelP]]);
    });
    const options = [];
    const hasText = !!band.querySelector(".text-v2:not(.swiper-slide *):not(.cmp-meet-author *)");
    if (!accordion && !hasText) options.push("flush");
    const band2 = [...band.ownerDocument.querySelectorAll("div.dcom-theme2-13")].find((b) => !b.closest(".cmp-layout-container--hide, [data-excat-drop]"));
    if (band2) options.push("banded");
    if (band.querySelector('[data-desktop-slides="3"]') && slides > 0) options.push("three-up");
    const name = options.length ? `ev-resources (${options.join(", ")})` : "ev-resources";
    const block2 = WebImporter.Blocks.createBlock(document, { name, cells: rows.length ? rows : [[""]] });
    band.replaceWith(block2);
  }
  function parse26(element, { document, params }) {
    const band = element.matches(EVENT_BAND) ? element : element.closest(EVENT_BAND);
    if (band) {
      parseEventBand(document, band);
      return;
    }
    let cells = [];
    const slides = [...element.querySelectorAll(".swiper-slide, .cmp-profile-promo")].filter((s) => s.matches(".swiper-slide") || !s.closest(".swiper-slide")).filter((s) => s.querySelector(".cmp-profile-promo__image, .cmp-profile-promo__name, .cmp-profile-promo__title"));
    if (element.matches(".cmp-profile-promo") && !slides.length) slides.push(element);
    if (slides.length) {
      cells = parseProfiles(document, slides);
    } else {
      let items = [...element.querySelectorAll(".cmp-list-image-v2__body")];
      if (!items.length) items = [...element.querySelectorAll(":scope > div")].filter((d) => text21(d) || d.querySelector("img"));
      if (!items.length) items = [element];
      cells = parseListItems(document, items);
    }
    cells = cells.filter((r) => r[0].length);
    if (!cells.length) cells = [[""]];
    const block2 = WebImporter.Blocks.createBlock(document, { name: "ev-resources", cells });
    element.replaceWith(block2);
  }

  // tools/importer/parsers/columns-gallery.js
  function text22(el) {
    return (el && el.textContent || "").replace(/\s+/g, " ").trim();
  }
  function bestSrc13(img) {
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
  function makeImage4(scope, document) {
    const img = [...scope.querySelectorAll("img")].find((i) => bestSrc13(i));
    if (!img) return null;
    const out = document.createElement("img");
    out.src = bestSrc13(img);
    out.alt = img.getAttribute("alt") || "";
    return out;
  }
  function parse27(element, { document, params }) {
    let items = [...element.querySelectorAll(".cmp-photo-collage__item")];
    if (!items.length) {
      items = [...element.querySelectorAll("img")].map((img) => img.closest("picture") || img);
    }
    const row2 = [];
    items.forEach((item) => {
      const cell = [];
      const img = item.tagName === "IMG" ? makeImage4(item.parentElement || item, document) : makeImage4(item, document);
      if (img) cell.push(img);
      const capEl = item.querySelector && item.querySelector("figcaption, .cmp-photo-collage__caption, .cmp-image__title");
      if (capEl && text22(capEl)) {
        const p = document.createElement("p");
        p.textContent = text22(capEl);
        cell.push(p);
      }
      if (cell.length) row2.push(cell);
    });
    if (!row2.length) return;
    const block2 = WebImporter.Blocks.createBlock(document, { name: "columns-gallery", cells: [row2] });
    element.replaceWith(block2);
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

  // tools/importer/import-content-landing.js
  var PAGE_TEMPLATE = {
    "name": "content-landing",
    "urls": [
      "https://www.deloitte.com/us/en/about/articles/shared-values.html",
      "https://www.deloitte.com/us/en/about/governance/network-brand-alliances.html",
      "https://www.deloitte.com/us/en/about/recognition/news.html",
      "https://www.deloitte.com/us/en/about/sponsorships.html",
      "https://www.deloitte.com/us/en/about/story/facts-and-figures.html",
      "https://www.deloitte.com/us/en/alliances/aws.html",
      "https://www.deloitte.com/us/en/alliances/deloitte-alliances.html",
      "https://www.deloitte.com/us/en/alliances/google.html",
      "https://www.deloitte.com/us/en/alliances/oracle.html",
      "https://www.deloitte.com/us/en/alliances/salesforce.html",
      "https://www.deloitte.com/us/en/alliances/servicenow.html",
      "https://www.deloitte.com/us/en/alliances/workday.html",
      "https://www.deloitte.com/us/en/careers/alumni.html",
      "https://www.deloitte.com/us/en/careers/career-pathways.html",
      "https://www.deloitte.com/us/en/careers/careers.html",
      "https://www.deloitte.com/us/en/careers/deloitte-life/awards-and-recognition.html",
      "https://www.deloitte.com/us/en/careers/deloitte-open-talent-faqs.html",
      "https://www.deloitte.com/us/en/careers/executive-jobs.html",
      "https://www.deloitte.com/us/en/careers/experienced-professionals.html",
      "https://www.deloitte.com/us/en/careers/internships.html",
      "https://www.deloitte.com/us/en/careers/life-at-deloitte.html",
      "https://www.deloitte.com/us/en/careers/student-careers.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/dbriefs-cpe-information.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/elite-hrci-recertification-credit-information.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/forgot-to-request-cpe-for-a-webcast.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/upcoming-webcasts.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/webcast-help.html",
      "https://www.deloitte.com/us/en/events.html",
      "https://www.deloitte.com/us/en/industries.html",
      "https://www.deloitte.com/us/en/industries/automotive/about.html",
      "https://www.deloitte.com/us/en/industries/banking-capital-markets/about.html",
      "https://www.deloitte.com/us/en/industries/consumer-products/about.html",
      "https://www.deloitte.com/us/en/industries/consumer/about.html",
      "https://www.deloitte.com/us/en/industries/energy-chemicals/about.html",
      "https://www.deloitte.com/us/en/industries/energy/about.html",
      "https://www.deloitte.com/us/en/industries/financial-services/about.html",
      "https://www.deloitte.com/us/en/industries/government-public/about.html",
      "https://www.deloitte.com/us/en/industries/health-care/about.html",
      "https://www.deloitte.com/us/en/industries/industrial-construction/about.html",
      "https://www.deloitte.com/us/en/industries/industry-advantage-business-transformation.html",
      "https://www.deloitte.com/us/en/industries/insurance/about.html",
      "https://www.deloitte.com/us/en/industries/investment-management/about.html",
      "https://www.deloitte.com/us/en/industries/investment-management/about/private-equity.html",
      "https://www.deloitte.com/us/en/industries/life-sciences-health-care/about.html",
      "https://www.deloitte.com/us/en/industries/life-sciences/about.html",
      "https://www.deloitte.com/us/en/industries/mining-metals/about.html",
      "https://www.deloitte.com/us/en/industries/power-utilities-renewables/about.html",
      "https://www.deloitte.com/us/en/industries/real-estate/about.html",
      "https://www.deloitte.com/us/en/industries/retail/about.html",
      "https://www.deloitte.com/us/en/industries/technology/about.html",
      "https://www.deloitte.com/us/en/industries/tmt/about.html",
      "https://www.deloitte.com/us/en/industries/tmt/about/interactive-gaming.html",
      "https://www.deloitte.com/us/en/industries/tmt/about/media-entertainment.html",
      "https://www.deloitte.com/us/en/industries/tmt/about/semiconductor-industry.html",
      "https://www.deloitte.com/us/en/industries/tmt/about/sports-industry.html",
      "https://www.deloitte.com/us/en/industries/tmt/about/telecom-industry.html",
      "https://www.deloitte.com/us/en/industries/transportation/about.html",
      "https://www.deloitte.com/us/en/issues/generative-ai.html",
      "https://www.deloitte.com/us/en/offices.html",
      "https://www.deloitte.com/us/en/our-thinking.html",
      "https://www.deloitte.com/us/en/products/converge.html",
      "https://www.deloitte.com/us/en/products/mobility-advantage.html",
      "https://www.deloitte.com/us/en/services.html",
      "https://www.deloitte.com/us/en/services/audit-assurance/articles/transparency-report.html",
      "https://www.deloitte.com/us/en/services/audit-assurance/services/accounting-reporting-assurance.html",
      "https://www.deloitte.com/us/en/services/audit-assurance/services/assurance.html",
      "https://www.deloitte.com/us/en/services/audit-assurance/services/internal-audit.html",
      "https://www.deloitte.com/us/en/services/audit-assurance/services/specialized-assurance.html",
      "https://www.deloitte.com/us/en/services/audit/services/audit.html",
      "https://www.deloitte.com/us/en/services/consulting/services/ai-and-cybersecurity-solutions.html",
      "https://www.deloitte.com/us/en/services/consulting/services/artificial-intelligence-and-data.html",
      "https://www.deloitte.com/us/en/services/consulting/services/cloud-services.html",
      "https://www.deloitte.com/us/en/services/consulting/services/cyber-defense-resilience.html",
      "https://www.deloitte.com/us/en/services/consulting/services/cyber-strategy-transformation.html",
      "https://www.deloitte.com/us/en/services/consulting/services/cyber.html",
      "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-managed-services.html",
      "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-platformization.html",
      "https://www.deloitte.com/us/en/services/consulting/services/digital-trust-and-privacy.html",
      "https://www.deloitte.com/us/en/services/consulting/services/emerging-erp-solutions.html",
      "https://www.deloitte.com/us/en/services/consulting/services/engineering-ai-data.html",
      "https://www.deloitte.com/us/en/services/consulting/services/engineering.html",
      "https://www.deloitte.com/us/en/services/consulting/services/enterprise-security.html",
      "https://www.deloitte.com/us/en/services/consulting/services/enterprise-technology-performance.html",
      "https://www.deloitte.com/us/en/services/consulting/services/forensic-discovery-financial-crime.html",
      "https://www.deloitte.com/us/en/services/consulting/services/hr-strategy-technology.html",
      "https://www.deloitte.com/us/en/services/consulting/services/human-capital.html",
      "https://www.deloitte.com/us/en/services/consulting/services/infrastructure-real-estate.html",
      "https://www.deloitte.com/us/en/services/consulting/services/insights-innovation-operate.html",
      "https://www.deloitte.com/us/en/services/consulting/services/managed-services.html",
      "https://www.deloitte.com/us/en/services/consulting/services/mergers-acquisitions.html",
      "https://www.deloitte.com/us/en/services/consulting/services/operations-industry-domain-solutions.html",
      "https://www.deloitte.com/us/en/services/consulting/services/organization-workforce-change.html",
      "https://www.deloitte.com/us/en/services/consulting/services/regulatory-financial-risk.html",
      "https://www.deloitte.com/us/en/services/consulting/services/restructuring-turnaround-cost-transformation.html",
      "https://www.deloitte.com/us/en/services/consulting/services/risk-regulatory-forensic.html",
      "https://www.deloitte.com/us/en/services/consulting/services/sap.html",
      "https://www.deloitte.com/us/en/services/consulting/services/strategy-business-design.html",
      "https://www.deloitte.com/us/en/services/consulting/services/strategy-transactions.html",
      "https://www.deloitte.com/us/en/services/consulting/services/supply-chain-network-operations.html",
      "https://www.deloitte.com/us/en/services/consulting/services/sustainability.html",
      "https://www.deloitte.com/us/en/services/consulting/services/valuation-modeling.html",
      "https://www.deloitte.com/us/en/services/tax/services/business-process-solutions.html",
      "https://www.deloitte.com/us/en/services/tax/services/business-tax.html",
      "https://www.deloitte.com/us/en/services/tax/services/direct-tax.html",
      "https://www.deloitte.com/us/en/services/tax/services/ges-mobility.html",
      "https://www.deloitte.com/us/en/services/tax/services/ges-reward.html",
      "https://www.deloitte.com/us/en/services/tax/services/global-employer-services.html",
      "https://www.deloitte.com/us/en/services/tax/services/indirect-tax.html",
      "https://www.deloitte.com/us/en/services/tax/services/international-tax.html",
      "https://www.deloitte.com/us/en/services/tax/services/legal-business.html",
      "https://www.deloitte.com/us/en/services/tax/services/legal-entity-management-services.html",
      "https://www.deloitte.com/us/en/services/tax/services/m-and-a-tax-services.html",
      "https://www.deloitte.com/us/en/services/tax/services/multistate-tax.html",
      "https://www.deloitte.com/us/en/services/tax/services/national-federal-tax-services.html",
      "https://www.deloitte.com/us/en/services/tax/services/technology-consulting.html",
      "https://www.deloitte.com/us/en/services/tax/services/transfer-pricing.html",
      "https://www.deloitte.com/us/en/services/tax/services/unlocking-value-contract-lifecycle-management.html",
      "https://www.deloitte.com/us/en/services/tax/services/washington-national-tax.html",
      "https://www.deloitte.com/us/en/what-we-do/capabilities/blockchain-digital-assets.html",
      "https://www.deloitte.com/us/en/what-we-do/capabilities/finance.html",
      "https://www.deloitte.com/us/en/what-we-do/capabilities/infrastructure.html",
      "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/mergers-acquisitions-restructuring-services.html",
      "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/private-equity-services.html",
      "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/sustainable-infrastructure-m-and-a-strategy.html",
      "https://www.deloitte.com/us/en/what-we-do/capabilities/space.html",
      "https://www.deloitte.com/us/en/what-we-do/capabilities/sustainability.html",
      "https://www.deloitte.com/us/en/what-we-do/capabilities/trade-tariffs-supply-chain.html",
      "https://www.deloitte.com/us/en/what-we-do/case-studies-collection.html",
      "https://www.deloitte.com/us/en/about.html",
      "https://www.deloitte.com/us/en/alliances.html",
      "https://www.deloitte.com/us/en/services/deloitte-private/services/deloitte-private-company-services.html"
    ],
    "description": "Standard landing page: hero, image-and-text column sections, teaser, contact and tile card rows, story carousels and accordions",
    "blocks": [
      {
        "name": "hero-banner",
        "instances": [
          "div.breadcrumb-language-container ~ div.cta.cmp-cta__bg-img--hero:not(.cmp-cta--hide)",
          "div.breadcrumb-language-container + div.responsivegrid > div.aem-Grid > div.cta.cmp-cta__bg-img--hero:not(.cmp-cta--hide)",
          "div.breadcrumb-language-container + div + div.responsivegrid > div.aem-Grid > div.cta.cmp-cta__bg-img--hero:not(.cmp-cta--hide)",
          "div.cmp-container.cmp-container__bg-image.cmp-container--bg--content-width",
          "div.cmp-container.cmp-container-hero__premium-initiatives"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/about/articles/shared-values.html": [
            "#page-5b6f638406 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(3)"
          ],
          "https://www.deloitte.com/us/en/about/recognition/news.html": [
            "#page-92543c4559 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__bg-image.cmp-container--bg--content-width.full-bleed.medium.cmp-container__gradient--dark.cmp-container-left-aligned.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/about/sponsorships.html": [
            "#page-b4f57ec381 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(3)"
          ],
          "https://www.deloitte.com/us/en/alliances/salesforce.html": [
            "#page-a44f9b0da0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.cta.cta-v4.cmp-cta.no-padding.cmp-cta__bg-img.cmp-cta__bg-img--hero.full-bleed.mb-10.mb-mob-5.medium.cmp-cta__translucent-25.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/careers/alumni.html": [
            "#page-330ec532e3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(3)"
          ],
          "https://www.deloitte.com/us/en/careers/career-pathways.html": [
            "#page-3ed2676004 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.cta.cta-v4.cmp-cta.no-padding.cmp-cta__bg-img.cmp-cta__bg-img--hero.full-bleed.large.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/careers/internships.html": [
            "#page-92006b9b2c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(3)"
          ],
          "https://www.deloitte.com/us/en/careers/life-at-deloitte.html": [
            "#page-fe80c56114 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(3)"
          ],
          "https://www.deloitte.com/us/en/careers/student-careers.html": [
            "#page-234a95cac6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(3)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/upcoming-webcasts.html": [
            "#page-ef36c128f9 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__bg-image.cmp-container--bg--content-width.full-bleed.medium.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/events.html": [
            "#page-96feaf7ca7 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__bg-image.cmp-container--bg--content-width.full-bleed.medium.cmp-container__gradient--dark.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/industries.html": [
            "#page-a0ceb4093e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__bg-image.cmp-container--bg--content-width.full-bleed.cmp-container__gradient--dark.medium.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/issues/generative-ai.html": [
            "#page-6f58f044b5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__bg-image.cmp-container--bg--content-width.full-bleed.medium.cmp-container__gradient--dark.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/our-thinking.html": [
            "#page-521a7aacf1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__bg-image.cmp-container--bg--content-width.full-bleed.medium.cmp-container__gradient--dark.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/products/converge.html": [
            "#page-095caa528b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.cta.cta-v4.cmp-cta.no-padding.cmp-cta__bg-img.cmp-cta__bg-img--hero.full-bleed.large.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/services.html": [
            "#page-6fe7f57119 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__bg-image.cmp-container--bg--content-width.full-bleed.medium.cmp-container__gradient--dark.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/what-we-do/case-studies-collection.html": [
            "#page-64a5182acc > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(2)"
          ],
          "https://www.deloitte.com/us/en/services/deloitte-private/services/deloitte-private-company-services.html": [
            "#page-85a5379641 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.cta.cta-v4.cmp-cta.no-padding.cmp-cta__bg-img.cmp-cta__bg-img--hero.full-bleed.large.aem-GridColumn.aem-GridColumn--default--12"
          ]
        }
      },
      {
        "name": "share-bar",
        "instances": [
          "div.socialshare.cmp-share-bar"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/about/governance/network-brand-alliances.html": [
            "#page-684ed2b861 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(4) > div > div.responsivegrid.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0 > div > div.socialshare.cmp-share-bar.cmp-share-bar__save-left.no-padding-left-right.mb-4.mb-mob-3.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/about/story/facts-and-figures.html": [
            "#page-70b54c9e32 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(4) > div > div.responsivegrid.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0 > div > div.socialshare.cmp-share-bar.cmp-share-bar__save-left.no-padding-left-right.mb-4.mb-mob-3.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/careers/deloitte-life/awards-and-recognition.html": [
            "#page-3c1acac9fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-700--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.socialshare.cmp-share-bar.cmp-share-bar__save-left.no-padding-left-right.mb-4.mb-mob-0.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/careers/deloitte-open-talent-faqs.html": [
            "#page-587dc44a79 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-700--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.socialshare.cmp-share-bar.cmp-share-bar__save-left.no-padding-left-right.mb-4.mb-mob-0.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/careers/executive-jobs.html": [
            "#page-f44b7c12b1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(7) > div > div.socialshare.cmp-share-bar.cmp-share-bar__save-left.no-padding-left-right.mb-4.mb-mob-0.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/dbriefs-cpe-information.html": [
            "#page-5ca69fef42 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--tablet--12.aem-Grid--default--12.aem-Grid--phone--12 > div.responsivegrid.content-width-1400--with-padding.no-padding-mobile.promocontainerv2--with-mobile-spacing.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-700--with-padding.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.socialshare.cmp-share-bar.cmp-share-bar__save-left.no-padding-left-right.mb-4.mb-mob-3.aem-GridColumn--default--none.aem-GridColumn--phone--7.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--7.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/elite-hrci-recertification-credit-information.html": [
            "#page-af4543a7d8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--tablet--12.aem-Grid--default--12.aem-Grid--phone--12 > div.responsivegrid.content-width-1400--with-padding.no-padding-mobile.promocontainerv2--with-mobile-spacing.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-700--with-padding.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.socialshare.cmp-share-bar.cmp-share-bar__save-left.no-padding-left-right.mb-4.mb-mob-3.aem-GridColumn--default--none.aem-GridColumn--phone--7.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--7.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/forgot-to-request-cpe-for-a-webcast.html": [
            "#page-8cbf108080 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--tablet--12.aem-Grid--default--12.aem-Grid--phone--12 > div.responsivegrid.content-width-1400--with-padding.no-padding-mobile.promocontainerv2--with-mobile-spacing.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-700--with-padding.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.socialshare.cmp-share-bar.cmp-share-bar__save-left.no-padding-left-right.mb-4.mb-mob-3.aem-GridColumn--default--none.aem-GridColumn--phone--7.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--7.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/webcast-help.html": [
            "#page-45bdac2924 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--tablet--12.aem-Grid--default--12.aem-Grid--phone--12 > div.responsivegrid.content-width-1400--with-padding.no-padding-mobile.promocontainerv2--with-mobile-spacing.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-700--with-padding.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.socialshare.cmp-share-bar.cmp-share-bar__save-left.no-padding-left-right.mb-4.mb-mob-3.aem-GridColumn--default--none.aem-GridColumn--phone--7.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--7.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/services/audit-assurance/articles/transparency-report.html": [
            "#page-35864f4e13 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--tablet--12.aem-Grid--default--12.aem-Grid--phone--12 > div.responsivegrid.content-width-1400--with-padding.no-padding-mobile.promocontainerv2--with-mobile-spacing.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-700--with-padding.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.socialshare.cmp-share-bar.cmp-share-bar__save-left.no-padding-left-right.mb-4.mb-mob-3.aem-GridColumn--default--none.aem-GridColumn--phone--7.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--7.aem-GridColumn--offset--default--0"
          ]
        }
      },
      {
        "name": "cards-teaser",
        "instances": [
          "div.promocontainerv2.cmp-promo-container--single-row-multi-columns:has(.cmp-promo-container__content-item, .swiper-slide):not(.cmp-layout-container--hide *)",
          "div.promocontainerv2.cmp-promo-container:has(> .cmp-promo-container--multiple-rows):not(.cmp-layout-container--hide *)",
          "div.cmp-mosaic-grid__tiles:has(.cmp-mosaic-grid__cell--text-tile):not(.cmp-layout-container--hide *)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/about/governance/network-brand-alliances.html": [
            "#page-684ed2b861 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/about/recognition/news.html": [
            "#page-92543c4559 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.mb-10.mb-mob-5.theme__primary--light.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
          ],
          "https://www.deloitte.com/us/en/about/sponsorships.html": [
            "#our-roster > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-b4f57ec381 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header--centered.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0 > div:nth-child(2) > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4",
            "#page-b4f57ec381 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header--centered.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1 > div:nth-child(2) > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4"
          ],
          "https://www.deloitte.com/us/en/alliances/aws.html": [
            "#page-04bcc74b10 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-8.mb-mob-7.no-padding-left-right.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
            "#page-04bcc74b10 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(13)"
          ],
          "https://www.deloitte.com/us/en/alliances/google.html": [
            "#page-f821a1725c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.layout-container-wrapper.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.swiper-unique-0.swiper-initialized.swiper-horizontal.swiper-backface-hidden.promocontainerv2-filter-id-1"
          ],
          "https://www.deloitte.com/us/en/alliances/oracle.html": [
            "#page-706389f741 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-8.mb-mob-7.no-padding-left-right.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
            "#page-706389f741 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.layout-container-wrapper.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/alliances/salesforce.html": [
            "#page-a44f9b0da0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.layout-container-wrapper.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/alliances/servicenow.html": [
            "#page-03caf7e6e4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.layout-container-wrapper.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1.swiper-unique-1.swiper-initialized.swiper-horizontal.swiper-backface-hidden"
          ],
          "https://www.deloitte.com/us/en/alliances/workday.html": [
            "#page-de98a92a35 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.layout-container-wrapper.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4",
            "#page-de98a92a35 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.layout-container-wrapper.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4"
          ],
          "https://www.deloitte.com/us/en/careers/life-at-deloitte.html": [
            "#tabs-v2-1a77d405 > div.cmp-tabs__tabpanel-content.aem-Grid.aem-Grid--12"
          ],
          "https://www.deloitte.com/us/en/careers/student-careers.html": [
            "#recruiting-resources > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#applynow > div > div > div.cmp-cta__button-container.cmp-cta__button-container--auto-width.pl-mob-1.pr-mob-1"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/upcoming-webcasts.html": [
            "#page-ef36c128f9 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header--centered.three-promos.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3",
            "#page-ef36c128f9 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header--centered.three-promos.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1"
          ],
          "https://www.deloitte.com/us/en/industries.html": [
            "#page-a0ceb4093e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(4)",
            "#promo-container--064e23b4 > div > div > div > div:nth-child(1)",
            "#promo-container--064e23b4 > div > div > div > div:nth-child(2)",
            "#page-a0ceb4093e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(7) > div > div > div > div.promocontainerv2.cmp-promo-container.aem-GridColumn--tablet--10.aem-GridColumn--offset--tablet--1.aem-GridColumn--phone--12.aem-GridColumn--offset--phone--0.mt-8.mt-mob-2.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1"
          ],
          "https://www.deloitte.com/us/en/industries/automotive/about.html": [
            "#page-127b7f7c5e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
            "#page-127b7f7c5e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
            "#promo-container--explore > div > div > div > div:nth-child(1)",
            "#promo-container--explore > div > div > div > div:nth-child(2)",
            "#promo-container--explore > div > div > div > div:nth-child(3)"
          ],
          "https://www.deloitte.com/us/en/industries/banking-capital-markets/about.html": [
            "#mosaic-tile--eaca0e43 > a > div.cmp-mosaic-grid__img",
            "#mosaic-tile--eaca0e43 > a > div.cmp-mosaic-grid__panel.color-surface.with-animation",
            "#mosaic-tile--01a0013a > a > div.cmp-mosaic-grid__img",
            "#mosaic-tile--01a0013a > a > div.cmp-mosaic-grid__panel.color-surface.with-animation",
            "#mosaic-tile--6c4d600e > a > div.cmp-mosaic-grid__img",
            "#mosaic-tile--6c4d600e > a > div.cmp-mosaic-grid__panel.color-surface.with-animation",
            "#mosaic-tile--df1ecc7b > a > div.cmp-mosaic-grid__panel.color-surface.with-animation",
            "#mosaic-tile--dfea1ebb > a > div.cmp-mosaic-grid__panel.color-surface.with-animation",
            "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
            "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
            "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
            "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-3",
            "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-4",
            "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-5",
            "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-6",
            "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-7"
          ],
          "https://www.deloitte.com/us/en/industries/consumer-products/about.html": [
            "#page-51fa3058a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
            "#page-51fa3058a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1"
          ],
          "https://www.deloitte.com/us/en/industries/consumer/about.html": [
            "#page-d5220683fb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
            "#page-d5220683fb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
            "#page-d5220683fb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
            "#promo-container--sectors > div > div > div > div:nth-child(1)",
            "#promo-container--sectors > div > div > div > div:nth-child(2)"
          ],
          "https://www.deloitte.com/us/en/industries/energy-chemicals/about.html": [
            "#page-4c7c791fff > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-4c7c791fff > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
            "#page-4c7c791fff > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
            "#page-4c7c791fff > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
            "#page-4c7c791fff > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-3",
            "#promo-container--explore > div > div > div > div:nth-child(1)",
            "#promo-container--explore > div > div > div > div:nth-child(2)"
          ],
          "https://www.deloitte.com/us/en/industries/energy/about.html": [
            "#page-18082646a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(5) > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-18082646a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.three-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
            "#page-18082646a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.three-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
            "#promo-container--explore > div > div > div > div:nth-child(1)",
            "#promo-container--explore > div > div > div > div:nth-child(2)"
          ],
          "https://www.deloitte.com/us/en/industries/financial-services/about.html": [
            "#page-82050058ba > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
            "#page-82050058ba > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
            "#page-82050058ba > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
            "#page-82050058ba > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-3",
            "#promo-container--e40bd5ab > div > div > div > div:nth-child(1)",
            "#promo-container--e40bd5ab > div > div > div > div:nth-child(2)"
          ],
          "https://www.deloitte.com/us/en/industries/government-public/about.html": [
            "#page-257fee659e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4",
            "#promo-container--exploreGpsSection > div > div > div > div:nth-child(1)",
            "#promo-container--exploreGpsSection > div > div > div > div:nth-child(2)",
            "#promo-container--exploreGpsSection > div > div > div > div:nth-child(3)"
          ],
          "https://www.deloitte.com/us/en/industries/health-care/about.html": [
            "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-90d34d02cf > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
            "#page-90d34d02cf > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
            "#page-90d34d02cf > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--default--none.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0.promocontainerv2-filter-id-2",
            "#promo-v3-2c9fd87e > div.cmp-promo__image.\\33 \\:2.img-position-bottom",
            "#promo-container--cd220260 > div > div > div > div:nth-child(1)",
            "#promo-container--cd220260 > div > div > div > div:nth-child(2)"
          ],
          "https://www.deloitte.com/us/en/industries/industrial-construction/about.html": [
            "#page-f988d9757c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__secondary--light-gray-1.pt-10.pt-mob-5.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-f988d9757c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--default--none.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0.promocontainerv2-filter-id-0",
            "#page-f988d9757c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
            "#page-f988d9757c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
            "#page-f988d9757c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-3",
            "#promo-container--51ea957e > div > div > div > div:nth-child(1)",
            "#promo-container--51ea957e > div > div > div > div:nth-child(2)"
          ],
          "https://www.deloitte.com/us/en/industries/industry-advantage-business-transformation.html": [
            "#page-54e20f1e33 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4"
          ],
          "https://www.deloitte.com/us/en/industries/insurance/about.html": [
            "#page-39546b3e48 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
            "#page-39546b3e48 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
            "#page-39546b3e48 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
            "#page-39546b3e48 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-3"
          ],
          "https://www.deloitte.com/us/en/industries/investment-management/about.html": [
            "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
            "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
            "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
            "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-3",
            "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-4",
            "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-5",
            "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-6",
            "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-7"
          ],
          "https://www.deloitte.com/us/en/industries/life-sciences-health-care/about.html": [
            "#page-b89ae3c1ef > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__primary--light.content-width-1400--with-padding--child.theme__surface--black.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-b89ae3c1ef > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(15) > div > div > div > div.promocontainerv2.cmp-promo-container.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn--offset--phone--0.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0.promocontainerv2-filter-id-0"
          ],
          "https://www.deloitte.com/us/en/industries/life-sciences/about.html": [
            "#\\31  > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-ab7794ecd8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--default--none.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0.promocontainerv2-filter-id-0",
            "#page-ab7794ecd8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--default--none.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0.promocontainerv2-filter-id-1",
            "#page-ab7794ecd8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
            "#page-ab7794ecd8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(15) > div > div > div > div.promocontainerv2.cmp-promo-container.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn--offset--phone--0.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0.promocontainerv2-filter-id-3"
          ],
          "https://www.deloitte.com/us/en/industries/mining-metals/about.html": [
            "#page-12c8ebbf06 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--default--none.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0.promocontainerv2-filter-id-0 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-2",
            "#page-12c8ebbf06 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
            "#promo-container--energy > div > div > div > div:nth-child(1)",
            "#promo-container--energy > div > div > div > div:nth-child(2)"
          ],
          "https://www.deloitte.com/us/en/industries/power-utilities-renewables/about.html": [
            "#page-f008969e01 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-f008969e01 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div:nth-child(1)",
            "#page-f008969e01 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div:nth-child(3)",
            "#page-f008969e01 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div:nth-child(4)",
            "#page-f008969e01 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(15) > div > div > div > div.promocontainerv2.cmp-promo-container.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn--offset--phone--0.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/industries/real-estate/about.html": [
            "#page-a4bff54f18 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
            "#page-a4bff54f18 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
            "#page-a4bff54f18 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
            "#page-a4bff54f18 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-3",
            "#page-a4bff54f18 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-4"
          ],
          "https://www.deloitte.com/us/en/industries/retail/about.html": [
            "#page-d2a805a40b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
            "#page-d2a805a40b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about.html": [
            "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#promo-container--sectors > div > div > div > div:nth-child(1)",
            "#promo-container--sectors > div > div > div > div:nth-child(2)",
            "#promo-container--sectors > div > div > div > div:nth-child(3)",
            "#promo-container--sectors > div > div > div > div:nth-child(4)"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/semiconductor-industry.html": [
            "#promo-container--serving-your-sector > div > div > div > div:nth-child(1)",
            "#promo-container--serving-your-sector > div > div > div > div:nth-child(2)"
          ],
          "https://www.deloitte.com/us/en/industries/transportation/about.html": [
            "#page-a8abd2a205 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.three-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
            "#page-a8abd2a205 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.three-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
            "#page-a8abd2a205 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.three-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2"
          ],
          "https://www.deloitte.com/us/en/issues/generative-ai.html": [
            "#promo-container--9f33fe04 > div > div.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.cmp-promo-container__content-item > div > div:nth-child(1)",
            "#page-6f58f044b5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(11) > div > div.promocontainerv2.cmp-carousel-scrollbar.swiper.mb-10.mb-mob-5.no-padding-left-right.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2.swiper-unique-1.swiper-initialized.swiper-horizontal.swiper-backface-hidden"
          ],
          "https://www.deloitte.com/us/en/our-thinking.html": [
            "#page-521a7aacf1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(3) > div > div.responsivegrid.cmp-layout-container--width--100.aem-GridColumn.aem-GridColumn--default--12",
            "#page-521a7aacf1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(6) > div > div.responsivegrid.cmp-layout-container--width--100.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/products/converge.html": [
            "#page-095caa528b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn--offset--phone--0.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-3"
          ],
          "https://www.deloitte.com/us/en/products/mobility-advantage.html": [
            "#page-cada23f5c4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.mt-15.mt-mob-10.aem-GridColumn.aem-GridColumn--default--12",
            "#page-cada23f5c4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21)"
          ],
          "https://www.deloitte.com/us/en/services.html": [
            "#promo-container--b3457a42 > div > div > div > div:nth-child(1)",
            "#promo-container--b3457a42 > div > div > div > div:nth-child(2)",
            "#promo-container--b3457a42 > div > div > div > div:nth-child(3)",
            "#promo-container--b3457a42 > div > div > div > div:nth-child(4)",
            "#promo-container--b3457a42 > div > div > div > div:nth-child(5)",
            "#page-6fe7f57119 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(7) > div > div > div > div.promocontainerv2.cmp-promo-container.aem-GridColumn--tablet--10.aem-GridColumn--offset--tablet--1.aem-GridColumn--phone--12.aem-GridColumn--offset--phone--0.mt-8.mt-mob-2.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1"
          ],
          "https://www.deloitte.com/us/en/services/audit-assurance/services/accounting-reporting-assurance.html": [
            "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-afe797ece0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/services/audit-assurance/services/assurance.html": [
            "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/audit-assurance/services/internal-audit.html": [
            "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#questions > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/audit-assurance/services/specialized-assurance.html": [
            "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-f2eddcd73b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/services/audit/services/audit.html": [
            "#a2 > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-0221753251 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/ai-and-cybersecurity-solutions.html": [
            "#page-1e46a03362 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/artificial-intelligence-and-data.html": [
            "#page-d01c47eb62 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(11) > div > div > div > div.promocontainerv2.cmp-promo-container.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn--offset--phone--0.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
            "#page-d01c47eb62 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
            "#page-d01c47eb62 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
            "#page-d01c47eb62 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.three-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-3 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cloud-services.html": [
            "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-3c1e436469 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
            "#page-3c1e436469 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
            "#page-3c1e436469 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cyber-strategy-transformation.html": [
            "#swiper-wrapper-7c62c883b92e6b7d"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cyber.html": [
            "#promo-container--727a280a > div > div > div > div:nth-child(2)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/emerging-erp-solutions.html": [
            "#ERP > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-904ed4afc5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div:nth-child(2)",
            "#page-904ed4afc5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/engineering-ai-data.html": [
            "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-f171732ac7 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0",
            "#page-f171732ac7 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/engineering.html": [
            "#delivery-talent-solutions > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-eae41d8ece > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0.swiper-unique-0.swiper-initialized.swiper-horizontal.swiper-backface-hidden",
            "#swiper-wrapper-c3ff89b105d1910cd6"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/enterprise-security.html": [
            "#page-bf543c1705 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/enterprise-technology-performance.html": [
            "#page-e9cf988d79 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/forensic-discovery-financial-crime.html": [
            "#explore > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-cf2169b0d6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/hr-strategy-technology.html": [
            "#page-90778cd9ed > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.three-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
            "#page-90778cd9ed > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.three-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/human-capital.html": [
            "#page-fdbf471b68 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.three-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3",
            "#page-fdbf471b68 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.three-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
            "#page-fdbf471b68 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.swiper-unique-1.swiper-initialized.swiper-horizontal.swiper-backface-hidden.promocontainerv2-filter-id-3"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/infrastructure-real-estate.html": [
            "#page-7d1bde8e7a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/insights-innovation-operate.html": [
            "#page-07a9a490c5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/managed-services.html": [
            "#page-c8a47762d8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-2",
            "#page-c8a47762d8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.theme__secondary--light-gray-1.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/mergers-acquisitions.html": [
            "#page-fb89db45fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-fb89db45fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/operations-industry-domain-solutions.html": [
            "#industry > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-9df1b77e97 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
            "#page-9df1b77e97 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/organization-workforce-change.html": [
            "#page-be60999a0b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/regulatory-financial-risk.html": [
            "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-0fa055ecf5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
            "#page-0fa055ecf5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/restructuring-turnaround-cost-transformation.html": [
            "#page-282ba50947 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-282ba50947 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
            "#page-282ba50947 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/risk-regulatory-forensic.html": [
            "#explore > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-b1f167d017 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/sap.html": [
            "#page-ace42f859e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-ace42f859e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/strategy-business-design.html": [
            "#explore > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-9213fe2682 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/strategy-transactions.html": [
            "#a2 > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-7001c8325d > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/supply-chain-network-operations.html": [
            "#solutions > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-312519aaf9 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4",
            "#page-312519aaf9 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/sustainability.html": [
            "#page-ccd12de210 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-ccd12de210 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/valuation-modeling.html": [
            "#page-0fcf732bc2 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-0fcf732bc2 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/business-process-solutions.html": [
            "#page-0001564d4c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/business-tax.html": [
            "#page-695322669f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__surface--blue-5.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-695322669f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/direct-tax.html": [
            "#page-a0a4e73fe8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/ges-mobility.html": [
            "#page-f4ec0206a4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/ges-reward.html": [
            "#page-d8d0bb67d3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/global-employer-services.html": [
            "#page-fa7aaa3a34 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/international-tax.html": [
            "#page-2a343a738a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-2a343a738a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/legal-business.html": [
            "#page-95247addbd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/legal-entity-management-services.html": [
            "#page-baa62d97e6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__surface--accessible-teal.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-baa62d97e6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__primary--light.content-width-1400--with-padding--child.theme__surface--blue-5.mt-10.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/m-and-a-tax-services.html": [
            "#page-5de249afac > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-5de249afac > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/multistate-tax.html": [
            "#page-c9f33fe981 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-c9f33fe981 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/national-federal-tax-services.html": [
            "#page-46344ae7b0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-46344ae7b0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/technology-consulting.html": [
            "#page-1e4b52d41d > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0.swiper-unique-0.swiper-initialized.swiper-horizontal.swiper-backface-hidden"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/transfer-pricing.html": [
            "#page-4c2a6ff602 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/unlocking-value-contract-lifecycle-management.html": [
            "#page-7fc65388fa > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__surface--accessible-teal.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-7fc65388fa > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__surface--blue-5.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-7fc65388fa > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/washington-national-tax.html": [
            "#explore-wnt-services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-9beabd1510 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/blockchain-digital-assets.html": [
            "#page-983edf9b09 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__primary--light.content-width-1400--with-padding--child.theme__surface--accessible-teal.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/infrastructure.html": [
            "#page-6e4335382a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/private-equity-services.html": [
            "#page-5210318032 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/sustainable-infrastructure-m-and-a-strategy.html": [
            "#page-a28d4bbc53 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/space.html": [
            "#page-c6c9489944 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4",
            "#page-c6c9489944 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
            "#page-c6c9489944 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.two-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/trade-tariffs-supply-chain.html": [
            "#page-7f561c85f8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4",
            "#page-7f561c85f8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header\u2014centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2"
          ],
          "https://www.deloitte.com/us/en/what-we-do/case-studies-collection.html": [
            "#filterV2 > df-filter-page > df-blog-post > div > div > div"
          ],
          "https://www.deloitte.com/us/en/about.html": [
            "#page-73174c65eb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mb-15.mb-mob-7.aem-GridColumn.aem-GridColumn--default--12 > div > div.title-v2.title.font-size__md.font-weight__light.cmp-title--gradient-green.align__center.mb-5.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--6.aem-GridColumn--offset--default--3.aem-GridColumn--offset--phone--0"
          ],
          "https://www.deloitte.com/us/en/alliances.html": [
            "#promo-container--3e6491f1 > div > div > div > div:nth-child(1)",
            "#promo-container--3e6491f1 > div > div > div > div:nth-child(2)",
            "#promo-container--3e6491f1 > div > div > div > div:nth-child(3)",
            "#page-3634315a09 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(10) > div > div > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header--centered.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2"
          ],
          "https://www.deloitte.com/us/en/services/deloitte-private/services/deloitte-private-company-services.html": [
            "#page-85a5379641 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(11) > div > div > div > div.promocontainerv2.cmp-promo-container.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn--offset--phone--0.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
            "#d > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-85a5379641 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4"
          ]
        }
      },
      {
        "name": "cards-tile",
        "instances": [
          "div.cmp-mosaic-grid__tiles:has(.cmp-mosaic-grid__cell--image-tile):not(:has(.cmp-mosaic-grid__cell--text-tile)):not(.cmp-layout-container--hide *)",
          "div.promocontainerv2.cmp-carousel-scrollbar__download:has(.swiper-slide):not(.cmp-layout-container--hide *)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/about/recognition/news.html": [
            "#page-92543c4559 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(3) > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/alliances/aws.html": [
            "#industries > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#offerings > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/alliances/google.html": [
            "#page-f821a1725c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(1) > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-f821a1725c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(2)",
            "#page-f821a1725c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(3)"
          ],
          "https://www.deloitte.com/us/en/alliances/oracle.html": [
            "#capabilities > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/alliances/salesforce.html": [
            "#indust > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#cloud > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/alliances/servicenow.html": [
            "#values > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/alliances/workday.html": [
            "#page-de98a92a35 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(1) > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#offerings > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/careers/alumni.html": [
            "#page-330ec532e3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.pt-10.pb-10.pt-mob-5.pb-mob-5.dcom-theme1-1.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-330ec532e3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.pt-10.pb-10.pt-mob-5.pb-mob-5.mb-0.mb-mob-0.aem-GridColumn.aem-GridColumn--default--12 > div > div.mosaic-grid.cmp-mosaic-grid.theme__primary--light.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12.is-full-width"
          ],
          "https://www.deloitte.com/us/en/careers/career-pathways.html": [
            "#page-3ed2676004 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9) > div > div > div > div.promocontainerv2.cmp-carousel-scrollbar.cmp-carousel-scrollbar--no-padding.cmp-carousel-scrollbar__download.swiper.no-padding-left-right.swiper__mobile--disabled.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0.swiper-unique-0.swiper-initialized.swiper-horizontal.swiper-backface-hidden"
          ],
          "https://www.deloitte.com/us/en/careers/careers.html": [
            "#page-31a639e561 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9) > div > div > div > div.promocontainerv2.cmp-carousel-scrollbar.cmp-carousel-scrollbar--no-padding.cmp-carousel-scrollbar__download.swiper.no-padding-left-right.swiper__mobile--disabled.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0.swiper-unique-0.swiper-initialized.swiper-horizontal.swiper-backface-hidden"
          ],
          "https://www.deloitte.com/us/en/careers/executive-jobs.html": [
            "#our-stories > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/careers/experienced-professionals.html": [
            "#page-9a046e73fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9) > div > div > div > div.promocontainerv2.cmp-carousel-scrollbar.cmp-carousel-scrollbar--no-padding.cmp-carousel-scrollbar__download.swiper.no-padding-left-right.swiper__mobile--disabled.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0.swiper-unique-0.swiper-initialized.swiper-horizontal.swiper-backface-hidden",
            "#page-9a046e73fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9) > div > div > div > div.promocontainerv2.cmp-carousel-scrollbar.cmp-carousel-scrollbar--no-padding.cmp-carousel-scrollbar__download.swiper.no-padding-left-right.swiper__mobile--disabled.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1.swiper-unique-1.swiper-initialized.swiper-horizontal.swiper-backface-hidden"
          ],
          "https://www.deloitte.com/us/en/careers/student-careers.html": [
            "#our-campus-hiring-areas > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/industries/banking-capital-markets/about.html": [
            "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__secondary--light-gray-1.pt-10.pt-mob-5.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles.cmp-mosaic-grid--weighted-tile-2 > div:nth-child(2)",
            "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__secondary--light-gray-1.pt-10.pt-mob-5.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles.cmp-mosaic-grid--weighted-tile-2 > div:nth-child(3)",
            "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__secondary--light-gray-1.pt-10.pt-mob-5.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles.cmp-mosaic-grid--weighted-tile-2 > div:nth-child(4)"
          ],
          "https://www.deloitte.com/us/en/industries/consumer-products/about.html": [
            "#capabilities > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#subsectors > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/industries/consumer/about.html": [
            "#capabilities > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#insights > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/industries/energy/about.html": [
            "#page-18082646a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(7) > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/industries/financial-services/about.html": [
            "#page-82050058ba > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__surface--black.content-width-1400--with-padding--child.mt-10.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/industries/insurance/about.html": [
            "#serve > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-39546b3e48 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__secondary--light-gray-1.pt-10.pt-mob-5.pb-10.pb-mob-5.cmp-mosaic-grid--no-padding-left-right.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/industries/investment-management/about.html": [
            "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__secondary--light-gray-1.pt-10.pt-mob-5.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/industries/investment-management/about/private-equity.html": [
            "#delivering-value > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/industries/real-estate/about.html": [
            "body > div:nth-of-type(1) > div > div:nth-of-type(1) > div > div:nth-of-type(2) > div:nth-of-type(2) > div:nth-of-type(9) > div > div:nth-of-type(1) > div > div:nth-of-type(2) > div > div > div:nth-of-type(2)",
            "body > div:nth-of-type(1) > div > div:nth-of-type(1) > div > div:nth-of-type(2) > div:nth-of-type(2) > div:nth-of-type(9) > div > div:nth-of-type(3) > div > div:nth-of-type(2) > div > div > div:nth-of-type(2)"
          ],
          "https://www.deloitte.com/us/en/industries/retail/about.html": [
            "#capabilities > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#subsectors > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/industries/technology/about.html": [
            "#our-thinking > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#sectors > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about.html": [
            "#our-thinking > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/interactive-gaming.html": [
            "#thinking > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#sectors > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/media-entertainment.html": [
            "#our-thinking > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#sectors > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/semiconductor-industry.html": [
            "#our-thinking > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/sports-industry.html": [
            "#thinking > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#sectors > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/telecom-industry.html": [
            "#ourthinking > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#sectors > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/industries/transportation/about.html": [
            "#capabilities > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/ai-and-cybersecurity-solutions.html": [
            "#b > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cyber-defense-resilience.html": [
            "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#thinking > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cyber-strategy-transformation.html": [
            "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cyber.html": [
            "#page-6617c79a32 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__tertiary--cool-gray-11.pt-10.pt-mob-5.pb-10.pb-mob-5.theme__surface--black.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-managed-services.html": [
            "#page-021a49975f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__tertiary--cool-gray-11.pt-10.pt-mob-5.pb-10.pb-mob-5.theme__surface--black.theme__primary--light.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-021a49975f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__secondary--light-gray-1.pt-10.pt-mob-5.pb-10.pb-mob-5.theme__surface--black.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-platformization.html": [
            "#page-fb7392b7e1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__tertiary--cool-gray-11.pt-10.pt-mob-5.pb-10.pb-mob-5.theme__surface--black.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-fb7392b7e1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__secondary--light-gray-1.pt-10.pt-mob-5.pb-10.pb-mob-5.theme__surface--black.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/digital-trust-and-privacy.html": [
            "#capabilities > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-ce76e36511 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__primary--light.content-width-1400--with-padding--child.theme__surface--black.mt-10.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/engineering.html": [
            "#explore-services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-eae41d8ece > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__primary--light.cmp-mosaic-grid--no-gap.cmp-mosaic-grid--no-rounded-corner.mt-0.mt-mob-0.content-width-1400--with-padding--child.cmp-mosaic-grid--rectangle-tile.aem-GridColumn.aem-GridColumn--default--12.is-full-width"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/enterprise-security.html": [
            "#solutions > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/enterprise-technology-performance.html": [
            "#performance > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/hr-strategy-technology.html": [
            "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/human-capital.html": [
            "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/insights-innovation-operate.html": [
            "#page-07a9a490c5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__surface--accessible-teal.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/managed-services.html": [
            "#tabs-v2-99c67571 > div.cmp-tabs__tabpanel-content.aem-Grid.aem-Grid--12",
            "#page-c8a47762d8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12 > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__primary--light.content-width-1400--with-padding--child.theme__surface--black.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#case-studies > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/organization-workforce-change.html": [
            "#exploreorg > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/strategy-business-design.html": [
            "#tabs-v2-aa23c168 > div.cmp-tabs__tabpanel-content.aem-Grid.aem-Grid--12"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/supply-chain-network-operations.html": [
            "#supply > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/business-process-solutions.html": [
            "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/direct-tax.html": [
            "#explore > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/global-employer-services.html": [
            "#ourservices > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/indirect-tax.html": [
            "#page-3f57d8f831 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/legal-business.html": [
            "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-95247addbd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__primary--light.content-width-1400--with-padding--child.mosaic-grid__gradient--active.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/blockchain-digital-assets.html": [
            "#solutions > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-983edf9b09 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div:nth-child(4) > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#alliances > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/finance.html": [
            "#help > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/infrastructure.html": [
            "#page-6e4335382a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/mergers-acquisitions-restructuring-services.html": [
            "#page-a3e5038866 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/space.html": [
            "#page-c6c9489944 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__secondary--light-gray-1.pt-10.pt-mob-5.pb-10.pb-mob-5.mt-10.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-c6c9489944 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__primary--light.content-width-1400--with-padding--child.theme__surface--black.mt-10.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/sustainability.html": [
            "#discover-more > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
            "#page-e148dc5c83 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.mt-0.mt-mob-0.pl-mob-0.pr-mob-0.theme__primary--light.content-width-1400--with-padding--child.cmp-mosaic-grid--rectangle-tile.aem-GridColumn.aem-GridColumn--default--12.is-full-width"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/trade-tariffs-supply-chain.html": [
            "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ],
          "https://www.deloitte.com/us/en/services/deloitte-private/services/deloitte-private-company-services.html": [
            "#c > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
          ]
        }
      },
      {
        "name": "cards-news",
        "instances": [
          "df-filter-page:has(.cmp-press-releases)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/about/recognition/news.html": [
            "#filterV2 > df-filter-page"
          ],
          "https://www.deloitte.com/us/en/careers/alumni.html": [
            "#list-image-v2-e9fed894 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1.cmp-list-image-v2--left-aligned > div:nth-child(1)",
            "#list-image-v2-e9fed894 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1.cmp-list-image-v2--left-aligned > div:nth-child(2)",
            "#list-image-v2-e9fed894 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1.cmp-list-image-v2--left-aligned > div:nth-child(3)",
            "#list-image-v2-e9fed894 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1.cmp-list-image-v2--left-aligned > div:nth-child(4)",
            "#list-image-v2-e9fed894 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1.cmp-list-image-v2--left-aligned > div:nth-child(5)"
          ],
          "https://www.deloitte.com/us/en/careers/internships.html": [
            "#list-image-v2-fac0b6d3 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1 > div:nth-child(1)",
            "#list-image-v2-fac0b6d3 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1 > div:nth-child(2)",
            "#list-image-v2-fac0b6d3 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1 > div:nth-child(3)",
            "#list-image-v2-fac0b6d3 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1 > div:nth-child(4)"
          ],
          "https://www.deloitte.com/us/en/our-thinking.html": [
            "#page-521a7aacf1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(7) > div > div.list-image.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.no-padding.mb-10.mb-mob-0.full-bleed"
          ]
        }
      },
      {
        "name": "embed-iframe",
        "instances": [
          "div.infogram.cmp-infogram:not(.cmp-layout-container--hide *)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/about/story/facts-and-figures.html": [
            "#page-70b54c9e32 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(4) > div > div.responsivegrid.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0 > div > div.responsivegrid.layout--rtl.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/careers/careers.html": [
            "#page-31a639e561 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(2)"
          ]
        }
      },
      {
        "name": "columns-media",
        "instances": [
          "div.cta.cmp-cta__standard-img:not(.cmp-layout-container--hide *)",
          "div.cta.cmp-cta__banner:not(.cmp-cta__bg-img):not(.cmp-cta__banner--white):not(.cmp-layout-container--hide *)",
          "div.cta.cmp-cta__single-btn.cmp-cta__mutiple-buttons:not(.cmp-layout-container--hide *)",
          "div.cta.cmp-cta__client-stories:not(.cmp-layout-container--hide *)",
          "div.container.cmp-container:not(.cmp-container--locations):has(> div > div.cmp-content-width > div.cmp-container__row):not(.cmp-layout-container--hide *)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/alliances/aws.html": [
            "#page-04bcc74b10 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1200--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-04bcc74b10 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__single-btn.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.cmp-cta__mutiple-buttons.pt-10.pt-mob-5.no-padding-left-right.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/alliances/deloitte-alliances.html": [
            "#page-a4a74bc903 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(8)"
          ],
          "https://www.deloitte.com/us/en/alliances/google.html": [
            "#page-f821a1725c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1200--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-f821a1725c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(15)",
            "#page-f821a1725c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(16)"
          ],
          "https://www.deloitte.com/us/en/alliances/oracle.html": [
            "#page-706389f741 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1200--with-padding.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/alliances/salesforce.html": [
            "#page-a44f9b0da0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__left-text__right-video-image.content-width-1400--with-padding--child.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12",
            "#page-a44f9b0da0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1200--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(1)",
            "#page-a44f9b0da0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1200--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(3)",
            "#page-a44f9b0da0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0"
          ],
          "https://www.deloitte.com/us/en/alliances/servicenow.html": [
            "#page-03caf7e6e4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.content-width-1200--with-padding.cmp-layout-container--show--with-padding.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/alliances/workday.html": [
            "#page-de98a92a35 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__left-text__right-video-image.content-width-1400--with-padding--child.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/careers/career-pathways.html": [
            "#page-3ed2676004 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__left-text__right-video-image.content-width-1400--with-padding--child.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/careers/careers.html": [
            "#page-31a639e561 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__left-text__right-video-image.content-width-1400--with-padding--child.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12",
            "#page-31a639e561 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(10) > div > div.cta.cta-v4.cmp-cta.no-padding.cmp-cta__bg-img.cmp-cta__bg-img--hero.small.mt-10.mt-mob-5.mb-10.mb-mob-5.cmp-cta__banner.aem-GridColumn.aem-GridColumn--default--12",
            "#page-31a639e561 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(10) > div > div.cta.cta-v4.cmp-cta.cmp-cta__banner.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.no-padding-left-right.content-width-1400--with-padding--child.mt-10.mt-mob-5.mb-10.mb-mob-5.cmp-cta__banner--light-blue-1.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/careers/executive-jobs.html": [
            "#page-f44b7c12b1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/careers/experienced-professionals.html": [
            "#page-9a046e73fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__left-text__right-video-image.content-width-1400--with-padding--child.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12",
            "#page-9a046e73fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(10)"
          ],
          "https://www.deloitte.com/us/en/careers/internships.html": [
            "#page-92006b9b2c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.pt-10.pb-10.pt-mob-5.pb-mob-5.dcom-theme1-1.aem-GridColumn.aem-GridColumn--default--12",
            "#page-92006b9b2c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-810--with-padding.display-flex.pt-10.pt-mob-5.responsiveGrid-directChild--fullWidth.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__banner.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.cmp-cta--stack-btn-down.mb-8.mb-mob-4.pt-0.pt-mob-0.aem-GridColumn.aem-GridColumn--default--12.aos-init.aos-animate",
            "#page-92006b9b2c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-810--with-padding.display-flex.pt-10.pt-mob-5.responsiveGrid-directChild--fullWidth.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.medium.cmp-cta__banner.cmp-cta--stack-btn-down.cta-v4.cmp-cta.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.mb-8.mb-mob-4.aem-GridColumn.aem-GridColumn--default--12.aos-init.aos-animate"
          ],
          "https://www.deloitte.com/us/en/careers/life-at-deloitte.html": [
            "#page-fe80c56114 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.pt-10.pb-10.pt-mob-5.pb-mob-5.dcom-theme1-1.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/careers/student-careers.html": [
            "#page-234a95cac6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9) > div > div.cta.medium.cmp-cta__banner.cmp-cta--stack-btn-down.cta-v4.cmp-cta.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.cmp-cta__banner--bg-teal1.mb-8.mb-mob-4.aem-GridColumn.aem-GridColumn--default--12",
            "#page-234a95cac6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9) > div > div.cta.cmp-cta__banner--light-gray-2.cta-v4.cmp-cta.cmp-cta__banner.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.cmp-cta--stack-btn-down.mb-8.mb-mob-4.aem-GridColumn.aem-GridColumn--default--12",
            "#page-234a95cac6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-810--with-padding.display-flex.pt-10.pt-mob-5.responsiveGrid-directChild--fullWidth.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cmp-cta__banner--bg-teal1.cta-v4.cmp-cta.cmp-cta__banner.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.cmp-cta--stack-btn-down.mb-8.mb-mob-4.aem-GridColumn.aem-GridColumn--default--12.aos-init.aos-animate"
          ],
          "https://www.deloitte.com/us/en/industries/automotive/about.html": [
            "#page-127b7f7c5e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-127b7f7c5e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/industries/banking-capital-markets/about.html": [
            "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
          ],
          "https://www.deloitte.com/us/en/industries/consumer-products/about.html": [
            "#page-51fa3058a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-51fa3058a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
          ],
          "https://www.deloitte.com/us/en/industries/consumer/about.html": [
            "#page-d5220683fb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/industries/energy-chemicals/about.html": [
            "#page-4c7c791fff > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-4c7c791fff > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
          ],
          "https://www.deloitte.com/us/en/industries/energy/about.html": [
            "#page-18082646a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-18082646a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
          ],
          "https://www.deloitte.com/us/en/industries/financial-services/about.html": [
            "#page-82050058ba > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/industries/government-public/about.html": [
            "#page-257fee659e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-257fee659e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__standard-img.cmp-cta__standard-img--large.cmp-cta__standard-img--large--left-50.cmp-cta__standard-img--large--left.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.mt-10.mb-10.mb-mob-0.dcom-theme1-1.rounded-corners-1.pt-5.pb-5.pl-15.pr-15.pl-tab-5.pr-tab-5.pt-tab-10.pb-tab-5.pl-mob-2.pr-mob-2.pt-mob-5.pb-mob-3.mb-0.aem-GridColumn.aem-GridColumn--default--12",
            "#page-257fee659e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(2)"
          ],
          "https://www.deloitte.com/us/en/industries/health-care/about.html": [
            "#page-90d34d02cf > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-90d34d02cf > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/industries/industrial-construction/about.html": [
            "#page-f988d9757c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-f988d9757c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0",
            "#page-f988d9757c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/industries/industry-advantage-business-transformation.html": [
            "#page-54e20f1e33 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-54e20f1e33 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(1)",
            "#page-54e20f1e33 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(2)"
          ],
          "https://www.deloitte.com/us/en/industries/insurance/about.html": [
            "#page-39546b3e48 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-39546b3e48 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
          ],
          "https://www.deloitte.com/us/en/industries/investment-management/about.html": [
            "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
          ],
          "https://www.deloitte.com/us/en/industries/investment-management/about/private-equity.html": [
            "#page-89716d474a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
            "#page-89716d474a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(15)"
          ],
          "https://www.deloitte.com/us/en/industries/life-sciences-health-care/about.html": [
            "#page-b89ae3c1ef > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-b89ae3c1ef > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__standard-img.cmp-cta__standard-img--80--tablet.cmp-cta__standard-img--align-center.cmp-cta__standard-img--large.cmp-cta__standard-img--large--left-50.cmp-cta__standard-img--large--left.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.mb-10.mb-mob-5.dcom-theme2-1.rounded-corners-1.pt-5.pb-5.pl-15.pr-15.pl-tab-5.pr-tab-5.pt-tab-10.pb-tab-5.pl-mob-2.pr-mob-2.pt-mob-5.pb-mob-3.aem-GridColumn.aem-GridColumn--default--12",
            "#page-b89ae3c1ef > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__standard-img.cmp-cta__standard-img--large.cmp-cta__standard-img--large--left-50.cmp-cta__standard-img--large--left.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.mt-10.mb-10.mb-mob-0.dcom-theme1-1.rounded-corners-1.pt-5.pb-5.pl-15.pr-15.pl-tab-5.pr-tab-5.pt-tab-10.pb-tab-5.pl-mob-2.pr-mob-2.pt-mob-5.pb-mob-3.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/industries/life-sciences/about.html": [
            "#page-ab7794ecd8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-ab7794ecd8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__standard-img.cmp-cta__standard-img--80--tablet.cmp-cta__standard-img--align-center.cmp-cta__standard-img--large.cmp-cta__standard-img--large--left-50.cmp-cta__standard-img--large--left.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.mb-10.mb-mob-5.dcom-theme2-1.rounded-corners-1.pt-5.pb-5.pl-15.pr-15.pl-tab-5.pr-tab-5.pt-tab-10.pb-tab-5.pl-mob-2.pr-mob-2.pt-mob-5.pb-mob-3.aem-GridColumn.aem-GridColumn--default--12",
            "#page-ab7794ecd8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__standard-img.cmp-cta__standard-img--large.cmp-cta__standard-img--large--left-50.cmp-cta__standard-img--large--left.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.mt-10.mb-10.mb-mob-0.dcom-theme1-1.rounded-corners-1.pt-5.pb-5.pl-15.pr-15.pl-tab-5.pr-tab-5.pt-tab-10.pb-tab-5.pl-mob-2.pr-mob-2.pt-mob-5.pb-mob-3.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/industries/mining-metals/about.html": [
            "#page-12c8ebbf06 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/industries/power-utilities-renewables/about.html": [
            "#page-f008969e01 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-f008969e01 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/industries/real-estate/about.html": [
            "#page-a4bff54f18 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-a4bff54f18 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
          ],
          "https://www.deloitte.com/us/en/industries/retail/about.html": [
            "#page-d2a805a40b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-d2a805a40b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
          ],
          "https://www.deloitte.com/us/en/industries/technology/about.html": [
            "#page-2cf7275e61 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#\\31 9c6dc01 > div.cmp-dual-slider-v2__slide.swiper-initialized.swiper-horizontal.swiper-backface-hidden",
            "#page-2cf7275e61 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.mt-10.mt-mob-5.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0",
            "#page-2cf7275e61 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about.html": [
            "#page-86e61e6144 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-86e61e6144 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.mt-10.mt-mob-5.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0",
            "#page-86e61e6144 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/interactive-gaming.html": [
            "#page-d1aea7ab94 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-d1aea7ab94 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.mt-10.mt-mob-5.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/media-entertainment.html": [
            "#page-57aeb715ae > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-57aeb715ae > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.mt-10.mt-mob-5.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/semiconductor-industry.html": [
            "#page-963279bc71 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-963279bc71 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0",
            "#page-963279bc71 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.cmp-layout-container--show.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/sports-industry.html": [
            "#page-565a6d6749 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-565a6d6749 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.mt-10.mt-mob-5.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0",
            "#page-565a6d6749 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/telecom-industry.html": [
            "#page-6d57462730 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-6d57462730 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.mt-10.mt-mob-5.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0"
          ],
          "https://www.deloitte.com/us/en/industries/transportation/about.html": [
            "#page-a8abd2a205 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/issues/generative-ai.html": [
            "#page-6f58f044b5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(5)",
            "#page-6f58f044b5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme5-11.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/our-thinking.html": [
            "#page-521a7aacf1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(5)"
          ],
          "https://www.deloitte.com/us/en/products/converge.html": [
            "#page-095caa528b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(7) > div > div.cta.cta-v4.cmp-cta.cmp-cta__client-stories.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.no-padding-1024-768.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/services/audit-assurance/services/accounting-reporting-assurance.html": [
            "#page-afe797ece0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
            "#page-afe797ece0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21)"
          ],
          "https://www.deloitte.com/us/en/services/audit-assurance/services/assurance.html": [
            "#page-488248d2d1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
            "#page-488248d2d1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(15)",
            "#page-488248d2d1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mb-mob-5.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__standard-img.cmp-cta__standard-img--align-center.cmp-cta__standard-img--large.cmp-cta__standard-img--large--left-50.cmp-cta__standard-img--large--left.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.mt-10.mb-10.mb-mob-5.dcom-theme1-1.rounded-corners-1.mt-0.mt-mob-0.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0",
            "#page-488248d2d1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mb-mob-5.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__standard-img.cmp-cta__standard-img--80--tablet.cmp-cta__standard-img--align-center.cmp-cta__standard-img--large.cmp-cta__standard-img--large--left-50.cmp-cta__standard-img--large--left.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.mt-10.mb-10.mb-mob-5.dcom-theme2-1.rounded-corners-1.pt-5.pb-5.pl-15.pr-15.pl-tab-5.pr-tab-5.pt-tab-10.pb-tab-5.pl-mob-2.pr-mob-2.pt-mob-5.pb-mob-3.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/services/audit-assurance/services/internal-audit.html": [
            "#page-d70958433f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
            "#page-d70958433f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(15)",
            "#page-d70958433f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21)"
          ],
          "https://www.deloitte.com/us/en/services/audit-assurance/services/specialized-assurance.html": [
            "#page-f2eddcd73b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
            "#page-f2eddcd73b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21)"
          ],
          "https://www.deloitte.com/us/en/services/audit/services/audit.html": [
            "#page-0221753251 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
            "#page-0221753251 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/ai-and-cybersecurity-solutions.html": [
            "#page-1e46a03362 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/artificial-intelligence-and-data.html": [
            "#page-d01c47eb62 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cloud-services.html": [
            "#page-3c1e436469 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cyber-defense-resilience.html": [
            "#page-3093541b6d > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cyber-strategy-transformation.html": [
            "#page-20c4d47c8d > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
            "#page-20c4d47c8d > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mb-mob-5.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cyber.html": [
            "#page-6617c79a32 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
            "#page-6617c79a32 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mb-mob-5.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__standard-img.cmp-cta__standard-img--80--tablet.cmp-cta__standard-img--align-center.cmp-cta__standard-img--large.cmp-cta__standard-img--large--left-50.cmp-cta__standard-img--large--left.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.mt-10.mb-10.mb-mob-5.dcom-theme2-1.rounded-corners-1.pt-5.pb-5.pl-15.pr-15.pl-tab-5.pr-tab-5.pt-tab-10.pb-tab-5.pl-mob-2.pr-mob-2.pt-mob-5.pb-mob-3.aem-GridColumn.aem-GridColumn--default--12",
            "#page-6617c79a32 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mb-mob-5.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__standard-img.cmp-cta__standard-img--align-center.cmp-cta__standard-img--large.cmp-cta__standard-img--large--left-50.cmp-cta__standard-img--large--left.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.mt-10.mb-10.mb-mob-5.dcom-theme1-1.rounded-corners-1.aem-GridColumn.aem-GridColumn--default--12",
            "#page-6617c79a32 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-managed-services.html": [
            "#page-021a49975f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-platformization.html": [
            "#page-fb7392b7e1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/digital-trust-and-privacy.html": [
            "#page-ce76e36511 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/emerging-erp-solutions.html": [
            "#page-904ed4afc5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/engineering-ai-data.html": [
            "#page-f171732ac7 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/engineering.html": [
            "#page-eae41d8ece > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/enterprise-security.html": [
            "#page-bf543c1705 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/enterprise-technology-performance.html": [
            "#page-e9cf988d79 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/forensic-discovery-financial-crime.html": [
            "#page-cf2169b0d6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/hr-strategy-technology.html": [
            "#page-90778cd9ed > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/human-capital.html": [
            "#page-fdbf471b68 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/infrastructure-real-estate.html": [
            "#page-7d1bde8e7a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/insights-innovation-operate.html": [
            "#page-07a9a490c5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/managed-services.html": [
            "#page-c8a47762d8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/operations-industry-domain-solutions.html": [
            "#page-9df1b77e97 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/organization-workforce-change.html": [
            "#page-be60999a0b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/regulatory-financial-risk.html": [
            "#page-0fa055ecf5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/restructuring-turnaround-cost-transformation.html": [
            "#page-282ba50947 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/risk-regulatory-forensic.html": [
            "#page-b1f167d017 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
            "#page-b1f167d017 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(16) > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.content-width-1400--with-padding.mb-8.mb-mob-4.cmp-dual-slider__video--no-padding.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0",
            "#page-b1f167d017 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(16) > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.content-width-1400--with-padding.mb-8.mb-mob-4.cmp-dual-slider__video--no-padding.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-1"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/sap.html": [
            "#page-ace42f859e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/strategy-business-design.html": [
            "#page-9213fe2682 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/strategy-transactions.html": [
            "#page-7001c8325d > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/supply-chain-network-operations.html": [
            "#page-312519aaf9 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/sustainability.html": [
            "#page-ccd12de210 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/valuation-modeling.html": [
            "#page-0fcf732bc2 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
            "#page-0fcf732bc2 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.mt-8.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/business-process-solutions.html": [
            "#page-0001564d4c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/business-tax.html": [
            "#page-695322669f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/direct-tax.html": [
            "#page-a0a4e73fe8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
            "#page-a0a4e73fe8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21)"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/ges-mobility.html": [
            "#page-f4ec0206a4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/ges-reward.html": [
            "#page-d8d0bb67d3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/global-employer-services.html": [
            "#page-fa7aaa3a34 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
            "#page-fa7aaa3a34 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mb-mob-5.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/indirect-tax.html": [
            "#page-3f57d8f831 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
            "#page-3f57d8f831 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21)"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/international-tax.html": [
            "#page-2a343a738a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/legal-business.html": [
            "#page-95247addbd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/legal-entity-management-services.html": [
            "#page-baa62d97e6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
            "#page-baa62d97e6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21)"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/m-and-a-tax-services.html": [
            "#page-5de249afac > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/multistate-tax.html": [
            "#page-c9f33fe981 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
            "#page-c9f33fe981 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.mt-8.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/national-federal-tax-services.html": [
            "#page-46344ae7b0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/technology-consulting.html": [
            "#page-1e4b52d41d > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
            "#page-1e4b52d41d > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mb-mob-5.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/transfer-pricing.html": [
            "#page-4c2a6ff602 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/unlocking-value-contract-lifecycle-management.html": [
            "#page-7fc65388fa > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
            "#page-7fc65388fa > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21)"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/washington-national-tax.html": [
            "#page-9beabd1510 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/blockchain-digital-assets.html": [
            "#page-983edf9b09 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/finance.html": [
            "#page-75cf99949c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
            "#page-75cf99949c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(15)"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/infrastructure.html": [
            "#page-6e4335382a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/mergers-acquisitions-restructuring-services.html": [
            "#page-a3e5038866 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
            "#page-a3e5038866 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(15)",
            "#page-a3e5038866 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21) > div > div:nth-child(1)",
            "#page-a3e5038866 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21) > div > div:nth-child(2)"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/private-equity-services.html": [
            "#page-5210318032 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/sustainable-infrastructure-m-and-a-strategy.html": [
            "#page-a28d4bbc53 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/space.html": [
            "#page-c6c9489944 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/sustainability.html": [
            "#page-e148dc5c83 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
            "#page-e148dc5c83 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mt-10.mb-10.mt-mob-7.mb-mob-10.mb-tab-10.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/trade-tariffs-supply-chain.html": [
            "#page-7f561c85f8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/what-we-do/case-studies-collection.html": [
            "#page-64a5182acc > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(3)"
          ],
          "https://www.deloitte.com/us/en/about.html": [
            "#page-73174c65eb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(10) > div > div.container.responsivegrid.cmp-container.display-flex.cmp-container__sectional-wrapper.aem-GridColumn.aem-GridColumn--default--12",
            "#page-73174c65eb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme5-11.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/alliances.html": [
            "#page-3634315a09 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.content-width-1400--with-padding.mt-10.mt-mob-5.mb-10.mb-mob-5.cmp-container-full-width-column.aem-GridColumn.aem-GridColumn--default--12",
            "#page-3634315a09 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12"
          ]
        }
      },
      {
        "name": "video-feature",
        "instances": [
          "div.video.cmp-video.cmp-video__modern:not(:has(.cmp-video__playlist)):not(.cmp-layout-container--hide *)",
          "div.cmp-video__container-video.dynamic-media-player:not(:has(.playlist-wrapper))"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/alliances/aws.html": [
            "#video > div.cmp-video__container-video.dynamic-media-player.cmp-video-16-9.no-padding.aem-GridColumn.aem-GridColumn--default--9.aem-GridColumn--tablet--12.aem-GridColumn--phone--12"
          ],
          "https://www.deloitte.com/us/en/alliances/google.html": [
            "#video-d9f59415 > div > div.cmp-video__container-video.dynamic-media-player.cmp-video-16-9.no-padding.aem-GridColumn.aem-GridColumn--default--9.aem-GridColumn--tablet--12.aem-GridColumn--phone--12 > div > div > div > div > div.video-container"
          ],
          "https://www.deloitte.com/us/en/alliances/oracle.html": [
            "#page-706389f741 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme3-5.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/alliances/salesforce.html": [
            "#page-a44f9b0da0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme3-5.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/alliances/workday.html": [
            "#video > div.cmp-video__container-video.dynamic-media-player.cmp-video-16-9.no-padding.aem-GridColumn.aem-GridColumn--default--9.aem-GridColumn--tablet--12.aem-GridColumn--phone--12 > div > div > div > div > div.video-container"
          ],
          "https://www.deloitte.com/us/en/careers/student-careers.html": [
            "#videos > div > div > div > div > div > div.video-container"
          ],
          "https://www.deloitte.com/us/en/industries/energy-chemicals/about.html": [
            "#page-4c7c791fff > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.pt-10.pt-mob-5.content-width-1400--with-padding--child.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/industries/power-utilities-renewables/about.html": [
            "#page-f008969e01 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.pt-10.pt-mob-5.content-width-1400--with-padding--child.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/products/mobility-advantage.html": [
            "#page-cada23f5c4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.mt-10.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.video.cmp-video.cmp-video__modern.cmp-video__16-9.no-padding-left-right.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/services/audit-assurance/services/internal-audit.html": [
            "#page-d70958433f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mt-8.mt-mob-7.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.video.cmp-video.cmp-video__modern.cmp-video__16-9.no-padding-left-right.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12"
          ]
        }
      },
      {
        "name": "cards-contact",
        "instances": [
          "div.promocontainerv2.cmp-carousel-scrollbar__profile-promo:has(.swiper-slide):not(.cmp-layout-container--hide *)",
          "div.profilepromo.cmp-profile-promo:not(.cmp-layout-container--hide *)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/alliances/aws.html": [
            "#page-04bcc74b10 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-carousel-scrollbar.cmp-carousel-scrollbar__profile-promo.cmp-carousel-scrollbar__profile-promo--sme.swiper.no-padding-left-right.cmp-carousel-scrollbar__profile-promo--alliance-leader-margin-0.content-width-1400--with-padding.cmp-carousel-scrollbar--no-padding.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1.swiper-unique-1.swiper-initialized.swiper-horizontal.swiper-backface-hidden"
          ],
          "https://www.deloitte.com/us/en/alliances/deloitte-alliances.html": [
            "#page-a4a74bc903 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.pt-10.pt-mob-5.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
          ],
          "https://www.deloitte.com/us/en/alliances/google.html": [
            "#page-f821a1725c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(8)",
            "#page-f821a1725c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(10)"
          ],
          "https://www.deloitte.com/us/en/alliances/oracle.html": [
            "#swiper-wrapper-e00b27be60781e9b"
          ],
          "https://www.deloitte.com/us/en/alliances/salesforce.html": [
            "#page-a44f9b0da0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div"
          ],
          "https://www.deloitte.com/us/en/alliances/servicenow.html": [
            "#swiper-wrapper-4b810e104686a859e3"
          ],
          "https://www.deloitte.com/us/en/alliances/workday.html": [
            "#swiper-wrapper-1021072ca1fd365254"
          ],
          "https://www.deloitte.com/us/en/industries/automotive/about.html": [
            "#page-127b7f7c5e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
          ],
          "https://www.deloitte.com/us/en/industries/banking-capital-markets/about.html": [
            "#swiper-wrapper-104ee4e565910f59ec"
          ],
          "https://www.deloitte.com/us/en/industries/consumer-products/about.html": [
            "#page-51fa3058a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
          ],
          "https://www.deloitte.com/us/en/industries/consumer/about.html": [
            "#page-d5220683fb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
          ],
          "https://www.deloitte.com/us/en/industries/energy-chemicals/about.html": [
            "#swiper-wrapper-7eab7df8ca239a92"
          ],
          "https://www.deloitte.com/us/en/industries/energy/about.html": [
            "#page-18082646a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
          ],
          "https://www.deloitte.com/us/en/industries/financial-services/about.html": [
            "#page-82050058ba > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
          ],
          "https://www.deloitte.com/us/en/industries/government-public/about.html": [
            "#swiper-wrapper-dbd7e32595288c15"
          ],
          "https://www.deloitte.com/us/en/industries/health-care/about.html": [
            "#page-90d34d02cf > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
          ],
          "https://www.deloitte.com/us/en/industries/industrial-construction/about.html": [
            "#swiper-wrapper-df6f74a71465f5b4"
          ],
          "https://www.deloitte.com/us/en/industries/industry-advantage-business-transformation.html": [
            "#swiper-wrapper-b7b14be9ba3dc635"
          ],
          "https://www.deloitte.com/us/en/industries/investment-management/about.html": [
            "#swiper-wrapper-92e426e5574acd67"
          ],
          "https://www.deloitte.com/us/en/industries/investment-management/about/private-equity.html": [
            "#page-89716d474a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(23) > div > div"
          ],
          "https://www.deloitte.com/us/en/industries/life-sciences-health-care/about.html": [
            "#swiper-wrapper-1f54e1106a10525fe6"
          ],
          "https://www.deloitte.com/us/en/industries/life-sciences/about.html": [
            "#swiper-wrapper-d2c67d10d9f193809"
          ],
          "https://www.deloitte.com/us/en/industries/mining-metals/about.html": [
            "#swiper-wrapper-696c6c034e3c3c33"
          ],
          "https://www.deloitte.com/us/en/industries/power-utilities-renewables/about.html": [
            "#swiper-wrapper-f38d25143f2aa2bb"
          ],
          "https://www.deloitte.com/us/en/industries/real-estate/about.html": [
            "#swiper-wrapper-26c901b104ae1ef7e"
          ],
          "https://www.deloitte.com/us/en/industries/retail/about.html": [
            "#swiper-wrapper-2c9d41ef8a454732"
          ],
          "https://www.deloitte.com/us/en/industries/technology/about.html": [
            "#swiper-wrapper-107366890b0e63fb5"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about.html": [
            "#page-86e61e6144 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/interactive-gaming.html": [
            "#swiper-wrapper-b3a79fcef68c059a"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/media-entertainment.html": [
            "#swiper-wrapper-d312db61025fc694d"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/semiconductor-industry.html": [
            "#swiper-wrapper-7fbf994b384fb96a"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/sports-industry.html": [
            "#swiper-wrapper-a8833aa8e3d25bb0"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/telecom-industry.html": [
            "#swiper-wrapper-5e01023e278d12979"
          ],
          "https://www.deloitte.com/us/en/industries/transportation/about.html": [
            "#page-a8abd2a205 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
          ],
          "https://www.deloitte.com/us/en/issues/generative-ai.html": [
            "#swiper-wrapper-fd434b44c8ec3643"
          ],
          "https://www.deloitte.com/us/en/products/mobility-advantage.html": [
            "#page-cada23f5c4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(19)"
          ],
          "https://www.deloitte.com/us/en/services/audit-assurance/articles/transparency-report.html": [
            "#page-35864f4e13 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--tablet--12.aem-Grid--default--12.aem-Grid--phone--12 > div.responsivegrid.content-width-1400--with-padding.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/services/audit-assurance/services/accounting-reporting-assurance.html": [
            "#swiper-wrapper-1de752c5f7efa19b"
          ],
          "https://www.deloitte.com/us/en/services/audit-assurance/services/assurance.html": [
            "#page-488248d2d1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(23) > div > div"
          ],
          "https://www.deloitte.com/us/en/services/audit-assurance/services/specialized-assurance.html": [
            "#page-f2eddcd73b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(23) > div > div"
          ],
          "https://www.deloitte.com/us/en/services/audit/services/audit.html": [
            "#swiper-wrapper-172af0281078b306a"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/ai-and-cybersecurity-solutions.html": [
            "#swiper-wrapper-4ab95a336da07933"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/artificial-intelligence-and-data.html": [
            "#swiper-wrapper-96101f4955b2e42ed"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cloud-services.html": [
            "#swiper-wrapper-25552444e842efa5"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cyber-defense-resilience.html": [
            "#swiper-wrapper-63282b5a99d37105"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cyber-strategy-transformation.html": [
            "#swiper-wrapper-8cf8e107f8cc2f749"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cyber.html": [
            "#page-6617c79a32 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(23) > div > div"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-managed-services.html": [
            "#swiper-wrapper-7d830f132112a56f"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-platformization.html": [
            "#swiper-wrapper-72895c821b0f5b2f"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/digital-trust-and-privacy.html": [
            "#swiper-wrapper-c5154106605adc1aa"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/engineering-ai-data.html": [
            "#swiper-wrapper-243f23de2c6180af"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/engineering.html": [
            "#swiper-wrapper-73c6e124230dfd38"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/enterprise-security.html": [
            "#swiper-wrapper-fa58deaa17ea7429"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/forensic-discovery-financial-crime.html": [
            "#swiper-wrapper-24fccf16f104ebb8"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/hr-strategy-technology.html": [
            "#swiper-wrapper-601d155681f5bfbb"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/human-capital.html": [
            "#swiper-wrapper-35a62d9b99355e8a"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/infrastructure-real-estate.html": [
            "#swiper-wrapper-be834a1f55cb5fc6"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/insights-innovation-operate.html": [
            "#swiper-wrapper-eaa69485c8243445"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/mergers-acquisitions.html": [
            "#swiper-wrapper-16a3ba9aeac101b36"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/operations-industry-domain-solutions.html": [
            "#swiper-wrapper-8ca2f583e89f10a4d"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/organization-workforce-change.html": [
            "#swiper-wrapper-0addae17b992816b"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/regulatory-financial-risk.html": [
            "#swiper-wrapper-3c9657c3b4840f43"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/restructuring-turnaround-cost-transformation.html": [
            "#swiper-wrapper-2e51efa9b4957681"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/risk-regulatory-forensic.html": [
            "#page-b1f167d017 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(23) > div > div"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/sap.html": [
            "#swiper-wrapper-b6caef107d7ac52f5"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/strategy-business-design.html": [
            "#swiper-wrapper-43f9bfc10d4ea50e7"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/strategy-transactions.html": [
            "#swiper-wrapper-55115ce131a5d3fc"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/supply-chain-network-operations.html": [
            "#swiper-wrapper-7f6d1d266d55b2a5"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/sustainability.html": [
            "#page-ccd12de210 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(23)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/valuation-modeling.html": [
            "#swiper-wrapper-64d92d5f3e9d62a5"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/business-process-solutions.html": [
            "#swiper-wrapper-0360c043abb51758"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/business-tax.html": [
            "#swiper-wrapper-37a98fd7d6107effc"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/direct-tax.html": [
            "#swiper-wrapper-99de94b4d6c3a3c1"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/ges-mobility.html": [
            "#swiper-wrapper-d97c7bfd3366354b"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/ges-reward.html": [
            "#swiper-wrapper-4e43e89c1fd64b77"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/global-employer-services.html": [
            "#swiper-wrapper-9a6ef9cf5767b7105"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/indirect-tax.html": [
            "#swiper-wrapper-e2a4f48cda653a56"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/international-tax.html": [
            "#swiper-wrapper-da5fa5a4949410a7"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/legal-business.html": [
            "#page-95247addbd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(23) > div > div"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/legal-entity-management-services.html": [
            "#swiper-wrapper-746515abc542cacc"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/m-and-a-tax-services.html": [
            "#swiper-wrapper-143381995bc164d10"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/national-federal-tax-services.html": [
            "#swiper-wrapper-0c95494a3cdaf2b4"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/technology-consulting.html": [
            "#swiper-wrapper-8bd2cc6a42d5ac4c"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/unlocking-value-contract-lifecycle-management.html": [
            "#swiper-wrapper-d29c02aca0e0e348"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/washington-national-tax.html": [
            "#swiper-wrapper-290e045d698d1b19"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/blockchain-digital-assets.html": [
            "#swiper-wrapper-2e271c7aa5697c31"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/finance.html": [
            "#swiper-wrapper-357ff6356f9107fd"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/infrastructure.html": [
            "#swiper-wrapper-7f18a4c2210ca7ec1"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/mergers-acquisitions-restructuring-services.html": [
            "#page-a3e5038866 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(23) > div > div"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/private-equity-services.html": [
            "#swiper-wrapper-ea514e657f80faa3"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/space.html": [
            "#page-c6c9489944 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(23) > div > div"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/sustainability.html": [
            "#swiper-wrapper-8c10ab8cb9597476c"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/trade-tariffs-supply-chain.html": [
            "#swiper-wrapper-10e191f08176282e8"
          ],
          "https://www.deloitte.com/us/en/alliances.html": [
            "#page-3634315a09 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.pt-10.pt-mob-5.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
          ],
          "https://www.deloitte.com/us/en/services/deloitte-private/services/deloitte-private-company-services.html": [
            "#page-85a5379641 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(23) > div > div"
          ]
        }
      },
      {
        "name": "accordion-expand",
        "instances": [
          "div.accordionv3.cmp-accordion-v3:not(.cmp-layout-container--hide):not(.cmp-layout-container--hide *)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/alliances/aws.html": [
            "#page-04bcc74b10 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-layout-container--show.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.cmp-accordion-v3--standard--has-circle.no-padding-left-right.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12",
            "#page-04bcc74b10 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(12)"
          ],
          "https://www.deloitte.com/us/en/careers/alumni.html": [
            "#page-330ec532e3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.accordionv3.accordion.panelcontainer.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.no-padding-left-right.mb-10.mb-mob-5.cmp-accordion-v3--standard--has-circle.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/careers/executive-jobs.html": [
            "#page-f44b7c12b1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(7) > div > div.responsivegrid.mt-6.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-accordion-v3.cmp-accordion-v3--standard.no-padding-left-right.cmp-accordion-v3--standard--has-icon.cmp-accordion-v3--standard--has-circle.mb-8.mb-mob-4.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/careers/student-careers.html": [
            "#page-234a95cac6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-810--with-padding.display-flex.pt-10.pt-mob-5.responsiveGrid-directChild--fullWidth.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.no-padding-left-right.mb-10.mb-mob-5.cmp-accordion-v3--standard--has-circle.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/industries/transportation/about.html": [
            "#page-a8abd2a205 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.dcom-theme2-13.pt-15.pt-mob-7.content-width-1400--with-padding--child.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.cmp-accordion-v3--standard--has-circle.no-padding-left-right.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-platformization.html": [
            "#page-fb7392b7e1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mt-8.mt-mob-7.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-layout-container--show.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.cmp-accordion-v3--standard--has-circle.no-padding-left-right.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/infrastructure-real-estate.html": [
            "#page-7d1bde8e7a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mt-8.mt-mob-7.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.cmp-accordion-v3--standard--has-circle.no-padding-left-right.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/managed-services.html": [
            "#case-studies > div > div.show-link.mt-4.cmp-mosaic-grid__external--link",
            "#page-c8a47762d8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mt-8.mt-mob-7.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.cmp-accordion-v3--standard--has-circle.no-padding-left-right.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12",
            "#page-c8a47762d8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.theme__secondary--light-gray-1.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-promo-container__footer.aem-Grid.aem-Grid--12"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/blockchain-digital-assets.html": [
            "#page-983edf9b09 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__primary--light.content-width-1400--with-padding--child.theme__surface--accessible-teal.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.show-link.mt-4",
            "#page-983edf9b09 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mt-8.mt-mob-7.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.cmp-accordion-v3--standard--has-circle.no-padding-left-right.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/finance.html": [
            "#page-75cf99949c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mt-8.mt-mob-7.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-layout-container--show.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.cmp-accordion-v3--standard--has-circle.no-padding-left-right.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/infrastructure.html": [
            "#page-6e4335382a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mt-8.mt-mob-7.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-layout-container--show.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.cmp-accordion-v3--standard--has-circle.no-padding-left-right.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/private-equity-services.html": [
            "#page-5210318032 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mt-8.mt-mob-7.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.cmp-accordion-v3--standard--has-circle.no-padding-left-right.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
          ]
        }
      },
      {
        "name": "cards-recognition",
        "instances": [
          "div.list-image:has(.cmp-list-image-v2):not(.cmp-layout-container--hide *)",
          "div.cmp-list-image-v2.aem-Grid:not(.list-image *):not(.cmp-layout-container--hide *)",
          "div.statistics.cmp-statistics:not(.theme__secondary--light-blue-1):not(.theme__secondary--light-teal-1):not(.theme__secondary--light-green-1):not(.cmp-layout-container--hide *)",
          "div.pull-quote.cmp-pull-quote:not(.cmp-carousel-scrollbar *):not(.cmp-layout-container--hide *)",
          "div.cmp-container.cmp-container--locations:not(.cmp-layout-container--hide *)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/alliances/aws.html": [
            "#page-04bcc74b10 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.dcom-theme2-11.pt-10.pb-10.pt-mob-5.pb-mob-5.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.list-image.cmp-list-image-v2--left-svg-with-right-content.cmp-list-image-v2--link-with-chevron--center-aligned.mb-10.mb-mob-5.content-width-1400--with-padding--child.full-bleed.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/alliances/google.html": [
            "#page-f821a1725c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.dcom-theme2-11.pt-10.pb-10.pt-mob-5.pb-mob-5.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.list-image.cmp-list-image-v2--left-svg-with-right-content.cmp-list-image-v2--link-with-chevron--center-aligned.mb-10.mb-mob-5.content-width-1400--with-padding--child.full-bleed.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/alliances/salesforce.html": [
            "#page-a44f9b0da0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.dcom-theme2-11.pt-10.pb-10.pt-mob-5.pb-mob-5.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.list-image.cmp-list-image-v2--left-svg-with-right-content.cmp-list-image-v2--link-with-chevron--center-aligned.mb-10.mb-mob-5.content-width-1400--with-padding--child.full-bleed.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/careers/alumni.html": [
            "#page-330ec532e3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.pt-10.pb-10.pt-mob-5.pb-mob-5.mb-0.mb-mob-0.aem-GridColumn.aem-GridColumn--default--12 > div > div.container.responsivegrid.cmp-container--2-col-text-mosaic.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
            "#page-330ec532e3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div:nth-child(8)"
          ],
          "https://www.deloitte.com/us/en/careers/career-pathways.html": [
            "#page-3ed2676004 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.display-flex.cmp-container__sectional-wrapper.cmp-container--locations.pt-10.pt-mob-5.pb-10.pb-mob-5.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/careers/deloitte-life/awards-and-recognition.html": [
            "#page-3c1acac9fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-700--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.mt-6.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(24)"
          ],
          "https://www.deloitte.com/us/en/careers/executive-jobs.html": [
            "#page-f44b7c12b1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(7) > div > div.responsivegrid.mt-6.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(3)",
            "#page-f44b7c12b1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(7) > div > div.responsivegrid.mt-6.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(4)"
          ],
          "https://www.deloitte.com/us/en/careers/experienced-professionals.html": [
            "#page-9a046e73fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div.promocontainerv2.cmp-carousel-scrollbar.cmp-carousel-scrollbar--no-padding.cmp-carousel-scrollbar__download.swiper.no-padding-left-right.swiper__mobile--disabled.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2.swiper-unique-2.swiper-initialized.swiper-horizontal.swiper-backface-hidden",
            "#page-9a046e73fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.display-flex.cmp-container__sectional-wrapper.cmp-container--locations.pt-10.pt-mob-5.pb-10.pb-mob-5.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/careers/life-at-deloitte.html": [
            "#page-fe80c56114 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-810--with-padding.display-flex.pt-10.pt-mob-5.responsiveGrid-directChild--fullWidth.aem-GridColumn.aem-GridColumn--default--12 > div > div.list-image.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--column.cmp-list-image-v2--row.mb-8.mb-mob-7.no-padding-left-right.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/industries/consumer-products/about.html": [
            "#page-51fa3058a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12)"
          ],
          "https://www.deloitte.com/us/en/industries/consumer/about.html": [
            "#page-d5220683fb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12)"
          ],
          "https://www.deloitte.com/us/en/industries/insurance/about.html": [
            "#swiper-wrapper-d9f2788dc3a31d76"
          ],
          "https://www.deloitte.com/us/en/industries/retail/about.html": [
            "#page-d2a805a40b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12)"
          ],
          "https://www.deloitte.com/us/en/industries/transportation/about.html": [
            "#page-a8abd2a205 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12)",
            "#about"
          ],
          "https://www.deloitte.com/us/en/services/audit-assurance/services/internal-audit.html": [
            "#swiper-wrapper-dc92e47fdf9e5116"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/ai-and-cybersecurity-solutions.html": [
            "#list-image-v2-69500415 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1.cmp-list-image-v2--left-aligned"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/artificial-intelligence-and-data.html": [
            "#list-image-v2-cc80cb1 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cloud-services.html": [
            "#list-image-v2-8a464d5e > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-managed-services.html": [
            "#page-021a49975f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mb-mob-5.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12",
            "#list-image-v2-acc90b05 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2",
            "#page-021a49975f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.no-float.cmp-layout-container--show.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0 > div > div:nth-child(2)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-platformization.html": [
            "#list-image-v2-28e00bc5 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1.cmp-list-image-v2--left-aligned"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/emerging-erp-solutions.html": [
            "#list-image-v2-4ce3f422 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/engineering-ai-data.html": [
            "#list-image-v2-31e178a8 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/engineering.html": [
            "#list-image-v2-607ca01c > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/enterprise-technology-performance.html": [
            "#swiper-wrapper-d5c1ad0383da7c75"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/hr-strategy-technology.html": [
            "#list-image-v2-79f9391c > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/insights-innovation-operate.html": [
            "#list-image-v2-fb8c5c46 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/managed-services.html": [
            "#swiper-wrapper-cd04a68d48cd57ad"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/operations-industry-domain-solutions.html": [
            "#list-image-v2-6212b68 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/organization-workforce-change.html": [
            "#list-image-v2-52a8966f > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--column-with-logo-link"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/risk-regulatory-forensic.html": [
            "#list-image-v2-ebeedc16 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2",
            "#page-b1f167d017 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(18)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/sap.html": [
            "#list-image-v2-e8abdcef > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/supply-chain-network-operations.html": [
            "#list-image-v2-196ca506 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/business-tax.html": [
            "#list-image-v2-e6a66f34 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1",
            "#list-image-v2-780ff56b > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2.cmp-list-image-v2--left-aligned"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/direct-tax.html": [
            "#list-image-v2-b15b0a22 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1",
            "#list-image-v2-1ec3e728 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2.cmp-list-image-v2--left-aligned"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/multistate-tax.html": [
            "#swiper-wrapper-c11046dee96d2c6c1"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/transfer-pricing.html": [
            "#swiper-wrapper-0b97242cabf110c6a"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/finance.html": [
            "#accolade",
            "#page-75cf99949c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme3-13.no-float.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(2)"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/infrastructure.html": [
            "#page-6e4335382a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-statistics__wrapper.cmp-statistics__cards.cmp-statistics-cards--multi-column"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/mergers-acquisitions-restructuring-services.html": [
            "#difference"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/private-equity-services.html": [
            "#difference"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/sustainable-infrastructure-m-and-a-strategy.html": [
            "#difference"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/space.html": [
            "#page-c6c9489944 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-statistics__wrapper.cmp-statistics__cards.cmp-statistics-cards--multi-column"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/sustainability.html": [
            "#page-e148dc5c83 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.no-float.cmp-layout-container--show.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/trade-tariffs-supply-chain.html": [
            "#page-7f561c85f8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.no-float.cmp-layout-container--show.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0 > div > div.list-image.cmp-list-image-v2--left-svg-with-right-content.cmp-list-image-v2--link-with-chevron--center-aligned.mb-10.mb-mob-5.content-width-1400--with-padding--child.full-bleed.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/about.html": [
            "#expanding-image-v1-6737c008 > div.cmp-expanding-img__content-section"
          ],
          "https://www.deloitte.com/us/en/services/deloitte-private/services/deloitte-private-company-services.html": [
            "#list-image-v2-22fe5d7c > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2"
          ]
        }
      },
      {
        "name": "cards-video",
        "instances": [
          "div.playlist-wrapper"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/alliances/google.html": [
            "#video-d9f59415 > div > div.cmp-video__container-video.dynamic-media-player.cmp-video-16-9.no-padding.aem-GridColumn.aem-GridColumn--default--9.aem-GridColumn--tablet--12.aem-GridColumn--phone--12 > div > div > div > div > div.playlist-wrapper"
          ],
          "https://www.deloitte.com/us/en/alliances/workday.html": [
            "#video > div.cmp-video__container-video.dynamic-media-player.cmp-video-16-9.no-padding.aem-GridColumn.aem-GridColumn--default--9.aem-GridColumn--tablet--12.aem-GridColumn--phone--12 > div > div > div > div > div.playlist-wrapper"
          ],
          "https://www.deloitte.com/us/en/careers/student-careers.html": [
            "#videos > div > div > div > div > div > div.playlist-wrapper"
          ]
        }
      },
      {
        "name": "carousel-stories",
        "instances": [
          "div.dual-animation-slider:not(.cmp-layout-container--hide *)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/alliances/google.html": [
            "#e374fb5b"
          ],
          "https://www.deloitte.com/us/en/alliances/oracle.html": [
            "#dual-animation-slider-v1-5d12f554"
          ],
          "https://www.deloitte.com/us/en/alliances/salesforce.html": [
            "#page-a44f9b0da0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0.cmp-dual-slider-1"
          ],
          "https://www.deloitte.com/us/en/alliances/servicenow.html": [
            "#a337a0f9"
          ],
          "https://www.deloitte.com/us/en/alliances/workday.html": [
            "#\\37 69f0b50"
          ],
          "https://www.deloitte.com/us/en/industries/automotive/about.html": [
            "#page-127b7f7c5e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/industries/banking-capital-markets/about.html": [
            "#dual-animation-slider-v1-2577afd4"
          ],
          "https://www.deloitte.com/us/en/industries/consumer-products/about.html": [
            "#page-51fa3058a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.dual-slider-v2.cmp-dual-slider-v2.content-width-1400--with-padding.mt-10.mt-mob-5.cmp-dual-slider-v2__video--no-padding.overflow-hidden.cmp-dual-slider-v2__with-video.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-v2-0"
          ],
          "https://www.deloitte.com/us/en/industries/consumer/about.html": [
            "#page-d5220683fb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.mt-10.mt-mob-5.overflow-hidden.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0"
          ],
          "https://www.deloitte.com/us/en/industries/energy/about.html": [
            "#page-18082646a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.mt-10.mt-mob-5.overflow-hidden.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0"
          ],
          "https://www.deloitte.com/us/en/industries/financial-services/about.html": [
            "#\\37 b0d6195"
          ],
          "https://www.deloitte.com/us/en/industries/health-care/about.html": [
            "#page-90d34d02cf > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.dual-slider-v2.cmp-dual-slider-v2.content-width-1400--with-padding.cmp-dual-slider-v2__video--no-padding.overflow-hidden.cmp-dual-slider-v2__with-video.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-v2-0",
            "#page-90d34d02cf > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.mt-10.mt-mob-5.overflow-hidden.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0"
          ],
          "https://www.deloitte.com/us/en/industries/industry-advantage-business-transformation.html": [
            "#page-54e20f1e33 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.dual-slider-v2.cmp-dual-slider-v2.content-width-1400--with-padding.cmp-dual-slider-v2__video--no-padding.overflow-hidden.cmp-dual-slider-v2__with-video.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-v2-0"
          ],
          "https://www.deloitte.com/us/en/industries/insurance/about.html": [
            "#\\37 c3cfed6"
          ],
          "https://www.deloitte.com/us/en/industries/investment-management/about.html": [
            "#dual-animation-slider-v1-d989c6ba"
          ],
          "https://www.deloitte.com/us/en/industries/real-estate/about.html": [
            "#dual-animation-slider-v1-9513a4f1"
          ],
          "https://www.deloitte.com/us/en/industries/retail/about.html": [
            "#page-d2a805a40b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.mt-10.mt-mob-5.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0"
          ],
          "https://www.deloitte.com/us/en/industries/technology/about.html": [
            "#page-2cf7275e61 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.dual-slider-v2.cmp-dual-slider-v2.content-width-1400--with-padding.mb-10.mb-mob-5.cmp-dual-slider-v2__video--no-padding.overflow-hidden.cmp-dual-slider-v2__with-video.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-v2-1"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about.html": [
            "#page-86e61e6144 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.dual-slider-v2.cmp-dual-slider-v2.content-width-1400--with-padding.mb-10.mb-mob-5.cmp-dual-slider-v2__video--no-padding.overflow-hidden.cmp-dual-slider-v2__with-video.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-v2-0"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/media-entertainment.html": [
            "#page-57aeb715ae > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.dual-slider-v2.cmp-dual-slider-v2.content-width-1400--with-padding.mb-10.mb-mob-5.cmp-dual-slider-v2__video--no-padding.overflow-hidden.cmp-dual-slider-v2__with-video.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-v2-0"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/semiconductor-industry.html": [
            "#page-963279bc71 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.dual-slider-v2.cmp-dual-slider-v2.content-width-1400--with-padding.mt-10.mt-mob-5.cmp-dual-slider-v2__video--no-padding.overflow-hidden.cmp-dual-slider-v2__with-video.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-v2-0"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/sports-industry.html": [
            "#page-565a6d6749 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.dual-slider-v2.cmp-dual-slider-v2.content-width-1400--with-padding.mt-10.mt-mob-5.cmp-dual-slider-v2__video--no-padding.overflow-hidden.cmp-dual-slider-v2__with-video.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-v2-0"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/telecom-industry.html": [
            "#page-6d57462730 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.dual-slider-v2.cmp-dual-slider-v2.content-width-1400--with-padding.mb-10.mb-mob-5.cmp-dual-slider-v2__video--no-padding.overflow-hidden.cmp-dual-slider-v2__with-video.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-v2-0"
          ],
          "https://www.deloitte.com/us/en/industries/transportation/about.html": [
            "#page-a8abd2a205 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.dual-slider-v2.cmp-dual-slider-v2.content-width-1400--with-padding.mt-10.mt-mob-5.cmp-dual-slider-v2__video--no-padding.overflow-hidden.cmp-dual-slider-v2__with-video.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-v2-0"
          ],
          "https://www.deloitte.com/us/en/issues/generative-ai.html": [
            "#dual-animation-slider-v1-aea8d3f4"
          ],
          "https://www.deloitte.com/us/en/services/audit-assurance/services/assurance.html": [
            "#dual-animation-slider-v1-acc727fc"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/ai-and-cybersecurity-solutions.html": [
            "#ba2bbb5d"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/artificial-intelligence-and-data.html": [
            "#\\37 1fdb0aa"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cloud-services.html": [
            "#\\39 3975320"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cyber-defense-resilience.html": [
            "#dual-animation-slider-v1-614ad791"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/engineering-ai-data.html": [
            "#\\32 21193ce"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/engineering.html": [
            "#cefc23f7"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/enterprise-technology-performance.html": [
            "#dual-animation-slider-v1-9fd985ab"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/human-capital.html": [
            "#dual-animation-slider-v1-41c43ea7"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/operations-industry-domain-solutions.html": [
            "#\\39 65c1d81"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/sustainability.html": [
            "#dual-animation-slider-v1-e64682dc"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/business-process-solutions.html": [
            "#dual-animation-slider-v1-711f3f91"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/global-employer-services.html": [
            "#page-fa7aaa3a34 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.mt-8.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/services/tax/services/technology-consulting.html": [
            "#dual-animation-slider-v1-dc639ba8"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/finance.html": [
            "#page-75cf99949c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.mt-8.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/trade-tariffs-supply-chain.html": [
            "#dual-animation-slider-v1-a07050c1"
          ],
          "https://www.deloitte.com/us/en/what-we-do/case-studies-collection.html": [
            "#page-64a5182acc > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.pl-mob-0.pt-10.pt-mob-5.pb-10.pb-mob-5.mb-10.mb-mob-5.overflow-hidden.dcom-theme2-11.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-interactive-container__content"
          ],
          "https://www.deloitte.com/us/en/alliances.html": [
            "#page-3634315a09 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.mb-10.mb-mob-5.content-width-1400--with-padding--child.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0"
          ]
        }
      },
      {
        "name": "hero-promo",
        "instances": [
          "div.responsivegrid:not(div.breadcrumb-language-container + div):not(div.breadcrumb-language-container + div + div) > div.aem-Grid > div.cta.cmp-cta__bg-img--hero:not(.cmp-cta--hide):not(.cmp-layout-container--hide *)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/alliances/workday.html": [
            "#page-de98a92a35 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.cta.cta-v4.cmp-cta.no-padding.cmp-cta__bg-img.cmp-cta__bg-img--hero.full-bleed.mb-10.mb-mob-5.medium.cmp-cta__bg-gradient--dark.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/careers/careers.html": [
            "#page-31a639e561 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.cta.cta-v4.cmp-cta.no-padding.cmp-cta__bg-img.cmp-cta__bg-img--hero.full-bleed.large.cmp-cta__translucent-35.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/careers/experienced-professionals.html": [
            "#page-9a046e73fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.cta.cta-v4.cmp-cta.no-padding.cmp-cta__bg-img.cmp-cta__bg-img--hero.full-bleed.large.cmp-cta__bg-gradient--dark.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/industries/financial-services/about.html": [
            "#page-82050058ba > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
          ],
          "https://www.deloitte.com/us/en/industries/industry-advantage-business-transformation.html": [
            "#page-54e20f1e33 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div:nth-child(1)"
          ],
          "https://www.deloitte.com/us/en/industries/mining-metals/about.html": [
            "#page-12c8ebbf06 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/interactive-gaming.html": [
            "#page-d1aea7ab94 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/media-entertainment.html": [
            "#page-57aeb715ae > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/semiconductor-industry.html": [
            "#page-963279bc71 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div:nth-child(1)"
          ],
          "https://www.deloitte.com/us/en/industries/tmt/about/telecom-industry.html": [
            "#page-6d57462730 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/ai-and-cybersecurity-solutions.html": [
            "#page-1e46a03362 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(22)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/hr-strategy-technology.html": [
            "#page-90778cd9ed > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(22)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/human-capital.html": [
            "#page-fdbf471b68 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(22)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/organization-workforce-change.html": [
            "#page-be60999a0b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(22)"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/infrastructure.html": [
            "#page-6e4335382a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(22)"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/private-equity-services.html": [
            "#page-5210318032 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(22)"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/trade-tariffs-supply-chain.html": [
            "#page-7f561c85f8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(22)"
          ]
        }
      },
      {
        "name": "carousel-quote",
        "instances": [
          "div.cmp-carousel-scrollbar.swiper:not(.promocontainerv2):not(.cmp-interactive-container__content *):not(.cmp-layout-container--hide *)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/careers/internships.html": [
            "#page-92006b9b2c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-810--with-padding.display-flex.pt-10.pt-mob-5.responsiveGrid-directChild--fullWidth.aem-GridColumn.aem-GridColumn--default--12 > div > div.infogram.cmp-infogram.cmp-infogram__standard--v2.no-padding.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12.cmp-infogram__no-outline"
          ],
          "https://www.deloitte.com/us/en/careers/student-careers.html": [
            "#page-234a95cac6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(10)"
          ],
          "https://www.deloitte.com/us/en/industries/industry-advantage-business-transformation.html": [
            "#page-54e20f1e33 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div"
          ],
          "https://www.deloitte.com/us/en/industries/mining-metals/about.html": [
            "#page-12c8ebbf06 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div"
          ],
          "https://www.deloitte.com/us/en/services/deloitte-private/services/deloitte-private-company-services.html": [
            "#page-85a5379641 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(18) > div > div > div > div"
          ]
        }
      },
      {
        "name": "tabs-category",
        "instances": [
          "div.cmp-tabs:has(div.cmp-tabs__tablist):not(.cmp-layout-container--hide *)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/careers/life-at-deloitte.html": [
            "#our-people > div.cmp-tabs__tablist.cmp-tabs__tablist--horizontal.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--8.aem-GridColumn--phone--12"
          ],
          "https://www.deloitte.com/us/en/offices.html": [
            "#filterBarv2"
          ],
          "https://www.deloitte.com/us/en/products/mobility-advantage.html": [
            "#page-cada23f5c4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(15)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/managed-services.html": [
            "#services > div.cmp-tabs__tablist.cmp-tabs__tablist--horizontal.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--8.aem-GridColumn--phone--12"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/strategy-business-design.html": [
            "#\\35 760d3a1 > div.cmp-tabs__tablist.cmp-tabs__tablist--horizontal.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--8.aem-GridColumn--phone--12"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/sustainable-infrastructure-m-and-a-strategy.html": [
            "#\\32 3741215 > div.cmp-tabs__tablist.cmp-tabs__tablist--horizontal.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--8.aem-GridColumn--phone--12"
          ],
          "https://www.deloitte.com/us/en/services/deloitte-private/services/deloitte-private-company-services.html": [
            "#a1953953 > div.cmp-tabs__tablist.cmp-tabs__tablist--horizontal.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--8.aem-GridColumn--phone--12"
          ]
        }
      },
      {
        "name": "table-data",
        "instances": [
          "table.cmp-table"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/dbriefs-webcasts/dbriefs-cpe-information.html": [
            "#page-5ca69fef42 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--tablet--12.aem-Grid--default--12.aem-Grid--phone--12 > div.responsivegrid.content-width-1400--with-padding.no-padding-mobile.promocontainerv2--with-mobile-spacing.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-700--with-padding.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.responsivegrid.cmp-container--2-col-text-mosaic.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--7 > div > div.responsive-table.cmp-table-black.mb-8.mb-mob-4.aem-GridColumn.aem-GridColumn--default--12 > section > table"
          ]
        }
      },
      {
        "name": "cards-event",
        "instances": [
          "div.cmp-event-details__card-wrapper",
          "df-event-details"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/dbriefs-webcasts/upcoming-webcasts.html": [
            "#filterV2 > df-filter-page > df-event-details > div > div > div"
          ],
          "https://www.deloitte.com/us/en/events.html": [
            "#filterV2 > df-filter-page > df-event-details"
          ]
        }
      },
      {
        "name": "ev-banner",
        "instances": [
          "df-filter-bar:not(df-filter-page *)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/events.html": [
            "#filterBarv2"
          ],
          "https://www.deloitte.com/us/en/offices.html": [
            "#container-v2-13221e99 > div > div:nth-child(1)"
          ],
          "https://www.deloitte.com/us/en/products/mobility-advantage.html": [
            "#page-cada23f5c4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(8)"
          ],
          "https://www.deloitte.com/us/en/what-we-do/case-studies-collection.html": [
            "#filterBarv2"
          ]
        }
      },
      {
        "name": "key-figures",
        "instances": [
          "div.statistics.cmp-statistics:is(.theme__secondary--light-blue-1, .theme__secondary--light-teal-1, .theme__secondary--light-green-1):not(.cmp-layout-container--hide *)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/industries/consumer-products/about.html": [
            "#page-51fa3058a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme4-3.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-statistics__wrapper.cmp-statistics__cards.cmp-statistics-cards--multi-column"
          ],
          "https://www.deloitte.com/us/en/industries/consumer/about.html": [
            "#page-d5220683fb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(13) > div > div > div.cmp-statistics__wrapper.cmp-statistics__cards.cmp-statistics-cards--multi-column"
          ],
          "https://www.deloitte.com/us/en/industries/industry-advantage-business-transformation.html": [
            "#page-54e20f1e33 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme4-3.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-statistics__wrapper.cmp-statistics__cards.cmp-statistics-cards--multi-column"
          ],
          "https://www.deloitte.com/us/en/industries/retail/about.html": [
            "#page-d2a805a40b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(13) > div > div > div.cmp-statistics__wrapper.cmp-statistics__cards.cmp-statistics-cards--multi-column"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/cyber.html": [
            "#promo-container--727a280a > div > div > div > div:nth-child(1)"
          ]
        }
      },
      {
        "name": "columns-text",
        "instances": [
          "div.cta.cmp-cta__banner.cmp-cta__banner--white",
          "div.card-reveal-promo"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/issues/generative-ai.html": [
            "#promo-container--9f33fe04 > div > div.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.cmp-promo-container__content-item > div > div:nth-child(2)"
          ],
          "https://www.deloitte.com/us/en/products/converge.html": [
            "#page-095caa528b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(7) > div > div:nth-child(4)"
          ],
          "https://www.deloitte.com/us/en/products/mobility-advantage.html": [
            "#page-cada23f5c4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.mt-10.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.container.responsivegrid.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/about.html": [
            "#page-73174c65eb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(4)",
            "#page-73174c65eb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(7)"
          ],
          "https://www.deloitte.com/us/en/alliances.html": [
            "#aeed58ef > div > div > div > div.cmp-cta__button-container.cmp-cta__button-container--auto-width.pl-mob-1.pr-mob-1"
          ]
        }
      },
      {
        "name": "cards-highlight",
        "instances": [
          "div.promocontainerv2.cmp-promo-container:has(> .cmp-promo-container--multiple-rows):not(.cmp-layout-container--hide *)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/products/converge.html": [
            "#page-095caa528b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn--offset--phone--0.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2"
          ]
        }
      },
      {
        "name": "cards-link",
        "instances": [],
        "pageInstances": {
          "https://www.deloitte.com/us/en/services/audit-assurance/articles/transparency-report.html": [
            "#page-35864f4e13 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--tablet--12.aem-Grid--default--12.aem-Grid--phone--12 > div.responsivegrid.content-width-1400--with-padding.no-padding-mobile.promocontainerv2--with-mobile-spacing.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-700--with-padding.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div:nth-child(8)"
          ]
        }
      },
      {
        "name": "video-playlist",
        "instances": [
          "div.video.cmp-video:has(.cmp-video__playlist)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/services/consulting/services/artificial-intelligence-and-data.html": [
            "#page-d01c47eb62 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12)"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/insights-innovation-operate.html": [
            "#page-07a9a490c5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.video.cmp-video.cmp-video__modern.cmp-video__16-9.cmp-video__text-on-right.no-padding-left-right.mb-8.mb-mob-4.aem-GridColumn.aem-GridColumn--default--12.cmp-video__modern--desktop-layout"
          ],
          "https://www.deloitte.com/us/en/services/consulting/services/mergers-acquisitions.html": [
            "#page-fb89db45fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ]
        }
      },
      {
        "name": "ev-resources",
        "instances": [
          "div.cmp-list-image-v2--column-with-logo-link:not(.list-image *)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/services/tax/services/global-employer-services.html": [
            "#list-image-v2-1283f000 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--column-with-logo-link"
          ],
          "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/sustainable-infrastructure-m-and-a-strategy.html": [
            "#swiper-wrapper-ebfd2628a4d0d2dc"
          ]
        }
      },
      {
        "name": "columns-gallery",
        "instances": [
          "div.photo-collage"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/about.html": [
            "#page-73174c65eb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mb-15.mb-mob-7.aem-GridColumn.aem-GridColumn--default--12 > div > div.photo-collage.no-padding.aem-GridColumn.aem-GridColumn--default--12"
          ]
        }
      }
    ],
    "sections": [
      {
        "id": "page-hero",
        "name": "Page hero",
        "selector": [
          "div.breadcrumb-language-container ~ div.cta.cmp-cta__bg-img--hero:not(.cmp-cta--hide)",
          "div.breadcrumb-language-container + div.responsivegrid:has(> div.aem-Grid > div.cta.cmp-cta__bg-img--hero:not(.cmp-cta--hide))",
          "div.breadcrumb-language-container + div + div.responsivegrid:has(> div.aem-Grid > div.cta.cmp-cta__bg-img--hero:not(.cmp-cta--hide))",
          "div.breadcrumb-language-container ~ div.responsivegrid:has(> div.aem-Grid > div.cmp-container__bg-image, > div.aem-Grid > div.cmp-container-hero__premium-initiatives)"
        ],
        "style": null,
        "blocks": [
          "hero-banner"
        ],
        "defaultContent": [
          "div.cmp-in-page-nav__section",
          "li.cmp-breadcrumbs__list-item",
          "div.cta.cmp-cta__bg-img--hero div.title-v2",
          "div.cta.cmp-cta__bg-img--hero div.element__secondary"
        ]
      },
      {
        "id": "light-teal-band",
        "name": "Light teal band (video / media highlight)",
        "selector": [
          "div.breadcrumb-language-container ~ div.responsivegrid:is(.dcom-theme3-5, .dcom-theme3-11, .dcom-theme3-13):not(.cmp-layout-container--hide)"
        ],
        "style": "light-teal",
        "blocks": [
          "video-feature",
          "cards-video",
          "columns-media",
          "carousel-stories"
        ],
        "defaultContent": [
          "div.title-v2",
          "div.subtitle-v2",
          "div.text-v2",
          "div.element__secondary",
          "div.cmp-cta__button-container"
        ]
      },
      {
        "id": "after-light-teal-band",
        "name": "Content after the light teal band",
        "selector": [
          "div.breadcrumb-language-container ~ div.responsivegrid:is(.dcom-theme3-5, .dcom-theme3-11, .dcom-theme3-13):not(.cmp-layout-container--hide) ~ div:not(.dcom-theme2-13):not(.dcom-theme2-11):not(.dcom-theme3-5):not(.dcom-theme3-11):not(.dcom-theme3-13):not(.dcom-theme5-11):not(.dcom-theme4-3):not(.cmp-layout-container--hide):not(:has(div.promocontainerv2.cmp-carousel-scrollbar__profile-promo, div.profilepromo.cmp-profile-promo))"
        ],
        "style": null,
        "blocks": [
          "columns-media",
          "carousel-stories",
          "cards-tile",
          "cards-teaser"
        ],
        "defaultContent": [
          "div.title-v2",
          "div.subtitle-v2",
          "div.text-v2",
          "div.element__secondary",
          "div.cmp-cta__button-container"
        ]
      },
      {
        "id": "light-green-band",
        "name": "Light green band",
        "selector": [
          "div.breadcrumb-language-container ~ div.responsivegrid.dcom-theme5-11:not(.cmp-layout-container--hide)"
        ],
        "style": "light-green",
        "blocks": [
          "columns-media",
          "video-feature",
          "cards-teaser"
        ],
        "defaultContent": [
          "div.title-v2",
          "div.subtitle-v2",
          "div.text-v2",
          "div.element__secondary",
          "div.cmp-cta__button-container"
        ]
      },
      {
        "id": "after-light-green-band",
        "name": "Content after the light green band",
        "selector": [
          "div.breadcrumb-language-container ~ div.responsivegrid.dcom-theme5-11:not(.cmp-layout-container--hide) ~ div:not(.dcom-theme2-13):not(.dcom-theme2-11):not(.dcom-theme3-5):not(.dcom-theme3-11):not(.dcom-theme3-13):not(.dcom-theme5-11):not(.dcom-theme4-3):not(.cmp-layout-container--hide):not(:has(div.promocontainerv2.cmp-carousel-scrollbar__profile-promo, div.profilepromo.cmp-profile-promo))"
        ],
        "style": null,
        "blocks": [
          "columns-media",
          "cards-teaser",
          "cards-tile"
        ],
        "defaultContent": [
          "div.title-v2",
          "div.subtitle-v2",
          "div.text-v2",
          "div.element__secondary",
          "div.cmp-cta__button-container"
        ]
      },
      {
        "id": "bright-blue-band",
        "name": "Bright blue band",
        "selector": [
          "div.breadcrumb-language-container ~ div.responsivegrid.dcom-theme4-3:not(.cmp-layout-container--hide)"
        ],
        "style": "bright-blue",
        "blocks": [
          "columns-media",
          "cards-teaser"
        ],
        "defaultContent": [
          "div.title-v2",
          "div.subtitle-v2",
          "div.text-v2",
          "div.element__secondary",
          "div.cmp-cta__button-container"
        ]
      },
      {
        "id": "after-bright-blue-band",
        "name": "Content after the bright blue band",
        "selector": [
          "div.breadcrumb-language-container ~ div.responsivegrid.dcom-theme4-3:not(.cmp-layout-container--hide) ~ div:not(.dcom-theme2-13):not(.dcom-theme2-11):not(.dcom-theme3-5):not(.dcom-theme3-11):not(.dcom-theme3-13):not(.dcom-theme5-11):not(.dcom-theme4-3):not(.cmp-layout-container--hide):not(:has(div.promocontainerv2.cmp-carousel-scrollbar__profile-promo, div.profilepromo.cmp-profile-promo))"
        ],
        "style": null,
        "blocks": [
          "columns-media",
          "cards-teaser",
          "cards-tile"
        ],
        "defaultContent": [
          "div.title-v2",
          "div.subtitle-v2",
          "div.text-v2",
          "div.element__secondary",
          "div.cmp-cta__button-container"
        ]
      },
      {
        "id": "light-grey-band",
        "name": "Light grey band (our thinking / insights)",
        "selector": [
          "div.breadcrumb-language-container ~ div.responsivegrid:is(.dcom-theme2-13, .dcom-theme2-11):not(.cmp-layout-container--hide)"
        ],
        "style": "light-grey",
        "blocks": [
          "cards-teaser",
          "cards-tile",
          "hero-promo",
          "cards-recognition",
          "key-figures",
          "carousel-stories",
          "columns-media"
        ],
        "defaultContent": [
          "div.title-v2",
          "div.subtitle-v2",
          "div.text-v2",
          "div.element__secondary",
          "div.cmp-cta__button-container",
          "div.cmp-promo-container__header",
          "div.cmp-promo-container__footer"
        ]
      },
      {
        "id": "after-light-grey-band",
        "name": "Content after the light grey band",
        "selector": [
          "div.breadcrumb-language-container ~ div.responsivegrid:is(.dcom-theme2-13, .dcom-theme2-11):not(.cmp-layout-container--hide) ~ div:not(.dcom-theme2-13):not(.dcom-theme2-11):not(.dcom-theme3-5):not(.dcom-theme3-11):not(.dcom-theme3-13):not(.dcom-theme5-11):not(.dcom-theme4-3):not(.cmp-layout-container--hide):not(:has(div.promocontainerv2.cmp-carousel-scrollbar__profile-promo, div.profilepromo.cmp-profile-promo))"
        ],
        "style": null,
        "blocks": [
          "columns-media",
          "cards-teaser",
          "cards-tile",
          "carousel-stories",
          "accordion-expand"
        ],
        "defaultContent": [
          "div.title-v2",
          "div.subtitle-v2",
          "div.text-v2",
          "div.element__secondary",
          "div.cmp-cta__button-container"
        ]
      },
      {
        "id": "light-grey-band-2",
        "name": "Second light grey band (explore / related)",
        "selector": [
          "div.breadcrumb-language-container ~ div.responsivegrid:is(.dcom-theme2-13, .dcom-theme2-11):not(.cmp-layout-container--hide) ~ div:not(.dcom-theme2-13):not(.dcom-theme2-11):not(.dcom-theme3-5):not(.dcom-theme3-11):not(.dcom-theme3-13):not(.dcom-theme5-11):not(.dcom-theme4-3):not(.cmp-layout-container--hide):not(:has(div.promocontainerv2.cmp-carousel-scrollbar__profile-promo, div.profilepromo.cmp-profile-promo)) ~ div.responsivegrid:is(.dcom-theme2-13, .dcom-theme2-11):not(.cmp-layout-container--hide)"
        ],
        "style": "light-grey",
        "blocks": [
          "cards-teaser",
          "cards-tile",
          "hero-promo",
          "columns-media"
        ],
        "defaultContent": [
          "div.title-v2",
          "div.subtitle-v2",
          "div.text-v2",
          "div.element__secondary",
          "div.cmp-cta__button-container",
          "div.cmp-promo-container__header"
        ]
      },
      {
        "id": "after-light-grey-band-2",
        "name": "Content after the second light grey band",
        "selector": [
          "div.breadcrumb-language-container ~ div.responsivegrid:is(.dcom-theme2-13, .dcom-theme2-11):not(.cmp-layout-container--hide) ~ div:not(.dcom-theme2-13):not(.dcom-theme2-11):not(.dcom-theme3-5):not(.dcom-theme3-11):not(.dcom-theme3-13):not(.dcom-theme5-11):not(.dcom-theme4-3):not(.cmp-layout-container--hide):not(:has(div.promocontainerv2.cmp-carousel-scrollbar__profile-promo, div.profilepromo.cmp-profile-promo)) ~ div.responsivegrid:is(.dcom-theme2-13, .dcom-theme2-11):not(.cmp-layout-container--hide) ~ div:not(.dcom-theme2-13):not(.dcom-theme2-11):not(.dcom-theme3-5):not(.dcom-theme3-11):not(.dcom-theme3-13):not(.dcom-theme5-11):not(.dcom-theme4-3):not(.cmp-layout-container--hide):not(:has(div.promocontainerv2.cmp-carousel-scrollbar__profile-promo, div.profilepromo.cmp-profile-promo))"
        ],
        "style": null,
        "blocks": [
          "columns-media",
          "cards-teaser"
        ],
        "defaultContent": [
          "div.title-v2",
          "div.subtitle-v2",
          "div.text-v2",
          "div.element__secondary",
          "div.cmp-cta__button-container"
        ]
      },
      {
        "id": "contact",
        "name": "Get in touch / contacts",
        "selector": [
          "div.breadcrumb-language-container ~ div.responsivegrid:not(.dcom-theme2-13):not(.dcom-theme2-11):not(.dcom-theme3-5):not(.dcom-theme3-11):not(.dcom-theme3-13):not(.dcom-theme5-11):not(.dcom-theme4-3):not(.cmp-layout-container--hide):has(div.promocontainerv2.cmp-carousel-scrollbar__profile-promo, div.profilepromo.cmp-profile-promo)"
        ],
        "style": null,
        "blocks": [
          "cards-contact"
        ],
        "defaultContent": [
          "div.cmp-meet-author",
          "div.title-v2",
          "div.subtitle-v2",
          "div.text-v2",
          "div.element__secondary",
          "div.cmp-cta__button-container"
        ]
      }
    ],
    "pageCleanup": {
      "https://www.deloitte.com/us/en/about/articles/shared-values.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/about/governance/network-brand-alliances.html": [
        "div.cmp-sticky-bar__inner",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/about/recognition/news.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "#modal-cta-1d68afda0"
      ],
      "https://www.deloitte.com/us/en/about/sponsorships.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/about/story/facts-and-figures.html": [
        "div.cmp-sticky-bar__inner",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/alliances/aws.html": [
        "div.cmp-sticky-bar__inner",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#dynamicmedia_267554640 > div:nth-child(7) > div:nth-child(13)",
        "#dynamicmedia_267554640 > div:nth-child(7) > div:nth-child(13)",
        "#dynamicmedia_267554640 > div:nth-child(7) > div:nth-child(13)",
        "#dynamicmedia_267554640 > div:nth-child(7) > div:nth-child(13)",
        "#dynamicmedia_267554640 > div:nth-child(7) > div:nth-child(13)",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "#dynamicmedia_267554640 > div:nth-child(8)",
        "#dynamicmedia_267554640 > div:nth-child(8)",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--1f1af7180",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0757e7791",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--3893a63b2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--95d40dcd0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--aab212431",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f97aaa1b2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b4f00fdf3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--4bb104834",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--041143895",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-f4c00da0"
      ],
      "https://www.deloitte.com/us/en/alliances/deloitte-alliances.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/alliances/google.html": [
        "div.cmp-sticky-bar__inner",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#dynamicmedia_99182400 > div:nth-child(7) > div:nth-child(13)",
        "#dynamicmedia_99182400 > div:nth-child(7) > div:nth-child(13)",
        "#dynamicmedia_99182400 > div:nth-child(7) > div:nth-child(13)",
        "#dynamicmedia_99182400 > div:nth-child(7) > div:nth-child(13)",
        "#dynamicmedia_99182400 > div:nth-child(7) > div:nth-child(13)",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "#dynamicmedia_99182400 > div:nth-child(8)",
        "#dynamicmedia_99182400 > div:nth-child(8)",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d171a5e90",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--96909e921",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--8b076a322",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--2941e7283",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--7cf788da0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--39fe24101",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--2f4fcef72",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5e0954953",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--9104d6ec0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c1cf46c31",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "#modal-cta-998b13470"
      ],
      "https://www.deloitte.com/us/en/alliances/oracle.html": [
        "div.cmp-sticky-bar__inner",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--103b4dbd0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a0631cc81",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--8009a47f2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--382405fb3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--8612aa3c4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--9ab904895",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--741b76976",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c0787e957",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--102b74d18",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--081479959",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--cf9747a410",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--40b7e63f11",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--265a30d112",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--70377b3613",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--dec95c0514",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0e9c5e7515",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/alliances/salesforce.html": [
        "div.cmp-sticky-bar__inner",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "#modal-cta-1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b573f7a00",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--e5e737441",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5d9267f92",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a7cb9b1b3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5dd46e774",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--bd318e005",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ae2ed2000",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c37af2621",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--6c52be642",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--878bd6b93",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--601fa7574",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/alliances/servicenow.html": [
        "div.cmp-sticky-bar__inner",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-d1ddc3c80",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c8466cff0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--8a54571d1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--4acb982d2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--bc6596910",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--32b730df1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ea4320982",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--6fb50c423",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--89126e354",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--3dc5870d5",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--4cf6c20a6",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--76f399077",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/alliances/workday.html": [
        "div.cmp-sticky-bar__inner",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#dynamicmedia_66219248 > div:nth-child(7) > div:nth-child(13)",
        "#dynamicmedia_66219248 > div:nth-child(7) > div:nth-child(13)",
        "#dynamicmedia_66219248 > div:nth-child(7) > div:nth-child(13)",
        "#dynamicmedia_66219248 > div:nth-child(7) > div:nth-child(13)",
        "#dynamicmedia_66219248 > div:nth-child(7) > div:nth-child(13)",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "#dynamicmedia_66219248 > div:nth-child(8)",
        "#dynamicmedia_66219248 > div:nth-child(8)",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-9186da3a0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--79972ba60",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--765b57821",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--6b0824bb2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c66004123",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--fecb35154",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--6c1991725",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a54dd8950",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--bdf3e6441",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d2ace3f22",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f01a59e93",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d851bace4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--7661618e5",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--1d4e9c4c6",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/careers/alumni.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "#modal-cta-modal--b36d9c8e0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--af2228201",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--954d575c2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0ab616923",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/careers/career-pathways.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/careers/careers.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/careers/deloitte-life/awards-and-recognition.html": [
        "div.cmp-sticky-bar__inner",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/careers/deloitte-open-talent-faqs.html": [
        "div.cmp-sticky-bar__inner",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/careers/executive-jobs.html": [
        "div.cmp-sticky-bar__inner",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "#modal-cta-modal--14d8472a0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--474d001e1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--734053c42",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d6253c933",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/careers/experienced-professionals.html": [
        "div.cmp-sticky-bar__inner",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/careers/internships.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "div.QSIWebResponsiveShadowBox",
        "div.QSIWebResponsive-creative-container-fade",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/careers/life-at-deloitte.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "#modal-cta-0",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/careers/student-careers.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.cmp-button__modal",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "#modal-cta-1"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/dbriefs-cpe-information.html": [
        "div.cmp-sticky-bar__inner",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/elite-hrci-recertification-credit-information.html": [
        "div.cmp-sticky-bar__inner",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/forgot-to-request-cpe-for-a-webcast.html": [
        "div.cmp-sticky-bar__inner",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/upcoming-webcasts.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "#contactform",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/webcast-help.html": [
        "div.cmp-sticky-bar__inner",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/events.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/industries.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/industries/automotive/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/industries/banking-capital-markets/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#subscriptionform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--8e1250de0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--1c8ee3fb1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--939cee4a2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ad67a2e03",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--fe5314734",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--621b024c5",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--35d292d30",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d2208c621",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--30e8424d2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--9fec13013",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d1c3b5b14",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--2e52a03e5",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ca780b3a6",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--810132b47",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ef8025d08",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--e4bd326f9",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--6d5c457d10",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/industries/consumer-products/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c8f263220",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f39dbb6b1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--28e166d72",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c58193ff3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c88aae1c0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--148dbe4a1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/industries/consumer/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--90cb86170",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--6ad14f6d1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c4dfd3ef2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--96168a113",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--cd6db85d4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f40fe0990",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0c9d16fa1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0da6c5c42",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--be4df9473",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--1a77aea74",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/industries/energy-chemicals/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/industries/energy/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/industries/financial-services/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#subscriptionform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f863aac50",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--3f4a71191",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--7da6f37e2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--9b8702093",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/industries/government-public/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "div.QSIWebResponsiveShadowBox",
        "div.QSIWebResponsive-creative-container-fade",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/industries/health-care/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/industries/industrial-construction/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/industries/industry-advantage-business-transformation.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d90c73ee0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--fc893ac81",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--45139f6e2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b846dfd93",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--9a3b91eb4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c89362bc5",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "#contactform",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/industries/insurance/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#subscriptionform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5f9756080",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--517ae2261",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--6f98b91e2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f51a74483",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--dc30f0f40",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c6e31a5a1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d97c91d92",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--81cc69e93",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--dd013e7b4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--730d0d5e5",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c58ea7bd6",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/industries/investment-management/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#subscriptionform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--4d8358ad0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--8655e1f41",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f76ea0622",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--488eddc03",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--804a34894",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--298944f35",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--de73551d0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a3cc21951",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--482bf9972",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--8ade07c93",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0b9ca34c4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--cd82aa0e5",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0ec70e036",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d472744e7",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--697272268",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--28d6e33c9",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--29c038bb10",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/industries/investment-management/about/private-equity.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/industries/life-sciences-health-care/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--fade85cc0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--704f15721",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--280ae1032",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a5ab6c2f3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--3569fea94",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--dd1b46d85",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--41f743216",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5533a61a7",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--fc61a2408",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--54b8c3319",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--fba65b9910",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--25be7e8f11",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/industries/life-sciences/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--53da62e00",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--8b97fb591",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f273b09d2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--9d8a5cc73",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a93ff6fd4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--50d45f885",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a5347e886",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--029304f17",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/industries/mining-metals/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "div.QSIWebResponsiveShadowBox",
        "div.QSIWebResponsive-creative-container-fade",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/industries/power-utilities-renewables/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/industries/real-estate/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#subscriptionform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b2ccf2750",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d4b0b2f61",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ad78b8fa2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--864598bd3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--52821c1c4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--4b8a5e3b5",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--2f7fa1080",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f5238bde1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d16c99752",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f9e2bce63",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--dbab16e14",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--653f8f185",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--cf4c66ba6",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/industries/retail/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--2c264b2a0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d82b478e1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b03961812",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--17f84d7b3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--e4b1c0c64",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c10b35bb5",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--98a65fc30",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b43fab841",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ffd7e1262",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/industries/technology/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--03b2d2f60",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--33bf3eff1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--41ba26062",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/industries/tmt/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a79cb8810",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f032c7931",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f8aad2df2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--77589a953",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c7eaed4b4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d28d9b695",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--42b17d476",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0a1f7b8d7",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5ad524878",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--7aa0de919",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--17e8c13c10",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--04a4f17f11",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/industries/tmt/about/interactive-gaming.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--90f3d4940",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ade60c691",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--26c7a6c22",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--4814179c3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--9062a36a4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--2fa094a75",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/industries/tmt/about/media-entertainment.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d36284dd0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--cbb6db941",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f42070502",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--435d33403",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--9366efb24",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c976965e5",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/industries/tmt/about/semiconductor-industry.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/industries/tmt/about/sports-industry.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--59471f110",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--791588561",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--7f2f9d212",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b810239a3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f54bc7f64",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--4a955c115",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/industries/tmt/about/telecom-industry.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--4869650d0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b558ccfe1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--667aa1a72",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/industries/transportation/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f6cac7b90",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--9460bb3f1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a1a0e1bc2",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/issues/generative-ai.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/offices.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/our-thinking.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "#modal-cta-820ae1f70"
      ],
      "https://www.deloitte.com/us/en/products/converge.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "#modal-cta-1"
      ],
      "https://www.deloitte.com/us/en/products/mobility-advantage.html": [
        "div.cmp-sticky-bar__inner",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/audit-assurance/articles/transparency-report.html": [
        "div.cmp-sticky-bar__inner",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/audit-assurance/services/accounting-reporting-assurance.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-1415f01e0"
      ],
      "https://www.deloitte.com/us/en/services/audit-assurance/services/assurance.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b0004c8e0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5845a47b1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b2b719fe2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--284db1cb3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-5cbb75d0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contact-us",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/audit-assurance/services/internal-audit.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--1fbc2fb20",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--3d046c1d1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d6ffbc742",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5bc404be0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--7daaa8891",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--98b9c7462",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--4bf9b9cb3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contact-us",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/audit-assurance/services/specialized-assurance.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/audit/services/audit.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.responsivegrid.bodyresponsivegridcontainer > div:nth-child(2) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--476421a00",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0947d6231",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-297177fb0"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/ai-and-cybersecurity-solutions.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f27a63a10",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--cffb69e31",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a90eeec52",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--7ed2431f3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--e8530c404",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f5e6b5635",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/artificial-intelligence-and-data.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#dynamicmedia_27708642 > div:nth-child(7) > div:nth-child(13)",
        "#dynamicmedia_27708642 > div:nth-child(7) > div:nth-child(13)",
        "#dynamicmedia_27708642 > div:nth-child(7) > div:nth-child(13)",
        "#dynamicmedia_27708642 > div:nth-child(7) > div:nth-child(13)",
        "#dynamicmedia_27708642 > div:nth-child(7) > div:nth-child(13)",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "#dynamicmedia_27708642 > div:nth-child(8)",
        "#dynamicmedia_27708642 > div:nth-child(8)",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/cloud-services.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a7c8d5b20",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0566fc181",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--09025e062",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--6d5b2b783",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--1a71c4bd4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--8dcf0dc55",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/cyber-defense-resilience.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--99644d480",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--6ec3979c1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f8dba1cd2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--cb66689e3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/cyber-strategy-transformation.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a12f62ec0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--7b7cecdf1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--8ce6c4a82",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d439731c3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--371ddadf4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--1f4b879a5",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/cyber.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.no-show",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-managed-services.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0f007bb50",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5bc0bd1e1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0f85129a2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--6f2670d93",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b6efb5e64",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c102f34b5",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-platformization.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.no-show",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/digital-trust-and-privacy.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.no-show",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--87a680d30",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--7c085cca1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--2542e4142",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--249dbcc43",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--986a4bdf4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/emerging-erp-solutions.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--8e0be5a90",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ebb38cbc1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--3c87f5992",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--3eaf48413",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--de2887c10",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5220660c1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f0a3b80d2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/engineering-ai-data.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/engineering.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--af4b06920",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--935a067e1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b3b1c5c52",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--776e5ca43",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--1eb66bdf0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--eb068c161",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--e1a97e1d2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/enterprise-security.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--708c49c70",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--7a59f34a1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--de8da6402",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d53a4c263",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b17a8e344",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/enterprise-technology-performance.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/forensic-discovery-financial-crime.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-11445d760"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/hr-strategy-technology.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.no-show",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c48fadd50",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0a67a24e1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--dc011e7b2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--17ee859e3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--2ff632844",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--86ec7e365",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-693abaca0",
        "#modal-cta-0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/human-capital.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/infrastructure-real-estate.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/insights-innovation-operate.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--bf4935de0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--dafb16b61",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--98f526212",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--6d6178f63",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b0a939754",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--bc820db45",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/managed-services.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--569b2b280",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--e648d9d11",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--db5ca4502",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ca19d8d63",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--7b6f7e054",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--03aaeb965",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d29ce0876",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--29e510a27",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--1fbe20200",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--7ca683b61",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5ce5684f2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a17719753",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--714b6ce94",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--cdd878035",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0f4578a80",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--1c9291ce1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f0a354262",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--4e1d5c8e3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--aab83f354",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--006f6e515",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--169c5eef6",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d61e43d37",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--97b6629d0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5fcac5031",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--1ae8db332",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ff121afc3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--6f7be97c4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--9588a1015",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--192433f36",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--76eaa87d7",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--aa4ae0320",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--08cf71941",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--684fe7412",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--1e80744c3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--308c97814",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--86f395255",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--4c4d689e6",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--51d8ce770",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5deef2a41",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--3033f0872",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--31a53bce3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--e253b5be4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--084c1d6b5",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b2782a6a6",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--77cfe29c7",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--93d90d290",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--fda1745d1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c9f0652f2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d22cbcc33",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--402bb8894",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--bd12b8f55",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--18e74df06",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--3497d73b7",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d2c69cad0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ea417f8e1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--6ec51d6a2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f20d4d3c3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--bf2fdd614",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0312a4c65",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--1f3e7be50",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ddc21fec1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5fadf4252",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--fb4adee93",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c64843574",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--76e3c4da0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--00271fbe1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--faf471612",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--7b68bf873",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--eb21d2f54",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--86f529525",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ccadfab66",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--8284a3c30",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c5da90801",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--216054d72",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--cb0a87453",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--32ec77e94",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--82f5814a5",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--577c32f56",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--6e62787f7",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/mergers-acquisitions.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--431395c50",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--785fa6691",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b76efdd82",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--bec143a53",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/operations-industry-domain-solutions.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c69eff1a0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--fe3a36e81",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0e6a32ff2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f4316c683",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--346c33b04",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--9a4e1caf5",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--9558eca96",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--efac2a417",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c5e046c58",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--50c818ca9",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--e505f00610",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--6934703811",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/organization-workforce-change.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d0752c580",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--945ae1391",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--8eab64a42",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f73bfb553",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f448bd544",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-666d13430",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-693abaca0",
        "#modal-cta-0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/regulatory-financial-risk.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--4613dd420",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--116ed1da1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-43cb1c030"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/restructuring-turnaround-cost-transformation.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ea4d48cb0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--e30ac4501",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-18f1705b0"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/risk-regulatory-forensic.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--59ee30290",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d23effea1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--3162a4912",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--57a24fef3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/sap.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f1cb25c30",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--2e997e4f1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--8354565e2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f6abff1a3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--88237f2c4",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/strategy-business-design.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "div.cmp-button__modal.no-show",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--375db74b0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--e2a40b7d1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b54c55a32",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--54ded0573",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/strategy-transactions.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d7be6a4a0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d959d72e1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--adbca0da2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/supply-chain-network-operations.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b54661100",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--946910621",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f8c5eff12",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--740f84a43",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--41aabd9f4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--7317d38c5",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/sustainability.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--352e78070",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--09a0f78f1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/consulting/services/valuation-modeling.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f9a1116c0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a08003751",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/tax/services/business-process-solutions.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--e95c3c080",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ce69a48c1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/services/tax/services/business-tax.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--cdd4616a0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c600ddfc1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d6d2afc22",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--3f4fb7333",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a4ffc85c4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--8220c2b55",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--aa1b4a846",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--db2b3fca7",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--79ee0c8d8",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--45f61e2b0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--9d8823fb1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--152cf94c2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--157dffc43",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--8004a0ac4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--4962f0885",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--3b7b23656",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--2eec530e7",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ac606db28",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--01aaf3399",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/tax/services/direct-tax.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--236470c00",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--2379f8b91",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--293490c72",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--47432fff3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--9224f2bb4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--1c6add4a5",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--579f5abc6",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/services/tax/services/ges-mobility.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/tax/services/ges-reward.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/tax/services/global-employer-services.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--53bb52ab0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a59110a51",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/services/tax/services/indirect-tax.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "div.QSIWebResponsiveShadowBox",
        "div.QSIWebResponsive-creative-container-fade",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5ab883270",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--e8edbbf51",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--e61e15832",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--48c9ba383",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--bf29a8334",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/services/tax/services/international-tax.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--db38748d0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f3d478361",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0c6219b12",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--197277193",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b363acd84",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--fe6d66d35",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--264f1af56",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ab07d4fc7",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--6726c2208",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0000dc809",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--4c1c7bb710",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--efa90cda11",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--098ccad012",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--05c17fbb13",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/tax/services/legal-business.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ccd6becf0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--9d662ef61",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f25259e32",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--be6c7d563",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/tax/services/legal-entity-management-services.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/services/tax/services/m-and-a-tax-services.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5594abe50",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--aaab58f41",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--20b379422",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--094d2f573",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a86de6c24",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/tax/services/multistate-tax.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--dcdcac330",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5bd70a571",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a51e53b42",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--66f3cf1b3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a7eaa2b24",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d843262f5",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--8ea74e4b6",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ef8984c27",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--db80cecd8",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0c22c9989",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--58464d2c10",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/tax/services/national-federal-tax-services.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--3a761f7f0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a1ed6c521",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--95d62cca2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ea1da3f93",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a41c2b644",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/tax/services/technology-consulting.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/services/tax/services/transfer-pricing.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/tax/services/unlocking-value-contract-lifecycle-management.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.no-show",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/services/tax/services/washington-national-tax.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--2c1346300",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--a83b15d91",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--86f8db962",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--4a1afcc23",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5ba04cfb4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--f475b6e55",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--abb24c276",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--cd37e8b57",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c7fa379a8",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--e07ba3249",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--aa55363310",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--86369f6111",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--953ddf4312",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--96148b0913",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/what-we-do/capabilities/blockchain-digital-assets.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0745351f0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--9c8c3f181",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--cab2bfc62",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0f40bd733",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--12dddbeb4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--750f68715",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--8b46a7c96",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--aa55eafe7",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--9aa691140",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--85df86bb1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5bf4df9d2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--785d05933",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--8159112a4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--439791220",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--113212b01",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--70de51ab2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--904aad1b3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#subscriptionform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/what-we-do/capabilities/finance.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c3dff3200",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--0d4d287c1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d0537b132",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--7612b7bb3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/what-we-do/capabilities/infrastructure.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--44b8f5500",
        "#modal-cta-modal--dae14ef81",
        "#modal-cta-modal--1c5f51402",
        "#modal-cta-modal--ce59c9d23",
        "#modal-cta-modal--8a90799a4",
        "#modal-cta-modal--d9d02b845",
        "#modal-cta-modal--72ea75146",
        "#modal-cta-0",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/mergers-acquisitions-restructuring-services.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--12c9fcec0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--de8769d11",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--28c22c852",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--cf90ba313",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--16cdfd6e4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/private-equity-services.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "div.QSIWebResponsiveShadowBox",
        "div.QSIWebResponsive-creative-container-fade",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/sustainable-infrastructure-m-and-a-strategy.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--fa0fea2a0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--38f658cb1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--d0d960522",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ed182e333",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--90395e6b4",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--cebb4c2d0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b8d9b31d1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--ab649cfe2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--7a4b28a73",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--1f6955304",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b95774d75",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--1e7f58d66",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c3c534ad7",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--186f94668",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--66c6c33d0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--7eea1b201",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--beffceb72",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--84e42a143",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/what-we-do/capabilities/space.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--1dff2fec0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5b9ac5cd1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--9d8a5cb02",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--9afdc58e0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--16abea221",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--150977782",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--70ca968f3",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--7d264a8c4",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/what-we-do/capabilities/sustainability.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--cd07a8910",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5deabc371",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--6ca491182",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--c85fdf3d0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--93ea1cbe1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0"
      ],
      "https://www.deloitte.com/us/en/what-we-do/capabilities/trade-tariffs-supply-chain.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--4c11476a0",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--db52980e1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--803bbf802",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--9188b3483",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--3784c7784",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--328c677e5",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--8e35b6526",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--4e6a9aef7",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--b9f3639f8",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/what-we-do/case-studies-collection.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/about.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-playback-rate.vjs-menu-button",
        "div.vjs-chapters-button.vjs-menu-button",
        "div.vjs-descriptions-button.vjs-menu-button",
        "div.vjs-subs-caps-button.vjs-menu-button",
        "div.vjs-audio-button.vjs-menu-button",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/alliances.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#contactform",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-0",
        "div.modal.fade"
      ],
      "https://www.deloitte.com/us/en/services/deloitte-private/services/deloitte-private-company-services.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--914f19c00",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--2aa9ab4a1",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--5ad44c9d2",
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "#modal-cta-modal--74698a553",
        "div.modal.fade"
      ]
    }
  };
  var parsers = {
    "hero-banner": parse,
    "share-bar": parse2,
    "cards-teaser": parse3,
    "cards-tile": parse4,
    "cards-news": parse5,
    "embed-iframe": parse6,
    "columns-media": parse7,
    "video-feature": parse8,
    "cards-contact": parse9,
    "accordion-expand": parse10,
    "cards-recognition": parse11,
    "cards-video": parse12,
    "carousel-stories": parse13,
    "hero-promo": parse14,
    "carousel-quote": parse15,
    "tabs-category": parse16,
    "table-data": parse17,
    "cards-event": parse18,
    "ev-banner": parse20,
    "key-figures": parse21,
    "columns-text": parse22,
    "cards-highlight": parse23,
    "cards-link": parse24,
    "video-playlist": parse25,
    "ev-resources": parse26,
    "columns-gallery": parse27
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
  var import_content_landing_default = {
    preprocess: (payload) => {
      if (CATALOG) markPageTargets(payload);
    },
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      params.fragments = [];
      if (!params.targets) markPageTargets(payload);
      const pageBlocks = params.targets.blocks.map((block2, i) => __spreadProps(__spreadValues({}, block2), { element: document.querySelector(`[data-excat-block="${i}"]`) })).filter((block2) => block2.element);
      executeTransformers("beforeTransform", main, __spreadProps(__spreadValues({}, payload), { pageBlocks }), lateTransformers);
      pageBlocks.forEach((block2) => {
        if (!main.contains(block2.element)) return;
        const parser = parsers[block2.name];
        if (!parser) return;
        try {
          parser(block2.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block2.name} (${block2.selector}):`, e);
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
  return __toCommonJS(import_content_landing_exports);
})();
