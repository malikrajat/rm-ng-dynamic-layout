# Styling Examples

This document provides practical examples of how to style and customize the @codewithrajat/rm-ng-dynamic-layout library.

## Example 1: Card Grid Layout

### HTML
```html
<rm-layout [columns]="3" gap="1.5rem" cssClass="card-grid">
  <rm-layout-item cssClass="card">
    <div class="card-content">
      <h3>Card Title 1</h3>
      <p>Card content goes here...</p>
    </div>
  </rm-layout-item>
  <rm-layout-item cssClass="card">
    <div class="card-content">
      <h3>Card Title 2</h3>
      <p>Card content goes here...</p>
    </div>
  </rm-layout-item>
  <rm-layout-item cssClass="card">
    <div class="card-content">
      <h3>Card Title 3</h3>
      <p>Card content goes here...</p>
    </div>
  </rm-layout-item>
</rm-layout>
```

### CSS
```css
.card-grid {
  --rm-layout-padding: 2rem;
  --rm-layout-background: #f8f9fa;
  --rm-layout-border-radius: 12px;
  
  /* Responsive behavior */
  --rm-layout-columns: 1;
  --rm-layout-md-columns: 2;
  --rm-layout-lg-columns: 3;
  
  /* Responsive spacing */
  --rm-layout-gap: 1rem;
  --rm-layout-md-gap: 1.5rem;
  --rm-layout-lg-gap: 2rem;
}

.card {
  --rm-layout-item-background: white;
  --rm-layout-item-border-radius: 8px;
  --rm-layout-item-box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  --rm-layout-item-transition: transform 0.2s ease, box-shadow 0.2s ease;
  --rm-layout-item-overflow: hidden;
}

.card:hover {
  --rm-layout-item-transform: translateY(-4px);
  --rm-layout-item-box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.card-content {
  padding: 1.5rem;
}
```

## Example 2: Dashboard Layout

### HTML
```html
<rm-layout 
  [config]="{
    templateAreas: `
      'header header header header'
      'sidebar main main widgets'
      'sidebar footer footer widgets'
    `,
    templateColumns: '250px 1fr 1fr 300px',
    templateRows: 'auto 1fr auto'
  }"
  cssClass="dashboard">
  
  <rm-layout-item area="header" cssClass="dashboard-header">
    <app-header></app-header>
  </rm-layout-item>
  
  <rm-layout-item area="sidebar" cssClass="dashboard-sidebar">
    <app-sidebar></app-sidebar>
  </rm-layout-item>
  
  <rm-layout-item area="main" cssClass="dashboard-main">
    <app-main-content></app-main-content>
  </rm-layout-item>
  
  <rm-layout-item area="widgets" cssClass="dashboard-widgets">
    <app-widgets></app-widgets>
  </rm-layout-item>
  
  <rm-layout-item area="footer" cssClass="dashboard-footer">
    <app-footer></app-footer>
  </rm-layout-item>
</rm-layout>
```

### CSS
```css
.dashboard {
  --rm-layout-min-height: 100vh;
  --rm-layout-gap: 1rem;
  --rm-layout-background: #f1f3f4;
  --rm-layout-padding: 1rem;
  
  /* Responsive layout for mobile */
  --rm-layout-template-areas: 
    'header'
    'main'
    'sidebar'
    'widgets'
    'footer';
  --rm-layout-template-columns: 1fr;
  --rm-layout-template-rows: auto auto auto auto auto;
  
  /* Tablet layout */
  --rm-layout-md-template-areas:
    'header header'
    'sidebar main'
    'sidebar widgets'
    'footer footer';
  --rm-layout-md-template-columns: 250px 1fr;
  --rm-layout-md-template-rows: auto 1fr auto auto;
  
  /* Desktop layout */
  --rm-layout-lg-template-areas:
    'header header header header'
    'sidebar main main widgets'
    'sidebar footer footer widgets';
  --rm-layout-lg-template-columns: 250px 1fr 1fr 300px;
  --rm-layout-lg-template-rows: auto 1fr auto;
}

.dashboard-header {
  --rm-layout-item-background: white;
  --rm-layout-item-border-radius: 8px;
  --rm-layout-item-box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  --rm-layout-item-padding: 1rem 2rem;
}

.dashboard-sidebar {
  --rm-layout-item-background: #2c3e50;
  --rm-layout-item-border-radius: 8px;
  --rm-layout-item-padding: 1.5rem;
}

.dashboard-main {
  --rm-layout-item-background: white;
  --rm-layout-item-border-radius: 8px;
  --rm-layout-item-box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  --rm-layout-item-padding: 2rem;
}

.dashboard-widgets {
  --rm-layout-item-background: white;
  --rm-layout-item-border-radius: 8px;
  --rm-layout-item-box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  --rm-layout-item-padding: 1.5rem;
}

.dashboard-footer {
  --rm-layout-item-background: #34495e;
  --rm-layout-item-border-radius: 8px;
  --rm-layout-item-padding: 1rem 2rem;
}
```

