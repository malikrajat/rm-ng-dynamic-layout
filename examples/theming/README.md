# Theming

Theme layouts and items with CSS custom properties. Toggle light/dark and brand palettes cleanly.

## Global Theme Variables

```css
/* theme.css */
:root {
  /* Layout */
  --rm-layout-gap: 1rem;
  --rm-layout-padding: 1rem;
  --rm-layout-background: #ffffff;

  /* Item */
  --rm-layout-item-background: #f9fafb;
  --rm-layout-item-border-radius: 8px;
  --rm-layout-item-padding: 0.75rem;
}

:root.dark {
  --rm-layout-background: #0f1419;
  --rm-layout-item-background: #18222b;
}
```

```typescript
// app.component.ts
isDark = false;

toggleTheme() {
  this.isDark = !this.isDark;
  document.documentElement.classList.toggle('dark', this.isDark);
}
```

```html
<button (click)="toggleTheme()">Toggle Theme</button>
<rm-layout [config]="{ columns: 12 }" class="rm-layout">
  <rm-layout-item class="rm-item-span-6">Card A</rm-layout-item>
  <rm-layout-item class="rm-item-span-6">Card B</rm-layout-item>
</rm-layout>
```

## Brand Variants

```css
/* brand.css */
.brand-blue {
  --rm-layout-item-background: #e7f1ff;
  --rm-layout-background: #f2f7ff;
}
.brand-green {
  --rm-layout-item-background: #e9f9ee;
  --rm-layout-background: #f4fcf6;
}
```

```html
<rm-layout class="rm-layout brand-blue">
  <rm-layout-item class="rm-item-span-4">Blue 1</rm-layout-item>
  <rm-layout-item class="rm-item-span-4">Blue 2</rm-layout-item>
  <rm-layout-item class="rm-item-span-4">Blue 3</rm-layout-item>
</rm-layout>

<rm-layout class="rm-layout brand-green">
  <rm-layout-item class="rm-item-span-6">Green A</rm-layout-item>
  <rm-layout-item class="rm-item-span-6">Green B</rm-layout-item>
</rm-layout>
```

## Tips

- Centralize theme variables to minimize template changes.
- Prefer wrapper classes (e.g., `brand-*`) for brand variants.
- Keep theme contrast accessible; test light/dark in real environments.