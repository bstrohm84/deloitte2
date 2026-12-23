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

  // tools/importer/import-insights-home.js
  var import_insights_home_exports = {};
  __export(import_insights_home_exports, {
    default: () => import_insights_home_default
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

  // tools/importer/parsers/insights-mosaic.js
  var PANEL_SELECTOR = "div.cmp-di-promo-container-wrapper:has(.cmp-title__text), div.cmp-di-link-list__content";
  function text2(el) {
    return (el && el.textContent ? el.textContent : "").replace(/\s+/g, " ").trim();
  }
  function realHref(a) {
    if (!a) return null;
    const href = (a.getAttribute("href") || "").trim();
    if (!href || href.startsWith("#") || /^javascript:/i.test(href)) return null;
    return href;
  }
  function bestSrc(img) {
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
  function linked(document, tag, label, href) {
    const h = document.createElement(tag);
    if (href) {
      const a = document.createElement("a");
      a.href = href;
      a.textContent = label;
      h.append(a);
    } else {
      h.textContent = label;
    }
    return h;
  }
  function para(document, value) {
    const p = document.createElement("p");
    p.textContent = value;
    return p;
  }
  function metaLine(promo) {
    const details = promo.querySelector(".cmp-di-promo__content__details");
    if (!details) return "";
    const parts = [...details.children].filter((c) => !c.classList.contains("cmp-di-promo-divider")).map(text2).filter(Boolean);
    return parts.join(" \u2022 ");
  }
  function promoBody(document, anchor, headingTag) {
    const out = [];
    const content = anchor.querySelector(".cmp-di-promo__content") || anchor;
    const title = text2(content.querySelector(".cmp-di-promo__content__title, h1, h2, h3, h4"));
    if (!title) return out;
    out.push(linked(document, headingTag, title, realHref(anchor)));
    const dek = text2(content.querySelector(".cmp-di-promo__content__desc, p"));
    if (dek) out.push(para(document, dek));
    const meta = metaLine(content);
    if (meta) out.push(para(document, meta));
    return out;
  }
  function storyRow(document, anchor) {
    const body = promoBody(document, anchor, "h3");
    if (!body.length) return null;
    const imgEl = [...anchor.querySelectorAll("img")].find((i) => bestSrc(i));
    const media = [];
    if (imgEl) {
      const img = document.createElement("img");
      img.src = bestSrc(imgEl);
      img.alt = imgEl.getAttribute("alt") || "";
      media.push(img);
    }
    return media.length ? [media, body] : [body];
  }
  function panelCell(document, panel) {
    const out = [];
    if (panel.matches("div.cmp-di-link-list__content")) {
      const label2 = text2(panel.querySelector(".cmp-di-link-list__content__title, h2, h3, h4"));
      if (label2) out.push(para(document, label2));
      panel.querySelectorAll(":scope .cmp-di-link-list__content__desc").forEach((d) => {
        if (d.closest("li")) return;
        const t = text2(d);
        if (t) out.push(para(document, t));
      });
      const list = panel.querySelector("ol, ul");
      if (list) {
        const l = document.createElement(list.tagName.toLowerCase());
        list.querySelectorAll(":scope > li").forEach((li) => {
          const item = document.createElement("li");
          const a = li.querySelector("a[href]");
          const label3 = text2(li.querySelector(".cmp-di-link-list__content__list-item-label") || a || li);
          if (!label3) return;
          if (realHref(a)) {
            const link = document.createElement("a");
            link.href = realHref(a);
            link.textContent = label3;
            item.append(link);
          } else {
            const strong = document.createElement("strong");
            strong.textContent = label3;
            item.append(strong);
          }
          const desc = text2(li.querySelector(".cmp-di-link-list__content__desc"));
          if (desc) {
            item.append(document.createElement("br"));
            item.append(desc);
          }
          l.append(item);
        });
        if (l.children.length) out.push(l);
      }
      return out;
    }
    const label = text2(panel.querySelector(".cmp-title__text"));
    if (label) out.push(para(document, label));
    panel.querySelectorAll("a.cmp-promo-tracking").forEach((a) => out.push(...promoBody(document, a, "h4")));
    return out;
  }
  function parse2(element, { document }) {
    const panels = [...element.querySelectorAll(PANEL_SELECTOR)].filter((p, i, all) => !all.some((o) => o !== p && o.contains(p)));
    const inPanel = (el) => panels.some((p) => p.contains(el));
    const anchors = [...element.querySelectorAll("a.cmp-promo-tracking")].filter((a) => !inPanel(a) && !a.closest(".slick-cloned"));
    const seen = /* @__PURE__ */ new Set();
    const cells = [];
    anchors.forEach((a) => {
      const key = realHref(a) || text2(a);
      if (seen.has(key)) return;
      seen.add(key);
      const row = storyRow(document, a);
      if (row) cells.push(row);
    });
    panels.forEach((p) => {
      const cell = panelCell(document, p);
      if (cell.length) cells.push([cell]);
    });
    if (!cells.length) return;
    const block = WebImporter.Blocks.createBlock(document, { name: "insights-mosaic", cells });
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
        const link = document.createElement("a");
        link.href = href;
        link.textContent = title;
        h.append(link);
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
        const link = document.createElement("a");
        link.href = href;
        link.textContent = title;
        h.append(link);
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

  // tools/importer/parsers/columns-text.js
  var JUNK = [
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
  var HIDDEN = ".cmp-layout-container--hide, .cmp-cta--hide, .display-none";
  var ICON_LABELS = [
    [/linkedin/i, "LinkedIn"],
    [/twitter|icon-x\b/i, "X"],
    [/facebook/i, "Facebook"],
    [/instagram/i, "Instagram"],
    [/youtube/i, "YouTube"],
    [/mail|envelope/i, "Email"]
  ];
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
    const src = bestSrc3(img);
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
  function stripAttrs(root) {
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
  function cellContent(document, scope) {
    const clone = scope.cloneNode(true);
    clone.querySelectorAll(JUNK).forEach((n) => n.remove());
    clone.querySelectorAll(HIDDEN).forEach((n) => {
      if (n !== clone) n.remove();
    });
    const out = [];
    const walk = (node, href) => {
      [...node.children].forEach((child) => {
        const tag = child.tagName;
        if (tag === "IMG") {
          const img = cleanImg(document, child);
          if (img) out.push(img);
          return;
        }
        if (/^H[1-6]$/.test(tag)) {
          const label = text4(child);
          if (!label) return;
          const h = document.createElement(tag === "H1" ? "h2" : tag.toLowerCase());
          const inner = child.querySelector("a");
          const link = realHref2(inner) || href;
          if (link) {
            const a = document.createElement("a");
            a.href = link;
            a.textContent = label;
            h.append(a);
          } else {
            h.textContent = label;
          }
          out.push(h);
          return;
        }
        if (["P", "UL", "OL", "TABLE", "BLOCKQUOTE"].includes(tag)) {
          if (!text4(child) && !child.querySelector("img")) return;
          const c = child.cloneNode(true);
          c.querySelectorAll("a").forEach((a) => {
            if (text4(a)) return;
            const label = iconLabel(a);
            if (label && realHref2(a)) a.textContent = label;
            else if (!a.querySelector("img")) a.remove();
          });
          c.querySelectorAll("img").forEach((i) => {
            const ci = cleanImg(document, i);
            if (ci) i.replaceWith(ci);
            else i.remove();
          });
          stripAttrs(c);
          out.push(c);
          return;
        }
        if (tag === "A") {
          const link = realHref2(child);
          if (isBlockish(child)) {
            walk(child, link || href);
            return;
          }
          const label = text4(child) || iconLabel(child);
          if (!link || !label) return;
          const a = document.createElement("a");
          a.href = link;
          a.textContent = label;
          const p = document.createElement("p");
          p.append(a);
          out.push(p);
          return;
        }
        if (hasOwnText(child) && !child.querySelector("h1, h2, h3, h4, h5, h6, p, div, ul, ol")) {
          const p = document.createElement("p");
          p.textContent = text4(child);
          out.push(p);
          return;
        }
        walk(child, href);
      });
    };
    walk(clone, realHref2(clone.tagName === "A" ? clone : null));
    const firstImg = out.findIndex((n) => n.tagName === "IMG");
    if (firstImg > 0) out.unshift(out.splice(firstImg, 1)[0]);
    return out;
  }
  function visible(element, n) {
    const h = n.closest(HIDDEN);
    return !h || !element.contains(h) || h === element;
  }
  function qsa(element, selector) {
    return [...element.querySelectorAll(selector)].filter((n) => visible(element, n));
  }
  function directCols(row) {
    return [...row.children].filter((c) => !c.matches(".cmp-sticky-bar__breaker, .ghost, script, style") && (text4(c) || c.querySelector("img")));
  }
  var DI_MARKERS = ".cmp-di-promo, .cmp-di-link-list, .cmp-di-text, .cmp-di-title, .cmp-di-subtitle";
  function gridSpan(col) {
    const m = (col.className || "").match(/aem-GridColumn--default--(\d+)/);
    return m ? Number(m[1]) : 0;
  }
  function diColumns(document, element) {
    if (!qsa(element, DI_MARKERS).length) return null;
    const grids = [element, ...element.querySelectorAll(".aem-Grid")].filter((g) => visible(element, g) && directCols(g).length >= 2);
    const grid = grids[0];
    if (!grid) return null;
    element.querySelectorAll("b > br:last-child, strong > br:last-child").forEach((br) => br.parentElement.after(br));
    element.querySelectorAll(".cmp-di-promo__content__details").forEach((d) => {
      const parts = [...d.children].filter((c) => !c.classList.contains("cmp-di-promo-divider")).map(text4).filter(Boolean);
      const p = document.createElement("p");
      p.textContent = parts.join(" \u2022 ");
      d.replaceWith(p);
    });
    const colEls = directCols(grid);
    const rows = [];
    let row = [];
    let used = 0;
    colEls.forEach((c) => {
      const content = cellContent(document, c);
      if (!content.length) return;
      const span = gridSpan(c);
      if (row.length && span && used + span > 12) {
        rows.push(row);
        row = [];
        used = 0;
      }
      row.push(content);
      used += span;
    });
    if (row.length) rows.push(row);
    const count = rows.reduce((n, r) => n + r.length, 0);
    if (count < 2) return null;
    let variant = "image-panel";
    if (colEls.some((c) => c.matches(".cmp-di-sectional-divider__vertical-band-right-black"))) variant = "topic-links";
    else if (element.closest(".cmp-di-layout-container-background--light-gray")) variant = "grey";
    return { variant, cols: rows[0], rows };
  }
  function collect(document, element) {
    const reveal = qsa(element, ".cmp-card-reveal")[0] || (element.matches(".cmp-card-reveal") ? element : null);
    if (reveal) {
      const cols = [];
      const intro = reveal.querySelector(".cmp-card-reveal__content");
      if (intro) cols.push(cellContent(document, intro));
      reveal.querySelectorAll(".cmp-card-reveal__item").forEach((item) => cols.push(cellContent(document, item)));
      return { variant: "image", cols: cols.filter((c) => c.length) };
    }
    const items = qsa(element, ".cmp-promo-container__content-item").filter((i) => {
      const outer = i.parentElement.closest(".cmp-promo-container__content-item");
      return !outer || !element.contains(outer);
    });
    if (items.length) {
      const cols = items.map((i) => cellContent(document, i)).filter((c) => c.length);
      let variant = null;
      if (qsa(element, ".cmp-profile-promo").length) variant = "alt";
      else if (qsa(element, ".box-shadow, .cmp-promo--featured-primary").length) variant = "shadow";
      return { variant, cols };
    }
    const row = element.matches(".cmp-container__row") ? element : qsa(element, ".cmp-container__row")[0];
    if (row) {
      const cols = directCols(row).map((c) => cellContent(document, c)).filter((c) => c.length);
      if (cols.length >= 2) return { variant: cols.length >= 3 ? "alt-2" : null, cols };
    }
    const di = diColumns(document, element);
    if (di) return di;
    const only = cellContent(document, element);
    return { variant: null, cols: only.length ? [only] : [] };
  }
  function parse4(element, { document, params }) {
    const { variant, cols, rows } = collect(document, element);
    if (!cols.length) return;
    const name = variant ? `columns-text (${variant})` : "columns-text";
    const block = WebImporter.Blocks.createBlock(document, { name, cells: rows || [cols] });
    element.replaceWith(block);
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
  function text5(el) {
    return (el.textContent || "").replace(/\s+/g, " ").trim();
  }
  function realHref3(a) {
    if (!a) return null;
    const href = (a.getAttribute("href") || "").trim();
    if (!href || href === "#" || /^javascript:/i.test(href)) return null;
    return href;
  }
  function bestSrc4(img) {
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
    const url = bestSrc4(img);
    if (!url) return null;
    const out = document.createElement("img");
    out.src = url;
    out.alt = img.getAttribute("alt") || "";
    return out;
  }
  function clean(node) {
    node.querySelectorAll('img, picture, svg, i[class*="icon"], script, style, button').forEach((n) => n.remove());
    node.querySelectorAll("a").forEach((a) => {
      if (!text5(a)) a.remove();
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
      if (SKIP_TAGS.has(el.tagName)) return;
      if (el.tagName === "IMG" || el.tagName === "PICTURE") return;
      if (KEEP_TAGS.has(el.tagName)) {
        if (!text5(el)) return;
        if (skip.some((s) => el.contains(s))) {
          [...el.children].forEach(walk);
          return;
        }
        out.push(clean(el.cloneNode(true)));
        return;
      }
      if (el.matches && el.matches(".cmp-di-promo__content__details, .cmp-di-article-info__content")) {
        const t = text5(el);
        if (t) {
          const p = document.createElement("p");
          p.textContent = t;
          out.push(p);
        }
        return;
      }
      if (el.classList && el.classList.contains("cmp-title") && !el.querySelector("h1, h2, h3, h4, h5, h6") && text5(el)) {
        const h = document.createElement("h3");
        h.textContent = text5(el);
        out.push(h);
        return;
      }
      const hasBlockChild = [...el.children].some((c) => BLOCK_TAGS.has(c.tagName));
      if (!hasBlockChild) {
        if (!text5(el)) return;
        if (el.tagName === "A") {
          const href = realHref3(el);
          const p2 = document.createElement("p");
          if (href) {
            const a = document.createElement("a");
            a.href = href;
            a.textContent = text5(el);
            p2.append(a);
          } else {
            p2.textContent = text5(el);
          }
          out.push(p2);
          return;
        }
        const p = document.createElement("p");
        [...el.childNodes].forEach((n) => p.append(n.cloneNode(true)));
        clean(p);
        if (text5(p)) out.push(p);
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
    const srcImg = [...item.querySelectorAll("img")].find((img2) => bestSrc4(img2));
    const img = srcImg ? makeImage(srcImg, document) : null;
    if (img && kind === DI_PROMO_ITEM && /media\.deloitte\.com\/is\/image\/[^?]+:\d+-x-\d+/.test(img.src)) {
      img.src = img.src.replace(/:(\d+)-x-(\d+)/, ":660-x-660").replace(/&(wid|hei)=\d+/g, "");
    }
    const contentRoot = kind === DI_PROMO_ITEM ? item.querySelector("div.cmp-di-promo__content") || item : item;
    const body = collect2(contentRoot, document);
    if (!body.some((n) => n.querySelector && n.querySelector("a[href]")) && !body.some((n) => n.tagName === "A")) {
      const href = [...item.querySelectorAll("a")].map(realHref3).find(Boolean);
      const heading = body.find((n) => /^H[1-6]$/.test(n.tagName));
      if (href && heading) {
        const a = document.createElement("a");
        a.href = href;
        a.textContent = text5(heading);
        heading.replaceChildren(a);
      }
    }
    if (kind === DI_PROMO_ITEM && item !== contentRoot) {
      item.querySelectorAll(".cmp-di-link-list ul, .cmp-di-link-list ol").forEach((list) => {
        if (list.parentElement && list.parentElement.closest(".cmp-di-link-list ul, .cmp-di-link-list ol")) return;
        if (text5(list)) body.push(clean(list.cloneNode(true)));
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
      h.textContent = text5(col.querySelector(".email-heading"));
      body.push(h);
      col.querySelectorAll(".email-subheading").forEach((p) => {
        if (!text5(p)) return;
        const c = document.createElement("p");
        c.textContent = text5(p);
        body.push(c);
      });
      col.querySelectorAll("a[href]").forEach((a) => {
        if (!text5(a)) return;
        const p = document.createElement("p");
        const link = document.createElement("a");
        link.setAttribute("href", a.getAttribute("href"));
        link.textContent = text5(a);
        p.append(link);
        body.push(p);
      });
      return [body];
    });
    element.replaceWith(WebImporter.Blocks.createBlock(document, { name: "cards-recognition (connected)", cells }));
    return true;
  }
  function parse5(element, { document, params }) {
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
        return item.querySelector("img") && (!fig || !text5(fig)) && item.querySelector("a[href]");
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

  // tools/importer/import-insights-home.js
  var PAGE_TEMPLATE = {
    "name": "insights-home",
    "urls": [
      "https://www.deloitte.com/global/en/insights.html",
      "https://www.deloitte.com/us/en/insights.html",
      "https://www.deloitte.com/us/en/insights/research-centers.html"
    ],
    "description": "Deloitte Insights front page: featured content mosaic, video cards, text columns and research tiles",
    "blocks": [
      {
        "name": "ins-intro",
        "instances": [
          "div.bodyresponsivegridcontainer div.content-width-di:has(div.cmp-di-title__page-intro)",
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-di:not(.cmp-di-promo-divider--section):has(div.cmp-di-link-list__content) > div.aem-Grid > div.responsivegrid:has(div.cmp-di-title):not(:has(a.cmp-promo-tracking))"
        ]
      },
      {
        "name": "insights-mosaic",
        "instances": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-di:not(.cmp-di-promo-divider--section) > div.aem-Grid > div.responsivegrid:has(div.cmp-di-link-list__content):has(a.cmp-promo-tracking)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/global/en/insights.html": [
            "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(1) > div > div.responsivegrid.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0"
          ],
          "https://www.deloitte.com/us/en/insights.html": [
            "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(1) > div > div.responsivegrid.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0"
          ]
        }
      },
      {
        "name": "cards-video",
        "instances": [
          'div.bodyresponsivegridcontainer div.responsivegrid:has(> div.aem-Grid > div.responsivegrid > div.aem-Grid > div.cmp-di-text):has(a.cmp-promo-tracking[href*="youtube.com/watch"])'
        ],
        "pageInstances": {
          "https://www.deloitte.com/global/en/insights.html": [
            "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-di.pt-5.pb-5.no-float.aem-GridColumn--phone--hide.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0 > div > div:nth-child(3)"
          ],
          "https://www.deloitte.com/us/en/insights.html": [
            "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-di.pt-5.pb-5.no-float.aem-GridColumn--phone--hide.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0 > div > div:nth-child(3)"
          ]
        }
      },
      {
        "name": "columns-text",
        "instances": [
          "div.cmp-di-layout-container-background--light-blue div.responsivegrid:has(> div.aem-Grid > div.aem-GridColumn--default--7 + div.aem-GridColumn--phone--hide.aem-GridColumn--default--5)",
          "div.cmp-di-promo-divider--section div.responsivegrid:has(> div.aem-Grid > div.cmp-di-sectional-divider__vertical-band-right-black)",
          "div.cmp-di-layout-container-background--light-gray div.responsivegrid:has(> div.aem-Grid > div.cmp-di-sectional-divider__vertical-band-right):not(:has(div.promo))"
        ],
        "pageInstances": {
          "https://www.deloitte.com/global/en/insights.html": [
            "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.pt-5.pb-5.cmp-di-layout-container-background--light-blue.pt-mob-4.pb-mob-4.no-float.cmp-di-layout-container-background.aem-GridColumn.aem-GridColumn--default--12",
            "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-di.pt-5.pb-5.pt-mob-4.pb-mob-2.no-float.cmp-di-promo-divider--section.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div:nth-child(3)",
            "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.cmp-di-layout-container-background--light-gray.aem-GridColumn--phone--hide.no-float.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0"
          ],
          "https://www.deloitte.com/us/en/insights.html": [
            "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.pt-5.pb-5.cmp-di-layout-container-background--light-blue.pt-mob-4.pb-mob-4.no-float.cmp-di-layout-container-background.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div > div > div.responsivegrid.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--default--9.aem-GridColumn.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div > div:nth-child(3)",
            "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-di.pt-5.pb-5.pt-mob-4.pb-mob-2.no-float.cmp-di-promo-divider--section.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div:nth-child(3)",
            "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.cmp-di-layout-container-background--light-gray.aem-GridColumn--phone--hide.no-float.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0"
          ]
        }
      },
      {
        "name": "cards-recognition",
        "instances": [
          "div.bodyresponsivegridcontainer div.responsivegrid:has(> div.aem-Grid > div.cmp-di-sectional-divider__vertical-band-right > div.aem-Grid > div.promo + div.cmp-di-link-list)",
          "div.bodyresponsivegridcontainer div.promocontainer:has(div.cmp-di-promo-container__header):has(div.cmp-di-promo):not(div.content-width-di:has(div.cmp-di-link-list__content) *):not(div.cmp-di-layout-container-background--light-blue *)"
        ],
        "pageInstances": {
          "https://www.deloitte.com/global/en/insights.html": [
            "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.pt-5.pb-5.mt-5.mt-mob-0.pt-mob-4.pl-mob-2.pr-mob-2.pl-tab-0.pr-tab-0.pb-mob-0.cmp-di-layout-container-background--light-gray.no-float.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div:nth-child(3)"
          ],
          "https://www.deloitte.com/us/en/insights.html": [
            "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.pt-5.pb-5.mt-5.mt-mob-0.pt-mob-4.pl-mob-2.pr-mob-2.pl-tab-0.pr-tab-0.pb-mob-0.cmp-di-layout-container-background--light-gray.no-float.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div:nth-child(3)"
          ],
          "https://www.deloitte.com/us/en/insights/research-centers.html": [
            "#promo-container--29db24c9 > div > div.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.cmp-di-promo-container__content-item",
            "#promo-container--3205c35a > div > div.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.cmp-di-promo-container__content-item > div > div:nth-child(1)",
            "#promo-container--3205c35a > div > div.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.cmp-di-promo-container__content-item > div > div:nth-child(2)"
          ]
        }
      }
    ],
    "sections": [
      {
        "id": "featured",
        "name": "Insights intro and featured mosaic",
        "selector": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-di:not(.cmp-di-promo-divider--section):has(div.cmp-di-link-list__content)"
        ],
        "style": null,
        "blocks": [
          "ins-intro",
          "insights-mosaic"
        ],
        "defaultContent": [
          "div.cmp-di-title",
          "div.cmp-di-subtitle"
        ]
      },
      {
        "id": "page-intro",
        "name": "Page intro (title, subtitle)",
        "selector": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-di:has(div.cmp-di-title__page-intro)"
        ],
        "style": null,
        "blocks": [
          "ins-intro"
        ],
        "defaultContent": [
          "div.cmp-di-title__page-intro",
          "div.cmp-di-subtitle"
        ]
      },
      {
        "id": "spotlight",
        "name": "Spotlight topics (grey band)",
        "selector": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.cmp-di-layout-container-background--light-gray:has(div.promo):not(.aem-GridColumn--phone--hide)"
        ],
        "style": "light-grey",
        "blocks": [
          "cards-recognition"
        ],
        "defaultContent": [
          "div.cmp-di-title"
        ]
      },
      {
        "id": "videos",
        "name": "Videos",
        "selector": [
          'div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-di:has(a.cmp-promo-tracking[href*="youtube.com/watch"])'
        ],
        "style": null,
        "blocks": [
          "cards-video"
        ],
        "defaultContent": [
          "div.cmp-di-title",
          "div.cmp-di-subtitle"
        ]
      },
      {
        "id": "top-10",
        "name": "Top 10 Insights (light blue band)",
        "selector": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.cmp-di-layout-container-background--light-blue"
        ],
        "style": "light-blue",
        "blocks": [
          "columns-text"
        ],
        "defaultContent": [
          "div.cmp-di-title",
          "div.cmp-di-subtitle",
          "div.image"
        ]
      },
      {
        "id": "collections",
        "name": "Research centers / latest collections",
        "selector": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.cmp-di-promo-divider--section"
        ],
        "style": null,
        "blocks": [
          "columns-text"
        ],
        "defaultContent": [
          "div.cmp-di-title",
          "div.cmp-di-text"
        ]
      },
      {
        "id": "more",
        "name": "Videos, newsletters, Dbriefs (grey band)",
        "selector": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.cmp-di-layout-container-background--light-gray.aem-GridColumn--phone--hide"
        ],
        "style": "light-grey",
        "blocks": [
          "columns-text"
        ],
        "defaultContent": []
      },
      {
        "id": "research-centers-grey",
        "name": "Research center cards (grey band)",
        "selector": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-di:not(:has(div.cmp-di-link-list__content)):has(div.promocontainer.grey-background div.cmp-di-promo-container__header)"
        ],
        "style": "light-grey",
        "blocks": [
          "cards-recognition"
        ],
        "defaultContent": [
          "div.cmp-di-promo-container__header"
        ]
      },
      {
        "id": "research-centers",
        "name": "Research center cards",
        "selector": [
          "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-di:not(:has(div.cmp-di-link-list__content)):has(div.promocontainer div.cmp-di-promo-container__header):not(:has(div.promocontainer.grey-background))"
        ],
        "style": null,
        "blocks": [
          "cards-recognition"
        ],
        "defaultContent": [
          "div.cmp-di-promo-container__header"
        ]
      }
    ],
    "pageCleanup": {
      "https://www.deloitte.com/global/en/insights.html": [
        "div.cmp-di-header.dcom-theme2-5",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.deloitte.com/us/en/insights.html": [
        "div.cmp-di-header.dcom-theme2-5",
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.deloitte.com/us/en/insights/research-centers.html": [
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
    "insights-mosaic": parse2,
    "cards-video": parse3,
    "columns-text": parse4,
    "cards-recognition": parse5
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
  var import_insights_home_default = {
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
  return __toCommonJS(import_insights_home_exports);
})();
