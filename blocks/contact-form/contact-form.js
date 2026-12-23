/**
 * Contact form block.
 *
 * Authoring: one row per field with up to four cells:
 *   1. Label (append * for required), or rich text for consent rows
 *   2. Type: text | email | tel | number | textarea | select | radio | checkbox | submit | action
 *   3. Options for select/radio (comma separated, or a list)
 *   4. Optional field name
 *   5. Optional "required" (marks the field required without a * in the label)
 * A row of type "action" holds a link to the endpoint the form posts JSON to.
 * Rows without a recognised type render as plain text (intro or legal copy).
 */

const TYPES = ['text', 'email', 'tel', 'number', 'textarea', 'select', 'radio', 'checkbox', 'submit', 'action'];

let counter = 0;

function toName(label) {
  return label.toLowerCase().replace(/\*/g, '').trim().replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || `field-${counter}`;
}

function readOptions(cell) {
  if (!cell) return [];
  const items = [...cell.querySelectorAll('li')].map((li) => li.textContent.trim());
  if (items.length) return items.filter(Boolean);
  return cell.textContent.split(',').map((o) => o.trim()).filter(Boolean);
}

function buildField(labelCell, type, optionsCell, nameCell, requiredCell) {
  counter += 1;
  const labelText = labelCell.textContent.trim();
  const required = /\*\s*$/.test(labelText) || /^required$/i.test(requiredCell?.textContent.trim() || '');
  const name = nameCell?.textContent.trim() || toName(labelText);
  const id = `contact-form-${name}-${counter}`;
  const wrapper = document.createElement('div');
  wrapper.className = `contact-form-field contact-form-${type}`;

  if (type === 'radio') {
    const fieldset = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.append(...labelCell.childNodes);
    fieldset.append(legend);
    readOptions(optionsCell).forEach((opt, i) => {
      const optId = `${id}-${i}`;
      const input = document.createElement('input');
      Object.assign(input, {
        type: 'radio', name, id: optId, value: opt, required,
      });
      const label = document.createElement('label');
      label.htmlFor = optId;
      label.textContent = opt;
      const optWrap = document.createElement('span');
      optWrap.className = 'contact-form-option';
      optWrap.append(input, label);
      fieldset.append(optWrap);
    });
    wrapper.append(fieldset);
    return wrapper;
  }

  if (type === 'checkbox') {
    const input = document.createElement('input');
    Object.assign(input, {
      type: 'checkbox', name, id, value: 'yes', required,
    });
    const label = document.createElement('label');
    label.htmlFor = id;
    const content = labelCell.querySelector('p') ? [...labelCell.querySelectorAll('p')].flatMap((p) => [...p.childNodes]) : [...labelCell.childNodes];
    label.append(...content);
    wrapper.append(input, label);
    return wrapper;
  }

  const label = document.createElement('label');
  label.htmlFor = id;
  label.textContent = labelText;
  let control;
  if (type === 'select') {
    control = document.createElement('select');
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = labelText;
    placeholder.disabled = true;
    placeholder.selected = true;
    control.append(placeholder);
    readOptions(optionsCell).forEach((opt) => {
      const option = document.createElement('option');
      option.value = opt;
      option.textContent = opt;
      control.append(option);
    });
  } else if (type === 'textarea') {
    control = document.createElement('textarea');
    control.rows = 6;
  } else {
    control = document.createElement('input');
    control.type = type;
  }
  Object.assign(control, { id, name, required });
  if (type !== 'select') control.placeholder = ' ';
  wrapper.append(label, control);
  return wrapper;
}

export default function decorate(block) {
  const form = document.createElement('form');
  form.className = 'contact-form-form';
  form.noValidate = false;
  let action = '';
  let submitLabel = '';

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const type = cells[1]?.textContent.trim().toLowerCase();
    if (!TYPES.includes(type)) {
      const text = document.createElement('div');
      text.className = 'contact-form-text';
      cells.forEach((c) => text.append(...c.childNodes));
      if (text.textContent.trim()) form.append(text);
      return;
    }
    if (type === 'action') {
      action = cells[0].querySelector('a')?.href || cells[2]?.querySelector('a')?.href || '';
      return;
    }
    if (type === 'submit') {
      submitLabel = cells[0].textContent.trim();
      return;
    }
    form.append(buildField(cells[0], type, cells[2], cells[3], cells[4]));
  });

  const actions = document.createElement('div');
  actions.className = 'contact-form-actions';
  const button = document.createElement('button');
  button.type = 'submit';
  button.className = 'button';
  button.textContent = submitLabel || 'Submit';
  actions.append(button);
  form.append(actions);

  const status = document.createElement('p');
  status.className = 'contact-form-status';
  status.setAttribute('role', 'status');
  form.append(status);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    if (!action) {
      status.textContent = 'Thank you. Your request has been received.';
      return;
    }
    button.disabled = true;
    try {
      const data = Object.fromEntries(new FormData(form).entries());
      const resp = await fetch(action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data }),
      });
      status.textContent = resp.ok ? 'Thank you. Your request has been received.' : 'Sorry, something went wrong. Please try again.';
      if (resp.ok) form.reset();
    } catch {
      status.textContent = 'Sorry, something went wrong. Please try again.';
    } finally {
      button.disabled = false;
    }
  });

  block.replaceChildren(form);
}
