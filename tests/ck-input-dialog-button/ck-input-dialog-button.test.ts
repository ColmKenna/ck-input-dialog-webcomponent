import {
  CkInputDialogButton,
  resetOpenFormFunction,
} from '../../src/components/ck-input-dialog-button/ck-input-dialog-button';

describe('CkInputDialogButton Component', () => {
  let element: CkInputDialogButton;

  beforeEach(() => {
    element = new CkInputDialogButton();
    // Reset the global state for clean tests
    resetOpenFormFunction();
  });

  afterEach(() => {
    if (element.parentNode) {
      element.parentNode.removeChild(element);
    }
    // Clean up global state
    resetOpenFormFunction();
  });

  test('should create an instance', () => {
    expect(element).toBeInstanceOf(CkInputDialogButton);
    expect(element.tagName.toLowerCase()).toBe('ck-input-dialog-button');
  });

  test('should have shadow DOM', () => {
    expect(element.shadowRoot).toBeTruthy();
  });

  test('should have button element in shadow DOM', () => {
    const button = element.shadowRoot?.querySelector('button');
    expect(button).toBeTruthy();
    expect(button?.type).toBe('button');
  });

  test('should observe correct attributes', () => {
    const observedAttrs = CkInputDialogButton.observedAttributes;
    expect(observedAttrs).toContain('target-id');
    expect(observedAttrs).toContain('disabled');
  });

  test('should set target-id property', () => {
    element.targetId = 'myDialog';
    expect(element.getAttribute('target-id')).toBe('myDialog');
    expect(element.targetId).toBe('myDialog');
  });

  test('should handle disabled state', () => {
    document.body.appendChild(element);
    element.connectedCallback();

    element.disabled = true;
    expect(element.hasAttribute('disabled')).toBe(true);

    const button = element.shadowRoot?.querySelector('button');
    expect(button?.disabled).toBe(true);

    element.disabled = false;
    expect(element.hasAttribute('disabled')).toBe(false);
    expect(button?.disabled).toBe(false);
  });

  test('should copy classes to button', () => {
    element.className = 'btn btn-primary custom-class';
    document.body.appendChild(element);
    element.connectedCallback();

    const button = element.shadowRoot?.querySelector('button');
    expect(button?.className).toBe('btn btn-primary custom-class');
  });

  test('should copy id to button', () => {
    element.id = 'myButton';
    document.body.appendChild(element);
    element.connectedCallback();

    const button = element.shadowRoot?.querySelector('button');
    expect(button?.id).toBe('myButton');
  });

  test('should create global openForm function', () => {
    document.body.appendChild(element);
    element.connectedCallback();

    expect(typeof window.openForm).toBe('function');
  });

  test('should only create openForm function once', () => {
    const element2 = new CkInputDialogButton();

    document.body.appendChild(element);
    element.connectedCallback();

    const originalOpenForm = window.openForm;

    document.body.appendChild(element2);
    element2.connectedCallback();

    expect(window.openForm).toBe(originalOpenForm);

    // Clean up
    document.body.removeChild(element2);
  });

  test('should call openForm with target-id when clicked', () => {
    // Create a mock dialog element
    const mockDialog = document.createElement(
      'div'
    ) as unknown as HTMLElement & {
      showModal: jest.Mock;
    };
    mockDialog.id = 'testDialog';
    mockDialog.showModal = jest.fn();
    document.body.appendChild(mockDialog);

    element.setAttribute('target-id', 'testDialog');
    document.body.appendChild(element);
    element.connectedCallback();

    const button = element.shadowRoot?.querySelector('button');
    button?.click();

    expect(mockDialog.showModal).toHaveBeenCalled();

    // Clean up
    document.body.removeChild(mockDialog);
  });

  test('should warn when no target-id is set', () => {
    const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();

    document.body.appendChild(element);
    element.connectedCallback();

    const button = element.shadowRoot?.querySelector('button');
    button?.click();

    expect(consoleSpy).toHaveBeenCalledWith(
      'ck-input-dialog-button: target-id attribute is required'
    );

    consoleSpy.mockRestore();
  });

  test('should warn when target dialog does not exist', () => {
    const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();

    element.setAttribute('target-id', 'nonExistentDialog');
    document.body.appendChild(element);
    element.connectedCallback();

    const button = element.shadowRoot?.querySelector('button');
    button?.click();

    expect(consoleSpy).toHaveBeenCalledWith(
      'Dialog with id "nonExistentDialog" not found or does not support showModal'
    );

    consoleSpy.mockRestore();
  });

  test('should have slot for content', () => {
    const slot = element.shadowRoot?.querySelector('slot');
    expect(slot).toBeTruthy();
  });

  test('should support programmatic click', () => {
    // Create a mock dialog element
    const mockDialog = document.createElement(
      'div'
    ) as unknown as HTMLElement & {
      showModal: jest.Mock;
    };
    mockDialog.id = 'testDialog';
    mockDialog.showModal = jest.fn();
    document.body.appendChild(mockDialog);

    element.setAttribute('target-id', 'testDialog');
    document.body.appendChild(element);
    element.connectedCallback();

    element.click();

    expect(mockDialog.showModal).toHaveBeenCalled();

    // Clean up
    document.body.removeChild(mockDialog);
  });
});
