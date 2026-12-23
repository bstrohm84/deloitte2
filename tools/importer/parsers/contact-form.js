/* eslint-disable */
/* global WebImporter */

/**
 * contact-form parser: Deloitte AEM adaptive form (div.aemformV2 >
 * form#guideContainerForm, guideFieldNode fields) -> `contact-form` block.
 *
 * Block contract (blocks/contact-form/contact-form.js), one row per field:
 *   [label (append * when required) | type | options (list) | name | required ]
 *   The source marks some fields required without a * in the label (Topic,
 *   consent radio: aria-required="true"); those rows get "required" in the
 *   fifth cell (name cell left empty) so the visible label stays unchanged.
 *   types: text, email, tel, textarea, select, radio, checkbox, submit.
 *   A row without a type renders as plain text (intro copy).
 * No `action` row is written: the source posts to Eloqua, which is not wired
 * (the block then only shows its thank-you message). Field names are derived
 * by the block from the labels.
 *
 * Kept: visible fields in source order. Dropped: fields the rendered form hides
 * (an ancestor with class `hidden`: Form ID / Name, the Topic-dependent industry,
 * sector and service lists, DCOM tracking fields), Friendly Captcha.
 * The intro text of the same form column (title-v2 / subtitle-v2 / text-v2
 * before the form) is carried as the first text row(s), because default content
 * has no gutter in the site's global styles.
 */

const HIDDEN_LABELS = /^(form id|form name|dcom form .*|notification email recipient|empty)$/i;

function text(el) {
  return (el && el.textContent ? el.textContent : '').replace(/\s+/g, ' ').trim();
}

function isHidden(node, form) {
  let x = node;
  while (x && x !== form) {
    if (x.classList && (x.classList.contains('hidden') || x.classList.contains('guideHidden'))) return true;
    const style = (x.getAttribute && x.getAttribute('style')) || '';
    if (/display:\s*none/.test(style) && x.classList && x.classList.contains('guideFieldNode')) return true;
    x = x.parentElement;
  }
  return false;
}

function optionsList(document, values) {
  const ul = document.createElement('ul');
  values.forEach((v) => {
    const li = document.createElement('li');
    li.textContent = v;
    ul.append(li);
  });
  return ul;
}

function selectOptions(node) {
  const select = node.querySelector('select');
  let values = select ? [...select.querySelectorAll('option')]
    .filter((o) => o.getAttribute('value') && !o.hasAttribute('data-empty-option'))
    .map((o) => text(o)) : [];
  if (!values.length) {
    values = [...node.querySelectorAll('li.custom-option, [role="option"]')].map((o) => text(o));
  }
  return values.filter((v) => v && !/^select\b/i.test(v));
}

function isRequired(node) {
  return [...node.querySelectorAll('select, textarea, input:not([type="hidden"])')]
    .some((c) => c.getAttribute('aria-required') === 'true' || c.hasAttribute('required'));
}

// Flag a source-required field whose label has no trailing *.
function markRequired(row, node, label) {
  if (/\*\s*$/.test(label) || !isRequired(node)) return row;
  while (row.length < 4) row.push('');
  row.push('required');
  return row;
}

function introRows(document, element) {
  const rows = [];
  let prev = element.previousElementSibling;
  const intro = [];
  while (prev && prev.matches('div.title-v2, div.subtitle-v2, div.text-v2')) {
    intro.unshift(prev);
    prev = prev.previousElementSibling;
  }
  intro.forEach((el) => {
    if (!text(el)) { el.remove(); return; }
    const nodes = [];
    if (el.matches('div.text-v2')) {
      const body = el.querySelector('.cmp-text') || el;
      nodes.push(...body.children);
    } else {
      const h = document.createElement(el.matches('div.title-v2') ? 'h2' : 'h3');
      h.textContent = text(el);
      nodes.push(h);
    }
    rows.push([nodes]);
    el.remove();
  });
  return rows;
}

export default function parse(element, { document }) {
  const form = element.querySelector('form') || element;
  const rows = introRows(document, element);

  const nodes = [...form.querySelectorAll('.guideFieldNode')]
    .filter((n) => !n.parentElement.closest('.guideFieldNode'));

  let submit = '';
  nodes.forEach((node) => {
    if (isHidden(node, form)) return;
    const labelEl = node.querySelector(':scope > .guideFieldLabel label, :scope > .guideFieldLabel');
    const label = text(labelEl);
    const cls = node.classList;

    if (cls.contains('guideButton')) {
      submit = text(node.querySelector('button')) || submit;
      return;
    }
    if (cls.contains('guideTermsAndConditions')) {
      const content = node.querySelector('.guide-tnc-content');
      if (!text(content)) return;
      const cell = [...content.querySelectorAll('p')];
      rows.push([cell.length ? cell : content, 'checkbox']);
      return;
    }
    if (!label || HIDDEN_LABELS.test(label)) return;

    if (cls.contains('guideCheckBox') || cls.contains('guideRadioButton')) {
      const opts = [...node.querySelectorAll('.guideWidgetLabel label')].map((l) => text(l)).filter(Boolean);
      if (opts.length) rows.push(markRequired([label, 'radio', optionsList(document, opts)], node, label));
      else rows.push(markRequired([label, 'checkbox'], node, label));
      return;
    }
    if (cls.contains('guideDropDownList')) {
      const opts = selectOptions(node);
      rows.push(markRequired(opts.length ? [label, 'select', optionsList(document, opts)] : [label, 'select'], node, label));
      return;
    }
    const control = node.querySelector('textarea, input:not([type="hidden"])');
    let type = 'text';
    if (control && control.tagName === 'TEXTAREA') type = 'textarea';
    else if (control && control.getAttribute('type') === 'email') type = 'email';
    else if (/phone/i.test(label)) type = 'tel';
    rows.push(markRequired([label, type], node, label));
  });
  rows.push([submit || 'Submit', 'submit']);

  // Same column count on every row.
  const width = Math.max(...rows.map((r) => r.length));
  rows.forEach((r) => { while (r.length < width) r.push(''); });

  element.replaceWith(WebImporter.Blocks.createBlock(document, { name: 'contact-form', cells: rows }));
}
