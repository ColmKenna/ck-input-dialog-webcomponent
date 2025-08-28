// Jest setup file for DOM testing

// Mock any global APIs or setup that your components might need
Object.defineProperty(window, 'customElements', {
  value: window.customElements || {
    define: jest.fn(),
    get: jest.fn(),
    whenDefined: jest.fn(() => Promise.resolve()),
  },
  writable: true,
});

// Setup for any additional globals your web components might need
global.HTMLElement = window.HTMLElement;
global.customElements = window.customElements;

// Mock HTMLDialogElement for testing
if (!global.HTMLDialogElement) {
  global.HTMLDialogElement = class HTMLDialogElement extends HTMLElement {
    constructor() {
      super();
      this.open = false;
    }
    
    showModal() {
      this.open = true;
    }
    
    show() {
      this.open = true;
    }
    
    close() {
      this.open = false;
    }
  };
  
  // Add to window as well
  window.HTMLDialogElement = global.HTMLDialogElement;
}

// Mock dialog elements created through createElement
const originalCreateElement = document.createElement.bind(document);
document.createElement = function(tagName, options) {
  const element = originalCreateElement(tagName, options);
  
  if (tagName.toLowerCase() === 'dialog') {
    // Add dialog methods to any dialog element created
    element.open = false;
    element.showModal = function() {
      this.open = true;
    };
    element.show = function() {
      this.open = true;
    };
    element.close = function() {
      this.open = false;
    };
  }
  
  return element;
};
