# Responsive Patterns Guide

This guide demonstrates how to create responsive layouts using pure CSS with the @codewithrajat/rm-ng-dynamic-layout library. No JavaScript is required - everything is handled through CSS classes and media queries.

## Breakpoint System

The library uses a mobile-first approach with these breakpoints:

- **Base (Mobile)**: `< 576px`
- **Small (sm)**: `≥ 576px`
- **Medium (md)**: `≥ 768px`
- **Large (lg)**: `≥ 992px`
- **Extra Large (xl)**: `≥ 1200px`
- **Extra Extra Large (xxl)**: `≥ 1400px`

## CSS Utility Classes

### Layout Column Classes

```css
/* Base (mobile) columns */
.rm-layout-cols-1    /* 1 column */
.rm-layout-cols-2    /* 2 columns */
.rm-layout-cols-3    /* 3 columns */
.rm-layout-cols-4    /* 4 columns */
.rm-layout-cols-5    /* 5 columns */
.rm-layout-cols-6    /* 6 columns */
.rm-layout-cols-12   /* 12 columns */

/* Responsive columns */
.rm-layout-sm-1      /* 1 column on small+ screens */
.rm-layout-md-2      /* 2 columns on medium+ screens */
.rm-layout-lg-3      /* 3 columns on large+ screens */
.rm-layout-xl-4      /* 4 columns on xl+ screens */
.rm-layout-xxl-6     /* 6 columns on xxl+ screens */
```

### Layout Gap Classes

```css
/* Base gaps */
.rm-layout-gap-xs    /* 0.25rem gap */
.rm-layout-gap-sm    /* 0.5rem gap */
.rm-layout-gap-md    /* 1rem gap */
.rm-layout-gap-lg    /* 1.5rem gap */
.rm-layout-gap-xl    /* 2rem gap */

/* Responsive gaps */
.rm-layout-sm-gap-md /* 1rem gap on small+ screens */
.rm-layout-lg-gap-xl /* 2rem gap on large+ screens */
```

### Item Span Classes

```css
/* Base spans */
.rm-item-span-1      /* Span 1 column */
.rm-item-span-2      /* Span 2 columns */
.rm-item-span-3      /* Span 3 columns */
.rm-item-span-full   /* Span full width */

/* Responsive spans */
.rm-item-sm-span-2   /* Span 2 columns on small+ screens */
.rm-item-md-span-3   /* Span 3 columns on medium+ screens */
.rm-item-lg-span-1   /* Span 1 column on large+ screens */
```

### Item Order Classes

```css
/* Base order */
.rm-item-order-1     /* Order 1 */
.rm-item-order-2     /* Order 2 */
.rm-item-order-first /* Order first (-1) */
.rm-item-order-last  /* Order last (999) */

/* Responsive order */
.rm-item-md-order-2  /* Order 2 on medium+ screens */
.rm-item-lg-order-first /* Order first on large+ screens */
```

## Pattern Examples

### 1. Basic Responsive Grid

```html
<!-- Mobile: 1 column, Tablet: 2 columns, Desktop: 3 columns -->
<rm-layout cssClass="rm-layout-cols-1 rm-layout-md-2 rm-layout-lg-3 rm-layout-gap-md">
  <rm-layout-item>Item 1</rm-layout-item>
  <rm-layout-item>Item 2</rm-layout-item>
  <rm-layout-item>Item 3</rm-layout-item>
  <rm-layout-item>Item 4</rm-layout-item>
  <rm-layout-item>Item 5</rm-layout-item>
  <rm-layout-item>Item 6</rm-layout-item>
</rm-layout>
```

### 2. Card Grid with Responsive Spans

```html
<!-- Hero card spans full width on mobile, half on tablet, 1/3 on desktop -->
<rm-layout cssClass="rm-layout-cols-1 rm-layout-md-2 rm-layout-lg-3 rm-layout-gap-lg">
  <rm-layout-item cssClass="rm-item-span-full rm-item-md-span-2 rm-item-lg-span-3">
    <div class="hero-card">Hero Content</div>
  </rm-layout-item>
  
  <rm-layout-item cssClass="rm-item-span-full rm-item-md-span-1 rm-item-lg-span-1">
    <div class="card">Card 1</div>
  </rm-layout-item>
  
  <rm-layout-item cssClass="rm-item-span-full rm-item-md-span-1 rm-item-lg-span-1">
    <div class="card">Card 2</div>
  </rm-layout-item>
  
  <rm-layout-item cssClass="rm-item-span-full rm-item-md-span-2 rm-item-lg-span-1">
    <div class="card">Card 3</div>
  </rm-layout-item>
</rm-layout>
```

