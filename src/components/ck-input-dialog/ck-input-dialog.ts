// Create template for efficient reuse
const template = document.createElement('template');
template.innerHTML = `
  <style>
    /* Uses page variables directly. New vars introduced here:
       --dialog-radius, --dialog-padding, --dialog-max-width, --dialog-backdrop, --subtitle-visible */
    :host { display: contents; }
    dialog::backdrop { background: var(--dialog-backdrop, rgba(0,0,0,.35)); }
    dialog {
      border: 1px solid var(--border-color, rgba(0,0,0,.1));
      border-radius: var(--dialog-radius, 12px);
      padding: var(--dialog-padding, 24px);
      box-shadow: var(--box-shadow-lg, 0 10px 25px rgba(0,0,0,.2));
      background: linear-gradient(135deg, var(--card-bg, #ffffff), var(--surface-bg, #f7f7f7));
      color: var(--text-primary, #222);
      max-width: var(--dialog-max-width, 420px);
      width: 100%;
      animation: fadeIn .25s ease-in-out;
    }
    @keyframes fadeIn { from { opacity:0; transform:scale(.97) } to { opacity:1; transform:scale(1) } }
    h2 { margin: 0 0 8px; font-size: 1.2rem; color: var(--text-primary, #222); }
    .sub { margin: 0 0 12px; color: var(--text-secondary, #555); font-size: .95rem; display: var(--subtitle-visible, none); }
    form { display: flex; flex-direction: column; gap: 14px; }
    ::slotted(.field-error) { color: var(--text-danger, var(--danger-color, #dc3545)); font-size: .85rem; margin-top: 4px; }
    .buttons { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 6px; }
    button { padding: 10px 16px; border:1px solid transparent; border-radius:8px; cursor:pointer; font-size:1rem; }
    button:focus-visible { outline: none; box-shadow: var(--focus-shadow, 0 0 0 3px rgba(13,110,253,.15)); }
    .primary { background: var(--primary-color, #0d6efd); color: #fff; }
    .primary:hover { background: var(--primary-hover, #0b5ed7); }
    .muted { background: var(--secondary-color, #6c757d); color:#fff; }
    .muted:hover { background: var(--secondary-hover, #5a6268); }
    .error-summary { display:none; border:1px solid var(--danger-color, #dc3545); background: color-mix(in oklab, var(--danger-color, #dc3545) 7%, var(--card-bg, #ffffff)); color: var(--text-danger, #7a0f1b); padding:10px 12px; border-radius:8px; font-size:.95rem; }
    .error-summary.show { display:block; }
    .error-summary ul { margin:6px 0 0 18px; }
  </style>
  <dialog part="dialog" aria-labelledby="title">
    <h2 id="title"></h2>
    <p class="sub"></p>
    <div class="error-summary" role="alert" aria-live="polite"></div>
    <form id="form" novalidate>
      <slot></slot>
      <div class="buttons">
        <button type="button" class="primary" id="confirm"></button>
        <button type="button" class="muted" id="cancel"></button>
      </div>
    </form>
  </dialog>
`;

export class CkInputDialog extends HTMLElement {
  static get observedAttributes() {
    return [
      'open',
      'title',
      'subtitle',
      'confirm-text',
      'cancel-text',
      'clear-on-confirm',
    ];
  }

