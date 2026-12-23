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

  // tools/importer/import-home.js
  var import_home_exports = {};
  __export(import_home_exports, {
    default: () => import_home_default
  });

  // tools/importer/parsers/hero-promo.js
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
      const tag = n.tagName.toLowerCase();
      const el = inline(document, n, document.createElement(tag));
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
    if (mediaCell2.length) cells.push([mediaCell2]);
    const content = collectContent(document, element);
    cells.push([content.length ? content : ""]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-promo", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/video-hero.js
  function text2(el) {
    return (el ? el.textContent : "").replace(/\s+/g, " ").trim();
  }
  function absolute(href, base) {
    try {
      return new URL(href, base).href;
    } catch (e) {
      return href;
    }
  }
  function progressiveMp4(streamUrl) {
    const m = /^(https?:\/\/[^/]+)\/is\/content\/(.+?)(\.mpd|\.m3u8)?(\?.*)?$/i.exec(streamUrl || "");
    if (!m) return null;
    const [, origin, set] = m;
    try {
      const xhr = new XMLHttpRequest();
      xhr.open("GET", `${origin}/is/image/${set}?req=set,json`, false);
      xhr.send();
      if (xhr.status !== 200) return null;
      const json = JSON.parse(xhr.responseText.replace(/^[^{]*/, "").replace(/[^}]*$/, ""));
      let items = json && json.set && json.set.item;
      if (!items) return null;
      if (!Array.isArray(items)) items = [items];
      const mp4 = items.map((i) => i && i.v).filter((v) => v && v.suffix === "mp4" && v.id).map((v) => ({ id: /\.mp4$/i.test(v.path || "") ? v.path : v.id, h: parseInt(v.dy, 10) || 0 })).sort((a, b) => b.h - a.h);
      const pick = mp4.find((v) => v.h <= 720) || mp4[mp4.length - 1];
      return pick ? `${origin}/is/content/${pick.id}` : null;
    } catch (e) {
      return null;
    }
  }
  function parse2(element, { document, params }) {
    const base = params && params.originalURL || document.location && document.location.href || "https://www.deloitte.com/";
    const p = (child) => {
      const n = document.createElement("p");
      if (child) n.append(child);
      return n;
    };
    const srcs = [...element.querySelectorAll("video source[src], video[src]")].map((n) => n.getAttribute("src")).filter((s) => s && !/^blob:/i.test(s));
    if (!srcs.length) {
      const m = /https?:\/\/[^"'\s<>]+\/is\/content\/[^"'\s<>]+?\.(mpd|m3u8|mp4)/i.exec(element.innerHTML);
      if (m) srcs.push(m[0]);
    }
    const streamUrl = srcs.length ? absolute(srcs[0], base) : "";
    const videoUrl = /\.(mp4|webm)(\?|$)/i.test(streamUrl) ? streamUrl : progressiveMp4(streamUrl) || streamUrl;
    const sourceCell = [];
    if (videoUrl) {
      const a = document.createElement("a");
      a.href = videoUrl;
      a.textContent = videoUrl;
      sourceCell.push(p(a));
    }
    const posterHolder = element.querySelector("[data-bg-image]");
    const poster = posterHolder && posterHolder.getAttribute("data-bg-image");
    if (poster) {
      const img = document.createElement("img");
      img.src = absolute(poster, base);
      img.alt = "";
      sourceCell.push(p(img));
    }
    const textScope = element.querySelector(".cmp-video__text") || element;
    const content = [];
    const heading = textScope.querySelector("h1, h2, h3");
    if (heading && text2(heading)) {
      const h = document.createElement("h2");
      h.textContent = text2(heading);
      content.push(h);
    }
    textScope.querySelectorAll(".title-v2 p, .cmp-text p").forEach((src) => {
      if (src.closest(".cmp-video__cta") || !text2(src)) return;
      content.push(p(document.createTextNode(text2(src))));
    });
    textScope.querySelectorAll(".cmp-video__cta a[href]").forEach((a) => {
      const label3 = text2(a);
      if (!label3) return;
      const link3 = document.createElement("a");
      link3.href = absolute(a.getAttribute("href"), base);
      link3.textContent = label3;
      const em = document.createElement("em");
      em.append(link3);
      content.push(p(em));
    });
    const cells = [];
    if (sourceCell.length) cells.push([sourceCell]);
    if (content.length) cells.push([content]);
    const block = WebImporter.Blocks.createBlock(document, { name: "video-hero", cells });
    element.replaceWith(block);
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
  function text3(el) {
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
      if (!text3(a)) a.remove();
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
  function dedupe(label3) {
    const words = label3.split(" ");
    if (words.length % 2 === 0) {
      const half = words.length / 2;
      const a = words.slice(0, half).join(" ");
      if (a === words.slice(half).join(" ")) return a;
    }
    return label3;
  }
  function link2(document, href, label3) {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = dedupe(label3);
    return a;
  }
  function collect(root, document, skip = []) {
    const out = [];
    const walk = (el) => {
      if (skip.includes(el)) return;
      if (SKIP_TAGS.has(el.tagName) || el.tagName === "IMG" || el.tagName === "PICTURE") return;
      if (el.matches && el.matches(CHROME_SEL)) return;
      if (KEEP_TAGS.has(el.tagName) && !skip.some((s) => el.contains(s))) {
        if (text3(el)) out.push(clean(el.cloneNode(true)));
        return;
      }
      if (el.classList && el.classList.contains("cmp-title") && !el.querySelector("h1, h2, h3, h4, h5, h6") && text3(el)) {
        const h = document.createElement("h3");
        h.textContent = text3(el);
        out.push(h);
        return;
      }
      if (el.tagName === "A") {
        const label3 = text3(el);
        const href = realHref(el);
        const hasBlocks = [...el.children].some((c) => BLOCK_TAGS.has(c.tagName) && c.tagName !== "A");
        if (!hasBlocks) {
          if (label3) out.push(para(document, href ? link2(document, href, label3) : label3));
          return;
        }
        [...el.children].forEach(walk);
        return;
      }
      const hasBlockChild = [...el.children].some((c) => BLOCK_TAGS.has(c.tagName));
      if (!hasBlockChild) {
        if (!text3(el)) return;
        const p = document.createElement("p");
        [...el.childNodes].forEach((n) => p.append(n.cloneNode(true)));
        clean(p);
        if (text3(p)) out.push(p);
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
    const title = text3(titleEl);
    if (title) {
      const h = document.createElement(/^H[1-6]$/.test(titleEl.tagName) ? titleEl.tagName.toLowerCase() : "h3");
      if (href) h.append(link2(document, href, title));
      else h.textContent = title;
      body.push(h);
    }
    item.querySelectorAll(".cmp-promo__content__subtitle, .cmp-promo__content__desc").forEach((d) => {
      collect(d, document).forEach((n) => body.push(n));
    });
    const loc = [...item.querySelectorAll(".cmp-promo__content__location, .cmp-promo__content__date")].map(text3).filter(Boolean);
    if (loc.length) body.push(para(document, loc.join(" | ")));
    const type = text3(item.querySelector(".cmp-promo__content__type"));
    const readTime = text3(item.querySelector(".cmp-promo__content__read-time"));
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
    const label3 = text3(item.querySelector(".cmp-promo__content__link-label"));
    if (label3 && href) body.push(para(document, link2(document, href, label3)));
    item.querySelectorAll(".cmp-promo__content a[href], .cmp-promo__cta a[href]").forEach((a) => {
      const h = realHref(a);
      if (h && h !== href && text3(a)) body.push(para(document, link2(document, h, text3(a))));
    });
    return body;
  }
  function mosaicBody(item, document, href) {
    const body = [];
    const heading = item.querySelector(".cmp-mosaic-grid__title h1, .cmp-mosaic-grid__title h2, .cmp-mosaic-grid__title h3, .cmp-mosaic-grid__title h4, .cmp-mosaic-grid__title h5, .cmp-mosaic-grid__title h6, .cmp-mosaic-grid__title .cmp-title");
    const title = text3(heading);
    if (title) {
      const tag = heading && /^H[1-6]$/.test(heading.tagName) ? heading.tagName.toLowerCase() : "h3";
      const h = document.createElement(tag);
      if (href) h.append(link2(document, href, title));
      else h.textContent = title;
      body.push(h);
    }
    const textScope = item.querySelector(".cmp-mosaic-grid__text");
    if (textScope) collect(textScope, document).forEach((n) => body.push(n));
    const cta = text3(item.querySelector(".cmp-mosaic-grid__link"));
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
      const heading = body.find((n) => /^H[1-6]$/.test(n.tagName));
      if (!hasLink && href && heading) heading.replaceChildren(link2(document, href, text3(heading)));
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
    const titleCol = cols.find((c) => !withItems.includes(c) && text3(c));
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
    const block = WebImporter.Blocks.createBlock(document, { name: dark ? "cards-teaser (dark)" : "cards-teaser", cells });
    cellsUsed[0].before(block);
    cellsUsed.forEach((c) => c.remove());
    return true;
  }
  function parseTop10(element, document) {
    const boxes = [...element.querySelectorAll(".article-box[data-key]")].filter((b) => b.querySelector(".article-hover")).sort((a, b) => Number(a.getAttribute("data-key")) - Number(b.getAttribute("data-key")));
    if (!boxes.length) return false;
    const cells = boxes.map((box) => {
      const ps = [...box.querySelectorAll(".article-hover p")];
      const rank = text3(ps[0]);
      const title = text3(ps[ps.length - 1]);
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
      const like = text3(box.querySelector(".likeText"));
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
    const heading = element.querySelector(".article-head-left h2, .article-head-left h1");
    if (text3(heading)) {
      const h2 = document.createElement("h2");
      h2.textContent = text3(heading);
      before.push(h2);
    }
    const sub = element.querySelector(".article-head-right h4");
    if (text3(sub)) {
      const p = document.createElement("p");
      p.textContent = text3(sub);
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
      const links = [...element.querySelectorAll("a[href]")].filter((a) => realHref(a) && text3(a));
      if (links.length > 1) cells = links.map((a) => [[para(document, link2(document, realHref(a), text3(a)))]]);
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
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    if (variant !== "title-left" && outside.length) {
      element.before(...outside);
    } else if (variant === "title-left") {
      const rest = collect(element, document, [...items, titleCol]);
      if (rest.length) element.before(...rest);
    }
    element.replaceWith(block);
  }

  // tools/importer/parsers/carousel-stories.js
  var HEADINGS = "h1, h2, h3, h4, h5, h6";
  function text4(el) {
    return (el && el.textContent || "").replace(/\s+/g, " ").trim();
  }
  function realHref2(a) {
    if (!a) return null;
    const href = (a.getAttribute("href") || "").trim();
    if (!href || href.startsWith("#") || /^javascript:/i.test(href)) return null;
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
  function label2(el) {
    const c = el.cloneNode(true);
    c.querySelectorAll("i, svg, script, style").forEach((n) => n.remove());
    const sr = c.querySelectorAll(".sr-only, .visually-hidden");
    if (sr.length) {
      const withoutSr = c.cloneNode(true);
      withoutSr.querySelectorAll(".sr-only, .visually-hidden").forEach((n) => n.remove());
      if (text4(withoutSr)) return text4(withoutSr);
    }
    return text4(c);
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
          const href = realHref2(n);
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
          if (text4(e)) target.append(e);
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
  function textCell(scope, document) {
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    const walk = (el) => {
      if (seen.has(el)) return;
      if (el.matches('script, style, noscript, .sr-only, [class*="cookie-fallback"], [class*="youtube-fallback"]')) return;
      if (el.matches(HEADINGS)) {
        const level = Math.max(2, Number(el.tagName[1]));
        const h = document.createElement(`h${level}`);
        inline2(el, h, document);
        if (text4(h)) out.push(h);
        return;
      }
      if (el.matches(".cmp-title") && !el.querySelector(HEADINGS)) {
        const h = document.createElement("h3");
        h.textContent = text4(el);
        if (text4(h)) out.push(h);
        return;
      }
      if (el.matches("p")) {
        const p = document.createElement("p");
        inline2(el, p, document);
        if (text4(p)) out.push(p);
        return;
      }
      if (el.matches("ul, ol")) {
        const list = document.createElement(el.tagName.toLowerCase());
        el.querySelectorAll(":scope > li").forEach((li) => {
          const item = document.createElement("li");
          inline2(li, item, document);
          if (text4(item)) list.append(item);
        });
        if (list.children.length) out.push(list);
        return;
      }
      if (el.matches(".button-container, .cmp-btn")) {
        const links = [...el.querySelectorAll("a")];
        if (links.length) {
          links.forEach((a) => {
            const t = label2(a);
            const href = realHref2(a);
            if (!t) return;
            const p = document.createElement("p");
            if (href) {
              const link3 = document.createElement("a");
              link3.href = href;
              link3.textContent = t;
              p.append(link3);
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
        const href = realHref2(el);
        if (t && href) {
          const p = document.createElement("p");
          const link3 = document.createElement("a");
          link3.href = href;
          link3.textContent = t;
          p.append(link3);
          out.push(p);
        }
        return;
      }
      const hasElementChildren = el.children.length > 0;
      if (!hasElementChildren) {
        const t = text4(el);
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
  function imageFrom(scope, document) {
    if (!scope) return null;
    const img = [...scope.querySelectorAll("img")].find((i) => {
      const s = bestSrc3(i);
      return s && !/fallback_video\.svg/i.test(s) && !i.closest('[class*="cookie-fallback"], [class*="youtube-fallback"], [class*="icon"]');
    });
    if (!img) return null;
    const out = document.createElement("img");
    out.src = bestSrc3(img);
    out.alt = img.getAttribute("alt") || "";
    return out;
  }
  function slidesOf(swiperScope) {
    if (!swiperScope) return [];
    return [...swiperScope.querySelectorAll(".swiper-slide")].filter((s) => !s.classList.contains("swiper-slide-duplicate"));
  }
  function row(textScope, imageScope, document) {
    const content = textCell(textScope, document);
    const img = imageFrom(imageScope, document);
    if (!content.length && !img) return null;
    return [content, img ? [img] : ""];
  }
  function parse4(element, { document, params }) {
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
        const content = textCell(textScope, document);
        const wrapper = slide.querySelector(".cmp-cta__button-wrapper");
        if (wrapper && !textScope.contains(wrapper)) textCell(wrapper, document).forEach((n) => content.push(n));
        const img = imageFrom(imgScope, document);
        if (content.length || img) rows.push([content, img ? [img] : ""]);
      });
    }
    if (!rows.length) return;
    const name = variant ? `carousel-stories (${variant})` : "carousel-stories";
    const block = WebImporter.Blocks.createBlock(document, { name, cells: rows });
    element.replaceWith(block);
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
  function realHref3(a) {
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
  function textCell2(document, col) {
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
        const href = realHref3(n);
        const label3 = text5(n);
        if (!href) return;
        const a = document.createElement("a");
        a.href = href;
        const img = n.querySelector("img");
        if (label3) {
          a.textContent = label3;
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
    return isMediaColumn(col) ? mediaCell(document, col) : textCell2(document, col);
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
        const cells = [textCell2(document, s)];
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
          const row2 = [textCell2(document, clone), mediaCell(document, media)].filter((c) => c.length);
          if (row2.length) rows.push(row2);
        } else {
          const row2 = [textCell2(document, s)].filter((c) => c.length);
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
      const body = textCell2(document, holder);
      const right2 = qs(element, ".cmp-cta--image--right");
      const row2 = (right2 ? [body, media] : [media, body]).filter((c) => c.length);
      if (row2.length) return [row2];
    }
    const vText = qs(element, ".cmp-video__container-text");
    const vVideo = qs(element, ".cmp-video__container-video");
    if (vText && vVideo && !qs(element, ".cmp-container__row")) {
      const textFirst = !!qs(element, ".cmp-video__text-left, .cmp-video__text-on-left") || !qs(element, ".video-flex-reverse");
      const t = textCell2(document, vText);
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
      const row2 = [media, textCell2(document, clone)].filter((c) => c.length);
      if (row2.length) return [row2];
    }
    const only = textCell2(document, element);
    return only.length ? [[only]] : [];
  }
  function has(element, selector) {
    return element.matches(selector) || !!qs(element, selector);
  }
  function detectVariant(element) {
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
  function parse5(element, { document, params }) {
    const rows = collectRows(document, element);
    if (!rows.length) return;
    const width = Math.max(...rows.map((r) => r.length));
    const cells = rows.map((r) => {
      const row2 = r.slice();
      while (row2.length < width) row2.push("");
      return row2;
    });
    const variant = detectVariant(element);
    const name = variant ? `columns-media (${variant})` : "columns-media";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/deloitte-home-page.js
  var BODY = "div.bodyresponsivegridcontainer";
  var LINK_BUTTON = `${BODY} div.button.cmp-btn__link`;
  function text6(el) {
    return (el ? el.textContent : "").replace(/\s+/g, " ").trim();
  }
  function transform(hookName, element, payload) {
    if (hookName !== "beforeTransform") return;
    const document = element.ownerDocument;
    if (!document.querySelector(`${BODY} div.cmp-cta__homepage-fixed, ${BODY} div.cmp-sticky-bar--homepage`)) return;
    document.querySelectorAll(`${LINK_BUTTON} div.cmp-button__modal`).forEach((m) => {
      if (!m.querySelector("a[href]")) return;
      m.classList.remove("cmp-button__modal");
      m.classList.add("cmp-button__inline");
      const placeholder = document.createElement("div");
      placeholder.setAttribute("data-excat-drop", "");
      m.before(placeholder);
    });
    document.querySelectorAll(`${BODY} div.cmp-sticky-bar--homepage`).forEach((bar) => {
      bar.classList.remove("cmp-sticky-bar");
    });
  }
  function homeLateTransformer(hookName, element, payload) {
    if (hookName !== "beforeTransform") return;
    const document = element.ownerDocument;
    const blocks = payload && payload.pageBlocks || [];
    if (!document.querySelector(`${BODY} div.cmp-sticky-bar--homepage`)) return;
    blocks.forEach(({ element: blockEl }) => {
      if (!blockEl || !blockEl.parentNode) return;
      let anchor = blockEl;
      blockEl.querySelectorAll("div.button.cmp-btn__link").forEach((btn) => {
        const a = btn.querySelector("a[href]");
        if (!a || !text6(a)) return;
        const p = document.createElement("p");
        const link3 = document.createElement("a");
        link3.setAttribute("href", a.getAttribute("href"));
        link3.textContent = text6(a);
        p.append(link3);
        anchor.after(p);
        anchor = p;
        btn.remove();
      });
    });
    document.querySelectorAll(`${BODY} div.cmp-sticky-bar--homepage`).forEach((bar) => {
      const h = bar.querySelector("h1, h2, h3, h4, h5, h6");
      if (!h || !text6(h)) return;
      const heading = document.createElement("h3");
      heading.textContent = text6(h);
      bar.replaceChildren(heading);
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

  // tools/importer/import-home.js
  var PAGE_TEMPLATE = {
    "name": "home",
    "urls": [
      "https://www.deloitte.com/us/en.html",
      "https://www.deloitte.com/au/en.html"
    ],
    "description": "Country home page: full-screen campaign and video heroes, latest-thinking cards, story carousel and careers promo",
    "blocks": [
      {
        "name": "hero-promo",
        "instances": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.cta.cmp-cta__homepage-fixed"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en.html": [
            "#modern-homepage-da3e8d7f23 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.cta.cta-v4.cmp-cta.cmp-cta__homepage-fixed.cmp-cta__bg-gradient--dark.dcom-theme0-3.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/au/en.html": [
            "#modern-homepage-8a8d13f330 > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.cta.cta-v4.cmp-cta.cmp-cta__homepage-fixed.cmp-cta__bg-gradient--dark.dcom-theme0-3.aem-GridColumn.aem-GridColumn--default--12"
          ]
        }
      },
      {
        "name": "video-hero",
        "instances": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.video.cmp-video__homepage"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en.html": [
            "#modern-homepage-da3e8d7f23 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.video.cmp-video.cmp-video__homepage.dcom-theme0-2.no-padding-left-right.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/au/en.html": [
            "#modern-homepage-8a8d13f330 > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.video.cmp-video.cmp-video__homepage.dcom-theme0-2.no-padding-left-right.aem-GridColumn.aem-GridColumn--default--12"
          ]
        }
      },
      {
        "name": "cards-teaser",
        "instances": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.dcom-theme2-13.hide-promo-lc div.responsivegrid:has(> div.aem-Grid > div.promocontainerv2)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en.html": [
            "#modern-homepage-da3e8d7f23 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/au/en.html": [
            "#modern-homepage-8a8d13f330 > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
          ]
        }
      },
      {
        "name": "carousel-stories",
        "instances": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid.allow-peek-effect:has(div.dual-animation-slider)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en.html": [
            "#modern-homepage-da3e8d7f23 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/au/en.html": [
            "#dual-animation-slider-v1-80677238"
          ]
        }
      },
      {
        "name": "columns-media",
        "instances": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid:has(div.cta.cmp-cta__standard-img--large)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en.html": [
            "#modern-homepage-da3e8d7f23 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/au/en.html": [
            "#modern-homepage-8a8d13f330 > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ]
        }
      }
    ],
    "sections": [
      {
        "id": "hero",
        "name": "Campaign hero",
        "selector": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.cta.cmp-cta__homepage-fixed"
        ],
        "style": null,
        "blocks": [
          "hero-promo"
        ],
        "defaultContent": []
      },
      {
        "id": "video",
        "name": "Video hero",
        "selector": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.video.cmp-video__homepage"
        ],
        "style": null,
        "blocks": [
          "video-hero"
        ],
        "defaultContent": []
      },
      {
        "id": "bar-thinking",
        "name": "Our thinking bar",
        "selector": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.cmp-sticky-bar--homepage:has(+ div.dcom-theme2-13)"
        ],
        "style": "bar-green",
        "blocks": [],
        "defaultContent": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.cmp-sticky-bar--homepage h3"
        ]
      },
      {
        "id": "thinking",
        "name": "Latest thinking",
        "selector": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.dcom-theme2-13.hide-promo-lc"
        ],
        "style": "band-grey",
        "blocks": [
          "cards-teaser"
        ],
        "defaultContent": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.dcom-theme2-13.hide-promo-lc div.title-v2 h3"
        ]
      },
      {
        "id": "bar-work",
        "name": "Our work bar",
        "selector": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.cmp-sticky-bar--homepage:has(+ div.allow-peek-effect)"
        ],
        "style": "bar-blue",
        "blocks": [],
        "defaultContent": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.cmp-sticky-bar--homepage h3"
        ]
      },
      {
        "id": "work",
        "name": "Client stories",
        "selector": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid.allow-peek-effect"
        ],
        "style": "band",
        "blocks": [
          "carousel-stories"
        ],
        "defaultContent": []
      },
      {
        "id": "bar-careers",
        "name": "Careers bar",
        "selector": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.cmp-sticky-bar--homepage:has(+ div.responsivegrid div.cmp-cta__standard-img--large)"
        ],
        "style": "bar-teal",
        "blocks": [],
        "defaultContent": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.cmp-sticky-bar--homepage h3"
        ]
      },
      {
        "id": "careers",
        "name": "Careers",
        "selector": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid:has(div.cta.cmp-cta__standard-img--large)"
        ],
        "style": "band",
        "blocks": [
          "columns-media"
        ],
        "defaultContent": []
      }
    ],
    "pageCleanup": {
      "https://www.deloitte.com/us/en.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.vjs-error-display.vjs-modal-dialog",
        "div.vjs-modal-dialog.vjs-hidden",
        "div.responsivegrid.bodyresponsivegridcontainer > div:nth-child(2) > div:nth-child(7) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1)",
        "div.cmp-button__modal",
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
        "div.modal.fade"
      ],
      "https://www.deloitte.com/au/en.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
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
        "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
        "div.modal.fade"
      ]
    }
  };
  var parsers = {
    "hero-promo": parse,
    "video-hero": parse2,
    "cards-teaser": parse3,
    "carousel-stories": parse4,
    "columns-media": parse5
  };
  var sectionTransformers = [homeLateTransformer, transform4, transform3];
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
  var import_home_default = {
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
  return __toCommonJS(import_home_exports);
})();
