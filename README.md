# Web Component Library

A modern web component library built with TypeScript and Rollup, designed to be lightweight, reusable, and easy to integrate into any web project. Published to GitHub Packages for easy distribution and version management.

## 🚀 Features

- **Modern Web Components**: Built using native Custom Elements API
- **TypeScript Support**: Full TypeScript definitions included
- **Multiple Build Formats**: UMD, ES modules, and minified versions
- **GitHub Packages**: Published to GitHub Packages for easy distribution
- **Development Server**: Built-in development server for testing

## 📦 Installation

### Via GitHub Packages

First, configure npm to use GitHub Packages for this scope. Create or update your `.npmrc` file:

```
@colmkenna:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
```

Then install the package:

```bash
npm install @colmkenna/ck-webcomponents/ck-input-dialog
```

### Via CDN (if published to a CDN)

```html
<script src="https://unpkg.com/@colmkenna/ck-webcomponents/ck-input-dialog@latest/dist/index.min.js"></script>
```

Then import in your JavaScript:

```javascript
import '@colmkenna/ck-webcomponents/ck-input-dialog';
```

Or import specific components:

```javascript
import { CkInputDialog, CkInputDialogButton } from '@colmkenna/ck-webcomponents/ck-input-dialog';
```

## 🧩 Components

### ck-input-dialog Component

A simple greeting component with customizable name and color.

```html
<!-- Basic usage -->
<ck-input-dialog></ck-input-dialog>

<!-- With custom name -->
<ck-input-dialog name="Developer"></ck-input-dialog>

<!-- With custom name and color -->
# CK Input Dialog

A modern, accessible, and highly customizable Web Component for creating modal dialogs with form inputs. Built with vanilla JavaScript/TypeScript and following Web Components v1 standards.

## Features

- 🎯 **Standards Compliant**: Built using Web Components v1 specifications
- ♿ **Fully Accessible**: WCAG 2.1 AA compliant with keyboard navigation and screen reader support
- 🎨 **Themeable**: Complete CSS custom properties support for easy theming
- 📱 **Responsive**: Works seamlessly across desktop and mobile devices
- 🔧 **Form Validation**: Built-in validation with customizable error messages
- 🎭 **Event-Driven**: Rich event system for integration with any framework
- 🚀 **Performance Optimized**: Uses Constructable Stylesheets for efficient styling
- 🔒 **Secure**: XSS prevention and CSP compliance

## Quick Start

### Installation

#### Via NPM
```bash
npm install @colmkenna/ck-input-dialog
```

#### Via Script Tag
```html
<script type="module" src="https://unpkg.com/@colmkenna/ck-input-dialog/dist/index.js"></script>
```

#### Via ES Module Import
```javascript
import '@colmkenna/ck-input-dialog';
```

### Basic Usage

```html
<ck-input-dialog 
    title="Contact Form"
    subtitle="Get in touch with us"
    confirm-text="Send"
    cancel-text="Cancel">
    
    <div class="field-group">
        <label for="name">Name *</label>
        <input type="text" id="name" name="name" required>
        <div class="field-error" data-for="name"></div>
    </div>
    
    <div class="field-group">
        <label for="email">Email *</label>
        <input type="email" id="email" name="email" required>
        <div class="field-error" data-for="email"></div>
    </div>
    
</ck-input-dialog>

<script>
// Show the dialog
const dialog = document.querySelector('ck-input-dialog');
dialog.showModal();

// Listen for events
dialog.addEventListener('confirm', (e) => {
    console.log('Form submitted:', e.detail.values);
});
</script>
```

### ck-input-dialog-button Component

A companion component that creates buttons specifically designed to open dialog components. This component eliminates the need for custom JavaScript functions to open dialogs.

#### Features

- 🎯 **One-Time Setup**: Automatically creates a global `openForm` function on first use
- 🎨 **Style Inheritance**: Inherits classes and styling from the component attributes
- ♿ **Accessible**: Maintains button accessibility and keyboard navigation
- 🔧 **Simple API**: Just set the `target-id` attribute to link to any dialog

#### Basic Usage

```html
<!-- Simple button to open a dialog -->
<ck-input-dialog-button target-id="myDialog" class="btn btn-primary">
    Open Dialog
</ck-input-dialog-button>

<!-- Button with custom styling and ID -->
<ck-input-dialog-button 
    target-id="loginDialog" 
    class="demo-btn" 
    id="loginBtn">
    Login Form
</ck-input-dialog-button>

