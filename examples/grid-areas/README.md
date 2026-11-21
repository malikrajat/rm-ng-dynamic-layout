# Grid Areas

Named regions (`templateAreas`) for expressive, maintainable layouts.

## Declarative Areas

```typescript
areasDesktop = `
  "header header"
  "sidebar content"
  "footer footer"
`;
areasMobile = `
  "header"
  "content"
  "sidebar"
  "footer"
`;
```

```html
<rm-layout
  [config]="{
    templateColumns: '240px 1fr',
    templateRows: '64px 1fr 48px',
    templateAreas: areasDesktop
  }"
  [responsive]="{
    sm: {
      templateColumns: '1fr',
      templateRows: '64px auto auto 48px',
      templateAreas: areasMobile
    }
  }"
  class="rm-layout rm-layout--full-height"
>
  <rm-layout-item area="header">Header</rm-layout-item>
  <rm-layout-item area="sidebar">Sidebar</rm-layout-item>
  <rm-layout-item area="content">Content</rm-layout-item>
  <rm-layout-item area="footer">Footer</rm-layout-item>
</rm-layout>
```

## Nested Area Grids

```html
<rm-layout [config]="{ templateColumns: '200px 1fr', templateAreas: '\n"nav main"\n' }">
  <rm-layout-item area="nav">Nav</rm-layout-item>
  <rm-layout-item area="main">
    <rm-layout [config]="{ templateColumns: '1fr', templateAreas: '\n"toolbar"\n"body"\n' }">
      <rm-layout-item area="toolbar">Toolbar</rm-layout-item>
      <rm-layout-item area="body">Body</rm-layout-item>
    </rm-layout>
  </rm-layout-item>
</rm-layout>
```

## Tips

- Use clear, semantic names (`header`, `aside`, `content`) to document purpose.
- Keep strings tidy; multiline strings improve readability for complex areas.
- Favor area swaps on mobile to preserve information hierarchy.