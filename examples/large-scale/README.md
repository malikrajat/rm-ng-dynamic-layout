# Large-scale

Patterns for multi-region, nested, and enterprise-style layouts using grid template areas and declarative responsive configs.

## Dashboard Shell (Header/Sidebar/Content/Footer)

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
  [responsive]="{
    sm: {
      templateColumns: '1fr',
      templateRows: '64px auto auto 48px',
      templateAreas: '\n\
        "header"\n\
        "content"\n\
        "sidebar"\n\
        "footer"\n'
    }
  }"
  class="rm-layout rm-layout--full-height"
>
  <rm-layout-item area="header" class="rm-layout-item--stretch">Header</rm-layout-item>
  <rm-layout-item area="sidebar">Sidebar</rm-layout-item>
  <rm-layout-item area="content">
    <!-- Nested grid for content region -->
    <rm-layout [config]="{ columns: 12, gap: '1rem' }">
      <rm-layout-item [colSpan]="12">Toolbar</rm-layout-item>
      <rm-layout-item [colSpan]="8">
        <rm-layout [config]="{ columns: 12, gap: '1rem' }">
          <rm-layout-item [colSpan]="12">Chart A</rm-layout-item>
          <rm-layout-item [colSpan]="6">Widget 1</rm-layout-item>
          <rm-layout-item [colSpan]="6">Widget 2</rm-layout-item>
        </rm-layout>
      </rm-layout-item>
      <rm-layout-item [colSpan]="4">Stats</rm-layout-item>
    </rm-layout>
  </rm-layout-item>
  <rm-layout-item area="footer">Footer</rm-layout-item>
</rm-layout>
```

## Multi-Panel Applications

```html
<rm-layout
  [config]="{
    templateColumns: '280px 1fr 320px',
    templateRows: '64px 1fr',
    templateAreas: '\n\
      "header header header"\n\
      "nav main aside"\n'
  }"
  class="rm-layout rm-layout--full-height"
>
  <rm-layout-item area="header">Header</rm-layout-item>
  <rm-layout-item area="nav">Primary Nav</rm-layout-item>
  <rm-layout-item area="main">
    <rm-layout [config]="{ columns: 12, gap: '1rem' }">
      <rm-layout-item [colSpan]="12">Breadcrumbs</rm-layout-item>
      <rm-layout-item [colSpan]="9">Results</rm-layout-item>
      <rm-layout-item [colSpan]="3">Filters</rm-layout-item>
    </rm-layout>
  </rm-layout-item>
  <rm-layout-item area="aside">Contextual Details</rm-layout-item>
</rm-layout>
```

## Best Practices

- Use `templateAreas` for clarity; name regions (e.g. `header`, `content`).
- Keep nested grids shallow per feature to avoid complexity.
- Prefer `responsive` configs over duplicating nested layouts for mobile.
- Document column/row rationale alongside complex areas for maintainability.