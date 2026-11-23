# @codewithrajat/rm-ng-dynamic-layout

[![npm version](https://img.shields.io/npm/v/@codewithrajat/rm-ng-dynamic-layout.svg)](https://www.npmjs.com/package/@codewithrajat/rm-ng-dynamic-layout)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Angular](https://img.shields.io/badge/Angular-22%2B-red.svg)](https://angular.dev/)
[![Open in StackBlitz](https://img.shields.io/badge/Open_in_StackBlitz-1389FD?logo=stackblitz&logoColor=white)](https://stackblitz.com/edit/stackblitz-starters-2dbzubwa)

A content-agnostic Angular layout library using CSS Grid for flexible, responsive layouts.

## Live Demo

Try the library without setting anything up: **[Open the live StackBlitz demo](https://stackblitz.com/edit/stackblitz-starters-2dbzubwa)**.

## Why This Library?

- **🎯 Content-Agnostic**: Works with any content - no assumptions about charts, cards, or components
- **🏗️ Pure CSS Grid**: Modern, powerful layout system with no JavaScript overhead
- **📱 Responsive**: 90+ utility classes for mobile-first responsive design
- **🎨 Fully Customizable**: 35+ CSS variables for complete styling control
- **🌳 Tree-Shakable**: Optimized for modern bundlers with minimal footprint
- **⚡ Angular 22+ Ready**: Standalone components with full TypeScript support

## Quick Start

### Installation

```bash
npm install @codewithrajat/rm-ng-dynamic-layout
```

### Basic Usage

```typescript
import { LayoutComponent, LayoutItemComponent } from '@codewithrajat/rm-ng-dynamic-layout';

@Component({
  standalone: true,
  imports: [LayoutComponent, LayoutItemComponent],
  template: `
    <rm-layout [columns]="3" gap="1rem">
      <rm-layout-item [colSpan]="2">
        <your-content></your-content>
      </rm-layout-item>
      <rm-layout-item>
        <another-component></another-component>
      </rm-layout-item>
    </rm-layout>
  `
})
export class MyComponent { }
```

### Responsive Design (Pure CSS)

```html
<!-- Mobile: 1 column, Tablet: 2 columns, Desktop: 4 columns -->
<rm-layout cssClass="rm-layout-cols-1 rm-layout-md-2 rm-layout-lg-4">
  <rm-layout-item cssClass="rm-item-span-full rm-item-lg-span-1">
    <your-content></your-content>
  </rm-layout-item>
</rm-layout>
```

## Key Features

### Layout System
- **CSS Grid Foundation**: Modern, flexible grid system
- **Named Grid Areas**: Semantic layout definitions
- **Item Positioning**: Precise control over placement and spanning
- **Visual Ordering**: Reorder items without DOM changes

### Responsive Design
- **Mobile-First**: 5 breakpoints (sm, md, lg, xl, xxl)
- **Utility Classes**: 90+ responsive classes for quick layouts
- **Custom Breakpoints**: Easy to override with your own CSS
- **Container Queries**: Ready for modern element-based responsive design

### Styling & Theming
- **CSS Custom Properties**: 35+ variables for complete control
- **Theme Support**: Light/dark themes and design systems
- **Zero Conflicts**: Scoped variables prevent style conflicts
- **Performance Optimized**: Minimal CSS footprint

## API Reference

### LayoutComponent (`rm-layout`)

| Property | Type | Description |
|----------|------|-------------|
| `columns` | `number \| string` | Number of columns or template |
| `gap` | `string` | Grid gap |
| `config` | `LayoutConfig` | Complete configuration object |
| `cssClass` | `string` | Additional CSS classes |

### LayoutItemComponent (`rm-layout-item`)

| Property | Type | Description |
|----------|------|-------------|
| `colSpan` | `number` | Column span |
| `rowSpan` | `number` | Row span |
| `area` | `string` | Grid area name |
| `order` | `number` | Display order |
| `cssClass` | `string` | Additional CSS classes |

## Examples

### Dashboard Layout
```html
<rm-layout [config]="{
  templateAreas: `
    'header header'
    'sidebar main'
    'footer footer'
  `,
  templateColumns: '250px 1fr'
}">
  <rm-layout-item area="header"><app-header></app-header></rm-layout-item>
  <rm-layout-item area="sidebar"><app-nav></app-nav></rm-layout-item>
  <rm-layout-item area="main"><app-content></app-content></rm-layout-item>
  <rm-layout-item area="footer"><app-footer></app-footer></rm-layout-item>
</rm-layout>
```

### Card Grid
```html
<rm-layout cssClass="rm-layout-cols-1 rm-layout-md-2 rm-layout-lg-3 rm-layout-gap-lg">
  <rm-layout-item *ngFor="let item of items">
    <your-card [data]="item"></your-card>
  </rm-layout-item>
</rm-layout>
```

### Custom Styling
```css
.my-layout {
  --rm-layout-gap: 2rem;
  --rm-layout-background: #f5f5f5;
  --rm-layout-border-radius: 8px;
}

.my-item {
  --rm-layout-item-padding: 1rem;
  --rm-layout-item-background: white;
  --rm-layout-item-box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
```

## Compatibility

- **Angular**: 22.0.0+
- **TypeScript**: 6.0+
- **Browsers**: Modern browsers with CSS Grid support
- **Node.js**: 22.22.3+

## Documentation

- **[Responsive Patterns](./RESPONSIVE_PATTERNS.md)** - Pure CSS responsive design patterns
- **[CSS Variables](./CSS_VARIABLES.md)** - Complete styling reference
- **[Styling Examples](./STYLING_EXAMPLES.md)** - Practical examples
- **[Styling Guide](./STYLING_GUIDE.md)** - Best practices

## Contributing

We welcome contributions! Please see our [Contributing Guide](./CONTRIBUTING.md) for details.

## License

MIT © [RM Angular Dynamic Layout Contributors](./LICENSE)