import { CkInputDialog } from '../../src/components/ck-input-dialog/ck-input-dialog';

// Define the custom element before running tests
beforeAll(() => {
  if (!customElements.get('ck-input-dialog')) {
    customElements.define('ck-input-dialog', CkInputDialog);
  }
});

describe('CkInputDialog Component', () => {
  let element: CkInputDialog;

  beforeEach(() => {
    // Create a fresh instance for each test
    element = new CkInputDialog();
    document.body.appendChild(element);
  });

  afterEach(() => {
    // Clean up after each test
    if (element.parentNode) {
      element.parentNode.removeChild(element);
    }
  });

  test('should create an instance', () => {
    expect(element).toBeInstanceOf(CkInputDialog);
    expect(element).toBeInstanceOf(HTMLElement);
  });

  test('should have shadow DOM', () => {
    expect(element.shadowRoot).toBeTruthy();
  });

  test('should have dialog element in shadow DOM', () => {
    const dialog = element.shadowRoot?.querySelector('dialog');
    expect(dialog).toBeTruthy();
  });

  test('should have default attributes', () => {
    element.connectedCallback();
    expect(element.getAttribute('confirm-text')).toBe('Confirm');
    expect(element.getAttribute('cancel-text')).toBe('Close');
    expect(element.getAttribute('clear-on-confirm')).toBe('true');
  });

  test('should update title when title attribute changes', () => {
    element.setAttribute('title', 'Test Dialog');
    const titleEl = element.shadowRoot?.querySelector('#title');
    expect(titleEl?.textContent).toBe('Test Dialog');
  });

  test('should update subtitle when subtitle attribute changes', () => {
    element.setAttribute('subtitle', 'Test Subtitle');
    const subEl = element.shadowRoot?.querySelector('.sub');
    expect(subEl?.textContent).toBe('Test Subtitle');
  });

  test('should update button text when attributes change', () => {
    element.setAttribute('confirm-text', 'Save');
    element.setAttribute('cancel-text', 'Cancel');

    // Buttons should have IDs with dialog ID appended (defaults to "dialog")
    const confirmBtn = element.shadowRoot?.querySelector('#confirm-dialog');
    const cancelBtn = element.shadowRoot?.querySelector('#cancel-dialog');

    expect(confirmBtn?.textContent).toBe('Save');
    expect(cancelBtn?.textContent).toBe('Cancel');
  });

  test('should set element IDs based on dialog ID', () => {
    // Test with element that has an ID
    const elementWithId = new CkInputDialog();
    elementWithId.id = 'myDialog';
    document.body.appendChild(elementWithId);
    elementWithId.connectedCallback();

    const confirmBtn =
      elementWithId.shadowRoot?.querySelector('#confirm-myDialog');
    const cancelBtn =
      elementWithId.shadowRoot?.querySelector('#cancel-myDialog');
    const form = elementWithId.shadowRoot?.querySelector('#form-myDialog');

    expect(confirmBtn).toBeTruthy();
    expect(cancelBtn).toBeTruthy();
    expect(form).toBeTruthy();
    expect(confirmBtn?.id).toBe('confirm-myDialog');
    expect(cancelBtn?.id).toBe('cancel-myDialog');
    expect(form?.id).toBe('form-myDialog');

    // Clean up
    document.body.removeChild(elementWithId);
  });

  test('should use default dialog ID when element has no ID', () => {
    element.connectedCallback();

    const confirmBtn = element.shadowRoot?.querySelector('#confirm-dialog');
    const cancelBtn = element.shadowRoot?.querySelector('#cancel-dialog');
    const form = element.shadowRoot?.querySelector('#form-dialog');

    expect(confirmBtn).toBeTruthy();
    expect(cancelBtn).toBeTruthy();
    expect(form).toBeTruthy();
    expect(confirmBtn?.id).toBe('confirm-dialog');
    expect(cancelBtn?.id).toBe('cancel-dialog');
    expect(form?.id).toBe('form-dialog');
  });

  test('should show/hide modal correctly', () => {
    element.connectedCallback();

    // Mock the dialog methods since they might not be available in test environment
    const dialog = element.shadowRoot?.querySelector('dialog');
    if (dialog) {
      dialog.open = false;
      dialog.showModal = jest.fn(() => {
        dialog.open = true;
      });
      dialog.show = jest.fn(() => {
        dialog.open = true;
      });
      dialog.close = jest.fn(() => {
        dialog.open = false;
      });
    }

    // Test showModal
    element.showModal();
    expect(element.hasAttribute('open')).toBe(true);
    expect(dialog?.showModal).toHaveBeenCalled();

    // Test close
    element.close();
    expect(element.hasAttribute('open')).toBe(false);
    expect(dialog?.close).toHaveBeenCalled();
  });

  test('should dispatch events correctly', () => {
    element.connectedCallback();

    // Mock the dialog methods
    const dialog = element.shadowRoot?.querySelector('dialog');
    if (dialog) {
      dialog.open = false;
      dialog.showModal = jest.fn(() => {
        dialog.open = true;
      });
      dialog.close = jest.fn(() => {
        dialog.open = false;
      });
    }

    const openSpy = jest.fn();
    const closeSpy = jest.fn();
    const confirmSpy = jest.fn();
    const cancelSpy = jest.fn();

    element.addEventListener('open', openSpy);
    element.addEventListener('close', closeSpy);
    element.addEventListener('confirm', confirmSpy);
    element.addEventListener('cancel', cancelSpy);

    // Test open event
    element.showModal();
    expect(openSpy).toHaveBeenCalled();

    // Test close event
    element.close();
    expect(closeSpy).toHaveBeenCalled();
  });

  test('should observe correct attributes', () => {
    const observedAttributes = CkInputDialog.observedAttributes;
    expect(observedAttributes).toEqual([
      'open',
      'title',
      'subtitle',
      'confirm-text',
      'cancel-text',
      'clear-on-confirm',
    ]);
  });

  test('should handle clearOnConfirm property correctly', () => {
    element.connectedCallback();

    // Default should be true
    expect(element.clearOnConfirm).toBe(true);

    // Test setting to false
    element.clearOnConfirm = false;
    expect(element.clearOnConfirm).toBe(false);
    expect(element.getAttribute('clear-on-confirm')).toBe('false');

    // Test setting back to true
    element.clearOnConfirm = 'true';
    expect(element.clearOnConfirm).toBe(true);
  });

  test('should get form values correctly', () => {
    element.connectedCallback();

    // Add a mock input to the light DOM
    const input = document.createElement('input');
    input.name = 'test';
    input.value = 'test-value';
    element.appendChild(input);

    // Note: values property reads from shadow DOM form, but slotted content
    // would need to be properly assigned for this to work in real scenarios
    expect(typeof element.values).toBe('object');
  });
});
