# Styling & Customization Guide

This guide demonstrates how to fully customize the @codewithrajat/rm-ng-dynamic-layout library using CSS variables and global overrides.

## CSS Variables Contract

The library exposes a comprehensive set of CSS custom properties that allow complete styling control without breaking the layout functionality.

### Layout Component Variables

#### Grid Properties
```css
--rm-layout-columns: 12                    /* Number of columns */
--rm-layout-rows: auto                     /* Number of rows */
--rm-layout-template-columns: repeat(12, 1fr) /* Grid template */
--rm-layout-template-rows: auto            /* Row template */
--rm-layout-template-areas: none           /* Named areas */
--rm-layout-gap: 1rem                      /* Grid gap */
--rm-layout-column-gap: 1rem               /* Column gap */
--rm-layout-row-gap: 1rem                  /* Row gap */
--rm-layout-auto-columns: auto             /* Auto columns */
--rm-layout-auto-rows: auto                /* Auto rows */
--rm-layout-auto-flow: row                 /* Auto flow */
```

#### Styling Properties
```css
--rm-layout-padding: 0                     /* Container padding */
--rm-layout-margin: 0                      /* Container margin */
--rm-layout-background: transparent        /* Background */
--rm-layout-border: none                   /* Border */
--rm-layout-border-radius: 0               /* Border radius */
--rm-layout-box-shadow: none               /* Box shadow */
--rm-layout-min-height: auto               /* Min height */
--rm-layout-max-height: none               /* Max height */
--rm-layout-width: auto                    /* Width */
--rm-layout-max-width: none                /* Max width */
--rm-layout-overflow: visible              /* Overflow */
```

### Layout Item Variables

#### Positioning Properties
```css
--rm-layout-item-col-span: auto            /* Column span */
--rm-layout-item-row-span: auto            /* Row span */
--rm-layout-item-col-start: auto           /* Column start */
--rm-layout-item-col-end: auto             /* Column end */
--rm-layout-item-row-start: auto           /* Row start */
--rm-layout-item-row-end: auto             /* Row end */
--rm-layout-item-area: auto                /* Grid area */
--rm-layout-item-order: 0                  /* Display order */
--rm-layout-item-justify-self: auto        /* Horizontal align */
--rm-layout-item-align-self: auto          /* Vertical align */
```

#### Styling Properties
```css
--rm-layout-item-padding: 0                /* Item padding */
--rm-layout-item-margin: 0                 /* Item margin */
--rm-layout-item-background: transparent   /* Background */
--rm-layout-item-border: none              /* Border */
--rm-layout-item-border-radius: 0          /* Border radius */
--rm-layout-item-box-shadow: none          /* Box shadow */
--rm-layout-item-min-height: auto          /* Min height */
--rm-layout-item-max-height: none          /* Max height */
--rm-layout-item-min-width: auto           /* Min width */
--rm-layout-item-max-width: none           /* Max width */
--rm-layout-item-overflow: visible         /* Overflow */
--rm-layout-item-opacity: 1                /* Opacity */
--rm-layout-item-transform: none           /* Transform */
--rm-layout-item-transition: none          /* Transition */
```

## Override Patterns

### 1. Global Overrides
```css
/* Apply to all layouts */
.rm-layout {
  --rm-layout-gap: 1.5rem;
  --rm-layout-border-radius: 8px;
}

/* Apply to all items */
.rm-layout-item {
  --rm-layout-item-transition: all 0.2s ease;
}
```

### 2. Component-Specific Overrides
```css
/* Scoped to specific component */
.my-component .rm-layout {
  --rm-layout-background: #f5f5f5;
  --rm-layout-padding: 2rem;
}

/* Using Angular's :host selector */
:host .rm-layout-item {
  --rm-layout-item-border-radius: 4px;
}
```

### 3. CSS Class-Based Overrides
```css
/* Custom layout classes */
.card-layout {
  --rm-layout-gap: 2rem;
  --rm-layout-padding: 1rem;
}

.card-layout .rm-layout-item {
  --rm-layout-item-background: white;
  --rm-layout-item-box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
```

### 4. Theme-Based Overrides
```css
/* Light theme */
[data-theme="light"] .rm-layout {
  --rm-layout-background: #ffffff;
}

[data-theme="light"] .rm-layout-item {
  --rm-layout-item-background: #f8f9fa;
  --rm-layout-item-border: 1px solid #e9ecef;
}

/* Dark theme */
[data-theme="dark"] .rm-layout {
  --rm-layout-background: #2c3e50;
}

[data-theme="dark"] .rm-layout-item {
  --rm-layout-item-background: #34495e;
  --rm-layout-item-border: 1px solid #4a5f7a;
}
```

## Practical Examples

### Card Grid with Hover Effects
```html
<rm-layout [columns]="3" cssClass="card-grid">
  <rm-layout-item *ngFor="let item of items" cssClass="card">
    <div class="card-content">{{ item.content }}</div>
  </rm-layout-item>
</rm-layout>
```

```css
.card-grid {
  --rm-layout-gap: 2rem;
  --rm-layout-padding: 2rem;
}

.card {
  --rm-layout-item-background: white;
  --rm-layout-item-border-radius: 12px;
  --rm-layout-item-box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  --rm-layout-item-transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card:hover {
  --rm-layout-item-transform: translateY(-8px);
  --rm-layout-item-box-shadow: 0 12px 30px rgba(0,0,0,0.2);
}
```