## Example 3: Magazine Layout

### HTML
```html
<rm-layout [columns]="12" gap="2rem" cssClass="magazine-layout">
  <rm-layout-item [colSpan]="12" cssClass="hero-article">
    <article class="hero">
      <h1>Main Article Title</h1>
      <p>Hero article content...</p>
    </article>
  </rm-layout-item>
  
  <rm-layout-item [colSpan]="8" cssClass="main-article">
    <article>
      <h2>Secondary Article</h2>
      <p>Main content...</p>
    </article>
  </rm-layout-item>
  
  <rm-layout-item [colSpan]="4" cssClass="sidebar-content">
    <aside>
      <h3>Related Articles</h3>
      <ul>...</ul>
    </aside>
  </rm-layout-item>
  
  <rm-layout-item [colSpan]="4" cssClass="small-article">
    <article>Small article 1</article>
  </rm-layout-item>
  
  <rm-layout-item [colSpan]="4" cssClass="small-article">
    <article>Small article 2</article>
  </rm-layout-item>
  
  <rm-layout-item [colSpan]="4" cssClass="small-article">
    <article>Small article 3</article>
  </rm-layout-item>
</rm-layout>
```

### CSS
```css
.magazine-layout {
  --rm-layout-max-width: 1200px;
  --rm-layout-margin: 0 auto;
  --rm-layout-padding: 2rem;
  --rm-layout-background: #ffffff;
  
  /* Mobile: single column */
  --rm-layout-columns: 1;
  --rm-layout-gap: 1.5rem;
  
  /* Tablet: 2 columns */
  --rm-layout-md-columns: 2;
  --rm-layout-md-gap: 2rem;
  
  /* Desktop: 12 columns */
  --rm-layout-lg-columns: 12;
  --rm-layout-lg-gap: 2rem;
}

.hero-article {
  --rm-layout-item-background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --rm-layout-item-border-radius: 12px;
  --rm-layout-item-padding: 3rem;
  --rm-layout-item-margin-bottom: 2rem;
  
  /* Mobile: full width */
  --rm-layout-item-col-span: 1;
  
  /* Tablet and up: full width */
  --rm-layout-item-md-col-span: 2;
  --rm-layout-item-lg-col-span: 12;
}

.main-article {
  --rm-layout-item-background: #f8f9fa;
  --rm-layout-item-border-radius: 8px;
  --rm-layout-item-padding: 2rem;
  --rm-layout-item-border: 1px solid #e9ecef;
  
  /* Mobile: full width */
  --rm-layout-item-col-span: 1;
  
  /* Tablet: full width */
  --rm-layout-item-md-col-span: 2;
  
  /* Desktop: 8 columns */
  --rm-layout-item-lg-col-span: 8;
}

.sidebar-content {
  --rm-layout-item-background: #ffffff;
  --rm-layout-item-border-radius: 8px;
  --rm-layout-item-padding: 1.5rem;
  --rm-layout-item-border: 1px solid #e9ecef;
  
  /* Mobile: full width */
  --rm-layout-item-col-span: 1;
  
  /* Tablet: full width */
  --rm-layout-item-md-col-span: 2;
  
  /* Desktop: 4 columns */
  --rm-layout-item-lg-col-span: 4;
}

.small-article {
  --rm-layout-item-background: #ffffff;
  --rm-layout-item-border-radius: 8px;
  --rm-layout-item-padding: 1.5rem;
  --rm-layout-item-border: 1px solid #e9ecef;
  --rm-layout-item-transition: transform 0.2s ease;
  
  /* Mobile: full width */
  --rm-layout-item-col-span: 1;
  
  /* Tablet: half width */
  --rm-layout-item-md-col-span: 1;
  
  /* Desktop: 4 columns each */
  --rm-layout-item-lg-col-span: 4;
}

.small-article:hover {
  --rm-layout-item-transform: translateY(-2px);
}
```

## Example 4: E-commerce Product Grid

### HTML
```html
<rm-layout cssClass="product-grid" [responsive]="{
  default: { columns: 1, gap: '1rem' },
  sm: { columns: 2, gap: '1rem' },
  md: { columns: 3, gap: '1.5rem' },
  lg: { columns: 4, gap: '2rem' },
  xl: { columns: 5, gap: '2rem' }
}">
  <rm-layout-item 
    *ngFor="let product of products" 
    cssClass="product-card">
    <div class="product-content">
      <img [src]="product.image" [alt]="product.name">
      <h3>{{ product.name }}</h3>
      <p class="price">{{ product.price | currency }}</p>
      <button>Add to Cart</button>
    </div>
  </rm-layout-item>
</rm-layout>
```