<!-- Disabled button -->
<ck-input-dialog-button target-id="basicDialog" disabled>
    Disabled Button
</ck-input-dialog-button>
```

#### Button Component API

**Attributes:**
- `target-id` (required): The ID of the dialog to open
- `disabled`: Boolean attribute to disable the button
- `class`: CSS classes applied to the inner button element
- `id`: ID applied to the inner button element

**Properties:**
- `targetId`: Get/set the target dialog ID
- `disabled`: Get/set the disabled state

**Methods:**
- `click()`: Programmatically trigger the button click

**Global Function:**
The component automatically creates a global `openForm(targetId)` function that can be used by any button on the page. This function is created only once, regardless of how many button components are used.

```javascript
// This function is automatically available after the first button component is connected
window.openForm('myDialogId');
```

## API Reference

### Attributes/Properties

| Attribute | Type | Default | Description |
````
</script>
```

## API Reference

### Attributes/Properties

| Attribute | Type | Default | Description |
|-----------|------|---------|-------------|
| `open` | `boolean` | `false` | Controls dialog visibility |
| `title` | `string` | `''` | Dialog title text |
| `subtitle` | `string` | `''` | Optional subtitle text |
| `confirm-text` | `string` | `'Confirm'` | Text for confirm button |
| `cancel-text` | `string` | `'Close'` | Text for cancel button |
| `clear-on-confirm` | `boolean` | `true` | Whether to clear form on successful submit |

### Properties

| Property | Type | Description |
|----------|------|-------------|
| `values` | `object` | Current form values as key-value pairs |
| `clearOnConfirm` | `boolean` | Getter/setter for clear-on-confirm behavior |

### Methods

| Method | Description |
|--------|-------------|
| `show()` | Show dialog non-modally |
| `showModal()` | Show dialog as modal (recommended) |
| `close()` | Close dialog |

### Events

| Event | Detail | Description |
|-------|--------|-------------|
| `open` | `{}` | Fired when dialog opens |
| `close` | `{}` | Fired when dialog closes |
| `confirm` | `{source, values}` | Fired when form is successfully submitted |
| `cancel` | `{source}` | Fired when dialog is cancelled |

### Internal Structure

The component creates internal elements with dynamically generated IDs for uniqueness:

