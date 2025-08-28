# Migration Guide

## Migrating to CK Input Dialog

This guide helps you migrate from other dialog solutions to the `ck-input-dialog` component.

## From Native HTML Dialog

### Before (Native Dialog)
```html
<dialog id="myDialog">
    <form method="dialog">
        <label for="name">Name:</label>
        <input type="text" id="name" name="name" required>
        
        <button type="submit">OK</button>
        <button type="button" onclick="document.getElementById('myDialog').close()">Cancel</button>
    </form>
</dialog>

<script>
const dialog = document.getElementById('myDialog');
const form = dialog.querySelector('form');

form.addEventListener('submit', (e) => {
    const formData = new FormData(form);
    console.log('Submitted:', Object.fromEntries(formData));
});
</script>
```

### After (CK Input Dialog)
```html
<ck-input-dialog 
    id="myDialog"
    title="User Information"
    confirm-text="OK"
    cancel-text="Cancel">
    
    <div class="field-group">
        <label for="name">Name:</label>
        <input type="text" id="name" name="name" required>
        <div class="field-error" data-for="name"></div>
    </div>
</ck-input-dialog>

<script>
const dialog = document.getElementById('myDialog');

dialog.addEventListener('confirm', (e) => {
    console.log('Submitted:', e.detail.values);
});
</script>
```

### Benefits of Migration
- **Automatic validation** with error display
- **Better accessibility** with ARIA support
- **Consistent theming** via CSS custom properties
- **Rich event system** with detailed event data

---

## From Bootstrap Modal

### Before (Bootstrap Modal)
```html
<div class="modal fade" id="myModal" tabindex="-1">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title">Contact Form</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body">
                <form id="contactForm">
                    <div class="mb-3">
                        <label for="email" class="form-label">Email</label>
                        <input type="email" class="form-control" id="email" required>
                        <div class="invalid-feedback"></div>
                    </div>
                </form>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                <button type="button" class="btn btn-primary" onclick="submitForm()">Submit</button>
            </div>
        </div>
    </div>
</div>

<script>
function submitForm() {
    const form = document.getElementById('contactForm');
    if (form.checkValidity()) {
        const formData = new FormData(form);
        console.log('Submitted:', Object.fromEntries(formData));
        bootstrap.Modal.getInstance(document.getElementById('myModal')).hide();
    }
}
</script>
```

### After (CK Input Dialog)
```html
<ck-input-dialog 
    id="myModal"
    title="Contact Form"
    confirm-text="Submit"
    cancel-text="Close">
    
    <div class="field-group">
        <label for="email">Email</label>
        <input type="email" id="email" name="email" required>
        <div class="field-error" data-for="email"></div>
    </div>
</ck-input-dialog>

<script>
const dialog = document.getElementById('myModal');

dialog.addEventListener('confirm', (e) => {
    console.log('Submitted:', e.detail.values);
});

// Show dialog
dialog.showModal();
</script>
```

### Migration Benefits
- **No Bootstrap dependency** - lighter weight
- **Built-in validation** - no manual form checking needed
- **Simpler API** - fewer methods and events to manage
- **Better performance** - uses native dialog element

---

## From jQuery Dialog

### Before (jQuery UI Dialog)
```html
<div id="dialog" title="User Preferences">
    <form>
        <fieldset>
            <label for="username">Username</label>
            <input type="text" name="username" id="username" required>
            <label for="email">Email</label>
            <input type="email" name="email" id="email" required>
        </fieldset>
    </form>
</div>

<script>
$("#dialog").dialog({
    autoOpen: false,
    height: 400,
    width: 350,
    modal: true,
    buttons: {
        "Save": function() {
            const form = this.querySelector('form');
            if (form.checkValidity()) {
                const formData = new FormData(form);
                console.log('Saved:', Object.fromEntries(formData));
                $(this).dialog("close");
            }
        },
        "Cancel": function() {
            $(this).dialog("close");
        }
    }
});

// Open dialog
$("#dialog").dialog("open");
</script>
```

