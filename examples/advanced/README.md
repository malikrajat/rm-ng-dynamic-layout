# Advanced

Techniques covering responsive configs, grid areas, alignment, ordering, and data-driven layouts.

## Responsive Config API

```typescript
// app.component.ts
import { Component } from '@angular/core';
import { ResponsiveConfig } from '@codewithrajat/rm-ng-dynamic-layout';

@Component({ selector: 'app-advanced', templateUrl: './advanced.component.html' })
export class AdvancedComponent {
  layout: ResponsiveConfig<any> = {
    default: { columns: 12, gap: '1rem' },
    md: { columns: 8 },
    lg: { columns: 12, gap: '1.5rem' },
    xl: { gap: '2rem' }
  };
}
```

```html
<!-- advanced.component.html -->
<rm-layout [responsive]="layout" class="rm-layout rm-layout--full-width">
  <rm-layout-item class="rm-item-span-12 rm-item-md-span-8 rm-item-lg-span-6">Primary</rm-layout-item>
  <rm-layout-item class="rm-item-span-12 rm-item-md-span-8 rm-item-lg-span-6">Secondary</rm-layout-item>
</rm-layout>
```

## Alignment and Ordering

```html
<rm-layout [config]="{ columns: 12, gap: '1rem' }">
  <rm-layout-item [colSpan]="4" justifySelf="center" alignSelf="center">Centered</rm-layout-item>
  <rm-layout-item [colSpan]="4" class="rm-layout-item--stretch">Stretch</rm-layout-item>
  <rm-layout-item [colSpan]="4" [order]="-1">First (reordered)</rm-layout-item>
</rm-layout>
```

## Areas with Dynamic Regions

```typescript
// app.component.ts
regions = [
  { name: 'header', content: 'Header' },
  { name: 'sidebar', content: 'Sidebar' },
  { name: 'content', content: 'Content' },
  { name: 'footer', content: 'Footer' }
];

areas = `"header header"\n"sidebar content"\n"footer footer"`;
```

```html
<rm-layout [config]="{ templateColumns: '240px 1fr', templateRows: '64px 1fr 48px', templateAreas: areas }">
  <ng-container *ngFor="let r of regions">
    <rm-layout-item [area]="r.name">{{ r.content }}</rm-layout-item>
  </ng-container>
</rm-layout>
```

## Data-Driven Item Spans

```typescript
items = [
  { title: 'A', span: 3 },
  { title: 'B', span: 3 },
  { title: 'C', span: 6 }
];
```

```html
<rm-layout [config]="{ columns: 12, gap: '1rem' }">
  <rm-layout-item *ngFor="let it of items" [colSpan]="it.span">{{ it.title }}</rm-layout-item>
</rm-layout>
```

## Tips

- Prefer `responsive` configs for breakpoint-specific overrides to keep templates declarative.
- Use `area` to decouple your layout semantics from item content.
- Reassign config objects on change to ensure OnPush change detection applies styles.