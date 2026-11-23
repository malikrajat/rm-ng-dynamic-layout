# Dynamic Layout Examples

A curated gallery of example layouts built with `@codewithrajat/rm-ng-dynamic-layout`. Browse practical, well-documented patterns from simple grids to complex, responsive, configurable, and themed implementations.

**Try it live:** [Open the StackBlitz demo](https://stackblitz.com/edit/stackblitz-starters-2dbzubwa).

## Categories

- [Basic](./basic/README.md)
- [Large-scale](./large-scale/README.md)
- [Advanced](./advanced/README.md)
- [Configurable](./configurable/README.md)
- [Customized](./customized/README.md)
- [Responsive](./responsive/README.md)
- [Grid Areas](./grid-areas/README.md)
- [Theming](./theming/README.md)

## Quick Start

Install and use the components either via the provided Angular module or standalone imports.

```typescript
// app.module.ts (Module-based usage)
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { RmNgDynamicLayoutModule } from '@codewithrajat/rm-ng-dynamic-layout';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, RmNgDynamicLayoutModule],
  bootstrap: [AppComponent]
})
export class AppModule {}
```

```typescript
// app.component.ts (Standalone component usage)
import { Component } from '@angular/core';
import { LayoutComponent } from '@codewithrajat/rm-ng-dynamic-layout';
import { LayoutItemComponent } from '@codewithrajat/rm-ng-dynamic-layout';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: true,
  imports: [LayoutComponent, LayoutItemComponent]
})
export class AppComponent {}
```

```html
<!-- app.component.html -->
<rm-layout [config]="{ columns: 12, gap: '1rem' }">
  <rm-layout-item [colSpan]="6">Left</rm-layout-item>
  <rm-layout-item [colSpan]="6">Right</rm-layout-item>
</rm-layout>
```

## Core Concepts

- `rm-layout` defines the grid container. Drive behavior with `config` and `responsive`.
- `rm-layout-item` defines grid items. Configure spans, areas, and alignment via inputs or `config`.
- CSS custom properties power styling and responsiveness. Utility classes provide shortcuts for common patterns.
- Responsive overrides: pass `responsive` configs keyed by breakpoints (e.g. `sm`, `md`, `lg`, `xl`).

```typescript
// types (for reference)
interface LayoutConfig {
  columns?: number | string;
  rows?: number | string;
  gap?: string;
  templateColumns?: string;
  templateRows?: string;
  templateAreas?: string;
  autoFlow?: 'row' | 'column' | 'dense' | 'row dense' | 'column dense';
  padding?: string;
  margin?: string;
  background?: string;
}

type ResponsiveConfig<T> = {
  default?: T;
  sm?: T; md?: T; lg?: T; xl?: T;
};
```

```html
<!-- Basic responsive example -->
<rm-layout
  [config]="{ columns: 12, gap: '1rem' }"
  [responsive]="{
    md: { columns: 6 },
    lg: { columns: 12 },
    xl: { gap: '2rem' }
  }"
  class="rm-layout rm-layout-md-6 rm-layout-lg-12"
>
  <rm-layout-item class="rm-item-span-6 rm-item-md-span-3">A</rm-layout-item>
  <rm-layout-item class="rm-item-span-6 rm-item-md-span-3">B</rm-layout-item>
  <rm-layout-item class="rm-item-span-12 rm-item-md-span-6">C</rm-layout-item>
</rm-layout>
```

## Complex Layout Cookbook

### Dashboard (Header/Sidebar/Content/Footer)

```html
<rm-layout
  [config]="{
    templateColumns: '240px 1fr',
    templateRows: '64px 1fr 48px',
    templateAreas: '\n\
      "header header"\n\
      "sidebar content"\n\
      "footer footer"\n'
  }"
  class="rm-layout rm-layout--full-height"
>
  <rm-layout-item area="header" class="rm-layout-item--stretch">Header</rm-layout-item>
  <rm-layout-item area="sidebar">Sidebar</rm-layout-item>
  <rm-layout-item area="content">Main Content</rm-layout-item>
  <rm-layout-item area="footer">Footer</rm-layout-item>
</rm-layout>
```

### Nested Grids (Content section with cards)

```html
<rm-layout [config]="{ columns: 12, gap: '1rem' }">
  <rm-layout-item [colSpan]="12">
    <rm-layout [config]="{ columns: 12, gap: '1rem' }">
      <rm-layout-item [colSpan]="4">Card 1</rm-layout-item>
      <rm-layout-item [colSpan]="4">Card 2</rm-layout-item>
      <rm-layout-item [colSpan]="4">Card 3</rm-layout-item>
    </rm-layout>
  </rm-layout-item>
</rm-layout>
```

### JSON-Driven Layout

```typescript
// layout.config.ts
export const dashboardLayout = {
  default: {
    templateColumns: '240px 1fr',
    templateRows: '64px 1fr 48px',
    templateAreas: '"header header"\n"sidebar content"\n"footer footer"'
  },
  md: { templateColumns: '200px 1fr' },
  sm: {
    templateColumns: '1fr',
    templateRows: '64px auto auto 48px',
    templateAreas: '"header"\n"content"\n"sidebar"\n"footer"'
  }
};
```

```html
<rm-layout [responsive]="dashboardLayout" class="rm-layout"></rm-layout>
```

## Best Practices

- Prefer `responsive` configs over many conditional classes; they stay declarative.
- Use `templateAreas` for large-scale layouts; it documents intent and improves readability.
- Keep item responsibilities clear: sizing in layout; content concerns in the item.
- Avoid mutating config objects in place; reassign to trigger change detection.
- Leverage utility classes like `rm-layout--centered`, `rm-item-span-*` for common cases.

## References

- CSS variables and utilities: [CSS Variables](../projects/rm-ng-dynamic-layout/CSS_VARIABLES.md)
- Styling guide: [Styling Guide](../projects/rm-ng-dynamic-layout/STYLING_GUIDE.md)
- Responsive patterns: [Responsive Patterns](../projects/rm-ng-dynamic-layout/RESPONSIVE_PATTERNS.md)

## Contributing

Have an idea for a new example? Open a PR to add a category or expand an existing one. Keep examples small, focused, and well-documented with runnable snippets where possible.