### After (CK Input Dialog)
```html
<ck-input-dialog 
    id="dialog"
    title="User Preferences"
    confirm-text="Save"
    cancel-text="Cancel">
    
    <div class="field-group">
        <label for="username">Username</label>
        <input type="text" name="username" id="username" required>
        <div class="field-error" data-for="username"></div>
    </div>
    
    <div class="field-group">
        <label for="email">Email</label>
        <input type="email" name="email" id="email" required>
        <div class="field-error" data-for="email"></div>
    </div>
</ck-input-dialog>

<script>
const dialog = document.getElementById('dialog');

dialog.addEventListener('confirm', (e) => {
    console.log('Saved:', e.detail.values);
});

// Open dialog
dialog.showModal();
</script>
```

### Migration Benefits
- **No jQuery dependency** - modern vanilla JavaScript
- **Better performance** - native web components
- **Improved accessibility** - WCAG 2.1 AA compliant
- **Modern browser features** - uses latest web standards

---

## From React Modal Libraries

### Before (react-modal)
```jsx
import Modal from 'react-modal';
import { useState } from 'react';

function MyComponent() {
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({});

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Submitted:', formData);
        setIsOpen(false);
    };

    return (
        <Modal 
            isOpen={isOpen}
            onRequestClose={() => setIsOpen(false)}
            contentLabel="Contact Form">
            
            <h2>Contact Form</h2>
            <form onSubmit={handleSubmit}>
                <label>
                    Name:
                    <input 
                        type="text" 
                        value={formData.name || ''}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required 
                    />
                </label>
                <button type="submit">Submit</button>
                <button type="button" onClick={() => setIsOpen(false)}>Cancel</button>
            </form>
        </Modal>
    );
}
```

### After (CK Input Dialog with React)
```jsx
import { useRef } from 'react';
import '@colmkenna/ck-input-dialog';

function MyComponent() {
    const dialogRef = useRef();

    const handleConfirm = (e) => {
        console.log('Submitted:', e.detail.values);
    };

    const openDialog = () => {
        dialogRef.current.showModal();
    };

    return (
        <>
            <button onClick={openDialog}>Open Dialog</button>
            
            <ck-input-dialog 
                ref={dialogRef}
                title="Contact Form"
                confirm-text="Submit"
                cancel-text="Cancel"
                onConfirm={handleConfirm}>
                
                <div className="field-group">
                    <label htmlFor="name">Name:</label>
                    <input type="text" id="name" name="name" required />
                    <div className="field-error" data-for="name"></div>
                </div>
            </ck-input-dialog>
        </>
    );
}
```

### Migration Benefits
- **Smaller bundle size** - no heavy modal library
- **Better accessibility** - built-in WCAG compliance
- **Simpler state management** - no need to manage open/close state
- **Framework agnostic** - can be used across different React versions

---

## From Vue Modal Libraries

### Before (vue-modal)
```vue
<template>
    <div>
        <button @click="showModal = true">Open Dialog</button>
        
        <modal v-model="showModal" title="Contact Form">
            <form @submit="handleSubmit">
                <div class="form-group">
                    <label for="name">Name:</label>
                    <input 
                        type="text" 
                        id="name" 
                        v-model="form.name" 
                        required 
                    />
                </div>
                <div class="form-actions">
                    <button type="submit">Submit</button>
                    <button type="button" @click="showModal = false">Cancel</button>
                </div>
            </form>
        </modal>
    </div>
</template>

<script>
import Modal from 'vue-modal';

export default {
    components: { Modal },
    data() {
        return {
            showModal: false,
            form: { name: '' }
        };
    },
    methods: {
        handleSubmit(e) {
            e.preventDefault();
            console.log('Submitted:', this.form);
            this.showModal = false;
        }
    }
};
</script>
```

### After (CK Input Dialog with Vue)
```vue
<template>
    <div>
        <button @click="openDialog">Open Dialog</button>
        
        <ck-input-dialog 
            ref="dialog"
            title="Contact Form"
            confirm-text="Submit"
            cancel-text="Cancel"
            @confirm="handleConfirm">
            
            <div class="field-group">
                <label for="name">Name:</label>
                <input type="text" id="name" name="name" required />
                <div class="field-error" data-for="name"></div>
            </div>
        </ck-input-dialog>
    </div>
</template>

<script>
import '@colmkenna/ck-input-dialog';

export default {
    methods: {
        openDialog() {
            this.$refs.dialog.showModal();
        },
        handleConfirm(e) {
            console.log('Submitted:', e.detail.values);
        }
    }
};
</script>
```

