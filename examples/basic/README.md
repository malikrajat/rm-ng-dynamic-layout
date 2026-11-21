# Basic

Starter-friendly patterns demonstrating simple grids, gaps, and item spans using `rm-layout` and `rm-layout-item`.

## Highlights

- Minimal config with `columns` and `gap`
- Item sizing via `colSpan` and utility classes
- Mobile-first responsiveness

## Simple 12-Column Grid

```html
<rm-layout [config]="{ columns: 12, gap: '1rem' }" class="rm-layout">
  <rm-layout-item [colSpan]="12">Full-width banner</rm-layout-item>
  <rm-layout-item [colSpan]="6">Left</rm-layout-item>
  <rm-layout-item [colSpan]="6">Right</rm-layout-item>
  <rm-layout-item [colSpan]="4">A</rm-layout-item>
  <rm-layout-item [colSpan]="4">B</rm-layout-item>
  <rm-layout-item [colSpan]="4">C</rm-layout-item>
</rm-layout>
```

## Utility Class Approach

```html
<rm-layout class="rm-layout rm-layout-cols-12 rm-layout-gap-md">
  <rm-layout-item class="rm-item-span-full">Full-width banner</rm-layout-item>
  <rm-layout-item class="rm-item-span-6">Left</rm-layout-item>
  <rm-layout-item class="rm-item-span-6">Right</rm-layout-item>
  <rm-layout-item class="rm-item-span-4">A</rm-layout-item>
  <rm-layout-item class="rm-item-span-4">B</rm-layout-item>
  <rm-layout-item class="rm-item-span-4">C</rm-layout-item>
</rm-layout>
```

## Responsive Basics

```html
<rm-layout
  [config]="{ columns: 12, gap: '1rem' }"
  class="rm-layout rm-layout-md-6 rm-layout-lg-12"
>
  <rm-layout-item class="rm-item-span-12 rm-item-md-span-6 rm-item-lg-span-4">A</rm-layout-item>
  <rm-layout-item class="rm-item-span-12 rm-item-md-span-6 rm-item-lg-span-4">B</rm-layout-item>
  <rm-layout-item class="rm-item-span-12 rm-item-md-span-6 rm-item-lg-span-4">C</rm-layout-item>
</rm-layout>
```

## Best Practices

- Use `gap` for consistent spacing; prefer `rm-layout-gap-*` utilities for quick tweaks.
- Keep item content lean; use item-level classes for alignment such as `rm-layout-item--center`.
- Start with utility classes, then graduate to `config` for more control.