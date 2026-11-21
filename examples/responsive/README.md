# Responsive

Mobile-first responsive patterns using utility classes and `responsive` config overrides.

## Utility Classes (Quick Wins)

```html
<rm-layout class="rm-layout rm-layout-cols-12 rm-layout-gap-sm rm-layout-md-gap-md rm-layout-lg-gap-lg">
  <rm-layout-item class="rm-item-span-12 rm-item-md-span-6 rm-item-lg-span-4">A</rm-layout-item>
  <rm-layout-item class="rm-item-span-12 rm-item-md-span-6 rm-item-lg-span-4">B</rm-layout-item>
  <rm-layout-item class="rm-item-span-12 rm-item-md-span-6 rm-item-lg-span-4">C</rm-layout-item>
</rm-layout>
```

## Declarative Breakpoints (Config-Based)

```typescript
layout = {
  default: { columns: 12, gap: '0.75rem' },
  md: { columns: 6, gap: '1rem' },
  lg: { columns: 12, gap: '1.5rem' },
  xl: { gap: '2rem' }
};
```

```html
<rm-layout [responsive]="layout" class="rm-layout">
  <rm-layout-item class="rm-item-span-12 rm-item-md-span-6 rm-item-lg-span-4">One</rm-layout-item>
  <rm-layout-item class="rm-item-span-12 rm-item-md-span-6 rm-item-lg-span-4">Two</rm-layout-item>
  <rm-layout-item class="rm-item-span-12 rm-item-md-span-6 rm-item-lg-span-4">Three</rm-layout-item>
</rm-layout>
```

## Granular Item Behavior

```html
<rm-layout [config]="{ columns: 12 }">
  <rm-layout-item
    [config]="{ justifySelf: 'center', alignSelf: 'center' }"
    class="rm-item-span-12 rm-item-md-span-6 rm-item-lg-span-3"
  >Centered tile</rm-layout-item>

  <rm-layout-item class="rm-item-span-12 rm-item-md-span-6 rm-item-lg-span-9 rm-layout-item--stretch">
    Stretched tile
  </rm-layout-item>
</rm-layout>
```

## Tips

- Combine utility classes with `responsive` configs: utilities for spans, config for container behavior.
- Use `gap` adjustments per breakpoint for visual rhythm that scales.
- Test on real devices; verify column and gap readability across viewport sizes.