### Migration Benefits
- **No external dependencies** - uses web standards
- **Better TypeScript support** - native element types
- **Consistent behavior** - same API across Vue 2 and Vue 3
- **Improved performance** - native web component efficiency

---

## Breaking Changes and Compatibility

### API Differences

| Old Pattern | CK Input Dialog | Notes |
|-------------|------------------|-------|
| `modal.show()` | `dialog.showModal()` | Uses native dialog API |
| `modal.hide()` | `dialog.close()` | Consistent with web standards |
| `onSubmit` | `confirm` event | Richer event data provided |
| Manual validation | Automatic validation | Built-in HTML5 validation |
| CSS classes | CSS custom properties | More flexible theming |

### Styling Changes

```css
/* Old approach */
.modal-dialog {
    background: white;
    border-radius: 4px;
}

/* New approach */
:root {
    --dialog-radius: 4px;
    --card-bg: white;
}
```

### Event Handling Changes

```javascript
// Old approach
modal.on('submit', (data) => {
    console.log(data);
});

// New approach  
dialog.addEventListener('confirm', (e) => {
    console.log(e.detail.values);
});
```

## Migration Checklist

### Pre-Migration Assessment
- [ ] Identify all dialog/modal instances in your application
- [ ] Document current styling and theming requirements
- [ ] List all form validation rules currently in use
- [ ] Identify framework-specific integration points

### Migration Steps
- [ ] Install `@colmkenna/ck-input-dialog` package
- [ ] Replace modal library imports with component import
- [ ] Convert HTML structure to use `<ck-input-dialog>`
- [ ] Add error display elements (`field-error` with `data-for`)
- [ ] Update event listeners to use new event names
- [ ] Convert CSS styling to use custom properties
- [ ] Update form data collection to use `e.detail.values`
- [ ] Test keyboard navigation and accessibility

### Post-Migration Testing
- [ ] Verify all dialogs open and close correctly
- [ ] Test form validation for all field types
- [ ] Check accessibility with screen readers
- [ ] Validate theming across all components
- [ ] Performance test with multiple dialog instances
- [ ] Cross-browser testing on target browsers

### Rollback Plan
If migration issues occur:
1. Keep old modal library installed as fallback
2. Use feature flags to switch between implementations
3. Migrate components incrementally rather than all at once
4. Document any compatibility issues for future reference

## Common Migration Issues

### Issue: Validation Not Working
**Problem**: Form fields don't show validation errors
**Solution**: Ensure error elements have correct `data-for` attributes matching field names

```html
<!-- Incorrect -->
<input type="email" name="email" required>
<div class="field-error"></div>

<!-- Correct -->
<input type="email" id="email" name="email" required>
<div class="field-error" data-for="email"></div>
```

### Issue: Styling Not Applied
**Problem**: Component doesn't match existing theme
**Solution**: Define CSS custom properties before component loads

```css
:root {
    --primary-color: #your-brand-color;
    --card-bg: #your-background-color;
    /* ... other theme variables */
}
```

### Issue: Events Not Firing
**Problem**: Form submission events aren't triggered
**Solution**: Use correct event names and ensure form fields have `name` attributes

```javascript
// Incorrect
dialog.addEventListener('submit', handler);

// Correct
dialog.addEventListener('confirm', handler);
```

### Issue: TypeScript Errors
**Problem**: TypeScript doesn't recognize the custom element
**Solution**: Add type declarations or use module augmentation

```typescript
declare global {
    namespace JSX {
        interface IntrinsicElements {
            'ck-input-dialog': any;
        }
    }
}
```

## Support and Resources

- **Documentation**: [Full API Reference](./README.md)
- **Examples**: [Interactive Demo](../examples/demo.html)
- **Issues**: Report migration issues on GitHub
- **Community**: Join discussions for migration help

## Version Compatibility

| Version | Breaking Changes | Migration Required |
|---------|------------------|-------------------|
| 1.0.0 | Initial release | N/A |
| 1.1.x | Minor additions | No |
| 2.0.x | API changes | Yes |

Future breaking changes will be clearly documented with migration guides.
