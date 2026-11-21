# Customized

Bring your own styles with `cssClass` and CSS custom properties for unique visuals and themes.

## Custom Class + Variables

```html
<rm-layout [config]="{ columns: 12, gap: '1rem' }" cssClass="frosted-shell">
  <rm-layout-item [colSpan]="8" cssClass="card-primary">Primary</rm-layout-item>
  <rm-layout-item [colSpan]="4" cssClass="card-secondary">Secondary</rm-layout-item>
</rm-layout>
```

```css
/* styles.css */
.frosted-shell {
  --rm-layout-gap: 1.25rem;
  --rm-layout-padding: 1rem;
  --rm-layout-background: rgba(255,255,255,0.6);
  backdrop-filter: blur(8px);
  border-radius: 12px;
}

.card-primary {
  --rm-layout-item-padding: 1rem;
  --rm-layout-item-background: linear-gradient(135deg, #6EA8FE 0%, #3D7BF5 100%);
  --rm-layout-item-border-radius: 12px;
  color: #fff;
}

.card-secondary {
  --rm-layout-item-padding: 1rem;
  --rm-layout-item-background: #121212;
  --rm-layout-item-border-radius: 12px;
  color: #EAEAEA;
}
```

## Animations via Custom Properties

```css
/* items can opt-in to transitions */
.rm-layout-item {
  --rm-layout-item-transition: transform 200ms ease, box-shadow 200ms ease;
}
.rm-layout-item:hover {
  --rm-layout-item-transform: translateY(-2px);
  --rm-layout-item-box-shadow: 0 10px 24px rgba(0,0,0,0.12);
}
```

## Utility + Custom Mix

```html
<rm-layout class="rm-layout rm-layout-gap-lg rm-layout--centered custom-board">
  <rm-layout-item class="rm-item-span-3 tile">One</rm-layout-item>
  <rm-layout-item class="rm-item-span-3 tile">Two</rm-layout-item>
  <rm-layout-item class="rm-item-span-3 tile">Three</rm-layout-item>
  <rm-layout-item class="rm-item-span-3 tile">Four</rm-layout-item>
</rm-layout>
```

```css
.custom-board { --rm-layout-padding: 2rem; }
.tile {
  --rm-layout-item-background: #ffffff;
  --rm-layout-item-border-radius: 8px;
  border: 1px solid #e5e5e5;
}
```

## Tips

- Keep visuals in classes and layout semantics in `config`.
- Prefer custom properties over direct inline styles, enabling theme toggles.
- Scope classes to avoid collisions across nested grids.