### Dashboard Layout
```html
<rm-layout cssClass="dashboard" [config]="{
  templateAreas: `
    'header header header'
    'sidebar main widgets'
    'footer footer footer'
  `,
  templateColumns: '250px 1fr 300px',
  templateRows: 'auto 1fr auto'
}">
  <rm-layout-item area="header" cssClass="dashboard-header">
    <app-header></app-header>
  </rm-layout-item>
  <!-- other items -->
</rm-layout>
```

```css
.dashboard {
  --rm-layout-min-height: 100vh;
  --rm-layout-gap: 1rem;
  --rm-layout-padding: 1rem;
  --rm-layout-background: #f1f3f4;
}

.dashboard-header {
  --rm-layout-item-background: white;
  --rm-layout-item-border-radius: 8px;
  --rm-layout-item-padding: 1rem 2rem;
  --rm-layout-item-box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
```

### Responsive Styling
```css
.responsive-layout {
  /* Mobile first */
  --rm-layout-columns: 1;
  --rm-layout-gap: 1rem;
  --rm-layout-padding: 1rem;
}

/* Tablet */
@media (min-width: 768px) {
  .responsive-layout {
    --rm-layout-columns: 2;
    --rm-layout-gap: 1.5rem;
    --rm-layout-padding: 2rem;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .responsive-layout {
    --rm-layout-columns: 3;
    --rm-layout-gap: 2rem;
    --rm-layout-padding: 3rem;
  }
}
```

## Best Practices

### 1. Use Design System Tokens
```css
:root {
  /* Define your design tokens */
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;
  
  --color-primary: #3498db;
  --color-surface: #ffffff;
  --color-border: #e9ecef;
  
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.1);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.1);
  --shadow-lg: 0 8px 25px rgba(0,0,0,0.15);
}

/* Use tokens in your layouts */
.my-layout {
  --rm-layout-gap: var(--spacing-lg);
  --rm-layout-padding: var(--spacing-xl);
  --rm-layout-background: var(--color-surface);
  --rm-layout-border-radius: var(--radius-md);
}

.my-layout-item {
  --rm-layout-item-padding: var(--spacing-md);
  --rm-layout-item-border-radius: var(--radius-sm);
  --rm-layout-item-box-shadow: var(--shadow-sm);
}
```

### 2. Component Isolation
```css
/* Use specific selectors to avoid conflicts */
.product-grid .rm-layout {
  --rm-layout-gap: 2rem;
}

.product-grid .rm-layout-item {
  --rm-layout-item-background: white;
  --rm-layout-item-border-radius: 8px;
}

/* Or use CSS modules */
.productGrid :global(.rm-layout) {
  --rm-layout-gap: 2rem;
}
```

### 3. Performance Considerations
```css
/* Prefer simple values over complex calculations */
/* Good */
.layout {
  --rm-layout-gap: 1rem;
}

/* Avoid if possible */
.layout {
  --rm-layout-gap: calc(var(--base) * var(--multiplier) + 0.5rem);
}

/* Use transitions wisely */
.item {
  --rm-layout-item-transition: transform 0.2s ease;
}
```

### 4. Accessibility Considerations
```css
/* Respect user preferences */
@media (prefers-reduced-motion: reduce) {
  .rm-layout-item {
    --rm-layout-item-transition: none;
    --rm-layout-item-transform: none;
  }
}

/* Ensure sufficient contrast */
.themed-item {
  --rm-layout-item-background: #ffffff;
  --rm-layout-item-border: 1px solid #e9ecef;
}

[data-theme="dark"] .themed-item {
  --rm-layout-item-background: #2c3e50;
  --rm-layout-item-border: 1px solid #34495e;
}
```

## Container Queries (Modern Browsers)

For element-based responsive behavior:

```css
.container {
  container-type: inline-size;
}

@container (min-width: 400px) {
  .container .rm-layout {
    --rm-layout-columns: 2;
  }
}

@container (min-width: 600px) {
  .container .rm-layout {
    --rm-layout-columns: 3;
  }
}
```

This approach provides element-based responsive behavior instead of viewport-based media queries, giving you more granular control over layout changes.

## Utility Classes

Create utility classes for common patterns:

```css
/* Gap utilities */
.gap-xs { --rm-layout-gap: 0.25rem; }
.gap-sm { --rm-layout-gap: 0.5rem; }
.gap-md { --rm-layout-gap: 1rem; }
.gap-lg { --rm-layout-gap: 1.5rem; }
.gap-xl { --rm-layout-gap: 2rem; }

/* Padding utilities */
.p-0 { --rm-layout-padding: 0; --rm-layout-item-padding: 0; }
.p-1 { --rm-layout-padding: 0.5rem; --rm-layout-item-padding: 0.5rem; }
.p-2 { --rm-layout-padding: 1rem; --rm-layout-item-padding: 1rem; }

/* Border radius utilities */
.rounded-none { --rm-layout-border-radius: 0; --rm-layout-item-border-radius: 0; }
.rounded { --rm-layout-border-radius: 8px; --rm-layout-item-border-radius: 8px; }
.rounded-lg { --rm-layout-border-radius: 12px; --rm-layout-item-border-radius: 12px; }
```

This styling system provides complete flexibility while maintaining the library's content-agnostic nature and ensuring no style conflicts with your application.