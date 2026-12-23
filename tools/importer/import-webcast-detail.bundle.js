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

  // tools/importer/import-webcast-detail.js
  var import_webcast_detail_exports = {};
  __export(import_webcast_detail_exports, {
    default: () => import_webcast_detail_default
  });

  // tools/importer/parsers/ev-sticky.js
  function text(el) {
    return (el && el.textContent ? el.textContent : "").replace(/\s+/g, " ").trim();
  }
  function realHref(a) {
    if (!a) return null;
    const href = (a.getAttribute("href") || "").trim();
    if (!href || href === "#" || /^javascript:/i.test(href)) return null;
    return href;
  }
  function dateLine(box) {
    if (!box) return "";
    const date = text(box.querySelector(".cmp-date"));
    const rest = [...box.querySelectorAll(":scope > span")].filter((s) => !s.classList.contains("cmp-date") && !s.classList.contains("cmp-date-separator")).map(text).filter(Boolean).join(" ");
    if (date && rest) return `${date} | ${rest}`;
    return date || rest || text(box);
  }
  function parse(element, { document }) {
    const cells = [];
    const info = [];
    const title = text(element.querySelector(".cmp-small-title__text"));
    if (title) {
      const p = document.createElement("p");
      p.textContent = title;
      info.push(p);
    }
    const date = dateLine(element.querySelector(".cmp-small-date__text"));
    if (date) {
      const p = document.createElement("p");
      p.textContent = date;
      info.push(p);
    }
    if (info.length) cells.push([info]);
    const ctaLink = [...element.querySelectorAll(".register-container a[href], .events-sticky-bar-btn a[href]")].find((a) => realHref(a) && text(a));
    if (ctaLink) {
      const p = document.createElement("p");
      const strong = document.createElement("strong");
      const a = document.createElement("a");
      a.setAttribute("href", realHref(ctaLink));
      a.textContent = text(ctaLink);
      strong.append(a);
      p.append(strong);
      cells.push([p]);
    }
    if (!cells.length) {
      element.remove();
      return;
    }
    const block2 = WebImporter.Blocks.createBlock(document, { name: "ev-sticky", cells });
    element.replaceWith(block2);
  }

  // tools/importer/parsers/ev-learn.js
  function text2(el) {
    return (el ? el.textContent : "").replace(/\s+/g, " ").trim();
  }
  function isRealHref(href) {
    return href && !/^(#|javascript:)/i.test(href.trim());
  }
  function parse2(element, { document }) {
    const list2 = element.matches(".cmp-link-list-v3") ? element : element.querySelector(".cmp-link-list-v3") || element;
    const cell = [];
    const title = list2.querySelector(".cmp-link-list-v3__content__title, h1, h2, h3, h4, h5, h6");
    if (text2(title)) {
      const h = document.createElement("h4");
      h.textContent = text2(title);
      cell.push(h);
    }
    const ul = document.createElement("ul");
    list2.querySelectorAll("li.cmp-link-list-v3__content__list-item").forEach((li) => {
      if (li.matches(".cmp-link-list-v3__dropdown") || li.hidden) return;
      const a = [...li.querySelectorAll("a[href]")].find((x) => isRealHref(x.getAttribute("href")));
      const label = text2(a) || text2(li);
      if (!label) return;
      const item = document.createElement("li");
      if (a) {
        const link2 = document.createElement("a");
        link2.href = a.getAttribute("href");
        link2.textContent = label;
        item.append(link2);
      } else item.textContent = label;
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
  function text3(el) {
    return (el ? el.textContent : "").replace(/\s+/g, " ").trim();
  }
  function bestSrc(img) {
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
    out.src = bestSrc(img);
    out.alt = img.getAttribute("alt") || "";
    const p = document.createElement("p");
    p.append(out);
    return p;
  }
  function isRealHref2(href) {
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
          const label = text3(n);
          if (!label) return;
          const href = n.getAttribute("href");
          if (isRealHref2(href)) {
            const a = document.createElement("a");
            a.href = href;
            a.textContent = label;
            frag.append(a);
          } else frag.append(document.createTextNode(label));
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
    const labels = [...bar.querySelectorAll(".cmp-advanced-filter-bar__nav-tab-label")].map(text3).filter(Boolean);
    if (!labels.length) {
      const btn = bar.querySelector(".cmp-advanced-filter-bar__nav-btn-label");
      if (text3(btn)) labels.push(text3(btn));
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
        if (bestSrc(n)) pending.push(makeImg(document, n));
        return;
      }
      if (n.tagName === "LI" && n.querySelector("p, h1, h2, h3, h4, h5, h6")) return;
      if (n.tagName === "P" && n.closest("h1, h2, h3, h4, h5, h6, li")) return;
      const label = text3(n);
      if (!label) return;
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
        h.textContent = label;
        start(h);
        return;
      }
      const p = document.createElement("p");
      p.append(inlineCopy(document, n));
      if (text3(p)) push(p);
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
  function para(document, content) {
    const p = document.createElement("p");
    if (typeof content === "string") p.textContent = content;
    else p.append(content);
    return p;
  }
  function parseEventBanner(document, element, banner) {
    const rows = [];
    const past = text3(banner.querySelector(".cmp-event-details__past-event"));
    if (past) rows.push([para(document, past)]);
    const type = banner.querySelector(".cmp-event-details__event-type");
    if (type) {
      const typeCell = [];
      const kind = type.querySelector(":scope > .cmp-text:not(.cmp-event-details__event-type__sub-type)") || type.querySelector(".cmp-text");
      if (text3(kind)) typeCell.push(para(document, text3(kind)));
      const sub = type.querySelector(".cmp-event-details__event-type__sub-type");
      if (sub) {
        const parts = [...sub.querySelectorAll(".cmp-event-details__event-type__left, .cmp-event-details__event-type__right")].map(text3).filter(Boolean);
        if (parts.length) parts.forEach((t) => typeCell.push(para(document, t)));
        else if (text3(sub)) typeCell.push(para(document, text3(sub)));
      }
      if (typeCell.length) rows.push([typeCell]);
    }
    const date = banner.querySelector(".cmp-event-details__date-wrapper");
    if (date) {
      const dateCell = [];
      const dh = date.querySelector("h1, h2, h3, h4, h5, h6");
      if (dh && text3(dh)) {
        const h = document.createElement("h4");
        h.append(inlineCopy(document, dh));
        h.querySelectorAll("b").forEach((b2) => {
          const st = document.createElement("strong");
          st.append(...b2.childNodes);
          b2.replaceWith(st);
        });
        const day = dh.querySelector(".font-weight__semi-bold, .font-weight__bold, b, strong");
        if (day && text3(day) && !h.querySelector("strong")) {
          const dayText = text3(day);
          const rest = text3(dh).replace(dayText, "").trim();
          h.textContent = "";
          const st = document.createElement("strong");
          st.textContent = dayText;
          h.append(st, ` ${rest}`);
        }
        dateCell.push(h);
      }
      date.querySelectorAll("p").forEach((p) => {
        if (p.closest("h1, h2, h3, h4, h5, h6")) return;
        const t = text3(p);
        if (t) dateCell.push(para(document, t));
      });
      if (dateCell.length) rows.push([dateCell]);
    }
    const titleCell = [];
    const h1 = banner.querySelector("h1");
    if (h1 && text3(h1)) {
      const h = document.createElement("h1");
      h.textContent = text3(h1);
      titleCell.push(h);
    }
    banner.querySelectorAll(".cmp-btn a[href], .button a[href]").forEach((a) => {
      const label = text3(a);
      const href = a.getAttribute("href");
      if (!label || !isRealHref2(href)) return;
      const link2 = document.createElement("a");
      link2.href = href;
      link2.textContent = label;
      const st = document.createElement("strong");
      st.append(link2);
      titleCell.push(para(document, st));
    });
    if (titleCell.length) rows.push([titleCell]);
    const teal = banner.matches(".dcom-theme3-8") || !!banner.closest(".dcom-theme3-8");
    const name = teal ? "ev-banner (teal)" : "ev-banner";
    const b = WebImporter.Blocks.createBlock(document, { name, cells: rows.length ? rows : [[""]] });
    element.replaceWith(b);
  }
  function parse3(element, { document, params }) {
    const eventBanner = element.matches(EVENT_BANNER) ? element : element.querySelector(EVENT_BANNER);
    if (eventBanner) {
      parseEventBanner(document, element, eventBanner);
      return;
    }
    if (element.ownerDocument.querySelector(EVENT_BANNER)) {
      const learn = ".cmp-link-list-v3__horizontal-list-dropdown";
      if (element.matches(learn) || element.querySelector(learn)) parse2(element, { document, params });
      return;
    }
    const bar = element.matches("df-filter-bar, .cmp-advanced-filter-bar") ? element : element.querySelector("df-filter-bar, .cmp-advanced-filter-bar");
    if (bar) {
      parseFilterBar(document, element, bar);
      return;
    }
    parseContent(document, element);
  }

  // tools/importer/parsers/ev-body.js
  var SKIP = "script, style, noscript, template, button, .sr-only, .visually-hidden, [hidden], [data-excat-drop], .cmp-share-bar, .socialshare";
  var INLINE_KEEP = ["A", "B", "STRONG", "EM", "I", "U", "SUP", "SUB", "BR"];
  function text4(el) {
    return (el ? el.textContent : "").replace(/\s+/g, " ").trim();
  }
  function isRealHref3(href) {
    return href && !/^(#|javascript:)/i.test(href.trim());
  }
  function bestSrc2(img) {
    const src = img.getAttribute("src") || "";
    if (src && !src.startsWith("data:")) return src;
    const set = img.getAttribute("srcset") || img.getAttribute("data-srcset") || "";
    const candidates = set.split(/,\s+(?=https?:|\/)/).map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
    if (!candidates.length) return img.getAttribute("data-src") || "";
    candidates.sort((a, b) => (parseInt(b[1], 10) || 0) - (parseInt(a[1], 10) || 0));
    return candidates[0][0];
  }
  function inline(document, src) {
    const frag = document.createDocumentFragment();
    [...src.childNodes].forEach((n) => {
      if (n.nodeType === 3) frag.append(document.createTextNode(n.textContent.replace(/\s+/g, " ")));
      else if (n.nodeType === 1) {
        if (n.matches(SKIP) || n.matches('i[class*="icon"]')) return;
        if (n.tagName === "A") {
          const href = n.getAttribute("href");
          if (!text4(n)) return;
          if (!isRealHref3(href)) {
            frag.append(inline(document, n));
            return;
          }
          const a = document.createElement("a");
          a.href = href;
          a.append(inline(document, n));
          frag.append(a);
        } else if (INLINE_KEEP.includes(n.tagName)) {
          const c = document.createElement(n.tagName.toLowerCase());
          c.append(inline(document, n));
          frag.append(c);
        } else frag.append(inline(document, n));
      }
    });
    return frag;
  }
  function list(document, src) {
    const out = document.createElement(src.tagName.toLowerCase());
    src.querySelectorAll(":scope > li").forEach((li) => {
      const item = document.createElement("li");
      [...li.childNodes].forEach((c) => {
        if (c.nodeType === 1 && /^(UL|OL)$/.test(c.tagName)) item.append(list(document, c));
        else if (c.nodeType === 1 && c.tagName === "P") item.append(inline(document, c));
        else if (c.nodeType === 1) {
          const wrap = document.createElement("span");
          wrap.append(c.cloneNode(true));
          item.append(inline(document, wrap));
        } else if (c.nodeType === 3) item.append(document.createTextNode(c.textContent.replace(/\s+/g, " ")));
      });
      if (text4(item)) out.append(item);
    });
    return out;
  }
  function flow(document, root, out = []) {
    [...root.children].forEach((el) => {
      if (el.matches(SKIP)) return;
      if (/^H[1-6]$/.test(el.tagName)) {
        if (!text4(el)) return;
        const level = el.tagName === "H1" ? "h2" : el.tagName.toLowerCase();
        const h = document.createElement(level);
        h.textContent = text4(el);
        out.push(h);
      } else if (el.tagName === "P") {
        const p = document.createElement("p");
        p.append(inline(document, el));
        p.querySelectorAll("img").forEach((i) => i.remove());
        if (text4(p)) out.push(p);
        el.querySelectorAll("img").forEach((img) => {
          const src = bestSrc2(img);
          if (!src || src.startsWith("data:")) return;
          const pi = document.createElement("p");
          const i = document.createElement("img");
          i.src = src;
          i.alt = img.getAttribute("alt") || "";
          pi.append(i);
          out.push(pi);
        });
      } else if (el.tagName === "UL" || el.tagName === "OL") {
        const l = list(document, el);
        if (l.children.length) out.push(l);
      } else if (el.tagName === "TABLE") {
        out.push(el.cloneNode(true));
      } else if (el.tagName === "IMG") {
        const src = bestSrc2(el);
        if (!src || src.startsWith("data:")) return;
        const p = document.createElement("p");
        const i = document.createElement("img");
        i.src = src;
        i.alt = el.getAttribute("alt") || "";
        p.append(i);
        out.push(p);
      } else if (el.matches(".cmp-btn, .button") && el.querySelector("a[href]")) {
        el.querySelectorAll("a[href]").forEach((a) => {
          const href = a.getAttribute("href");
          if (!text4(a) || !isRealHref3(href)) return;
          const p = document.createElement("p");
          const st = document.createElement("strong");
          const link2 = document.createElement("a");
          link2.href = href;
          link2.textContent = text4(a);
          st.append(link2);
          p.append(st);
          out.push(p);
        });
      } else if (el.matches(".cmp-text__item") && !el.querySelector("p, ul, ol, h1, h2, h3, h4, h5, h6, div") && text4(el)) {
        const p = document.createElement("p");
        p.append(inline(document, el));
        out.push(p);
      } else flow(document, el, out);
    });
    return out;
  }
  function columnsOf(container) {
    const row = container.querySelector(".cmp-container__row");
    if (!row) return [];
    return [...row.children].filter((c) => text4(c) || c.querySelector("img"));
  }
  function parse4(element, { document }) {
    const grid = element.querySelector(":scope > .aem-Grid") || element;
    const rows = [];
    let aside = false;
    let introDone = false;
    [...grid.children].forEach((part) => {
      if (part.matches(SKIP) || part.matches(".socialshare, .cmp-share-bar")) return;
      if (!text4(part) && !part.querySelector("img")) return;
      const cols = part.matches(".container") ? columnsOf(part) : [];
      if (cols.length >= 2) {
        const card = flow(document, cols[cols.length - 1]);
        const copy = cols.slice(0, -1).flatMap((c) => flow(document, c));
        if (!introDone) rows.push([[]]);
        if (copy.length) rows.push([copy]);
        if (card.length) rows.push([card]);
        aside = true;
        introDone = true;
        return;
      }
      const content = flow(document, part);
      if (!content.length) return;
      rows.push([content]);
      introDone = true;
    });
    const cells = rows.filter((r) => r[0].length);
    const name = aside && cells.length >= 3 ? "ev-body (aside)" : "ev-body";
    const block2 = WebImporter.Blocks.createBlock(document, { name, cells: cells.length ? cells : [[""]] });
    element.replaceWith(block2);
  }

  // tools/importer/parsers/ev-resources.js
  function text5(el) {
    return (el ? el.textContent : "").replace(/\s+/g, " ").trim();
  }
  function bestSrc3(img) {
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
    const src = bestSrc3(img);
    if (!src || src.startsWith("data:")) return null;
    const out = document.createElement("img");
    out.src = src;
    out.alt = img.getAttribute("alt") || "";
    return out;
  }
  function isRealHref4(href) {
    return href && !/^(#|javascript:)/i.test(href.trim());
  }
  function para2(document, content) {
    const p = document.createElement("p");
    if (typeof content === "string") p.textContent = content;
    else p.append(content);
    return p;
  }
  function link(document, href, label) {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = label;
    return a;
  }
  function parseListItems(document, items) {
    return items.map((item) => {
      const cell = [];
      const img = imageCell(document, item.querySelector("img"));
      if (img) cell.push(img);
      const titleEl = item.querySelector("h1, h2, h3, h4, h5, h6, .cmp-title__text");
      const titleLink = titleEl && titleEl.querySelector("a[href]");
      const anyLink = [...item.querySelectorAll("a[href]")].find((a) => isRealHref4(a.getAttribute("href")));
      const href = titleLink && isRealHref4(titleLink.getAttribute("href")) && titleLink.getAttribute("href") || anyLink && anyLink.getAttribute("href");
      const title = text5(titleEl);
      if (title) cell.push(para2(document, href ? link(document, href, title) : title));
      item.querySelectorAll(".cmp-text p, .cmp-list-image-v2__text > p").forEach((p) => {
        const t = text5(p);
        if (t) cell.push(para2(document, t));
      });
      item.querySelectorAll(".cmp-btn a[href], .button a[href]").forEach((a) => {
        const t = text5(a);
        if (!t || a.getAttribute("href") === href) return;
        cell.push(para2(document, t));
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
      const name = text5(nameEl) || text5(nameLink) || slide.querySelector("img") && slide.querySelector("img").getAttribute("alt") || "";
      if (name) {
        const h = document.createElement("h3");
        const href = nameLink && nameLink.getAttribute("href");
        if (isRealHref4(href)) h.append(link(document, href, name));
        else h.textContent = name;
        cell.push(h);
      }
      const role = slide.querySelector(".cmp-profile-promo__title");
      if (text5(role)) cell.push(para2(document, text5(role)));
      slide.querySelectorAll(".cmp-profile-promo__description p, .cmp-profile-promo__text p").forEach((p) => {
        if (text5(p)) cell.push(para2(document, text5(p)));
      });
      slide.querySelectorAll('a[href^="mailto:"], a[href^="tel:"]').forEach((a) => {
        const t = text5(a) || a.getAttribute("href").replace(/^(mailto|tel):/, "");
        cell.push(para2(document, link(document, a.getAttribute("href"), t)));
      });
      return [cell];
    });
  }
  var EVENT_BAND = "div.cmp-event-details__link-list--padding-top-bottom";
  function headingOf(document, el, level) {
    const h = document.createElement(level);
    h.textContent = text5(el);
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
        if (text5(h)) rows.push([[headingOf(document, h, "h3")]]);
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
        const name2 = text5(nameEl) || img2 && img2.alt || "";
        if (name2) {
          const h = document.createElement("h4");
          const href = nameLink && nameLink.getAttribute("href");
          if (isRealHref4(href)) h.append(link(document, href, name2));
          else h.textContent = name2;
          body.push(h);
        }
        const role = promo.querySelector(".cmp-profile-promo__title");
        if (text5(role)) body.push(para2(document, text5(role)));
        const bio = promo.querySelector(".cmp-profile-promo__bio");
        if (bio) {
          const ps = [...bio.querySelectorAll("p")].filter((p) => text5(p));
          if (ps.length) ps.forEach((p) => body.push(para2(document, text5(p))));
          else if (text5(bio)) body.push(para2(document, text5(bio)));
        }
        promo.querySelectorAll('a[href^="mailto:"], a[href^="tel:"]').forEach((a2) => {
          const t = text5(a2) || a2.getAttribute("href").replace(/^(mailto|tel):/, "");
          body.push(para2(document, link(document, a2.getAttribute("href"), t)));
        });
        rows.push(img2 ? [[img2], body] : [body]);
        return;
      }
      if (piece.matches(".text-v2")) {
        if (piece.closest(".swiper-slide, .cmp-meet-author")) return;
        const cell = [];
        piece.querySelectorAll("h1, h2, h3, h4, h5, h6, p, li").forEach((n) => {
          if (n.tagName === "P" && n.closest("li")) return;
          const t = text5(n);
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
      const a = [...piece.querySelectorAll("a[href]")].find((x) => isRealHref4(x.getAttribute("href")));
      const label = text5(piece.querySelector(".cmp-link-list-v3__content__list-item-label")) || text5(a);
      if (!label) return;
      const img = imageCell(document, piece.querySelector("img"));
      const labelP = para2(document, a ? link(document, a.getAttribute("href"), label) : label);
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
  function parse5(element, { document, params }) {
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
      if (!items.length) items = [...element.querySelectorAll(":scope > div")].filter((d) => text5(d) || d.querySelector("img"));
      if (!items.length) items = [element];
      cells = parseListItems(document, items);
    }
    cells = cells.filter((r) => r[0].length);
    if (!cells.length) cells = [[""]];
    const block2 = WebImporter.Blocks.createBlock(document, { name: "ev-resources", cells });
    element.replaceWith(block2);
  }

  // tools/importer/parsers/ev-related.js
  function text6(el) {
    return (el ? el.textContent : "").replace(/\s+/g, " ").trim();
  }
  function bestSrc4(img) {
    const src = img.getAttribute("src") || "";
    if (src && !src.startsWith("data:")) return src;
    const set = img.getAttribute("srcset") || img.getAttribute("data-srcset") || "";
    const candidates = set.split(/,\s+(?=https?:|\/)/).map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
    if (!candidates.length) return img.getAttribute("data-src") || "";
    candidates.sort((a, b) => (parseInt(b[1], 10) || 0) - (parseInt(a[1], 10) || 0));
    return candidates[0][0];
  }
  function parse6(element, { document }) {
    const cell = [];
    element.querySelectorAll("h1, h2, h3, h4, h5, h6, p, img, a[href]").forEach((n) => {
      if (n.closest("script, style, noscript, .sr-only, [hidden]")) return;
      if (/^H\d$/.test(n.tagName)) {
        if (!text6(n)) return;
        const h = document.createElement(n.tagName.toLowerCase());
        h.textContent = text6(n);
        cell.push(h);
      } else if (n.tagName === "P") {
        if (n.closest("h1, h2, h3, h4, h5, h6") || !text6(n)) return;
        const p = document.createElement("p");
        p.textContent = text6(n);
        cell.push(p);
      } else if (n.tagName === "IMG") {
        const src = bestSrc4(n);
        if (!src || src.startsWith("data:")) return;
        const img = document.createElement("img");
        img.src = src;
        img.alt = n.getAttribute("alt") || "";
        cell.push(img);
      } else if (!n.closest("p, h1, h2, h3, h4, h5, h6") && text6(n) && !/^(#|javascript:)/i.test(n.getAttribute("href"))) {
        const p = document.createElement("p");
        const a = document.createElement("a");
        a.href = n.getAttribute("href");
        a.textContent = text6(n);
        p.append(a);
        cell.push(p);
      }
    });
    const card = [...element.querySelectorAll("div.container.rounded-corners-2")].find((c) => !c.closest(".cmp-layout-container--hide, [data-excat-drop]"));
    const name = !cell.length && !card ? "ev-related (no-card)" : "ev-related";
    const block2 = WebImporter.Blocks.createBlock(document, { name, cells: [[cell.length ? cell : ""]] });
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
    const list2 = rule.exclude || rule.excludePages || rule.excludedPages || [];
    if (!list2.length) return false;
    if (pageKey && list2.includes(pageKey)) return true;
    return !!findPageKey(list2, document, payload);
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

  // tools/importer/transformers/deloitte-event-page.js
  var DROP = [
    "li.cmp-link-list-v3__dropdown",
    "div.cmp-slider__controls",
    "span.swiper-notification",
    // Pilot fix: the mobile fixed-bottom clone of the sticky-bar CTA (body level).
    // The original inside the sticky bar is the ev-sticky CTA and stays.
    "div.cmp-btn--clone:not(div.cmp-sticky-bar *)"
  ];
  function widest(img) {
    const set = img.getAttribute("srcset") || img.getAttribute("data-srcset") || "";
    const candidates = set.split(/,\s+(?=https?:|\/)/).map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
    if (!candidates.length) return null;
    candidates.sort((a, b) => (parseInt(b[1], 10) || 0) - (parseInt(a[1], 10) || 0));
    return candidates[0][0];
  }
  function desktopHero(document) {
    document.querySelectorAll("div.image--hero img").forEach((img) => {
      const src = widest(img) || (img.getAttribute("src") || "").replace(/:(Mobile|Tablet)\?/, ":Desktop?");
      if (src) img.setAttribute("src", src);
      img.removeAttribute("srcset");
      img.removeAttribute("data-srcset");
    });
  }
  function transform2(hookName, element, payload) {
    const document = element && element.ownerDocument || payload && payload.document;
    if (!document) return;
    if (hookName === "afterTransform") {
      document.querySelectorAll("div.image--hero").forEach((hero) => {
        const img = hero.querySelector("img");
        if (!img) return;
        const src = widest(img) || (img.getAttribute("src") || "").replace(/:(Mobile|Tablet)\?/, ":Desktop?");
        if (!src || src.startsWith("data:")) return;
        const out = document.createElement("img");
        out.setAttribute("src", src);
        out.setAttribute("alt", img.getAttribute("alt") || "");
        const p = document.createElement("p");
        p.append(out);
        hero.replaceWith(p);
      });
      return;
    }
    if (hookName !== "beforeTransform") return;
    desktopHero(document);
    DROP.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el) => el.setAttribute("data-excat-drop", ""));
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

  // tools/importer/import-webcast-detail.js
  var PAGE_TEMPLATE = {
    "name": "webcast-detail",
    "urls": [
      "https://www.deloitte.com/us/en/dbriefs-webcasts/2026-nascio-deloitte-cybersecurity-study.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/aerospace-defense-midyear-outlook-and-airshow-insights.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/after-the-close-managing-the-hidden-risks-in-divestitures.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/ai-tokenomics-infrastructure-managing-enterprise-ai-economics.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/audit-controls-and-regulatory-evolution.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/beyond-the-numbers-how-an-ai-enabled-fpa-is-transforming-finance.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/bridging-market-rails-interoperability-and-fungibility.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/building-a-mission-ready-personnel-security-workforce.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/enhancing-assurance-coverage-through-integrated-risk-management.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/frontline-workforce-in-the-ai-era-hiring-scheduling-retention.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/indirect-tax-legislative-updates-california-colorado.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/leveraging-tech-and-data-strategy-for-private-markets.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/modernizing-internal-controls-for-private-companies.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/navigating-entity-restructuring-and-readiness-and-impacts-to-finance.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/navigating-private-credit-structures-federal-state-tax-considerations.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/pillar-two-from-first-filing-future-readiness.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/private-companies-tax-update-pillar-two-2026.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/quarterly-accounting-roundup-q3-2026-update-on-important-developments.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/reinventing-finance-creating-a-modern-multi-entity-reporting-model.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/retail-cpg-collaboration-growth-value-seeking-era.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/roots-of-energy-resilience-building-durable-energy-systems.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/strategic-divestitures-in-2026-what-sellers-must-get-right.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/talent-acquisition-in-the-ai-era-optimize-your-recruiting-strategy.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/taming-the-beast-what-financial-controllers-need-to-know-about-ai.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/tech-trends-2026-what-cfo-should-know.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/the-ai-workforce-unlocking-potential-of-finance-talent-in-the-ai-era.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/the-club-turning-cost-transformation-potential-into-value.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/the-intelligent-close-navigating-ai-solutions-for-close-optimization.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/treasurys-digital-asset-blueprint-winning-framework-to-go-live.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/unleashing-the-potential-humans-x-ai-in-finance.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/what-does-the-rise-in-agentic-ai-mean-for-global-business-services.html",
      "https://www.deloitte.com/us/en/dbriefs-webcasts/where-mobility-meets-finance-managing-tax-reimbursements.html",
      "https://www.deloitte.com/us/en/events/legals-role-in-the-race-to-embrace-genai.html"
    ],
    "description": "Detail page with a share bar, a body of text and an icon resource list, optionally recognition cards",
    "blocks": [
      {
        "name": "ev-sticky",
        "instances": [
          "div.bodyresponsivegridcontainer div.cmp-sticky-bar.cmp-sticky-bar--events"
        ]
      },
      {
        "name": "ev-banner",
        "instances": [
          "div.bodyresponsivegridcontainer div.event-details-header-banner"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/dbriefs-webcasts/2026-nascio-deloitte-cybersecurity-study.html": [
            "#event-template-page-55c0763662 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/after-the-close-managing-the-hidden-risks-in-divestitures.html": [
            "#event-template-page-016ce528d2 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/ai-tokenomics-infrastructure-managing-enterprise-ai-economics.html": [
            "#event-template-page-471769a6a8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/audit-controls-and-regulatory-evolution.html": [
            "#event-template-page-bffad97222 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/beyond-the-numbers-how-an-ai-enabled-fpa-is-transforming-finance.html": [
            "#event-template-page-0d0944ca9e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/bridging-market-rails-interoperability-and-fungibility.html": [
            "#event-template-page-37f60f2878 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/building-a-mission-ready-personnel-security-workforce.html": [
            "#event-template-page-9538ce1294 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/enhancing-assurance-coverage-through-integrated-risk-management.html": [
            "#event-template-page-c51188b61e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/frontline-workforce-in-the-ai-era-hiring-scheduling-retention.html": [
            "#event-template-page-7c8f62d1c5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/indirect-tax-legislative-updates-california-colorado.html": [
            "#event-template-page-db43c2d6c1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/modernizing-internal-controls-for-private-companies.html": [
            "#event-template-page-a959f1ed81 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/navigating-entity-restructuring-and-readiness-and-impacts-to-finance.html": [
            "#event-template-page-826feb3cc9 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/navigating-private-credit-structures-federal-state-tax-considerations.html": [
            "#event-template-page-2f3ac64589 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/pillar-two-from-first-filing-future-readiness.html": [
            "#event-template-page-6021ffdd24 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/private-companies-tax-update-pillar-two-2026.html": [
            "#event-template-page-8066d7bfc5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/quarterly-accounting-roundup-q3-2026-update-on-important-developments.html": [
            "#event-template-page-ab0aae2876 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/reinventing-finance-creating-a-modern-multi-entity-reporting-model.html": [
            "#event-template-page-3917a84e40 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/retail-cpg-collaboration-growth-value-seeking-era.html": [
            "#event-template-page-97d7cfe7a3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/roots-of-energy-resilience-building-durable-energy-systems.html": [
            "#event-template-page-61c7ee45e5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/strategic-divestitures-in-2026-what-sellers-must-get-right.html": [
            "#event-template-page-6c8bd3d19c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/talent-acquisition-in-the-ai-era-optimize-your-recruiting-strategy.html": [
            "#event-template-page-88b700ddd7 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/taming-the-beast-what-financial-controllers-need-to-know-about-ai.html": [
            "#event-template-page-8d39c505b3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/tech-trends-2026-what-cfo-should-know.html": [
            "#event-template-page-e324b402af > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/the-ai-workforce-unlocking-potential-of-finance-talent-in-the-ai-era.html": [
            "#event-template-page-5b5d1740a0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/the-club-turning-cost-transformation-potential-into-value.html": [
            "#event-template-page-97560bac78 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/the-intelligent-close-navigating-ai-solutions-for-close-optimization.html": [
            "#event-template-page-32448083fb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/treasurys-digital-asset-blueprint-winning-framework-to-go-live.html": [
            "#event-template-page-f75bf4129a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/unleashing-the-potential-humans-x-ai-in-finance.html": [
            "#event-template-page-8d61c794e8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/what-does-the-rise-in-agentic-ai-mean-for-global-business-services.html": [
            "#event-template-page-4b623ac085 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/where-mobility-meets-finance-managing-tax-reimbursements.html": [
            "#event-template-page-3e10bdf9b8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
          ]
        }
      },
      {
        "name": "ev-learn",
        "instances": [
          "div.bodyresponsivegridcontainer div.cmp-link-list-v3__horizontal-list-dropdown:not(.cmp-event-details__link-list--padding-top-bottom *)"
        ]
      },
      {
        "name": "ev-body",
        "instances": [
          "div.bodyresponsivegridcontainer div.responsivegrid.content-width-700--with-padding"
        ]
      },
      {
        "name": "ev-resources",
        "instances": [
          "div.bodyresponsivegridcontainer div.cmp-event-details__link-list--padding-top-bottom"
        ],
        "pageInstances": {
          "https://www.deloitte.com/us/en/dbriefs-webcasts/2026-nascio-deloitte-cybersecurity-study.html": [
            "#event-template-page-55c0763662 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/aerospace-defense-midyear-outlook-and-airshow-insights.html": [
            "#swiper-wrapper-80f7e24bf75ebc24",
            "#event-template-page-9ea2c822a8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/after-the-close-managing-the-hidden-risks-in-divestitures.html": [
            "#event-template-page-016ce528d2 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/audit-controls-and-regulatory-evolution.html": [
            "#swiper-wrapper-ceec4e4248a0d915",
            "#event-template-page-bffad97222 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/bridging-market-rails-interoperability-and-fungibility.html": [
            "#event-template-page-37f60f2878 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/building-a-mission-ready-personnel-security-workforce.html": [
            "#event-template-page-9538ce1294 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/enhancing-assurance-coverage-through-integrated-risk-management.html": [
            "#event-template-page-c51188b61e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/frontline-workforce-in-the-ai-era-hiring-scheduling-retention.html": [
            "#event-template-page-7c8f62d1c5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/leveraging-tech-and-data-strategy-for-private-markets.html": [
            "#event-template-page-45fd3e7077 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-carousel-scrollbar.cmp-carousel-scrollbar__profile-promo.swiper.no-padding-left-right.mb-4.mb-mob-4.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0.swiper-unique-0.swiper-initialized.swiper-horizontal.swiper-backface-hidden",
            "#event-template-page-45fd3e7077 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/modernizing-internal-controls-for-private-companies.html": [
            "#swiper-wrapper-c822123b63f0124a",
            "#event-template-page-a959f1ed81 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/navigating-entity-restructuring-and-readiness-and-impacts-to-finance.html": [
            "#event-template-page-826feb3cc9 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/navigating-private-credit-structures-federal-state-tax-considerations.html": [
            "#event-template-page-2f3ac64589 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/private-companies-tax-update-pillar-two-2026.html": [
            "#swiper-wrapper-11d71a636b2dac38",
            "#event-template-page-8066d7bfc5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/quarterly-accounting-roundup-q3-2026-update-on-important-developments.html": [
            "#event-template-page-ab0aae2876 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/retail-cpg-collaboration-growth-value-seeking-era.html": [
            "#event-template-page-97d7cfe7a3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-carousel-scrollbar.cmp-carousel-scrollbar__profile-promo.swiper.no-padding-left-right.mb-4.mb-mob-4.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0.swiper-unique-0.swiper-initialized.swiper-horizontal.swiper-backface-hidden",
            "#event-template-page-97d7cfe7a3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/roots-of-energy-resilience-building-durable-energy-systems.html": [
            "#event-template-page-61c7ee45e5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/strategic-divestitures-in-2026-what-sellers-must-get-right.html": [
            "#event-template-page-6c8bd3d19c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/talent-acquisition-in-the-ai-era-optimize-your-recruiting-strategy.html": [
            "#event-template-page-88b700ddd7 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/taming-the-beast-what-financial-controllers-need-to-know-about-ai.html": [
            "#event-template-page-8d39c505b3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/the-club-turning-cost-transformation-potential-into-value.html": [
            "#event-template-page-97560bac78 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/the-intelligent-close-navigating-ai-solutions-for-close-optimization.html": [
            "#event-template-page-32448083fb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/treasurys-digital-asset-blueprint-winning-framework-to-go-live.html": [
            "#event-template-page-f75bf4129a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12"
          ],
          "https://www.deloitte.com/us/en/dbriefs-webcasts/unleashing-the-potential-humans-x-ai-in-finance.html": [
            "#event-template-page-8d61c794e8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12"
          ]
        }
      },
      {
        "name": "ev-related",
        "instances": [
          "div.bodyresponsivegridcontainer div.responsivegrid.dcom-theme2-11"
        ]
      }
    ],
    "sections": [
      {
        "id": "event-header",
        "name": "Event header (sticky event bar, hero image and event banner)",
        "selector": [
          "div.bodyresponsivegridcontainer div.responsivegrid.cmp-curated-nav--sibling:has(div.image--hero)",
          "div.bodyresponsivegridcontainer div.event-details-header-banner"
        ],
        "style": null,
        "blocks": [
          "ev-sticky",
          "ev-banner"
        ],
        "defaultContent": [
          "div.bodyresponsivegridcontainer div.image--hero"
        ]
      },
      {
        "id": "event-body",
        "name": "Event body (learn-more links, description, share bar, hosts and takeaways)",
        "selector": [
          "div.bodyresponsivegridcontainer div.responsivegrid.content-width-900--with-padding:has(div.cmp-link-list-v3__horizontal-list-dropdown)",
          "div.bodyresponsivegridcontainer div.responsivegrid.content-width-700--with-padding"
        ],
        "style": null,
        "blocks": [
          "ev-learn",
          "ev-body"
        ],
        "defaultContent": []
      },
      {
        "id": "event-resources",
        "name": "Resources band (get in touch profiles, Dbriefs resource links, speaker text)",
        "selector": [
          "div.bodyresponsivegridcontainer div.cmp-event-details__link-list--padding-top-bottom"
        ],
        "style": null,
        "blocks": [
          "ev-resources"
        ],
        "defaultContent": []
      },
      {
        "id": "related",
        "name": "Related content band (empty card, or the Our thinking title)",
        "selector": [
          "div.bodyresponsivegridcontainer div.responsivegrid.dcom-theme2-11"
        ],
        "style": null,
        "blocks": [
          "ev-related"
        ],
        "defaultContent": []
      }
    ],
    "pageCleanup": {
      "https://www.deloitte.com/us/en/dbriefs-webcasts/2026-nascio-deloitte-cybersecurity-study.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/aerospace-defense-midyear-outlook-and-airshow-insights.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/after-the-close-managing-the-hidden-risks-in-divestitures.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/ai-tokenomics-infrastructure-managing-enterprise-ai-economics.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/audit-controls-and-regulatory-evolution.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/beyond-the-numbers-how-an-ai-enabled-fpa-is-transforming-finance.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/bridging-market-rails-interoperability-and-fungibility.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/building-a-mission-ready-personnel-security-workforce.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/enhancing-assurance-coverage-through-integrated-risk-management.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/frontline-workforce-in-the-ai-era-hiring-scheduling-retention.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/indirect-tax-legislative-updates-california-colorado.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/leveraging-tech-and-data-strategy-for-private-markets.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/modernizing-internal-controls-for-private-companies.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.no-show",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/navigating-entity-restructuring-and-readiness-and-impacts-to-finance.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/navigating-private-credit-structures-federal-state-tax-considerations.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/pillar-two-from-first-filing-future-readiness.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/private-companies-tax-update-pillar-two-2026.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.no-show",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/quarterly-accounting-roundup-q3-2026-update-on-important-developments.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/reinventing-finance-creating-a-modern-multi-entity-reporting-model.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/retail-cpg-collaboration-growth-value-seeking-era.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "div.QSIWebResponsiveShadowBox",
        "div.QSIWebResponsive-creative-container-fade",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/roots-of-energy-resilience-building-durable-energy-systems.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/strategic-divestitures-in-2026-what-sellers-must-get-right.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/talent-acquisition-in-the-ai-era-optimize-your-recruiting-strategy.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/taming-the-beast-what-financial-controllers-need-to-know-about-ai.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/tech-trends-2026-what-cfo-should-know.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/the-ai-workforce-unlocking-potential-of-finance-talent-in-the-ai-era.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/the-club-turning-cost-transformation-potential-into-value.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/the-intelligent-close-navigating-ai-solutions-for-close-optimization.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/treasurys-digital-asset-blueprint-winning-framework-to-go-live.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/unleashing-the-potential-humans-x-ai-in-finance.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/what-does-the-rise-in-agentic-ai-mean-for-global-business-services.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/dbriefs-webcasts/where-mobility-meets-finance-managing-tax-reimbursements.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cmp-button__modal.button",
        "#cmp-site-selector-dialog"
      ],
      "https://www.deloitte.com/us/en/events/legals-role-in-the-race-to-embrace-genai.html": [
        "div.onetrust-pc-dark-filter.ot-fade-in",
        "#onetrust-banner-sdk",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#cmp-site-selector-dialog",
        "#modal-cta-0"
      ]
    }
  };
  var parsers = {
    "ev-sticky": parse,
    "ev-banner": parse3,
    "ev-learn": parse2,
    "ev-body": parse4,
    "ev-resources": parse5,
    "ev-related": parse6
  };
  var sectionTransformers = [transform4, transform3];
  var fragmentTransformers = [];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var correctionTransformers = [];
  var transformers = [transform, transform2, ...lateTransformers, ...correctionTransformers];
  var earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
  var CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));
  function executeTransformers(hookName, element, payload, list2 = transformers) {
    var _a, _b;
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), { template: ((_b = (_a = payload.params) == null ? void 0 : _a.targets) == null ? void 0 : _b.template) || PAGE_TEMPLATE });
    list2.forEach((fn) => {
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
  var import_webcast_detail_default = {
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
  return __toCommonJS(import_webcast_detail_exports);
})();
