// Create template for efficient reuse
const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      display: inline-block;
    }
    
    button {
      /* Inherit all styles from parent classes */
      all: inherit;
      /* Reset button-specific properties */
      background: none;
      border: none;
      padding: 0;
      margin: 0;
      font: inherit;
      color: inherit;
      text-decoration: none;
      cursor: pointer;
      outline: inherit;
      box-sizing: border-box;
      display: inline-block;
      /* Allow the button to take on external styling */
      width: 100%;
      height: 100%;
      padding: 1rem;
    }
  </style>
  <button type="button">
    <slot></slot>
  </button>
`;

// Global flag to track if openForm function has been added
let openFormFunctionAdded = false;

// Function to reset the global state (for testing)
export function resetOpenFormFunction() {
  openFormFunctionAdded = false;
  delete window.openForm;
}

// Extend Window interface to include openForm
declare global {
  interface Window {
    openForm?: (targetId: string) => void;
  }
}

export class CkInputDialogButton extends HTMLElement {
  static get observedAttributes() {
    return ['target-id', 'disabled'];
  }

  private shadow: ShadowRoot;
  private button: HTMLButtonElement;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });
    this.shadow.appendChild(template.content.cloneNode(true));

    this.button = this.shadow.querySelector('button')!;
  }

  connectedCallback() {
    // Ensure the global openForm function exists
    this.ensureOpenFormFunction();

    // Set up click handler
    this.button.addEventListener('click', () => this.handleClick());

    // Apply any initial attributes
    this.updateButton();
  }

  attributeChangedCallback() {
    if (this.isConnected) {
      this.updateButton();
    }
  }

  private handleClick() {
    const targetId = this.getAttribute('target-id');
    if (!targetId) {
      console.warn('ck-input-dialog-button: target-id attribute is required');
      return;
    }

    // Call the global openForm function
    const openForm = window.openForm;
    if (typeof openForm === 'function') {
      openForm(targetId);
    } else {
      console.warn('ck-input-dialog-button: openForm function not available');
    }
  }

  private updateButton() {
    // Apply disabled state
    const disabled = this.hasAttribute('disabled');
    this.button.disabled = disabled;

    // Copy over id if provided
    const id = this.getAttribute('id');
    if (id) {
      this.button.id = id;
    }

    // Copy classes to the button
    if (this.className) {
      this.button.className = this.className;
    }
  }

  private ensureOpenFormFunction() {
    if (!openFormFunctionAdded) {
      // Add the global openForm function
      window.openForm = function (targetId: string) {
        const dialog = document.getElementById(targetId);
        if (
          dialog &&
          typeof (dialog as HTMLElement & { showModal?: () => void })
            .showModal === 'function'
        ) {
          (dialog as HTMLElement & { showModal: () => void }).showModal();
        } else {
          console.warn(
            `Dialog with id "${targetId}" not found or does not support showModal`
          );
        }
      };

      openFormFunctionAdded = true;
    }
  }

  // Public API for programmatic control
  get targetId(): string | null {
    return this.getAttribute('target-id');
  }

  set targetId(value: string | null) {
    if (value) {
      this.setAttribute('target-id', value);
    } else {
      this.removeAttribute('target-id');
    }
  }

  get disabled(): boolean {
    return this.hasAttribute('disabled');
  }

  set disabled(value: boolean) {
    if (value) {
      this.setAttribute('disabled', '');
    } else {
      this.removeAttribute('disabled');
    }
  }

  // Method to trigger the click programmatically
  click() {
    this.button.click();
  }
}

// Register the custom element
if (!customElements.get('ck-input-dialog-button')) {
  customElements.define('ck-input-dialog-button', CkInputDialogButton);
}
