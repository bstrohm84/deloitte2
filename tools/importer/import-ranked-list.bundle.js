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

  // tools/importer/import-ranked-list.js
  var import_ranked_list_exports = {};
  __export(import_ranked_list_exports, {
    default: () => import_ranked_list_default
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
  function cardImage(item, document) {
    const imgs = [...item.querySelectorAll("img")];
    const promo = item.ownerDocument.querySelector("div.cmp-sticky-bar--homepage") && item.closest(".hide-promo-lc") && imgs.find((i) => i.closest(".cmp-promo__image") && !i.closest(".cmp-promo__image__format-tag, .cmp-co-branding") && bestSrc(i));
    if (promo) return makeImage(promo, document);
    const img = imgs.find((i) => !i.closest('.cmp-promo__image__format-tag, [class*="icon"]') && bestSrc(i));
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
  function dedupe(label) {
    const words = label.split(" ");
    if (words.length % 2 === 0) {
      const half = words.length / 2;
      const a = words.slice(0, half).join(" ");
      if (a === words.slice(half).join(" ")) return a;
    }
    return label;
  }
  function link(document, href, label) {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = dedupe(label);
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
        const label = text2(el);
        const href = realHref(el);
        const hasBlocks = [...el.children].some((c) => BLOCK_TAGS.has(c.tagName) && c.tagName !== "A");
        if (!hasBlocks) {
          if (label) out.push(para(document, href ? link(document, href, label) : label));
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
      if (href) h.append(link(document, href, title));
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
    const label = text2(item.querySelector(".cmp-promo__content__link-label"));
    if (label && href) body.push(para(document, link(document, href, label)));
    item.querySelectorAll(".cmp-promo__content a[href], .cmp-promo__cta a[href]").forEach((a) => {
      const h = realHref(a);
      if (h && h !== href && text2(a)) body.push(para(document, link(document, h, text2(a))));
    });
    return body;
  }
  function mosaicBody(item, document, href) {
    const body = [];
    const heading = item.querySelector(".cmp-mosaic-grid__title h1, .cmp-mosaic-grid__title h2, .cmp-mosaic-grid__title h3, .cmp-mosaic-grid__title h4, .cmp-mosaic-grid__title h5, .cmp-mosaic-grid__title h6, .cmp-mosaic-grid__title .cmp-title");
    const title = text2(heading);
    if (title) {
      const tag = heading && /^H[1-6]$/.test(heading.tagName) ? heading.tagName.toLowerCase() : "h3";
      const h = document.createElement(tag);
      if (href) h.append(link(document, href, title));
      else h.textContent = title;
      body.push(h);
    }
    const textScope = item.querySelector(".cmp-mosaic-grid__text");
    if (textScope) collect(textScope, document).forEach((n) => body.push(n));
    const cta = text2(item.querySelector(".cmp-mosaic-grid__link"));
    if (cta && href) body.push(para(document, link(document, href, cta)));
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
      if (!hasLink && href && heading) heading.replaceChildren(link(document, href, text2(heading)));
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
    const row = element.querySelector(".cmp-container__row");
    if (!row) return null;
    const cols = [...row.children].filter((c) => c.matches(".aem-GridColumn, .valign-top"));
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
    const heading = element.querySelector(".article-head-left h2, .article-head-left h1");
    if (text2(heading)) {
      const h2 = document.createElement("h2");
      h2.textContent = text2(heading);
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
  function parse2(element, { document, params }) {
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
    } else if (!anyImage && cells.every((row) => row[row.length - 1].some((n) => n.querySelector && n.querySelector("a[href]")))) {
      variant = "link-tile";
    }
    if (variant === "cyan-light") {
      const links = [...element.querySelectorAll("a[href]")].filter((a) => realHref(a) && text2(a));
      if (links.length > 1) cells = links.map((a) => [[para(document, link(document, realHref(a), text2(a)))]]);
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

  // tools/importer/parsers/cards-video.js
  function text3(el) {
    return (el && el.textContent || "").replace(/\s+/g, " ").trim();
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
      if (anchors.some((a) => a.contains(p)) || !text3(p)) return;
      const c = p.cloneNode(true);
      c.querySelectorAll("img, svg, script, style").forEach((n) => n.remove());
      [c, ...c.querySelectorAll("*")].forEach((n) => [...n.attributes].forEach((attr) => {
        if (attr.name !== "href") n.removeAttribute(attr.name);
      }));
      intro.push(c);
    });
    if (intro.length) rows.push([intro]);
    anchors.forEach((a) => {
      const title = text3(a.querySelector(".cmp-di-promo__content__title, h3, h4"));
      const imgEl = [...a.querySelectorAll("img")].find((i) => bestSrc2(i));
      if (!title && !imgEl) return;
      const media = [];
      if (imgEl) {
        const img = document.createElement("img");
        img.src = bestSrc2(imgEl);
        img.alt = imgEl.getAttribute("alt") || title;
        media.push(img);
      }
      const h = document.createElement("h3");
      const href = (a.getAttribute("href") || "").trim();
      if (href && !href.startsWith("#")) {
        const link2 = document.createElement("a");
        link2.href = href;
        link2.textContent = title;
        h.append(link2);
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
    const heading = element.querySelector(".section-heading-col h2, h2");
    if (text3(heading)) {
      const h2 = document.createElement("h2");
      h2.textContent = text3(heading);
      intro.push(h2);
    }
    element.querySelectorAll(".col-intro p").forEach((p) => {
      if (!text3(p)) return;
      const c = document.createElement("p");
      [...p.childNodes].forEach((n) => {
        if (n.nodeType === 3) c.append(n.textContent);
        else if (n.tagName === "A" && n.getAttribute("href")) {
          const a = document.createElement("a");
          a.setAttribute("href", n.getAttribute("href"));
          a.textContent = text3(n);
          c.append(a);
        } else c.append(n.textContent || "");
      });
      intro.push(c);
    });
    if (intro.length) rows.push([intro]);
    boxes.forEach((box) => {
      const title = text3(box.querySelector("h3, h4, .promo-col"));
      const imgEl = [...box.querySelectorAll("img")].find((i) => bestSrc2(i));
      if (!title && !imgEl) return;
      const media = [];
      if (imgEl) {
        const img = document.createElement("img");
        img.src = bestSrc2(imgEl);
        img.alt = imgEl.getAttribute("alt") || title;
        media.push(img);
      }
      const body = [];
      const h = document.createElement("h3");
      const href = (box.getAttribute("href") || "").trim();
      if (href && !href.startsWith("#") && !/^javascript:/i.test(href)) {
        const link2 = document.createElement("a");
        link2.href = href;
        link2.textContent = title;
        h.append(link2);
      } else {
        h.textContent = title;
      }
      body.push(h);
      const meta = [...box.querySelectorAll(".article-footer .pub-date, .article-footer .read-time")].map(text3).filter(Boolean);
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
  function parse3(element, { document, params }) {
    if (!element.querySelector("li.vjs-playlist-item, a.cmp-promo-tracking") && element.querySelector("a.article-box") && parseArticleBoxVideos(element, document)) return;
    if (!element.querySelector("li.vjs-playlist-item") && parseDiPromoVideos(element, document)) return;
    const playlist = readPlaylist(element);
    const used = /* @__PURE__ */ new Set();
    const items = [...element.querySelectorAll("li.vjs-playlist-item")];
    const rows = [];
    items.forEach((item, index) => {
      const name = text3(item.querySelector(".vjs-playlist-name, cite"));
      const imgEl = [...item.querySelectorAll("img")].find((i) => bestSrc2(i));
      if (!name && !imgEl) return;
      let entry = playlist.find((p, i) => !used.has(i) && p && p.name && p.name.trim() === name);
      if (!entry && playlist[index] && !used.has(index)) entry = playlist[index];
      if (entry) used.add(playlist.indexOf(entry));
      const media = [];
      if (imgEl) {
        const img = document.createElement("img");
        img.src = bestSrc2(imgEl);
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
      const duration = text3(item.querySelector(".vjs-playlist-duration, time")) || formatDuration(entry && entry.duration);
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
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-video", cells: rows });
    element.replaceWith(block);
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
  function text4(el) {
    return (el.textContent || "").replace(/\s+/g, " ").trim();
  }
  function realHref2(a) {
    if (!a) return null;
    const href = (a.getAttribute("href") || "").trim();
    if (!href || href === "#" || /^javascript:/i.test(href)) return null;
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
  function makeImage2(img, document) {
    const url = bestSrc3(img);
    if (!url) return null;
    const out = document.createElement("img");
    out.src = url;
    out.alt = img.getAttribute("alt") || "";
    return out;
  }
  function clean2(node) {
    node.querySelectorAll('img, picture, svg, i[class*="icon"], script, style, button').forEach((n) => n.remove());
    node.querySelectorAll("a").forEach((a) => {
      if (!text4(a)) a.remove();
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
        if (!text4(el)) return;
        if (skip.some((s) => el.contains(s))) {
          [...el.children].forEach(walk);
          return;
        }
        out.push(clean2(el.cloneNode(true)));
        return;
      }
      if (el.matches && el.matches(".cmp-di-promo__content__details, .cmp-di-article-info__content")) {
        const t = text4(el);
        if (t) {
          const p = document.createElement("p");
          p.textContent = t;
          out.push(p);
        }
        return;
      }
      if (el.classList && el.classList.contains("cmp-title") && !el.querySelector("h1, h2, h3, h4, h5, h6") && text4(el)) {
        const h = document.createElement("h3");
        h.textContent = text4(el);
        out.push(h);
        return;
      }
      const hasBlockChild = [...el.children].some((c) => BLOCK_TAGS2.has(c.tagName));
      if (!hasBlockChild) {
        if (!text4(el)) return;
        if (el.tagName === "A") {
          const href = realHref2(el);
          const p2 = document.createElement("p");
          if (href) {
            const a = document.createElement("a");
            a.href = href;
            a.textContent = text4(el);
            p2.append(a);
          } else {
            p2.textContent = text4(el);
          }
          out.push(p2);
          return;
        }
        const p = document.createElement("p");
        [...el.childNodes].forEach((n) => p.append(n.cloneNode(true)));
        clean2(p);
        if (text4(p)) out.push(p);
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
    const srcImg = [...item.querySelectorAll("img")].find((img2) => bestSrc3(img2));
    const img = srcImg ? makeImage2(srcImg, document) : null;
    if (img && kind === DI_PROMO_ITEM && /media\.deloitte\.com\/is\/image\/[^?]+:\d+-x-\d+/.test(img.src)) {
      img.src = img.src.replace(/:(\d+)-x-(\d+)/, ":660-x-660").replace(/&(wid|hei)=\d+/g, "");
    }
    const contentRoot = kind === DI_PROMO_ITEM ? item.querySelector("div.cmp-di-promo__content") || item : item;
    const body = collect2(contentRoot, document);
    if (!body.some((n) => n.querySelector && n.querySelector("a[href]")) && !body.some((n) => n.tagName === "A")) {
      const href = [...item.querySelectorAll("a")].map(realHref2).find(Boolean);
      const heading = body.find((n) => /^H[1-6]$/.test(n.tagName));
      if (href && heading) {
        const a = document.createElement("a");
        a.href = href;
        a.textContent = text4(heading);
        heading.replaceChildren(a);
      }
    }
    if (kind === DI_PROMO_ITEM && item !== contentRoot) {
      item.querySelectorAll(".cmp-di-link-list ul, .cmp-di-link-list ol").forEach((list) => {
        if (list.parentElement && list.parentElement.closest(".cmp-di-link-list ul, .cmp-di-link-list ol")) return;
        if (text4(list)) body.push(clean2(list.cloneNode(true)));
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
      h.textContent = text4(col.querySelector(".email-heading"));
      body.push(h);
      col.querySelectorAll(".email-subheading").forEach((p) => {
        if (!text4(p)) return;
        const c = document.createElement("p");
        c.textContent = text4(p);
        body.push(c);
      });
      col.querySelectorAll("a[href]").forEach((a) => {
        if (!text4(a)) return;
        const p = document.createElement("p");
        const link2 = document.createElement("a");
        link2.setAttribute("href", a.getAttribute("href"));
        link2.textContent = text4(a);
        p.append(link2);
        body.push(p);
      });
      return [body];
    });
    element.replaceWith(WebImporter.Blocks.createBlock(document, { name: "cards-recognition (connected)", cells }));
    return true;
  }
  function parse4(element, { document, params }) {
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
        return item.querySelector("img") && (!fig || !text4(fig)) && item.querySelector("a[href]");
      });
      if (logoTiles) variant = "boxed";
    }
    const preamble = kind === "single" ? [] : collect2(element, document, items);
    const name = variant ? `cards-recognition (${variant})` : "cards-recognition";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    if (preamble.length) {
      const frag = document.createElement("div");
      preamble.forEach((n) => frag.append(n));
      element.before(...frag.childNodes);
    }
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

  // tools/importer/transformers/deloitte-top10.js
  var DROP = [
    "#diclWrapper #loader-overlay",
    "#diclWrapper #dicl-nav",
    "#diclWrapper #newsletter",
    "#diclWrapper #dicl-sticky-menu",
    "#diclWrapper #editor",
    "#diclWrapper #topParallax",
    "#diclWrapper #dicl-leader-container",
    "#diclWrapper #top-articles .sort",
    "#diclWrapper .popup",
    "#diclWrapper .popup-backdrop"
  ];
  function syncGet(url) {
    try {
      const xhr = new XMLHttpRequest();
      xhr.open("GET", url, false);
      xhr.send(null);
      return xhr.status >= 200 && xhr.status < 300 ? xhr.responseText : "";
    } catch (e) {
      return "";
    }
  }
  function parseCsv(textIn) {
    const rows = [];
    let row = [];
    let field = "";
    let quoted = false;
    const s = textIn.replace(/^\uFEFF/, "");
    for (let i = 0; i < s.length; i += 1) {
      const c = s[i];
      if (quoted) {
        if (c === '"' && s[i + 1] === '"') {
          field += '"';
          i += 1;
        } else if (c === '"') quoted = false;
        else field += c;
      } else if (c === '"') quoted = true;
      else if (c === ",") {
        row.push(field);
        field = "";
      } else if (c === "\n" || c === "\r") {
        if (c === "\r" && s[i + 1] === "\n") i += 1;
        row.push(field);
        field = "";
        if (row.some((f) => f !== "")) rows.push(row);
        row = [];
      } else field += c;
    }
    row.push(field);
    if (row.some((f) => f !== "")) rows.push(row);
    if (!rows.length) return [];
    const head = rows.shift().map((h) => h.trim());
    return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, (r[i] || "").trim()])));
  }
  function csvUrl(document) {
    const inPage = (document.documentElement.innerHTML.match(/https?:\/\/[^"'\s)]+top-10[^"'\s)]*\.csv/) || [])[0];
    if (inPage) return inPage;
    const scripts = [...document.querySelectorAll('script[src*="/top-10/js/"]')].map((s) => s.src);
    for (let i = 0; i < scripts.length; i += 1) {
      const js = syncGet(scripts[i]);
      const m = js.match(/https?:\/\/[^"'\s)]+\.csv/);
      if (m) return m[0];
    }
    return "";
  }
  function attachCardData(document) {
    const boxes = [...document.querySelectorAll("#top-articles .article-box[data-key]")];
    if (!boxes.length || typeof XMLHttpRequest === "undefined") return;
    const url = csvUrl(document);
    if (!url) return;
    const data = parseCsv(syncGet(url));
    boxes.forEach((box) => {
      const entry = data.find((d) => String(d.key) === box.getAttribute("data-key"));
      if (!entry) return;
      const href = entry.readArticleLink || "";
      if (href && !/^javascript:/i.test(href)) box.setAttribute("data-excat-href", href);
      if (entry.popupDesc) box.setAttribute("data-excat-desc", entry.popupDesc.replace(/<[^>]+>/g, "").trim());
    });
  }
  function afterTransform(document) {
    document.querySelectorAll('iframe[src*="google.com/recaptcha"], a[href*="google.com/recaptcha"]').forEach((el) => {
      const p = el.parentElement;
      el.remove();
      if (p && p.tagName === "P" && !p.textContent.trim() && !p.children.length) p.remove();
    });
    document.querySelectorAll('meta[content*="/is/image/null"]').forEach((m) => m.remove());
  }
  function transform2(hookName, element, payload) {
    const document = element && element.ownerDocument || payload && payload.document;
    if (!document) return;
    if (hookName === "afterTransform") {
      if (payload && payload.template && payload.template.name === "ranked-list") afterTransform(document);
      return;
    }
    if (hookName !== "beforeTransform" || !document.querySelector("#diclWrapper")) return;
    attachCardData(document);
    DROP.forEach((selector) => {
      try {
        document.querySelectorAll(selector).forEach((el) => el.setAttribute("data-excat-drop", ""));
      } catch (e) {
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
  function transform3(hookName, element, payload) {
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
  function transform4(hookName, element, payload) {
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
  function transform5(hookName, element, payload) {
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

  // tools/importer/import-ranked-list.js
  var PAGE_TEMPLATE = {
    "name": "ranked-list",
    "urls": [
      "https://www.deloitte.com/us/en/insights/top-10-business-insights.html"
    ],
    "description": "Sortable list page of expandable accordion items with teaser and recognition cards",
    "blocks": [
      {
        "name": "ins-intro",
        "instances": [
          "div.htmlfragment #diclWrapper > section#banner:has(h1)"
        ]
      },
      {
        "name": "cards-teaser",
        "instances": [
          "div.htmlfragment #diclWrapper > section#top-articles:has(.article-box)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/insights/top-10-business-insights.html": [
            "#top-articles"
          ]
        }
      },
      {
        "name": "cards-video",
        "instances": [
          "div.htmlfragment #diclWrapper > section#more-insights-for-you:has(a.article-box)"
        ]
      },
      {
        "name": "cards-recognition",
        "instances": [
          "div.htmlfragment #diclWrapper > section#connected:has(.email-heading)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/insights/top-10-business-insights.html": [
            "#connected"
          ]
        }
      }
    ],
    "sections": [
      {
        "id": "page-intro",
        "name": "Page intro",
        "selector": [
          "div.htmlfragment #diclWrapper > section#banner"
        ],
        "style": null,
        "blocks": [
          "ins-intro"
        ],
        "defaultContent": []
      },
      {
        "id": "top-10",
        "name": "Top 10 list",
        "selector": [
          "div.htmlfragment #diclWrapper > section#top-articles"
        ],
        "style": null,
        "blocks": [
          "cards-teaser"
        ],
        "defaultContent": [
          "#top-articles div.article-head-left",
          "#top-articles div.article-head-right h4"
        ]
      },
      {
        "id": "more-insights",
        "name": "More insights for you",
        "selector": [
          "div.htmlfragment #diclWrapper > section#more-insights-for-you"
        ],
        "style": null,
        "blocks": [
          "cards-video"
        ],
        "defaultContent": []
      },
      {
        "id": "connected",
        "name": "Get connected",
        "selector": [
          "div.htmlfragment #diclWrapper > section#connected"
        ],
        "style": "light-grey",
        "blocks": [
          "cards-recognition"
        ],
        "defaultContent": []
      }
    ],
    "pageCleanup": {
      "https://www.deloitte.com/us/en/insights/top-10-business-insights.html": [
        "div.cmp-di-header.dcom-theme2-5",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "body.di-branded-landing-page.page > div:nth-child(15)",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.di-main__popup",
        "div.topArticle-popup",
        "#dicl-article-container",
        "div.leader-modal"
      ]
    }
  };
  var parsers = {
    "ins-intro": parse,
    "cards-teaser": parse2,
    "cards-video": parse3,
    "cards-recognition": parse4
  };
  var sectionTransformers = [transform5, transform4];
  var fragmentTransformers = [];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var correctionTransformers = [];
  var transformers = [transform, transform2, transform3, ...lateTransformers, ...correctionTransformers];
  var earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
  var CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));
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
  var import_ranked_list_default = {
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
  return __toCommonJS(import_ranked_list_exports);
})();