  private shadow: ShadowRoot;
  private dialog: HTMLDialogElement;
  private form: HTMLFormElement;
  private confirmBtn: HTMLButtonElement;
  private cancelBtn: HTMLButtonElement;
  private summary: HTMLElement;
  private titleEl: HTMLElement;
  private subEl: HTMLElement;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });
    this.shadow.appendChild(template.content.cloneNode(true));

    this.dialog = this.shadow.querySelector('dialog')!;
    this.form = this.shadow.getElementById('form') as HTMLFormElement;
    this.confirmBtn = this.shadow.querySelector(
      '.primary'
    ) as HTMLButtonElement;
    this.cancelBtn = this.shadow.querySelector('.muted') as HTMLButtonElement;
    this.summary = this.shadow.querySelector('.error-summary')!;
    this.titleEl = this.shadow.querySelector('#title')!;
    this.subEl = this.shadow.querySelector('.sub')!;

    // Update element IDs to include dialog ID for uniqueness
    this.updateElementIds();
  }

  connectedCallback() {
    if (!this.hasAttribute('confirm-text'))
      this.setAttribute('confirm-text', 'Confirm');
    if (!this.hasAttribute('cancel-text'))
      this.setAttribute('cancel-text', 'Close');
    if (!this.hasAttribute('title')) this.setAttribute('title', '');
    // default behaviour: clear on confirm unless explicitly disabled
    if (!this.hasAttribute('clear-on-confirm'))
      this.setAttribute('clear-on-confirm', 'true');

    // Update element IDs again in case the element ID was set after construction
    this.updateElementIds();

    this.cancelBtn.addEventListener('click', () => {
      this.dispatchEvent(
        new CustomEvent('cancel', { detail: { source: this } })
      );
      this.close();
    });
    this.confirmBtn.addEventListener('click', () => this.handleConfirm());

    this.form.addEventListener('input', e => {
      const target = e.target as HTMLElement;
      if (!(target instanceof HTMLElement)) return;
      this.clearFieldError(target);
      this.validate();
    });

    if (this.hasAttribute('open')) this.showModal();
  }

  attributeChangedCallback(name: string, _old: string, val: string) {
    switch (name) {
      case 'open':
        if (this.isConnected) {
          if (this.hasAttribute('open') && !this.dialog.open) this.showModal();
          if (!this.hasAttribute('open') && this.dialog.open) this.close();
        }
        break;
      case 'title':
        this.titleEl.textContent = val || '';
        this.titleEl.style.display = this.getAttribute('title')
          ? 'block'
          : 'none';
        break;
      case 'subtitle':
        this.subEl.textContent = val || '';
        this.subEl.style.setProperty(
          '--subtitle-visible',
          val ? 'block' : 'none'
        );
        break;
      case 'confirm-text':
        this.confirmBtn.textContent = val || 'Confirm';
        break;
      case 'cancel-text':
        this.cancelBtn.textContent = val || 'Close';
        break;
      case 'clear-on-confirm':
        /* no-op visual */ break;
    }
  }

  // Public API
  show() {
    this.dialog.show();
    this.setAttribute('open', '');
    this.dispatchEvent(new Event('open'));
  }

  showModal() {
    this.dialog.showModal();
    this.setAttribute('open', '');
    this.dispatchEvent(new Event('open'));
    window.setTimeout(() => this.focusFirst(), 0);
  }

  close() {
    if (this.dialog.open) {
      this.dialog.close();
      this.removeAttribute('open');
      this.dispatchEvent(new Event('close'));
      this.resetErrors();
    }
  }

  get values() {
    return Object.fromEntries(new FormData(this.form).entries());
  }

  get clearOnConfirm() {
    return this.shouldClearOnConfirm();
  }

  set clearOnConfirm(v: boolean | string | number) {
    const truthy = !(
      v === false ||
      String(v).toLowerCase() === 'false' ||
      v === 0 ||
      String(v).toLowerCase() === 'no' ||
      String(v).toLowerCase() === 'off'
    );
    this.setAttribute('clear-on-confirm', truthy ? 'true' : 'false');
  }

  private shouldClearOnConfirm(): boolean {
    const v = this.getAttribute('clear-on-confirm');
    if (v == null) return true;
    const s = String(v).trim().toLowerCase();
    return !(s === 'false' || s === '0' || s === 'no' || s === 'off');
  }

  private updateElementIds() {
    const dialogId = this.id || 'dialog';
    this.confirmBtn.id = `confirm-${dialogId}`;
    this.cancelBtn.id = `cancel-${dialogId}`;
    this.form.id = `form-${dialogId}`;
  }

  // Internal methods
  private handleConfirm() {
    const invalid = this.validate();
    if (invalid.length) {
      invalid[0].focus();
      return;
    }

    // Create values object from slotted controls
    const controls = this.getSlottedControls();
    const values: Record<string, string | boolean> = {};
    controls.forEach(input => {
      const inputEl = input as
        | HTMLInputElement
        | HTMLTextAreaElement
        | HTMLSelectElement;
      if (inputEl.name) {
        // only include elements with a name attribute
        values[inputEl.name] =
          inputEl.type === 'checkbox' || inputEl.type === 'radio'
            ? (inputEl as HTMLInputElement).checked
            : inputEl.value;
      }
    });

    this.dispatchEvent(
      new CustomEvent('confirm', { detail: { source: this, values } })
    );
    if (this.shouldClearOnConfirm()) {
      this.getSlottedControls().forEach(el => {
        const inputEl = el as
          | HTMLInputElement
          | HTMLTextAreaElement
          | HTMLSelectElement;
        if (inputEl.type === 'checkbox' || inputEl.type === 'radio') {
          (inputEl as HTMLInputElement).checked = false;
        } else {
          inputEl.value = '';
        }
      });
    }
    this.close();
  }

  private validate(): HTMLElement[] {
    const controls = this.getSlottedControls();
    const invalid: HTMLElement[] = [];
    controls.forEach(el => {
      const inputEl = el as
        | HTMLInputElement
        | HTMLTextAreaElement
        | HTMLSelectElement;
      inputEl.setCustomValidity('');
      if (inputEl.validity.valueMissing) {
        inputEl.setCustomValidity('This field is required.');
      } else if (inputEl.validity.typeMismatch && inputEl.type === 'email') {
        inputEl.setCustomValidity('Please enter a valid email address.');
      } else if (inputEl.validity.tooShort) {
        const minLength = (inputEl as HTMLInputElement | HTMLTextAreaElement)
          .minLength;
        inputEl.setCustomValidity(
          `Please enter at least ${minLength} characters.`
        );
      }
      if (!inputEl.checkValidity()) invalid.push(el);
      this.setFieldError(el, inputEl.validationMessage);
    });
    this.buildSummary(invalid);
    return invalid;
  }

  private getSlottedControls(): HTMLElement[] {
    const slot = this.shadow.querySelector('slot')!;
    const nodes = slot.assignedElements({ flatten: true });
    const all: HTMLElement[] = [];
    const pushIfControl = (el: Element) => {
      if ((el as HTMLElement).matches?.('input, textarea, select'))
        all.push(el as HTMLElement);
      el.querySelectorAll?.('input, textarea, select').forEach(x =>
        all.push(x as HTMLElement)
      );
    };
    nodes.forEach(pushIfControl);
    return all;
  }

  private setFieldError(el: HTMLElement, message: string) {
    const holder = this.findFieldErrorHolder(el);
    if (holder) holder.textContent = message || '';
    if (message) el.setAttribute('aria-invalid', 'true');
    else el.removeAttribute('aria-invalid');
  }

  private clearFieldError(el: HTMLElement) {
    this.setFieldError(el, '');
  }

  private findFieldErrorHolder(el: HTMLElement): HTMLElement | null {
    const id = el.id || el.getAttribute('name');
    if (!id) return null;
    const slot = this.shadow.querySelector('slot')!;
    const nodes = slot.assignedElements({ flatten: true });
    for (const n of nodes) {
      const direct =
        (n as HTMLElement).matches?.('.field-error') &&
        n.getAttribute('data-for') === id
          ? (n as HTMLElement)
          : null;
      if (direct) return direct;
      const q = n.querySelector?.(`.field-error[data-for="${CSS.escape(id)}"]`);
      if (q) return q as HTMLElement;
    }
    return null;
  }

  private buildSummary(invalid: HTMLElement[]) {
    if (!invalid.length) {
      this.summary.classList.remove('show');
      this.summary.innerHTML = '';
      return;
    }
    const items = invalid
      .map(
        (el: HTMLElement) =>
          `<li><a href="#${el.id}">${this.getLabelFor(el) || (el as HTMLInputElement).name || 'Field'}</a>: ${(el as HTMLInputElement).validationMessage}</li>`
      )
      .join('');
    this.summary.innerHTML = `<strong>There ${invalid.length === 1 ? 'is' : 'are'} ${invalid.length} problem${invalid.length === 1 ? '' : 's'}:</strong><ul>${items}</ul>`;
    this.summary.classList.add('show');
  }

  private getLabelFor(el: HTMLElement): string {
    const inputEl = el as HTMLInputElement;
    if (inputEl.labels && inputEl.labels[0])
      return inputEl.labels[0].innerText.trim();
    return el.getAttribute('aria-label') || inputEl.name || '';
  }

  private focusFirst() {
    const first = this.getSlottedControls()[0];
    if (first) first.focus();
  }

  private resetErrors() {
    this.summary.classList.remove('show');
    this.summary.innerHTML = '';
    this.getSlottedControls().forEach(el => this.clearFieldError(el));
  }
}

// Register the custom element
if (!customElements.get('ck-input-dialog')) {
  customElements.define('ck-input-dialog', CkInputDialog);
}