- **Confirm Button ID**: `confirm-{dialogId}` (where `{dialogId}` is the element's `id` attribute, or "dialog" if no ID is set)
- **Cancel Button ID**: `cancel-{dialogId}`

For example:
```html
<!-- Dialog with ID "myDialog" -->
<ck-input-dialog id="myDialog">
  <!-- Internal buttons will have IDs: "confirm-myDialog" and "cancel-myDialog" -->
</ck-input-dialog>

<!-- Dialog without ID -->
<ck-input-dialog>
  <!-- Internal buttons will have IDs: "confirm-dialog" and "cancel-dialog" -->
</ck-input-dialog>
```

This ensures unique IDs when multiple dialogs are present on the same page.

## Theming

The component uses CSS custom properties for complete theme customization:

### Core Theme Variables

```css
:root {
    /* Colors */
    --primary-color: #0d6efd;
    --primary-hover: #0b5ed7;
    --secondary-color: #6c757d;
    --secondary-hover: #5a6268;
    --danger-color: #dc3545;
    
    /* Text Colors */
    --text-primary: #222;
    --text-secondary: #555;
    --text-danger: #7a0f1b;
    
    /* Backgrounds */
    --card-bg: #ffffff;
    --surface-bg: #f7f7f7;
    --border-color: rgba(0,0,0,.1);
    
    /* Dialog Specific */
    --dialog-backdrop: rgba(0,0,0,.35);
    --dialog-radius: 12px;
    --dialog-padding: 24px;
    --dialog-max-width: 420px;
    
    /* Effects */
    --box-shadow-lg: 0 10px 25px rgba(0,0,0,.2);
    --focus-shadow: 0 0 0 3px rgba(13,110,253,.15);
}
```

### Example Themes

#### Dark Theme
```css
.dark-theme {
    --primary-color: #0ea5e9;
    --primary-hover: #0284c7;
    --text-primary: #f1f5f9;
    --text-secondary: #cbd5e1;
    --card-bg: #1e293b;
    --surface-bg: #334155;
    --border-color: rgba(255,255,255,.1);
    --dialog-backdrop: rgba(0,0,0,.6);
}
```

#### Forest Theme
```css
.forest-theme {
    --primary-color: #059669;
    --primary-hover: #047857;
    --text-primary: #1f2937;
    --card-bg: #f0fdf4;
    --surface-bg: #ecfdf5;
    --border-color: rgba(34,197,94,.2);
}
```

## Form Validation

The component includes built-in form validation with customizable error display:

### Error Display Elements

Use elements with class `field-error` and `data-for` attribute to show field-specific errors:

```html
<input type="email" id="email" name="email" required>
<div class="field-error" data-for="email"></div>
```

### Validation Rules

The component automatically validates:
- Required fields (`required` attribute)
- Email format (`type="email"`)
- Minimum length (`minlength` attribute)
- Pattern matching (`pattern` attribute)

### Custom Validation

```javascript
// Add custom validation
const input = document.querySelector('#custom-field');
input.addEventListener('input', () => {
    if (input.value === 'invalid') {
        input.setCustomValidity('This value is not allowed');
    } else {
        input.setCustomValidity('');
    }
});
```

## Accessibility Features

- **Screen Reader Support**: Proper ARIA labels and live regions
- **Keyboard Navigation**: Full keyboard support with focus management
- **High Contrast**: Respects user's high contrast preferences
- **Reduced Motion**: Honors `prefers-reduced-motion` settings
- **Focus Management**: Automatic focus handling when opening/closing

### Keyboard Shortcuts

- `Tab` / `Shift+Tab`: Navigate through form fields
- `Enter`: Submit form (when focus is on submit button)
- `Escape`: Close dialog
- `Space` / `Enter`: Activate buttons

## Browser Support

- Chrome 73+ (full support)
- Firefox 69+ (full support) 
- Safari 16.4+ (with fallback for Constructable Stylesheets)
- Edge 79+ (full support)

### Polyfill Support

For older browsers, include dialog polyfill:

```html
<script src="https://unpkg.com/dialog-polyfill/dialog-polyfill.js"></script>
<link rel="stylesheet" href="https://unpkg.com/dialog-polyfill/dialog-polyfill.css">
```

## Framework Integration

### React
```jsx
import '@colmkenna/ck-input-dialog';

function MyComponent() {
    const handleConfirm = (e) => {
        console.log('Values:', e.detail.values);
    };
    
    return (
        <ck-input-dialog 
            title="React Dialog"
            onConfirm={handleConfirm}>
            {/* form content */}
        </ck-input-dialog>
    );
}
```

### Vue.js
```vue
<template>
    <ck-input-dialog 
        title="Vue Dialog"
        @confirm="handleConfirm">
        <!-- form content -->
    </ck-input-dialog>
</template>

<script>
import '@colmkenna/ck-input-dialog';

export default {
    methods: {
        handleConfirm(e) {
            console.log('Values:', e.detail.values);
        }
    }
}
</script>
```

### Angular
```typescript
// app.module.ts
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import '@colmkenna/ck-input-dialog';

@NgModule({
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppModule {}
```

```html
<!-- component.html -->
<ck-input-dialog 
    title="Angular Dialog"
    (confirm)="handleConfirm($event)">
    <!-- form content -->
</ck-input-dialog>
```

## Performance Guidelines

- **Bundle Size**: Component is ~8KB gzipped
- **Memory Usage**: Efficient Shadow DOM and event cleanup
- **Rendering**: Uses Constructable Stylesheets for optimal performance
- **Best Practices**: 
  - Reuse dialog instances when possible
  - Use event delegation for multiple dialogs
  - Consider lazy loading for large applications

## Security Considerations

- **XSS Prevention**: All user input is properly sanitized
- **CSP Compliance**: No inline styles or scripts
- **Content Validation**: Form data is validated before submission
- **Safe Defaults**: Secure by default configuration

## Troubleshooting

### Common Issues

**Dialog doesn't appear**
- Ensure the component script is loaded
- Check that `showModal()` is called, not just `show()`
- Verify no CSS is hiding the dialog

**Validation not working**
- Ensure error elements have correct `data-for` attributes
- Check that form fields have `name` attributes
- Verify validation attributes are properly set

**Theming not applying**
- CSS custom properties must be defined before component loads
- Use browser dev tools to inspect CSS variable inheritance
- Ensure no conflicting CSS specificity

**Events not firing**
- Check event listener registration timing
- Verify correct event names (`confirm`, `cancel`, `open`, `close`)
- Ensure event listeners are added after component definition

### Browser-Specific Issues

**Safari**: Constructable Stylesheets fallback automatically applied
**Firefox**: Ensure dialog polyfill for versions < 69
**Mobile Safari**: Use `showModal()` instead of `show()` for proper modal behavior

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for development setup and contribution guidelines.

## License

MIT License - see [LICENSE](./LICENSE) for details.

## Changelog

### v1.0.0
- Initial release
- Full Web Components v1 compliance
- Complete accessibility support
- Comprehensive theming system
- Form validation with error handling
- Event-driven architecture
```

#### Attributes

| Attribute | Type   | Default | Description                    |
|-----------|--------|---------|--------------------------------|
| `name`    | string | "World" | The name to display in the greeting |
| `color`   | string | "#333"  | Text color for the message     |

#### Properties

The component also supports JavaScript property access:

```javascript
const inputDialog = document.querySelector('ck-input-dialog');
inputDialog.name = 'New Name';
inputDialog.color = '#blue';
```

## 🛠️ Development

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone https://github.com/ColmKenna/ck-input-dialog-webcomponent.git
cd ck-input-dialog-webcomponent
```

2. Install dependencies:
```bash
npm install
```

3. Start development mode:
```bash
npm run dev
```

4. Serve the demo page:
```bash
npm run serve
```

### Available Scripts

- `npm run build` - Build the library for production
- `npm run dev` - Build in watch mode for development
- `npm run serve` - Serve the dist folder on localhost:8080
- `npm run clean` - Clean the dist folder

### Project Structure

```
webcomponent-library/
├── src/
│   ├── components/
│   │   └── ck-input-dialog/
│   │       └── ck-input-dialog.ts
│   └── index.ts
├── dist/
│   ├── index.html (demo page)
│   ├── index.js (UMD build)
│   ├── index.esm.js (ES module build)
│   ├── index.min.js (minified UMD build)
│   └── index.d.ts (TypeScript definitions)
├── package.json
├── rollup.config.js
├── tsconfig.json
└── README.md
```

## 📖 Creating New Components

1. Create a new component file in `src/components/`:

```typescript
export class MyComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  private render() {
    this.shadowRoot!.innerHTML = `
      <style>
        /* Component styles */
      </style>
      <div>
        <!-- Component template -->
      </div>
    `;
  }
}

// Register the component
if (!customElements.get('my-component')) {
  customElements.define('my-component', MyComponent);
}
```

2. Export the component in `src/index.ts`:

```typescript
export { MyComponent } from './components/my-component/my-component.component';
import './components/my-component/my-component.component';
```

## 🧪 Development & Testing

This project includes comprehensive testing, linting, and formatting setup.

### Available Scripts

- `npm run build` - Build the project for production
- `npm run dev` - Start development mode with watch
- `npm run serve` - Serve the built files for testing
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Run ESLint with auto-fix
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

### Testing

Tests are written using Jest with jsdom environment for DOM testing. Test files are located in `__tests__` directories next to the components they test.

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode during development
npm run test:watch
```

### Code Quality

The project uses ESLint for code linting and Prettier for code formatting:

```bash
# Check for linting issues
npm run lint

# Auto-fix linting issues
npm run lint:fix

# Format code
npm run format

# Check if code is properly formatted
npm run format:check
```

### Adding New Components

1. Create a new directory under `src/components/`
2. Add your component TypeScript file
3. Create a corresponding test directory under `tests/` (e.g., `tests/my-component/`)
4. Add test files in the test directory
5. Export your component from `src/index.ts`
6. Run tests to ensure everything works

Example component structure:
```
src/components/my-component/
├── my-component.ts
tests/my-component/
└── my-component.test.ts
```

## 🚀 Publishing
 to GitHub Packages

### Automatic Publishing

The project is configured to automatically publish to GitHub Packages when you create a new release:

1. Update the version in `package.json`:
```bash
npm version patch  # or minor, major
```

2. Push the tag to GitHub:
```bash
git push origin --tags
```

3. The GitHub Action will automatically build and publish the package.

### Manual Publishing

You can also publish manually:

1. Build the project:
```bash
npm run build
```

2. Make sure you're authenticated with GitHub Packages:
```bash
npm login --scope=@colmkenna --registry=https://npm.pkg.github.com
```

3. Publish:
```bash
npm publish
```

## 📖 Using the Package

After installing, you can use the components in your HTML:

```html
<!DOCTYPE html>
<html>
<head>
    <script type="module">
      import '@colmkenna/ck-webcomponents/ck-input-dialog';
    </script>
</head>
<body>
    <ck-input-dialog name="GitHub Packages"></ck-input-dialog>
</body>
</html>
```

## 📄 License

MIT License - see LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For questions and support, please open an issue on GitHub.