### CSS
```css
.product-grid {
  --rm-layout-padding: 2rem;
  --rm-layout-max-width: 1400px;
  --rm-layout-margin: 0 auto;
}

.product-card {
  --rm-layout-item-background: white;
  --rm-layout-item-border-radius: 12px;
  --rm-layout-item-box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  --rm-layout-item-transition: all 0.3s ease;
  --rm-layout-item-overflow: hidden;
}

.product-card:hover {
  --rm-layout-item-transform: translateY(-4px);
  --rm-layout-item-box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.product-content {
  padding: 1rem;
  text-align: center;
}

.product-content img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 1rem;
}

.price {
  font-size: 1.25rem;
  font-weight: bold;
  color: #e74c3c;
  margin: 0.5rem 0;
}

button {
  background: #3498db;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s ease;
}

button:hover {
  background: #2980b9;
}
```

## Example 5: Blog Layout with Masonry Effect

### HTML
```html
<rm-layout [columns]="3" gap="2rem" cssClass="masonry-blog">
  <rm-layout-item 
    *ngFor="let post of blogPosts" 
    cssClass="blog-post"
    [style.--post-height]="post.height + 'px'">
    <article>
      <img [src]="post.image" [alt]="post.title">
      <div class="post-content">
        <h2>{{ post.title }}</h2>
        <p>{{ post.excerpt }}</p>
        <div class="post-meta">
          <span>{{ post.date | date }}</span>
          <span>{{ post.author }}</span>
        </div>
      </div>
    </article>
  </rm-layout-item>
</rm-layout>
```

### CSS
```css
.masonry-blog {
  --rm-layout-padding: 2rem;
  --rm-layout-max-width: 1200px;
  --rm-layout-margin: 0 auto;
  
  /* Responsive columns */
  --rm-layout-columns: 1;
  --rm-layout-md-columns: 2;
  --rm-layout-lg-columns: 3;
  
  /* Auto-fit rows for masonry effect */
  --rm-layout-auto-rows: auto;
}

.blog-post {
  --rm-layout-item-background: white;
  --rm-layout-item-border-radius: 12px;
  --rm-layout-item-box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  --rm-layout-item-overflow: hidden;
  --rm-layout-item-transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  /* Dynamic height based on content */
  --rm-layout-item-min-height: var(--post-height, auto);
}

.blog-post:hover {
  --rm-layout-item-transform: translateY(-6px);
  --rm-layout-item-box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
}

.blog-post img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.post-content {
  padding: 1.5rem;
}

.post-meta {
  display: flex;
  justify-content: space-between;
  margin-top: 1rem;
  font-size: 0.875rem;
  color: #666;
}
```

## Global Override Patterns

### Theme System
```css
/* Define theme tokens */
:root {
  --theme-primary: #3498db;
  --theme-secondary: #2ecc71;
  --theme-background: #ffffff;
  --theme-surface: #f8f9fa;
  --theme-text: #2c3e50;
  --theme-border: #e9ecef;
  --theme-shadow: rgba(0, 0, 0, 0.1);
}

[data-theme="dark"] {
  --theme-primary: #5dade2;
  --theme-secondary: #58d68d;
  --theme-background: #2c3e50;
  --theme-surface: #34495e;
  --theme-text: #ecf0f1;
  --theme-border: #4a5f7a;
  --theme-shadow: rgba(0, 0, 0, 0.3);
}

/* Apply theme to layouts */
.rm-layout {
  --rm-layout-background: var(--theme-background);
}

.rm-layout-item {
  --rm-layout-item-background: var(--theme-surface);
  --rm-layout-item-border: 1px solid var(--theme-border);
  --rm-layout-item-box-shadow: 0 2px 4px var(--theme-shadow);
}
```

### Utility Classes
```css
/* Spacing utilities */
.gap-xs { --rm-layout-gap: 0.25rem; }
.gap-sm { --rm-layout-gap: 0.5rem; }
.gap-md { --rm-layout-gap: 1rem; }
.gap-lg { --rm-layout-gap: 1.5rem; }
.gap-xl { --rm-layout-gap: 2rem; }

/* Padding utilities */
.p-0 { --rm-layout-padding: 0; --rm-layout-item-padding: 0; }
.p-1 { --rm-layout-padding: 0.5rem; --rm-layout-item-padding: 0.5rem; }
.p-2 { --rm-layout-padding: 1rem; --rm-layout-item-padding: 1rem; }
.p-3 { --rm-layout-padding: 1.5rem; --rm-layout-item-padding: 1.5rem; }
.p-4 { --rm-layout-padding: 2rem; --rm-layout-item-padding: 2rem; }

/* Border radius utilities */
.rounded-none { --rm-layout-border-radius: 0; --rm-layout-item-border-radius: 0; }
.rounded-sm { --rm-layout-border-radius: 4px; --rm-layout-item-border-radius: 4px; }
.rounded { --rm-layout-border-radius: 8px; --rm-layout-item-border-radius: 8px; }
.rounded-lg { --rm-layout-border-radius: 12px; --rm-layout-item-border-radius: 12px; }
.rounded-xl { --rm-layout-border-radius: 16px; --rm-layout-item-border-radius: 16px; }
```

These examples demonstrate the flexibility and power of the CSS variable system, allowing complete customization while maintaining the library's content-agnostic nature.