### 3. Dashboard Layout with Responsive Areas

```html
<!-- Mobile: stacked, Desktop: sidebar layout -->
<rm-layout cssClass="dashboard-responsive">
  <rm-layout-item cssClass="rm-item-order-1 rm-item-lg-order-1" area="header">
    <header>Dashboard Header</header>
  </rm-layout-item>
  
  <rm-layout-item cssClass="rm-item-order-3 rm-item-lg-order-2" area="sidebar">
    <nav>Navigation</nav>
  </rm-layout-item>
  
  <rm-layout-item cssClass="rm-item-order-2 rm-item-lg-order-3" area="main">
    <main>Main Content</main>
  </rm-layout-item>
  
  <rm-layout-item cssClass="rm-item-order-4 rm-item-lg-order-4" area="footer">
    <footer>Footer</footer>
  </rm-layout-item>
</rm-layout>
```

```css
.dashboard-responsive {
  /* Mobile: single column stack */
  --rm-layout-template-columns: 1fr;
  --rm-layout-template-rows: auto auto 1fr auto;
  --rm-layout-template-areas: 
    "header"
    "main"
    "sidebar"
    "footer";
  --rm-layout-gap: 1rem;
  --rm-layout-min-height: 100vh;
}

/* Desktop: sidebar layout */
@media (min-width: 992px) {
  .dashboard-responsive {
    --rm-layout-template-columns: 250px 1fr;
    --rm-layout-template-rows: auto 1fr auto;
    --rm-layout-template-areas: 
      "header header"
      "sidebar main"
      "footer footer";
    --rm-layout-gap: 1.5rem;
  }
}
```

### 4. Magazine Layout

```html
<rm-layout cssClass="magazine-layout">
  <!-- Hero article -->
  <rm-layout-item cssClass="rm-item-span-full hero-article">
    <article>Hero Article</article>
  </rm-layout-item>
  
  <!-- Main content area -->
  <rm-layout-item cssClass="rm-item-span-full rm-item-lg-span-2 main-content">
    <article>Main Article</article>
  </rm-layout-item>
  
  <!-- Sidebar -->
  <rm-layout-item cssClass="rm-item-span-full rm-item-lg-span-1 sidebar">
    <aside>Related Articles</aside>
  </rm-layout-item>
  
  <!-- Small articles -->
  <rm-layout-item cssClass="rm-item-span-full rm-item-md-span-1 rm-item-lg-span-1">
    <article>Small Article 1</article>
  </rm-layout-item>
  
  <rm-layout-item cssClass="rm-item-span-full rm-item-md-span-1 rm-item-lg-span-1">
    <article>Small Article 2</article>
  </rm-layout-item>
  
  <rm-layout-item cssClass="rm-item-span-full rm-item-md-span-2 rm-item-lg-span-1">
    <article>Small Article 3</article>
  </rm-layout-item>
</rm-layout>
```

```css
.magazine-layout {
  /* Mobile: single column */
  --rm-layout-columns: 1;
  --rm-layout-gap: 1rem;
}

/* Tablet: 2 columns */
@media (min-width: 768px) {
  .magazine-layout {
    --rm-layout-columns: 2;
    --rm-layout-gap: 1.5rem;
  }
}

/* Desktop: 3 columns */
@media (min-width: 992px) {
  .magazine-layout {
    --rm-layout-columns: 3;
    --rm-layout-gap: 2rem;
  }
}
```

### 5. E-commerce Product Grid

```html
<rm-layout cssClass="product-grid">
  <rm-layout-item 
    *ngFor="let product of products" 
    cssClass="rm-item-span-full rm-item-sm-span-1 rm-item-md-span-1 rm-item-lg-span-1 rm-item-xl-span-1">
    <div class="product-card">
      <img [src]="product.image" [alt]="product.name">
      <h3>{{ product.name }}</h3>
      <p>{{ product.price | currency }}</p>
    </div>
  </rm-layout-item>
</rm-layout>
```

```css
.product-grid {
  /* Mobile: 1 column */
  --rm-layout-columns: 1;
  --rm-layout-gap: 1rem;
}

/* Small: 2 columns */
@media (min-width: 576px) {
  .product-grid {
    --rm-layout-columns: 2;
  }
}

/* Medium: 3 columns */
@media (min-width: 768px) {
  .product-grid {
    --rm-layout-columns: 3;
    --rm-layout-gap: 1.5rem;
  }
}

/* Large: 4 columns */
@media (min-width: 992px) {
  .product-grid {
    --rm-layout-columns: 4;
  }
}

/* Extra Large: 5 columns */
@media (min-width: 1200px) {
  .product-grid {
    --rm-layout-columns: 5;
    --rm-layout-gap: 2rem;
  }
}
```

## Advanced Patterns

### Container Queries (Modern Browsers)

For element-based responsive behavior instead of viewport-based:

```css
.responsive-container {
  container-type: inline-size;
}

/* Container-based responsive layout */
@container (min-width: 400px) {
  .responsive-container .rm-layout {
    --rm-layout-columns: 2;
  }
}

@container (min-width: 600px) {
  .responsive-container .rm-layout {
    --rm-layout-columns: 3;
  }
}

@container (min-width: 800px) {
  .responsive-container .rm-layout {
    --rm-layout-columns: 4;
  }
}
```

### Custom Breakpoints

Define your own breakpoints using CSS custom properties:

```css
:root {
  --breakpoint-tablet: 640px;
  --breakpoint-desktop: 1024px;
  --breakpoint-wide: 1440px;
}

.custom-responsive-layout {
  --rm-layout-columns: 1;
  --rm-layout-gap: 1rem;
}

@media (min-width: 640px) {
  .custom-responsive-layout {
    --rm-layout-columns: 2;
    --rm-layout-gap: 1.5rem;
  }
}

@media (min-width: 1024px) {
  .custom-responsive-layout {
    --rm-layout-columns: 4;
    --rm-layout-gap: 2rem;
  }
}

@media (min-width: 1440px) {
  .custom-responsive-layout {
    --rm-layout-columns: 6;
    --rm-layout-gap: 2.5rem;
  }
}
```

### Responsive Order Changes

```html
<rm-layout cssClass="rm-layout-cols-1 rm-layout-lg-3">
  <!-- On mobile: appears first, on desktop: appears last -->
  <rm-layout-item cssClass="rm-item-order-1 rm-item-lg-order-last">
    <div>Mobile First, Desktop Last</div>
  </rm-layout-item>
  
  <!-- Always appears second -->
  <rm-layout-item cssClass="rm-item-order-2">
    <div>Always Second</div>
  </rm-layout-item>
  
  <!-- On mobile: appears last, on desktop: appears first -->
  <rm-layout-item cssClass="rm-item-order-3 rm-item-lg-order-first">
    <div>Mobile Last, Desktop First</div>
  </rm-layout-item>
</rm-layout>
```

### Responsive Gap Adjustments

```html
<rm-layout cssClass="rm-layout-cols-1 rm-layout-md-2 rm-layout-lg-3 
                    rm-layout-gap-sm rm-layout-md-gap-md rm-layout-lg-gap-lg">
  <!-- Content with responsive gaps -->
</rm-layout>
```

## Best Practices

### 1. Mobile-First Approach
Always start with mobile styles and progressively enhance:

```css
/* Good: Mobile first */
.responsive-layout {
  --rm-layout-columns: 1;
  --rm-layout-gap: 1rem;
}

@media (min-width: 768px) {
  .responsive-layout {
    --rm-layout-columns: 2;
    --rm-layout-gap: 1.5rem;
  }
}
```

### 2. Use Semantic Class Names
Combine utility classes with semantic names:

```html
<rm-layout cssClass="product-grid rm-layout-cols-1 rm-layout-md-3 rm-layout-xl-4">
  <!-- Products -->
</rm-layout>
```

### 3. Test Across Breakpoints
Always test your layouts at different screen sizes:

```css
/* Test these breakpoints */
/* 320px - Small mobile */
/* 768px - Tablet */
/* 1024px - Desktop */
/* 1440px - Large desktop */
```

### 4. Consider Content Flow
Think about how content should reorder on different devices:

```html
<!-- Sidebar first on mobile for navigation -->
<rm-layout-item cssClass="rm-item-order-1 rm-item-lg-order-2">
  <nav>Navigation</nav>
</rm-layout-item>

<!-- Main content second on mobile -->
<rm-layout-item cssClass="rm-item-order-2 rm-item-lg-order-1">
  <main>Content</main>
</rm-layout-item>
```

### 5. Performance Considerations

```css
/* Minimize CSS custom property calculations */
/* Good */
.layout {
  --rm-layout-gap: 1rem;
}

/* Avoid complex calculations */
.layout {
  --rm-layout-gap: calc(var(--base-spacing) * var(--multiplier) + 0.5rem);
}
```

This responsive system gives you complete control over layout behavior across all screen sizes using pure CSS, with no JavaScript required.