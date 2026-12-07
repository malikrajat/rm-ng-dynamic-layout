# @codewithrajat/rm-ng-dynamic-layout

<p align="center">
  <img src="https://img.shields.io/badge/npm-1.0.0-blue?logo=npm&logoColor=white" alt="npm package 1.0.0">
  <img src="https://img.shields.io/badge/Angular-22%2B-DD0031?logo=angular&logoColor=white" alt="Angular 22+">
  <img src="https://img.shields.io/badge/TypeScript-declarations-blue?logo=typescript&logoColor=white" alt="TypeScript declarations included">
  <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="license">
  <img src="https://img.shields.io/github/issues/malikrajat/rm-ng-dynamic-layout" alt="Open issues">
  <img src="https://img.shields.io/github/stars/malikrajat/rm-ng-dynamic-layout" alt="GitHub stars">
  <img src="https://img.shields.io/github/issues-pr/malikrajat/rm-ng-dynamic-layout" alt="Open pull requests">
  <img src="https://img.shields.io/github/contributors/malikrajat/rm-ng-dynamic-layout?color=blue" alt="Contributors">
  <img src="https://img.shields.io/github/commit-activity/m/malikrajat/rm-ng-dynamic-layout" alt="Commit activity">
  <img src="https://img.shields.io/github/last-commit/malikrajat/rm-ng-dynamic-layout" alt="Last commit">
  <img src="https://img.shields.io/badge/Stability-production--ready-success" alt="Production ready">
  <img src="https://img.shields.io/badge/Dependencies-tslib%20only-success" alt="Only tslib as a runtime dependency">
  <img src="https://img.shields.io/badge/Side%20Effects-none-success" alt="No side effects">
  <img src="https://img.shields.io/badge/tree--shaking-supported-success" alt="Tree-shakable">
  <img src="https://img.shields.io/badge/formats-ESM%20(FESM2022)-blue" alt="ESM FESM2022 package format">
  <img src="https://img.shields.io/badge/JS%20Overhead-none-success" alt="No layout JavaScript">
  <img src="https://img.shields.io/badge/Change%20Detection-OnPush-success" alt="OnPush change detection">
  <img src="https://img.shields.io/badge/Responsive-5%20breakpoints-blue" alt="Five responsive breakpoints">
  <img src="https://img.shields.io/badge/Utility%20Classes-90%2B-success" alt="More than 90 utility classes">
  <img src="https://img.shields.io/badge/CSS%20Variables-35%2B-success" alt="More than 35 CSS custom properties">
  <img src="https://img.shields.io/badge/Container%20Queries-ready-success" alt="Container queries ready">
  <img src="https://img.shields.io/badge/Standalone%20%2B%20NgModule-supported-success" alt="Standalone components and NgModule support">
  <img src="https://img.shields.io/badge/Frameworks-Any%20Angular%2022%2B-blue" alt="Works with any Angular 22+ app">
  <img src="https://img.shields.io/badge/browsers-Chrome%20%7C%20Firefox%20%7C%20Safari%20%7C%20Edge-blue" alt="Supported browsers">
  <img src="https://img.shields.io/badge/commits-conventional-success" alt="Conventional commits">
  <img src="https://img.shields.io/badge/Tests-71%20specs-success" alt="71 unit specs">
  <img src="https://img.shields.io/badge/Coverage-90%25%20gate-blue" alt="90 percent coverage gate">
  <img src="https://img.shields.io/badge/API-documented-blue" alt="API documented">
  <img src="https://img.shields.io/badge/Examples-8%20categories-success" alt="Eight example categories">
  <img src="https://img.shields.io/badge/Maintained-yes-success" alt="Maintained">
  <img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg" alt="PRs welcome">
  <img src="https://img.shields.io/badge/CI-GitHub%20Actions-blue?logo=githubactions&logoColor=white" alt="CI on GitHub Actions">
</p>

<div align="center">
  <h3>
    <a href="https://stackblitz.com/edit/stackblitz-starters-2dbzubwa">Live Demo</a>
    •
    <a href="https://www.npmjs.com/package/@codewithrajat/rm-ng-dynamic-layout">View on npm</a>
    •
    <a href="https://github.com/malikrajat/rm-ng-dynamic-layout">Source Code</a>
    •
    <a href="./examples/README.md">Browse Examples</a>
    •
    <a href="./docs/USAGE.md">Documentation</a>
  </h3>
</div>

<div align="center">
  <p>
    <strong>Content-Agnostic</strong> ·
    <strong>Pure CSS Grid</strong> ·
    <strong>Zero JS Overhead</strong> ·
    <strong>Mobile-First</strong> ·
    <strong>Type-Safe</strong> ·
    <strong>Production Ready</strong>
  </p>
</div>

## See It In Action

<div align="center">

  <img src="./assets/rm-ng-dynamic-layout-hero.svg" alt="A dashboard built from named CSS Grid areas beside a mobile-first sequence that moves from one column to two columns to four columns" width="1000" />

</div>

## Table of Contents

- [Live Demo & Playground](#live-demo--playground)
- [Installation](./docs/INSTALLATION.md)
- [Quick Start / Usage](#quick-start)
- [API Reference](./docs/API_REFERENCE.md)
- [Advanced Configuration](./docs/ADVANCED_CONFIGURATION.md)
- [Responsive Patterns](./projects/rm-ng-dynamic-layout/RESPONSIVE_PATTERNS.md)
- [CSS Variables](./projects/rm-ng-dynamic-layout/CSS_VARIABLES.md)
- [Styling Guide](./projects/rm-ng-dynamic-layout/STYLING_GUIDE.md)
- [Styling Examples](./projects/rm-ng-dynamic-layout/STYLING_EXAMPLES.md)
- [Performance Optimization](#performance-optimization)
- [Browser Support](./docs/BROWSER_SUPPORT.md)
- [Versioning & Angular Compatibility](./docs/VERSIONING_SUPPORT.md)
- [Migration & Breaking Changes](#migration-guide)
- [FAQ](#faq)
- [Troubleshooting](#troubleshooting)
- [Development & Tooling](#development--tooling)
- [Publishing](./projects/rm-ng-dynamic-layout/PUBLISHING.md)
- [Project Structure](./docs/PROJECT_STRUCTURE.md)
- [Changelog](./projects/rm-ng-dynamic-layout/CHANGELOG.md)
- [License](#license)
- [Examples](./examples/README.md)

## Live Demo & Playground

<table align="center">
  <tr>
    <td align="center" width="50%">
      <a href="https://stackblitz.com/edit/stackblitz-starters-2dbzubwa" target="_blank"><img src="https://img.shields.io/badge/Open_in_StackBlitz-1389FD?style=for-the-badge&logo=stackblitz&logoColor=white" alt="Open in StackBlitz"/></a><br/><br/>
      <sub><b>Live Demo</b></sub><br/>
      <sub>Run the library in StackBlitz — no setup required</sub>
    </td>
    <td align="center" width="50%">
      <a href="./docs/USAGE.md" target="_blank"><img src="https://img.shields.io/badge/Documentation-1976D2?style=for-the-badge&logo=readthedocs&logoColor=white" alt="Documentation"/></a><br/><br/>
      <sub><b>Usage Guide</b></sub><br/>
      <sub>Concepts, spans, areas and styling</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="./examples/README.md" target="_blank"><img src="https://img.shields.io/badge/Code_Examples-181717?style=for-the-badge&logo=github&logoColor=white" alt="Code Examples"/></a><br/><br/>
      <sub><b>Complete Examples</b></sub><br/>
      <sub>Eight copy-paste ready categories</sub>
    </td>
    <td align="center" width="50%">
      <a href="https://www.npmjs.com/package/@codewithrajat/rm-ng-dynamic-layout" target="_blank"><img src="https://img.shields.io/badge/npm_Package-CB3837?style=for-the-badge&logo=npm&logoColor=white" alt="npm Package"/></a><br/><br/>
      <sub><b>npm Registry</b></sub><br/>
      <sub>Install and view package details</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="https://github.com/malikrajat/rm-ng-dynamic-layout" target="_blank"><img src="https://img.shields.io/badge/GitHub_Repo-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repository"/></a><br/><br/>
      <sub><b>Source Code</b></sub><br/>
      <sub>Star, fork, and contribute</sub>
    </td>
    <td align="center" width="50%">
      <a href="./docs/API_REFERENCE.md" target="_blank"><img src="https://img.shields.io/badge/API_Reference-375A7F?style=for-the-badge&logo=readthedocs&logoColor=white" alt="API Reference"/></a><br/><br/>
      <sub><b>API Reference</b></sub><br/>
      <sub>Components, inputs, classes and variables</sub>
    </td>
  </tr>
</table>

Prefer running locally? Clone the repository and run `npm start` — the demo application is included in the workspace.

## Quick Start

`@codewithrajat/rm-ng-dynamic-layout` is a small, content-agnostic layout library for Angular. It gives you two standalone CSS Grid components — `rm-layout` for the container and `rm-layout-item` for placement — plus mobile-first utility classes and more than 35 CSS custom properties for styling and theming. There is no layout JavaScript: your configuration is written to CSS custom properties, and the browser performs every measurement, reflow and breakpoint change.

It supports standalone components and the classic `RmNgDynamicLayoutModule`, works with any content (cards, charts, tables, forms, entire feature modules), and ships with full TypeScript declarations. Angular 22+ is supported, and the workspace itself is built and tested against Angular 22.3.

### Installation

```bash
npm install @codewithrajat/rm-ng-dynamic-layout
```

### Basic Usage

```ts
import { Component } from '@angular/core';
import { LayoutComponent, LayoutItemComponent } from '@codewithrajat/rm-ng-dynamic-layout';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [LayoutComponent, LayoutItemComponent],
  template: `
    <rm-layout [config]="{ columns: 12, gap: '1rem' }">
      <rm-layout-item [colSpan]="8">Main</rm-layout-item>
      <rm-layout-item [colSpan]="4">Side</rm-layout-item>
    </rm-layout>
  `
})
export class DashboardComponent {}
```

The container becomes a CSS Grid with twelve columns, and each item spans the number of columns you ask for. No resize listeners, no directives measuring the DOM, and no stylesheet to import by hand — the component styles ship with the package.

---

## Features

- **Two standalone components**: `rm-layout` for the grid container and `rm-layout-item` for placement, importable individually or through `RmNgDynamicLayoutModule`
- **Config-driven grid**: `columns`, `rows`, `gap`, `columnGap`, `rowGap`, `templateColumns`, `templateRows`, `templateAreas`, `autoColumns`, `autoRows` and `autoFlow`
- **Named grid areas**: `templateAreas` turns a layout into a readable map of `header`, `sidebar`, `content` and `footer` regions
- **Precise item placement**: `colSpan`, `rowSpan`, `colStart`, `colEnd`, `rowStart`, `rowEnd` and `area` on every item
- **Visual ordering**: Move items without touching the DOM using `order` or the `rm-item-order-*` utilities
- **Self alignment**: `justifySelf` and `alignSelf` accept `start`, `end`, `center` and `stretch`
- **Mobile-first responsive utility classes**: 90+ column, gap, span and order classes built on pure CSS media queries
- **Five named breakpoints**: `sm` (576px), `md` (768px), `lg` (992px), `xl` (1200px) and `xxl` (1400px), plus the mobile base
- **Declarative breakpoint config**: A `responsive` object writes prefixed custom properties such as `--rm-layout-md-columns` and `--rm-layout-item-lg-col-span`
- **Zero layout JavaScript**: Responsiveness is CSS, so there are no resize observers, no layout thrash and nothing to tear down
- **CSS custom property styling**: 35+ variables cover container and item spacing, backgrounds, borders, dimensions, shadows, transforms and transitions
- **Theme-ready**: Light, dark and brand themes are just class-scoped variable overrides
- **Container-query ready**: Pair the variables with `@container` rules for element-based responsiveness
- **Design-system friendly**: Map the variables to your existing spacing and color tokens instead of hard-coded values
- **No style conflicts**: Every selector is prefixed (`rm-layout`, `rm-layout-item`, `rm-item-*`, `rm-layout--*`) and every variable uses `--rm-layout-*`; there are no global resets or element selectors
- **OnPush by default**: Both components use `ChangeDetectionStrategy.OnPush` and only react to their own inputs
- **Standalone and NgModule**: Works in modern standalone applications and in existing module-based projects
- **Fully typed**: `LayoutConfig`, `LayoutItemConfig` and `ResponsiveConfig<T>` ship with the published declarations
- **Tree-shakable**: `sideEffects: false`, static ESM exports and an Angular Package Format build with `fesm2022/` plus `types/`
- **Angular 22+**: Peer dependencies on `@angular/core` and `@angular/common` only, with `tslib` as the single runtime dependency
- **Tested and gated**: 71 Vitest specs with a 90% statements, branches, functions and lines coverage gate
- **Documented**: API reference, responsive patterns, CSS variables, styling guide, eight example categories and per-topic docs

---

## Quick Start Guide

### 1. Installation

Choose your preferred package manager:

```bash
# npm
npm install @codewithrajat/rm-ng-dynamic-layout

# pnpm
pnpm add @codewithrajat/rm-ng-dynamic-layout

# yarn
yarn add @codewithrajat/rm-ng-dynamic-layout

# bun
bun add @codewithrajat/rm-ng-dynamic-layout
```

### 2. Basic Integration

#### Option A: Standalone components (Recommended)

```ts
import { Component } from '@angular/core';
import { LayoutComponent, LayoutItemComponent } from '@codewithrajat/rm-ng-dynamic-layout';

@Component({
  selector: 'app-quick-start',
  standalone: true,
  imports: [LayoutComponent, LayoutItemComponent],
  template: `
    <rm-layout
      [config]="{ columns: 12, gap: '1rem' }"
      cssClass="dashboard"
    >
      <rm-layout-item [colSpan]="8" cssClass="card card--primary">Main</rm-layout-item>
      <rm-layout-item [colSpan]="4" cssClass="card card--secondary">Side</rm-layout-item>
    </rm-layout>
  `
})
export class QuickStartComponent {}
```

#### Option B: NgModule

```ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RmNgDynamicLayoutModule } from '@codewithrajat/rm-ng-dynamic-layout';
import { AppComponent } from './app.component';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, RmNgDynamicLayoutModule],
  bootstrap: [AppComponent]
})
export class AppModule {}
```

| Entry point                | Use it for                                                    | Kind                |
| -------------------------- | ------------------------------------------------------------- | ------------------- |
| `LayoutComponent`          | The grid container: columns, rows, gaps, template areas        | Standalone component |
| `LayoutItemComponent`      | A child of `rm-layout`: spans, placement, order and alignment  | Standalone component |
| `RmNgDynamicLayoutModule`  | Module-based applications that prefer a single import          | NgModule            |

### 3. Common Use Cases

#### Building an Application Shell with Named Areas

```html
<rm-layout
  [config]="{
    templateColumns: '240px 1fr',
    templateRows: '64px 1fr 48px',
    templateAreas: `
      'header header'
      'sidebar content'
      'footer footer'
    `,
    gap: '1rem'
  }"
  cssClass="rm-layout--full-height"
>
  <rm-layout-item area="header"><app-header /></rm-layout-item>
  <rm-layout-item area="sidebar"><app-nav /></rm-layout-item>
  <rm-layout-item area="content"><app-content /></rm-layout-item>
  <rm-layout-item area="footer"><app-footer /></rm-layout-item>
</rm-layout>
```

Named areas document the intent of the layout in the same place it is defined, and items only need to name their region.

#### Responsive Card Grid with Utility Classes

```html
<rm-layout cssClass="rm-layout-cols-1 rm-layout-md-2 rm-layout-lg-4 rm-layout-gap-md">
  <rm-layout-item *ngFor="let product of products" cssClass="rm-item-span-full rm-item-md-span-1">
    <app-product-card [product]="product" />
  </rm-layout-item>
</rm-layout>
```

`rm-layout-cols-1` is the mobile default, `rm-layout-md-2` takes over at 768px, and `rm-layout-lg-4` takes over at 992px. The browser does the rest.

#### Theming with CSS Custom Properties

```css
/* styles.css */
.brand-blue {
  --rm-layout-gap: 1.5rem;
  --rm-layout-background: #f2f7ff;
  --rm-layout-item-background: #ffffff;
  --rm-layout-item-border: 1px solid #d7e4ff;
  --rm-layout-item-border-radius: 12px;
  --rm-layout-item-box-shadow: 0 2px 8px rgb(16 44 92 / 8%);
}

.brand-dark {
  --rm-layout-background: #0f1419;
  --rm-layout-item-background: #18222b;
  --rm-layout-item-border: 1px solid #2a3742;
}
```

```html
<rm-layout cssClass="brand-blue">
  <rm-layout-item [colSpan]="6">Card A</rm-layout-item>
  <rm-layout-item [colSpan]="6">Card B</rm-layout-item>
</rm-layout>
```

### 4. Advanced Configuration

```ts
import { Component } from '@angular/core';
import { LayoutComponent, LayoutItemComponent } from '@codewithrajat/rm-ng-dynamic-layout';
import type { LayoutConfig, LayoutItemConfig } from '@codewithrajat/rm-ng-dynamic-layout';

@Component({
  selector: 'app-advanced',
  standalone: true,
  imports: [LayoutComponent, LayoutItemComponent],
  template: `
    <rm-layout
      [config]="grid"
      cssClass="app-shell"
    >
      <rm-layout-item [config]="hero">Hero</rm-layout-item>
      <rm-layout-item *ngFor="let card of cards" [colSpan]="1">{{ card.title }}</rm-layout-item>
    </rm-layout>
  `
})
export class AdvancedComponent {
  grid: LayoutConfig = {
    columns: 3,
    gap: '1rem',
    autoFlow: 'row dense'
  };

  hero: LayoutItemConfig = {
    colSpan: 2,
    alignSelf: 'stretch',
    justifySelf: 'stretch'
  };

  cards = [{ title: 'One' }, { title: 'Two' }, { title: 'Three' }];
}
```

Direct inputs win over the object. For example, `[columns]="3"` overrides `config.columns`, while a string value such as `columns="240px 1fr"` is treated as `templateColumns`.

```html
<rm-layout [columns]="3" gap="1.5rem">
  <rm-layout-item [colSpan]="2" justifySelf="center" alignSelf="stretch">Content</rm-layout-item>
  <rm-layout-item cssClass="rm-item-order-first">Moved first</rm-layout-item>
</rm-layout>
```

The `responsive` input accepts breakpoint-keyed objects and records values as prefixed custom properties such as `--rm-layout-md-columns`. The built-in utility classes are the supported zero-config path for responsive behavior; the prefixed properties are available for your own tooling or stylesheet layer.

### 5. Responsive Utilities & Breakpoints

The library is mobile-first: base classes apply everywhere, and prefixed classes take over at their breakpoint.

| Breakpoint | Min width | Layout column classes                     | Gap classes                           | Item span / order classes       |
| ---------- | --------- | ----------------------------------------- | ------------------------------------- | ------------------------------- |
| Base       | `< 576px` | `.rm-layout-cols-1` … `.rm-layout-cols-12` | `.rm-layout-gap-xs` … `.rm-layout-gap-xl` | `.rm-item-span-*`, `.rm-item-order-*` |
| `sm`       | `≥ 576px` | `.rm-layout-sm-1` … `.rm-layout-sm-12`     | `.rm-layout-sm-gap-xs` … `-xl`         | —                               |
| `md`       | `≥ 768px` | `.rm-layout-md-1` … `.rm-layout-md-12`     | `.rm-layout-md-gap-xs` … `-xl`         | `.rm-item-md-span-*`, `.rm-item-md-order-*` |
| `lg`       | `≥ 992px` | `.rm-layout-lg-1` … `.rm-layout-lg-12`     | `.rm-layout-lg-gap-xs` … `-xl`         | `.rm-item-lg-span-*`, `.rm-item-lg-order-*` |
| `xl`       | `≥ 1200px`| `.rm-layout-xl-1` … `.rm-layout-xl-12`     | `.rm-layout-xl-gap-xs` … `-xl`         | —                               |
| `xxl`      | `≥ 1400px`| Configuration key (writes `--rm-layout-xxl-*`) | Configuration key                 | Configuration key               |

Available column counts are `1`–`6` and `12`. Item spans are `1`–`6` plus `full`, and order values are `1`–`5` plus `first` and `last`.

### 6. Styling & Theming

```html
<rm-layout cssClass="frosted-shell rm-layout-gap-lg rm-layout--centered">
  <rm-layout-item [colSpan]="6" cssClass="card-primary">Primary</rm-layout-item>
  <rm-layout-item [colSpan]="6" cssClass="card-secondary">Secondary</rm-layout-item>
</rm-layout>
```

```css
.frosted-shell {
  --rm-layout-padding: 1rem;
  --rm-layout-background: rgb(255 255 255 / 60%);
  --rm-layout-border-radius: 12px;
  backdrop-filter: blur(8px);
}

.card-primary {
  --rm-layout-item-padding: 1rem;
  --rm-layout-item-background: linear-gradient(135deg, #6ea8fe 0%, #3d7bf5 100%);
  --rm-layout-item-border-radius: 12px;
}

.card-secondary {
  --rm-layout-item-padding: 1rem;
  --rm-layout-item-background: #121212;
  --rm-layout-item-border-radius: 12px;
}
```

`cssClass` accepts a whitespace-separated list, so utility and semantic classes can be combined in one input. Every variable is optional and has a sensible default; see [CSS Variables](./projects/rm-ng-dynamic-layout/CSS_VARIABLES.md) for the full list.

---

## Code Examples

Explore the recipes in [`examples/`](./examples/README.md). Every page is copy-paste ready:

| Example                | Description                                                                 | File                                                                 |
| ---------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| **Basic**              | The smallest setup: simple grids, gaps, spans and mobile-first defaults      | [`examples/basic/README.md`](./examples/basic/README.md)             |
| **Large-scale**        | Dashboard shells, multi-panel applications and shallow nested grids          | [`examples/large-scale/README.md`](./examples/large-scale/README.md) |
| **Advanced**           | Responsive configs, alignment, ordering and data-driven item spans           | [`examples/advanced/README.md`](./examples/advanced/README.md)       |
| **Configurable**       | Drive layouts from services, feature flags, A/B tests and server settings    | [`examples/configurable/README.md`](./examples/configurable/README.md) |
| **Customized**         | Bring your own classes, variables, gradients and animations                  | [`examples/customized/README.md`](./examples/customized/README.md)   |
| **Responsive**         | Utility classes and declarative breakpoint overrides side by side            | [`examples/responsive/README.md`](./examples/responsive/README.md)   |
| **Grid Areas**         | `templateAreas`, mobile area swaps and nested area grids                     | [`examples/grid-areas/README.md`](./examples/grid-areas/README.md)   |
| **Theming**            | Light/dark themes, brand palettes and global theme variables                 | [`examples/theming/README.md`](./examples/theming/README.md)         |

[View All Examples](./examples/README.md)

---

## 📖 Documentation

| Documentation                                                          | Description                                                        |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------ |
| **[Installation](./docs/INSTALLATION.md)**                             | Add the package and import the components                          |
| **[Usage](./docs/USAGE.md)**                                           | Layouts, spans, areas, responsiveness and styling                  |
| **[API Reference](./docs/API_REFERENCE.md)**                           | Components, inputs, utility classes and CSS variables              |
| **[Advanced Configuration](./docs/ADVANCED_CONFIGURATION.md)**         | Responsive overrides, named areas, alignment and data-driven grids |
| **[Responsive Patterns](./projects/rm-ng-dynamic-layout/RESPONSIVE_PATTERNS.md)** | Breakpoints, utility classes and practical patterns     |
| **[CSS Variables](./projects/rm-ng-dynamic-layout/CSS_VARIABLES.md)**  | Every container and item custom property, with defaults            |
| **[Styling Guide](./projects/rm-ng-dynamic-layout/STYLING_GUIDE.md)**  | Best practices, override patterns and performance tips             |
| **[Styling Examples](./projects/rm-ng-dynamic-layout/STYLING_EXAMPLES.md)** | Cards, dashboards and magazine-style layouts                 |
| **[Why This Library](./docs/WHY_THIS_LIBRARY.md)**                     | The problem it solves and the design choices behind it             |
| **[Browser Support](./docs/BROWSER_SUPPORT.md)**                       | Supported browsers and CSS Grid requirements                       |
| **[Versioning](./docs/VERSIONING_SUPPORT.md)**                         | Semantic versioning and Angular compatibility                      |
| **[Breaking Changes](./docs/BREAKING_CHANGE_POLICY.md)**               | How major changes are introduced and documented                    |
| **[Troubleshooting](./docs/TROUBLESHOOTING.md)**                       | Common failures and their causes                                   |

---

## Installation & Setup

For detailed installation instructions, see the [Installation guide](./docs/INSTALLATION.md).

```bash
npm install @codewithrajat/rm-ng-dynamic-layout
```

Then import `LayoutComponent` and `LayoutItemComponent` in the standalone component that needs them, or import `RmNgDynamicLayoutModule` once in a module-based application. No global stylesheet import is required: the grid, utility classes and item styles are bundled with the components.

### Peer Dependencies

| Dependency         | Supported version |
| ------------------ | ----------------- |
| `@angular/core`    | `>=22.0.0`        |
| `@angular/common`  | `>=22.0.0`        |
| TypeScript         | `6.0+`            |
| Node.js            | `22.22.3+`        |
| npm                | `9+`              |

`tslib` is the only runtime dependency. The package has `sideEffects: false` and publishes `fesm2022/` plus `types/`, so modern bundlers can tree-shake anything you do not import.

See [Peer Dependencies](./docs/PEER_DEPENDENCY.md) for the full compatibility notes.

---

## Usage

For comprehensive usage examples and the full API, see the [Usage guide](./docs/USAGE.md) and the [API reference](./docs/API_REFERENCE.md).

### Components at a Glance

| Component          | Selector         | Responsibility                                                                 |
| ------------------ | ---------------- | ------------------------------------------------------------------------------ |
| `LayoutComponent`  | `rm-layout`      | CSS Grid container: columns, rows, gaps, template areas and auto-flow          |
| `LayoutItemComponent` | `rm-layout-item` | Grid item: spans, start/end lines, named area, order and self-alignment     |

### How Styles Are Applied

Both components translate their inputs into inline CSS custom properties and, for grid placement, direct `grid-*` properties. They use `Renderer2` with `RendererStyleFlags2.DashCase`, so hyphenated properties and custom properties are written correctly and old values are cleared when inputs change.

Nested layouts are supported: an `rm-layout` can live inside an `rm-layout-item` and keeps its own independent grid definition.

---

## Browser Support

`@codewithrajat/rm-ng-dynamic-layout` requires a browser with CSS Grid support.

| Browser          | Supported |
| ---------------- | --------- |
| Chrome / Edge    | ✅         |
| Firefox          | ✅         |
| Safari (macOS)   | ✅         |
| iOS Safari       | ✅         |
| Android Chrome   | ✅         |
| Internet Explorer | ❌         |

Container queries, where used, require a browser that supports `@container`. The components themselves only need CSS Grid, CSS custom properties and `getComputedStyle`. See [Browser Support](./docs/BROWSER_SUPPORT.md) for details.

---

## Versioning & Angular Compatibility

- Releases follow [Semantic Versioning](https://semver.org/).
- Peer dependencies declare Angular `>=22.0.0`; the workspace builds and tests against Angular 22.
- Breaking changes are grouped into major releases with migration notes in the [changelog](./projects/rm-ng-dynamic-layout/CHANGELOG.md).
- Deprecations are announced before removal and documented in the [breaking change policy](./docs/BREAKING_CHANGE_POLICY.md).

---

## Changelog

See [CHANGELOG.md](./projects/rm-ng-dynamic-layout/CHANGELOG.md) for release history and updates.

The documentation and examples have their own small [documentation changelog](./docs/CHANGELOG.md).

---

### Latest Release

Check the [releases page](https://github.com/malikrajat/rm-ng-dynamic-layout/releases) for the most recent version and changes.

---

## License

This project is licensed under the MIT License — see the [LICENSE](./projects/rm-ng-dynamic-layout/LICENSE) file for details.

**TL;DR:** You can use this library freely in commercial and personal projects.

### MIT License Summary

**You can:**

- Use commercially
- Modify the code
- Distribute
- Use privately

**You must:**

- Include the license and copyright notice

**You cannot:**

- Hold the author liable

---

## FAQ

<details>
<summary><strong>Which Angular versions are supported?</strong></summary>

Angular **22 and newer**. The peer dependencies are `@angular/core >=22.0.0` and
`@angular/common >=22.0.0`. The workspace itself is built and tested with Angular 22, so the
package stays aligned with the current Angular toolchain.

</details>

<details>
<summary><strong>Do I need JavaScript for responsive layouts?</strong></summary>

**No.** Responsive behavior is handled by pure CSS media queries in the utility classes.
There are no resize observers, no `window.matchMedia` subscriptions and no layout re-measurement.
The components only write CSS custom properties when their inputs change.

</details>

<details>
<summary><strong>Do I need to import a stylesheet?</strong></summary>

**No.** The grid styles, item styles and utility classes are part of the component styles that
ship with the package. Import the components (or the module) and the classes are available.

</details>

<details>
<summary><strong>How do I theme a layout?</strong></summary>

Override the CSS custom properties on the layout or item, or scope them to a theme class:

```css
.theme-dark {
  --rm-layout-background: #0f1419;
  --rm-layout-item-background: #18222b;
  --rm-layout-item-border: 1px solid #2a3742;
}
```

```html
<rm-layout cssClass="theme-dark">...</rm-layout>
```

See [CSS Variables](./projects/rm-ng-dynamic-layout/CSS_VARIABLES.md) for every variable.

</details>

<details>
<summary><strong>Can I nest layouts?</strong></summary>

**Yes.** Place an `rm-layout` inside an `rm-layout-item`. Each container has its own grid
definition, so a dashboard shell can contain card grids, which can contain further layouts.

</details>

<details>
<summary><strong>How is <code>cssClass</code> different from <code>class</code>?</strong></summary>

`cssClass` is a component input that adds one or more classes to the host element and supports
whitespace-separated lists. A plain `class="..."` also works for static classes. Use `cssClass`
when the class list comes from a binding or when you want the behavior documented by the API.

</details>

<details>
<summary><strong>Why did my config change not update the layout?</strong></summary>

Both components use `OnPush` change detection and react to input reference changes. Mutating an
existing config object in place does not notify Angular. Reassign the object instead:

```ts
this.layout = { ...this.layout, columns: 6 };
```

</details>

<details>
<summary><strong>Why is my <code>templateAreas</code> value not applied?</strong></summary>

`templateAreas` is a multi-line string. In a TypeScript template literal or an inline template,
wrap it in backticks so the newlines survive:

```ts
templateAreas: `
  'header header'
  'sidebar content'
  'footer footer'
`
```

In an HTML template, keep the backtick string intact and avoid HTML re-indentation inside the
quotes.

</details>

<details>
<summary><strong>Does it work with older browsers or IE?</strong></summary>

**No.** Internet Explorer does not support modern CSS Grid and is not supported. The library
targets evergreen Chrome, Edge, Firefox and Safari, including their mobile versions.

</details>

<details>
<summary><strong>Will it bloat my bundle?</strong></summary>

The package is tree-shakable (`sideEffects: false`) and contains only the two components, their
styles, the module and the type definitions. `tslib` is the only runtime dependency. If you import
only `LayoutComponent`, the item component and module are not forced into your bundle by the
package itself.

</details>

<details>
<summary><strong>Can I use it with Angular Material, Bootstrap or Tailwind?</strong></summary>

**Yes.** The library is layout-only: it does not style your content, reset global elements or depend
on another UI framework. Its class names are prefixed with `rm-` and its variables with
`--rm-layout-`, so it coexists with other systems. Use `cssClass` to combine utility classes from
different sources.

</details>

<details>
<summary><strong>Is it free for commercial use?</strong></summary>

**Yes.** Licensed under **MIT** — use it in commercial products, SaaS applications and
enterprise projects. You only need to retain the copyright notice. See the [License](#license)
section.

</details>

---

## Performance Optimization

### Optimization Tips

#### 1. Prefer Utility Classes for Common Patterns

```html
<rm-layout cssClass="rm-layout-cols-1 rm-layout-md-2 rm-layout-lg-4 rm-layout-gap-md">
  <rm-layout-item *ngFor="let item of items">{{ item.name }}</rm-layout-item>
</rm-layout>
```

Utility classes are plain CSS rules on CSS custom properties. They avoid repeated inline property
writes and keep the template small.

#### 2. Keep the DOM Shallow

```html
<!-- Good: the item is the grid cell -->
<rm-layout-item [colSpan]="4">
  <app-card [data]="card" />
</rm-layout-item>

<!-- Avoid: extra wrapper elements per item -->
<rm-layout-item [colSpan]="4">
  <div><div><app-card [data]="card" /></div></div>
</rm-layout-item>
```

Every extra wrapper adds layout work and can interfere with `justify-self`, `align-self` and
percentage sizing.

#### 3. Let CSS Handle Responsiveness

Do not add `matchMedia` listeners or resize handlers to switch layouts. Choose utility classes per
breakpoint or expose the breakpoint custom properties to your own media queries. The browser
already batches and optimizes media-query updates.

#### 4. Reuse and Reassign Config Objects

```ts
import type { LayoutConfig } from '@codewithrajat/rm-ng-dynamic-layout';

readonly baseLayout: LayoutConfig = { columns: 12, gap: '1rem' };
readonly compactLayout: LayoutConfig = { ...this.baseLayout, gap: '0.5rem' };
```

Both components use `OnPush`. Reusing stable objects avoids unnecessary change detection, and
reassigning a new object is what actually triggers an update when values change.

#### 5. Centralize Theme Variables

```css
:root {
  --space-md: 1rem;
  --space-lg: 1.5rem;
  --surface: #ffffff;
}

.app-shell {
  --rm-layout-gap: var(--space-md);
  --rm-layout-item-background: var(--surface);
}
```

Mapping library variables to design tokens keeps theme changes in one place and avoids complex
`calc()` expressions inside frequently updated custom properties.

---

## Testing Examples

### Unit Testing with Vitest

Both components translate inputs into CSS custom properties, which makes them straightforward to
assert in a TestBed test:

```ts
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import {
  LayoutComponent,
  LayoutItemComponent
} from '@codewithrajat/rm-ng-dynamic-layout';

describe('rm-layout', () => {
  it('writes the grid configuration as CSS custom properties', () => {
    const fixture = TestBed.createComponent(LayoutComponent);
    fixture.componentRef.setInput('config', { columns: 3, gap: '2rem' });
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;

    expect(element.classList).toContain('rm-layout');
    expect(element.style.getPropertyValue('--rm-layout-columns')).toBe('3');
    expect(element.style.getPropertyValue('--rm-layout-gap')).toBe('2rem');
  });

  it('applies every class in a whitespace separated cssClass value', () => {
    const fixture = TestBed.createComponent(LayoutItemComponent);
    fixture.componentRef.setInput('cssClass', 'card card--primary');
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;

    expect(element.classList).toContain('rm-layout-item');
    expect(element.classList).toContain('card');
    expect(element.classList).toContain('card--primary');
  });
});
```

The repository runs its suite with **Vitest** through the `@angular/build:unit-test` builder, with
a **90% statements, branches, functions and lines** threshold per file. The current suite contains
71 specs and sits at roughly 98% coverage.

### End-to-End Testing with Playwright

```ts
import { test, expect } from '@playwright/test';

test('the card grid reflows at the large breakpoint', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');

  const layout = page.locator('rm-layout').first();
  const columns = await layout.evaluate((element) =>
    getComputedStyle(element).gridTemplateColumns
  );

  expect(columns.split(' ')).toHaveLength(4);
});
```

For manual checks, resize through the base, `md`, `lg` and `xl` widths and verify column counts,
gap rhythm and reading order.

---

## Development & Tooling

This workspace is an Angular 22 monorepo-style project with two targets:

- `@codewithrajat/rm-ng-dynamic-layout` (in `projects/rm-ng-dynamic-layout`) — the publishable library
- `rm-ng-dynamic-layout-main` — the demo application

### Commands

```bash
npm ci                  # install dependencies
npm start               # run the demo app (ng serve)

npm run build           # build the library into dist/rm-ng-dynamic-layout
npm run build:app       # build the demo app

npm test                # library unit tests (coverage gate enforced)
npm run test:coverage   # library unit tests + HTML/LCOV reports in coverage/
npm run test:watch      # library unit tests in watch mode
npm run test:app        # demo app unit tests

npm run lint            # Biome linter
npm run format:check    # Biome formatter check
npm run check           # format + lint + import organisation
npm run check:fix       # same, but writes fixes
npm run verify          # check + build + test:coverage
```

### Code quality

- **[Biome](https://biomejs.dev)** is the formatter, linter and import organiser
  (`biome.json`). There is no Prettier or ESLint configuration in this repository.
- **Vitest** powers unit tests through the `@angular/build:unit-test` builder.
- **Coverage gate:** the library requires **90% statements, branches, functions and lines per
  file**; the test run fails below that. Reports are written to `coverage/`.
- **CI:** `.github/workflows/ci.yml` runs `npm ci`, the Biome format/lint checks, the library and
  demo app unit tests with coverage (Node 22 and 24) and both production builds. It is a
  pass/fail gate only — it uploads no artifacts and publishes nothing.
- **CI triggers:** the workflow runs for the `main` branch, for tags whose commit is contained in
  `main`, and for manual runs started on `main`. No other branch can start it. To allow another
  branch, PR checks or a different tag pattern, follow [GITHUB_ACTIONS_GUIDE.md](./GITHUB_ACTIONS_GUIDE.md).

### Project Structure

```text
.
├── projects/
│   ├── rm-ng-dynamic-layout/          # publishable library
│   │   ├── src/lib/layout/            # rm-layout component
│   │   ├── src/lib/layout-item/       # rm-layout-item component
│   │   ├── src/lib/types/             # public type definitions
│   │   ├── src/public-api.ts          # public API surface
│   │   ├── CSS_VARIABLES.md           # custom property reference
│   │   ├── RESPONSIVE_PATTERNS.md     # responsive recipes
│   │   └── CHANGELOG.md               # release notes
│   └── rm-ng-dynamic-layout-main/     # demo application
├── examples/                          # eight example categories
├── docs/                              # topic-based documentation
├── assets/                            # README artwork
├── angular.json
├── biome.json
└── package.json
```

See [Project Structure](./docs/PROJECT_STRUCTURE.md) for the expanded version.

See `projects/rm-ng-dynamic-layout/CONTRIBUTING.md` for the full contributor guide.

---

## Migration Guide

### From a Bootstrap or Tailwind Grid

| Bootstrap / Tailwind concept       | `@codewithrajat/rm-ng-dynamic-layout`                        |
| ---------------------------------- | ------------------------------------------------------------ |
| `row` / `col-*` wrappers            | `rm-layout` + `rm-layout-item`                               |
| `col-md-6`                          | `cssClass="rm-item-md-span-6"`                               |
| `gap-3`                             | `gap="1rem"` or `cssClass="rm-layout-gap-md"`                |
| `order-md-2`                        | `[order]="2"` or `cssClass="rm-item-md-order-2"`             |
| Twelve-column assumption            | Any `columns` value, or an explicit `templateColumns` string |
| Utility-only responsiveness         | Utility classes or declarative breakpoint custom properties  |

### From `@angular/flex-layout`

| Flex Layout directive               | `@codewithrajat/rm-ng-dynamic-layout`                        |
| ----------------------------------- | ------------------------------------------------------------ |
| `fxLayout="row wrap"`               | CSS Grid with `columns` and `autoFlow`                        |
| `fxLayoutGap="16px"`                | `gap="1rem"`                                                  |
| `fxFlex="50%"`                      | `[colSpan]="6"` in a 12-column grid                           |
| `fxHide` / `fxShow`                 | Your own `@media` rules or `ngIf` at the component level      |
| `fxLayoutAlign`                     | `justifySelf` / `alignSelf` on items                          |

### From Hand-Written CSS Grid

| Hand-written CSS                     | `@codewithrajat/rm-ng-dynamic-layout`                        |
| ------------------------------------ | ------------------------------------------------------------ |
| `display: grid` on a wrapper         | `rm-layout` (the host is the grid)                           |
| `grid-template-columns: repeat(12, 1fr)` | `[config]="{ columns: 12 }"`                            |
| One-off media queries per component  | `rm-layout-*` and `rm-item-*` breakpoint classes             |
| Repeated `grid-column: span 6`       | `[colSpan]="6"` or `rm-item-span-6`                          |
| Custom BEM classes and variables     | `cssClass` plus `--rm-layout-*` overrides                    |

### From Earlier 1.x Builds

The recent 1.x source includes fixes for CSS custom properties not being applied, hyphenated
grid styles being skipped, whitespace-separated `cssClass` values throwing, and declarations being
missing from the tarball. If you copied code from an early draft, update to the latest package and
keep using the documented inputs:

```ts
// Supported: one input, several classes, each applied individually
cssClass: 'card card--primary'
```

No application code changes are needed beyond updating the package. See the
[changelog](./projects/rm-ng-dynamic-layout/CHANGELOG.md) for the full list.

---

## Troubleshooting

### Common Issues

#### Issue: Template parse error around `templateAreas`

```ts
// Use a template literal with backticks, not single quotes
templateAreas: `
  'header header'
  'sidebar content'
  'footer footer'
`
```

A multi-line area string built with `'` or `"` loses its newlines and produces an invalid grid
template.

#### Issue: My styles are not applied

```html
<!-- The class lands on the host element, so target the host -->
<rm-layout cssClass="my-layout">
  <rm-layout-item cssClass="my-item">Content</rm-layout-item>
</rm-layout>
```

Check that the CSS targets `.my-layout` (not a child element), that it is global or reaches the
host through your component's style encapsulation, and that the variable name is correct
(`--rm-layout-gap`, not `--rm-layout-gap-size`). Inspect the element in DevTools to confirm the
class and the inline custom properties are present.

#### Issue: Responsive classes do nothing

Confirm the class prefix matches a real class (`rm-layout-md-2`, not `rm-layout-md-cols-2`), that
the breakpoint is reached, and that another rule is not overriding `--rm-layout-columns`. Inspect
the computed value of `grid-template-columns` in DevTools.

#### Issue: A config change is ignored

Reassign the object instead of mutating it. Both components use `OnPush` and update only when the
input reference changes.

#### Issue: Build fails after upgrading Angular

Check the peer dependency ranges and the installed Angular version:

```bash
npm ls @angular/core @angular/common
```

The package requires Angular 22 or newer. The workspace's own toolchain uses Angular 22, so a
checkout of this repository may require a newer Node.js version than a consumer application.

#### Issue: Layout is not filling the viewport

`rm-layout` sizes itself by its content. Add `cssClass="rm-layout--full-height"` for a `100vh`
minimum, or set `--rm-layout-min-height` on the host.

---

## API Reference Quick Start

### Inputs

#### `rm-layout` (`LayoutComponent`)

| Input        | Type                             | Default | Description                                                        |
| ------------ | -------------------------------- | ------- | ------------------------------------------------------------------ |
| `config`     | `LayoutConfig`                   | `{}`    | Grid columns, rows, gaps, template areas and auto-flow             |
| `responsive` | `ResponsiveConfig<LayoutConfig> \| null` | `null` | Breakpoint-keyed overrides written as `--rm-layout-{bp}-*` |
| `cssClass`   | `string`                         | `''`    | One or more whitespace-separated classes added to the host         |
| `gap`        | `string`                         | `''`    | Shorthand for `config.gap`                                         |
| `columns`    | `number \| string`               | `''`    | Column count, or a template string treated as `templateColumns`    |
| `rows`       | `number \| string`               | `''`    | Row count, or a template string treated as `templateRows`          |

#### `rm-layout-item` (`LayoutItemComponent`)

| Input         | Type                                       | Default     | Description                                      |
| ------------- | ------------------------------------------ | ----------- | ------------------------------------------------ |
| `config`      | `LayoutItemConfig`                         | `{}`        | Full item placement configuration                |
| `responsive`  | `ResponsiveConfig<LayoutItemConfig> \| null` | `null`    | Breakpoint overrides as `--rm-layout-item-{bp}-*`|
| `cssClass`    | `string`                                   | `''`        | One or more classes added to the host            |
| `colSpan`     | `number`                                   | `undefined` | Spans this many columns                          |
| `rowSpan`     | `number`                                   | `undefined` | Spans this many rows                             |
| `colStart`    | `number`                                   | `undefined` | Grid column start line                           |
| `colEnd`      | `number`                                   | `undefined` | Grid column end line                             |
| `rowStart`    | `number`                                   | `undefined` | Grid row start line                              |
| `rowEnd`      | `number`                                   | `undefined` | Grid row end line                                |
| `area`        | `string`                                   | `undefined` | Named grid area                                  |
| `order`       | `number`                                   | `undefined` | Visual order                                     |
| `justifySelf` | `"start" \| "end" \| "center" \| "stretch"`| `undefined` | Horizontal self-alignment                        |
| `alignSelf`   | `"start" \| "end" \| "center" \| "stretch"`| `undefined` | Vertical self-alignment                          |

### Types

```ts
export interface LayoutConfig {
  columns?: number;
  rows?: number;
  gap?: string;
  columnGap?: string;
  rowGap?: string;
  templateColumns?: string;
  templateRows?: string;
  templateAreas?: string;
  autoColumns?: string;
  autoRows?: string;
  autoFlow?: 'row' | 'column' | 'row dense' | 'column dense';
}

export interface LayoutItemConfig {
  colSpan?: number;
  rowSpan?: number;
  colStart?: number;
  colEnd?: number;
  rowStart?: number;
  rowEnd?: number;
  area?: string;
  order?: number;
  justifySelf?: 'start' | 'end' | 'center' | 'stretch';
  alignSelf?: 'start' | 'end' | 'center' | 'stretch';
}

export interface ResponsiveConfig<T> {
  default?: T;
  sm?: T;
  md?: T;
  lg?: T;
  xl?: T;
  xxl?: T;
}
```

### Utility Classes

| Category        | Classes                                                                                    |
| --------------- | ------------------------------------------------------------------------------------------ |
| Layout columns  | `rm-layout-cols-1` … `rm-layout-cols-6`, `rm-layout-cols-12` plus `sm`/`md`/`lg`/`xl` variants |
| Layout gaps     | `rm-layout-gap-xs`, `-sm`, `-md`, `-lg`, `-xl` plus `sm`/`md`/`lg`/`xl` variants            |
| Layout helpers  | `rm-layout--full-height`, `rm-layout--full-width`, `rm-layout--centered`, `rm-layout--stretch` |
| Item spans      | `rm-item-span-1` … `rm-item-span-6`, `rm-item-span-full` plus `md`/`lg` variants           |
| Item order      | `rm-item-order-1` … `rm-item-order-5`, `rm-item-order-first`, `rm-item-order-last` plus `md`/`lg` variants |
| Item helpers    | `rm-layout-item--fill`, `rm-layout-item--center`, `rm-layout-item--stretch`, `rm-layout-item--start`, `rm-layout-item--end` |

### CSS Variables

| Scope      | Examples                                                                                     |
| ---------- | -------------------------------------------------------------------------------------------- |
| Container  | `--rm-layout-columns`, `--rm-layout-rows`, `--rm-layout-gap`, `--rm-layout-template-areas`, `--rm-layout-padding`, `--rm-layout-background`, `--rm-layout-border-radius`, `--rm-layout-min-height`, `--rm-layout-overflow` |
| Item       | `--rm-layout-item-col-span`, `--rm-layout-item-row-span`, `--rm-layout-item-area`, `--rm-layout-item-order`, `--rm-layout-item-justify-self`, `--rm-layout-item-padding`, `--rm-layout-item-background`, `--rm-layout-item-transition` |
| Breakpoint | `--rm-layout-md-gap`, `--rm-layout-lg-template-columns`, `--rm-layout-item-md-col-span`       |

Full reference: **[docs/API_REFERENCE.md](./docs/API_REFERENCE.md)** and
**[CSS_VARIABLES.md](./projects/rm-ng-dynamic-layout/CSS_VARIABLES.md)**.

---

## Best Practices

### 1. Separate Layout from Content

```html
<rm-layout [config]="{ columns: 12, gap: '1rem' }">
  <rm-layout-item [colSpan]="8">
    <app-chart [data]="chartData" />
  </rm-layout-item>
  <rm-layout-item [colSpan]="4">
    <app-activity-feed [items]="activity" />
  </rm-layout-item>
</rm-layout>
```

Layout components decide where content goes; feature components decide what it looks like. Keep
business logic out of the grid.

### 2. Use Semantic Area Names

```html
<rm-layout [config]="{ templateAreas: `'header header' 'nav main' 'footer footer'` }">
  <rm-layout-item area="header">Header</rm-layout-item>
  <rm-layout-item area="nav">Navigation</rm-layout-item>
  <rm-layout-item area="main">Content</rm-layout-item>
  <rm-layout-item area="footer">Footer</rm-layout-item>
</rm-layout>
```

Names such as `header`, `nav`, `main` and `footer` document intent and make template reviews easier.

### 3. Theme through Variables, Not Inline Styles

```css
:root {
  --spacing-md: 1rem;
  --surface: #ffffff;
}

.app-shell {
  --rm-layout-gap: var(--spacing-md);
  --rm-layout-item-background: var(--surface);
}
```

Variable overrides can be toggled by a class, which is exactly what light/dark themes need.

### 4. Keep Breakpoints Mobile-First

```html
<rm-layout cssClass="rm-layout-cols-1 rm-layout-md-2 rm-layout-lg-3">
  <!-- Base styles first; larger breakpoints progressively enhance -->
</rm-layout>
```

Start with the smallest layout and add overrides as the viewport grows. This matches the library's
media queries and keeps CSS predictable.

### 5. Test Real Content and Real Devices

Grid gaps, long labels, empty states and translated text are where layouts usually break. Check
the base, `md`, `lg` and `xl` widths with representative content, and verify that visual reordering
does not change the reading order for keyboard and screen-reader users.

---

## Documentation

- **[Installation](./docs/INSTALLATION.md)** — Add the package and import the components
- **[Usage](./docs/USAGE.md)** — Layouts, spans, areas, responsiveness and styling
- **[API Reference](./docs/API_REFERENCE.md)** — Components, inputs, utility classes and CSS variables
- **[Advanced Configuration](./docs/ADVANCED_CONFIGURATION.md)** — Responsive overrides, named areas, alignment and data-driven grids
- **[Responsive Patterns](./projects/rm-ng-dynamic-layout/RESPONSIVE_PATTERNS.md)** — Breakpoints, utility classes and practical patterns
- **[CSS Variables](./projects/rm-ng-dynamic-layout/CSS_VARIABLES.md)** — Every container and item custom property
- **[Styling Guide](./projects/rm-ng-dynamic-layout/STYLING_GUIDE.md)** — Best practices, override patterns and performance tips
- **[Styling Examples](./projects/rm-ng-dynamic-layout/STYLING_EXAMPLES.md)** — Cards, dashboards and magazine layouts
- **[Why This Library](./docs/WHY_THIS_LIBRARY.md)** — The problem it solves and the design choices behind it
- **[Peer Dependencies](./docs/PEER_DEPENDENCY.md)** — Required Angular, TypeScript and Node versions
- **[Browser Support](./docs/BROWSER_SUPPORT.md)** — Supported browsers and CSS Grid requirements
- **[Versioning](./docs/VERSIONING_SUPPORT.md)** — Semantic versioning and Angular compatibility
- **[Breaking Changes](./docs/BREAKING_CHANGE_POLICY.md)** — How major changes are introduced
- **[Troubleshooting](./docs/TROUBLESHOOTING.md)** — Common failures and their causes
- **[Project Structure](./docs/PROJECT_STRUCTURE.md)** — Repository layout and key folders
- **[Roadmap](./docs/ROADMAP.md)** — Planned improvements and milestones
- **[Contributing](./projects/rm-ng-dynamic-layout/CONTRIBUTING.md)** — Development, testing and release process
- **[Publishing](./projects/rm-ng-dynamic-layout/PUBLISHING.md)** — Build and release checklist
- **[Changelog](./projects/rm-ng-dynamic-layout/CHANGELOG.md)** — Release history

---

## Statistics

[![npm](https://img.shields.io/badge/npm-1.0.0-blue?logo=npm)](https://www.npmjs.com/package/@codewithrajat/rm-ng-dynamic-layout)
[![GitHub issues](https://img.shields.io/github/issues/malikrajat/rm-ng-dynamic-layout.svg)](https://github.com/malikrajat/rm-ng-dynamic-layout/issues)
[![GitHub stars](https://img.shields.io/github/stars/malikrajat/rm-ng-dynamic-layout.svg?style=social)](https://github.com/malikrajat/rm-ng-dynamic-layout/stargazers)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/malikrajat/rm-ng-dynamic-layout/blob/main/projects/rm-ng-dynamic-layout/LICENSE)

---

## Support This Project

If **@codewithrajat/rm-ng-dynamic-layout** has helped you build cleaner, faster Angular layouts, please consider
giving it a star. If it has saved you development time and helped keep layout CSS out of your
feature components, **a star means a lot!**

**Why star this repo?**

- Help other Angular developers discover a lightweight, CSS-only layout solution
- Support continued development and improvements
- Show appreciation for free, quality tools
- Boost visibility in the Angular community
- Supports ongoing development and maintenance
- Encourages more open-source contributions
- Helps other developers find quality tools

### **Want More Quality Libraries?**

This is just one of several useful libraries I've created. **[Explore my other JavaScript & web development libraries](https://github.com/malikrajat?tab=repositories)** that might solve your next challenge:

- **Utility libraries** for common development tasks
- **UI components** for better user experiences
- **Performance tools** for optimization
- **Mobile-friendly solutions** for responsive apps

**Found them helpful?** A star on each repo you find useful helps tremendously! It takes just one click but means the world to open-source maintainers.

[![GitHub](https://img.shields.io/badge/View_All_Repositories-181717?logo=github)](https://github.com/malikrajat?tab=repositories)
[![GitHub followers](https://img.shields.io/github/followers/malikrajat?style=social)](https://github.com/malikrajat)
[![GitHub stars](https://img.shields.io/github/stars/malikrajat/rm-ng-dynamic-layout?style=social)](https://github.com/malikrajat/rm-ng-dynamic-layout/stargazers)

---

## Support and Community

### Getting Help

Need assistance? We're here to help!

| Support Channel   | Link                                                                                         | Best For           |
| ----------------- | -------------------------------------------------------------------------------------------- | ------------------ |
| Bug Reports       | [Report Bug](https://github.com/malikrajat/rm-ng-dynamic-layout/issues/new?template=bug_report.md) | Technical issues   |
| Feature Requests  | [Request Feature](https://github.com/malikrajat/rm-ng-dynamic-layout/issues/new?template=feature_request.md) | New features |
| Discussions       | [Join Discussion](https://github.com/malikrajat/rm-ng-dynamic-layout/discussions)             | General questions  |
| Email             | [mr.rajatmalik@gmail.com](mailto:mr.rajatmalik@gmail.com?subject=RM%20Angular%20Dynamic%20Layout%20Support) | Direct support |

### Documentation

- [GitHub Repository](https://github.com/malikrajat/rm-ng-dynamic-layout)
- [npm Package](https://www.npmjs.com/package/@codewithrajat/rm-ng-dynamic-layout)
- [Usage Guide](./docs/USAGE.md)
- [Changelog](https://github.com/malikrajat/rm-ng-dynamic-layout/blob/main/projects/rm-ng-dynamic-layout/CHANGELOG.md)

### Community

- Star the repository to show support
- Watch for updates and new releases
- Share your use cases and feedback
- Contribute code, examples or documentation

### Stay Updated

- Follow the project on [GitHub](https://github.com/malikrajat/rm-ng-dynamic-layout)
- Star the repository for updates
- Watch for new releases

---

## Contributing

Contributions are welcome. Please follow the Angular and TypeScript conventions used by the
workspace, add tests for behavior changes, and keep the API content-agnostic and layout-focused.

```bash
git clone https://github.com/malikrajat/rm-ng-dynamic-layout.git
cd rm-ng-dynamic-layout
npm ci
npm start              # demo app
npm run verify         # check + build + test:coverage
```

Read the full [contributor guide](./projects/rm-ng-dynamic-layout/CONTRIBUTING.md) before opening a
pull request. The [roadmap](./docs/ROADMAP.md) lists planned improvements, including more utility
classes and themes, a richer examples application, additional responsive presets and accessibility
enhancements.

---

## Acknowledgements

This library was built to keep Angular layouts declarative, accessible and free of layout
JavaScript.

Special thanks to:

- **The Angular team** — for standalone components, the Angular Package Format and a build pipeline that makes small libraries practical
- **The CSS Grid specification** — for a native layout model that needs no runtime measurement
- **Contributors** — for making the library better with every issue and pull request
- **Everyone reviewing layouts in DevTools** — for reminding us that the best layout is the one the browser can compute on its own

Documentation structure inspired by well-structured Angular component documentation styles.

---


## Other Libraries

### UI Components

| Library                            | Description                                                                                     | npm Link                                                                                                                          |
| ---------------------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **@codewithrajat/rm-ng-drop**      | Angular 22 file drop, file preview and searchable dropdown with signals and zone-less rendering | [![npm](https://img.shields.io/npm/v/@codewithrajat/rm-ng-drop.svg)](https://www.npmjs.com/package/@codewithrajat/rm-ng-drop)     |
| **rm-range-slider**                | Lightweight two-thumb range slider with tooltips and color customization                        | [![npm](https://img.shields.io/npm/v/rm-range-slider.svg)](https://www.npmjs.com/package/rm-range-slider)                         |
| **rm-ng-range-slider**             | Angular-specific version of the dual range slider                                               | [![npm](https://img.shields.io/npm/v/rm-ng-range-slider.svg)](https://www.npmjs.com/package/rm-ng-range-slider)                   |
| **rm-carousel**                    | Simple, responsive carousel component                                                           | [![npm](https://img.shields.io/npm/v/rm-carousel.svg)](https://www.npmjs.com/package/rm-carousel)                                 |
| **rm-image-slider**                | Minimal image slider with smooth transitions                                                    | [![npm](https://img.shields.io/npm/v/rm-image-slider.svg)](https://www.npmjs.com/package/rm-image-slider)                         |
| **rm-ng-star-rating**              | Configurable Angular star rating component with readonly mode                                   | [![npm](https://img.shields.io/npm/v/rm-ng-star-rating.svg)](https://www.npmjs.com/package/rm-ng-star-rating)                     |
| **@codewithrajat/rm-ng-typeahead** | Angular autocomplete/typeahead component with search suggestions and keyboard navigation        | [![npm](https://img.shields.io/npm/v/@codewithrajat/rm-ng-typeahead.svg)](https://www.npmjs.com/package/@codewithrajat/rm-ng-typeahead) |
| **@codewithrajat/rm-ng-editor**    | Rich text editor component for Angular applications with customizable toolbar support           | [![npm](https://img.shields.io/npm/v/@codewithrajat/rm-ng-editor.svg)](https://www.npmjs.com/package/@codewithrajat/rm-ng-editor) |
| **@codewithrajat/universal-document-viewer**    | Rich text editor component for Angular applications with customizable toolbar support           | [![npm](https://img.shields.io/npm/v/@codewithrajat/universal-document-viewer.svg)](https://www.npmjs.com/package/@codewithrajat/universal-document-viewer) |
| **@codewithrajat/universal-player** | Framework-agnostic universal media player for video, audio, images and embeds. One headless TypeScript core, one `<universal-player>` web component and adapters for React, Vue, Angular, Svelte 4 and Svelte 5. Automatic engine selection across native, HLS, DASH, YouTube, Vimeo, generic embed and chunked playback. **Zero runtime dependencies, tree-shakeable, ESM-only** — built-in captions, quality, chapters, playlists, surveys, theming, i18n, keyboard shortcuts and WCAG 2.2 AA-oriented markup. |  [![npm](https://img.shields.io/badge/npm-0.0.1-blue?logo=npm)](https://www.npmjs.com/package/@codewithrajat/universal-player) |

---

### Monitoring & Diagnostics

| Library                        | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Link                                                                                                                            |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| **@codewithrajat/rm-logvault** | Offline-first browser error tracking, logging and one-file diagnostics export. Redacts PII before writing, stores in IndexedDB, uploads only to your own endpoint. **Zero dependencies, tree-shakeable, framework-agnostic** — React, Vue, Angular, axios and TanStack Query adapters included.| [![npm](https://img.shields.io/npm/v/@codewithrajat/rm-logvault.svg)](https://www.npmjs.com/package/@codewithrajat/rm-logvault) |
| **@codewithrajat/tracepulse**  | Zero-dependency API request monitoring, timing and performance observability. Instruments `fetch()` and XHR automatically, measures queue, time-to-response, response-body and UI-render phases, classifies warning/critical thresholds and prints colour-coded console reports or self-contained HTML/JSON exports — no backend, agent or account. **Zero dependencies, tree-shakeable, framework-agnostic** — React, Angular, Vue, Svelte, Node and edge-runtime recipes included. | [![npm](https://img.shields.io/badge/npm-1.0.0-blue?logo=npm)](https://www.npmjs.com/package/@codewithrajat/tracepulse)         |
| **@codewithrajat/runtime-debug-panel** | Framework-independent runtime diagnostics overlay for browser JavaScript. A Lit/Web Components floating panel in Shadow DOM with an Overview tab (this tab's JavaScript heap, event-loop-derived CPU estimate, origin storage, fourteen-day local trends) and a TracePulse tab listing live request timings from the optional `@codewithrajat/tracepulse` peer. Powered by a headless runtime core: lifecycle controller, strictly serial sampling engine, collector registry, bounded frozen snapshot store and capability detection. **Explicit ESM subpath exports, tree-shakeable, no backend, agent or account.** | [![npm](https://img.shields.io/npm/v/@codewithrajat/runtime-debug-panel.svg)](https://www.npmjs.com/package/@codewithrajat/runtime-debug-panel) |

---

### PDF & Export Libraries

| Library                                | Description                                                                        | npm Link                                                                                                                                        |
| -------------------------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| **rm-ng-export-to-csv**                | Export JSON data to CSV with zero dependencies                                     | [![npm](https://img.shields.io/npm/v/rm-ng-export-to-csv.svg)](https://www.npmjs.com/package/rm-ng-export-to-csv)                               |
| **@codewithrajat/rm-ng-pdf-export**    | Image-based PDF export tool for Angular applications                               | [![npm](https://img.shields.io/npm/v/@codewithrajat/rm-ng-pdf-export.svg)](https://www.npmjs.com/package/@codewithrajat/rm-ng-pdf-export)       |
| **@codewithrajat/rm-ng-structure-pdf** | Generate structured PDFs for reports, invoices, or documents                       | [![npm](https://img.shields.io/npm/v/@codewithrajat/rm-ng-structure-pdf.svg)](https://www.npmjs.com/package/@codewithrajat/rm-ng-structure-pdf) |
| **@codewithrajat/rm-ng-pdf-viewer**    | Angular PDF viewer component with zoom, navigation, and document rendering support | [![npm](https://img.shields.io/npm/v/@codewithrajat/rm-ng-pdf-viewer.svg)](https://www.npmjs.com/package/@codewithrajat/rm-ng-pdf-viewer)       |

---

### Chrome Extension

| Library                | Description                                                          | Link                                                                                                                                    |
| ---------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| **quickocr**           | Chrome extension that extracts text from images using OCR technology | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/quickocr/releases)           |
| **readLoude**          | Chrome extension that reads web pages aloud, e.g. articles           | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/readLoude/releases)          |
| **ai-assistant-reply** | AI Chrome extension to auto-generate replies on LinkedIn posts       | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/ai-assistant-reply/releases) |

---

### VS Code Extension

| Library                   | Description                                                                                         | Link                                                                                                                                                                                                                                                                                                                                     |
| ------------------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **dead-css-cleaner**      | VS Code extension for identifying and cleaning unused CSS styles                                    | [![Install](https://img.shields.io/badge/Install-VS_Code-007ACC?logo=visualstudiocode&logoColor=white)](https://marketplace.visualstudio.com/items?itemName=RajatMalik.dead-css-cleaner) [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/dead-css-cleaner/releases)           |
| **file-coverage-insight** | VS Code extension for automatically generated component file coverage on open                       | [![Install](https://img.shields.io/badge/Install-VS_Code-007ACC?logo=visualstudiocode&logoColor=white)](https://marketplace.visualstudio.com/items?itemName=RajatMalik.file-coverage-insight) [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/file-coverage-insight/releases) |
| **npmDepScript**          | Run npm scripts and review outdated, deprecated and vulnerable dependencies without leaving VS Code | [![Install](https://img.shields.io/badge/Install-VS_Code-007ACC?logo=visualstudiocode&logoColor=white)](https://marketplace.visualstudio.com/items?itemName=RajatMalik.npm-dep-script) [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/npmDepScript)                          |
| **CommitWriter** | Generate AI commit messages from your staged Git diff in VS Code — OpenAI, Claude, Gemini, DeepSeek, OpenRouter, Ollama, LM Studio, llama.cpp, vLLM or OpenCode. Keys stay in the OS keychain. Never commits. | [![Install](https://img.shields.io/badge/Install-VS_Code-007ACC?logo=visualstudiocode&logoColor=white)](https://marketplace.visualstudio.com/items?itemName=RajatMalik.commitwriter) [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/CommitWriter) |

---

### JetBrains Plugin

| Library | Description | Link |
| --- | --- | --- |
| **Commit Generator** | AI commit messages from the files you check in the Commit panel. Works in all JetBrains IDEs with OpenAI, Claude, Gemini, DeepSeek, Ollama and more. Keys stay in the OS keychain. Never commits. | [![Install](https://img.shields.io/badge/Install-JetBrains-000000?logo=jetbrains&logoColor=white)](https://plugins.jetbrains.com/plugin/36380-commit-generator) [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/commit-generator) |

---

### Desktop Applications - All Platforms

| Library       | Description                                                                       | Link                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **deepwork**  | Cross-platform productivity application for focus sessions and deep work tracking | [![Website](https://img.shields.io/badge/Website-deepwork.rajatmalik.dev-blue?logo=googlechrome&logoColor=white)](https://deepwork.rajatmalik.dev/) [![Web App](https://img.shields.io/badge/Web_App-app.deepwork.rajatmalik.dev-success?logo=googlechrome&logoColor=white)](https://app.deepwork.rajatmalik.dev/) [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/deepwork/releases) |
| **JsSandbox** | Free, open-source desktop JavaScript playground that runs your code as you type. Node.js, sandboxed browser and hybrid runtimes, TypeScript/JSX, in-app npm and optional bring-your-own-key AI. No account, no telemetry. | [![Website](https://img.shields.io/badge/Website-jsandbox.rajatmalik.dev-blue?logo=googlechrome&logoColor=white)](https://jsandbox.rajatmalik.dev/) [![Download](https://img.shields.io/badge/Download-Windows-success?logo=windows&logoColor=white)](https://jsandbox.rajatmalik.dev/download.html) [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/JsSandbox) |
| **Snapleaf** | Local-first screenshot studio for Windows 10/11. Press PrtSc, capture a rectangle, circle or freehand lasso, annotate inline or in a full studio editor, then copy, save or share via a local QR link. No account, no telemetry, MIT licensed. | [![Website](https://img.shields.io/badge/Website-snapleaf.rajatmalik.dev-blue?logo=googlechrome&logoColor=white)](https://snapleaf.rajatmalik.dev/) [![Download](https://img.shields.io/badge/Download-Windows_x64-success?logo=windows&logoColor=white)](https://github.com/malikrajat/snapleaf/releases/latest) [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/snapleaf) |
| **HabitPilot** | Local-first health and habit tracking with consent-gated AI — Tauri v2 desktop app + React/PWA, on-device webcam chew counting, deterministic analytics, and a Fastify AI gateway | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/HabitPilot-main/releases) |
---

### Device Detection

| Library                    | Description                                    | npm Link                                                                                                                |
| -------------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| **rm-ng-device-detection** | Detect device type, OS, and browser in Angular | [![npm](https://img.shields.io/npm/v/rm-ng-device-detection.svg)](https://www.npmjs.com/package/rm-ng-device-detection) |

---

### Notifications

| Library                                  | Description                                                                                      | npm Link                                                                                                                                            |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| **rm-pushnotify**                        | Lightweight push-style toast notification utility                                                | [![npm](https://img.shields.io/npm/v/rm-pushnotify.svg)](https://www.npmjs.com/package/rm-pushnotify)                                               |
| **@codewithrajat/rm-toast-notification** | Cross-platform toast and desktop notification library for web, Angular, and desktop applications | [![npm](https://img.shields.io/npm/v/@codewithrajat/rm-toast-notification.svg)](https://www.npmjs.com/package/@codewithrajat/rm-toast-notification) |

---

### Layout & Dynamic Rendering

| Library                  | Description                                                                                 | Link                                                                                                                             |
| ------------------------ | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| **@codewithrajat/rm-ng-dynamic-layout** | Dynamic layout rendering engine for Angular applications using JSON-driven UI configuration | [![npm](https://img.shields.io/npm/v/@codewithrajat/rm-ng-dynamic-layout.svg)](https://www.npmjs.com/package/@codewithrajat/rm-ng-dynamic-layout) |

---

### Developer Tools & Extensions

| Library                        | Description                                                     | npm Link                                                                                                                        |
| ------------------------------ | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| **rm-colorful-console-logger** | Structured and colorized console logging utility for developers | [![npm](https://img.shields.io/npm/v/rm-colorful-console-logger.svg)](https://www.npmjs.com/package/rm-colorful-console-logger) |

---

### Meta & Personal Branding

| Library         | Description                                                      | npm Link                                                                                          |
| --------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **about-rajat** | Developer portfolio package for branding and quick personal info | [![npm](https://img.shields.io/npm/v/about-rajat.svg)](https://www.npmjs.com/package/about-rajat) |


---

### Websites & Live Products

| Website | Description | Link |
| --- | --- | --- |
| **rajatmalik.dev** | Personal portfolio and engineering site: role fit, skills, 15+ years of experience, 30+ open-source libraries and tools, talks, selected product work and 150+ technical articles. Hand-written HTML and CSS with **no framework and no build step**, published from GitHub Pages with structured data and plain-text profiles for search engines and AI assistants. | [![Website](https://img.shields.io/badge/Website-rajatmalik.dev-blue?logo=googlechrome&logoColor=white)](https://rajatmalik.dev/) |
| **dailymilk.rajatmalik.dev** | **DailyMilk** — free, installable dairy operations PWA for milk delivery businesses. Tracks milkmen, daily milk entries, milk rates and price lists, purchases and customer payments, then turns them into CSV and PDF reports, with full JSON database export/import and offline support. Built with an **Angular signals** dashboard and Firebase auth/storage; installable on Android, iOS, Windows, macOS and Linux. | [![Website](https://img.shields.io/badge/Website-dailymilk.rajatmalik.dev-blue?logo=googlechrome&logoColor=white)](https://dailymilk.rajatmalik.dev/) |
| **rent.rajatmalik.dev** | **Rents Collections** — a calm, secure workspace for landlords and property managers to keep tenancies, rent schedules and payment reminders in one place instead of scattered across spreadsheets and notes. Responsive React interface with a dark, focused UI. | [![Website](https://img.shields.io/badge/Website-rent.rajatmalik.dev-blue?logo=googlechrome&logoColor=white)](https://rent.rajatmalik.dev/) |
| **metapurge.rajatmalik.dev** | **Remove image metadata** — a calm, private workspace where you drop a photo, see every field it carries (GPS coordinates, camera serial, timestamps, software tags, XMP/IPTC blocks, embedded thumbnails) and strip the ones you choose. Everything runs in the browser: no upload, no account, no server, and JPEG, PNG, WebP, GIF, TIFF, SVG and ICO are rewritten without recompressing a single pixel. Dark, responsive, keyboard-friendly UI with per-field control and a verified result. | [![Website](https://img.shields.io/badge/Website-metapurge.rajatmalik.dev-blue?logo=googlechrome&logoColor=white)](https://metapurge.rajatmalik.dev/) |
| **deepwork.rajatmalik.dev** | **Product site for DeepWork** — the page that explains a free, local-first focus timer, task board and habit tracker, and hands you the download. Angular 22, prerendered at build time into one static `index.html`, so every word reads with JavaScript off and for crawlers that never run it; no router, no lazy loading, no animation library, no component styles. Eight written guides and four legal documents ship as plain static files, every screenshot is a production build of the real app, the visitor count is a first-party beacon, and a 500-assertion audit drives the built page at ten widths. | [![Website](https://img.shields.io/badge/Website-deepwork.rajatmalik.dev-blue?logo=googlechrome&logoColor=white)](https://deepwork.rajatmalik.dev/) |
| **DeepWork** | **Free, open-source, 100% local focus timer, task board and habit tracker** — a Tauri 2 desktop app for Windows, macOS and Linux plus an installable Angular 22 PWA, with SQLite on disk through `tauri-plugin-sql` (localStorage in the browser), fourteen screens covering the Pomodoro timer, Eisenhower matrix, Jira-style task board, day planner, habits, journal, standing reminders and Time by Task, and analysis that is deterministic arithmetic and rules rather than AI; no account, no backend, no telemetry in the desktop build, MIT licensed. Ships five CI-built installers, 1,514 Vitest cases across 106 spec files, 127 Playwright flows, a 90% coverage gate on the logic layer and 17 written feature specs. | [![Web App](https://img.shields.io/badge/Web%20App-app.deepwork.rajatmalik.dev-blue?logo=googlechrome&logoColor=white)](https://app.deepwork.rajatmalik.dev/) |
| **canvas.rajatmalik.dev** | **Canvas Studio** — "Your words, art-directed." | [![Website](https://img.shields.io/badge/Website-canvas.rajatmalik.dev-blue?logo=googlechrome&logoColor=white)](https://canvas.rajatmalik.dev/) |
| **checkrolefit.rajatmalik.dev** | **Role Fit Analyzer** — privacy-first, frontend-only web app that scores a resume against one job posting (0–100, with matched, partial and missing requirements) and builds a truthful, job-specific LaTeX PDF in the browser. No account, no upload server. | [![Website](https://img.shields.io/badge/Website-checkrolefit.rajatmalik.dev-blue?logo=googlechrome&logoColor=white)](https://checkrolefit.rajatmalik.dev/) |
| **jsandbox.rajatmalik.dev** | **JsSandbox** — free, open-source desktop JavaScript playground that runs your code as you type, with a download page for the Windows installer. | [![Website](https://img.shields.io/badge/Website-jsandbox.rajatmalik.dev-blue?logo=googlechrome&logoColor=white)](https://jsandbox.rajatmalik.dev/) |
| **snapleaf.rajatmalik.dev** | **Snapleaf** — free, local-first screenshot studio for Windows 10/11 with inline and studio annotation, auto-numbered steps, pixelate redaction and QR sharing. No account, no telemetry, MIT licensed. | [![Website](https://img.shields.io/badge/Website-snapleaf.rajatmalik.dev-blue?logo=googlechrome&logoColor=white)](https://snapleaf.rajatmalik.dev/) |

---


### All Packages

Browse all my packages:

- [npm: @codewithrajat](https://www.npmjs.com/~codewithrajat)
- [npm: rajatmalik](https://www.npmjs.com/~rajatmalik)
- [GitHub: @malikrajat](https://github.com/malikrajat?tab=repositories)

---

## References

- [rm-ng-star-rating Wiki](https://github.com/malikrajat/rm-ng-star-rating/wiki) — documentation structure reference
- [CSS Grid Layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout) — MDN reference for the layout model
- [CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties) — MDN reference for the theming model
- [Angular Package Format](https://angular.dev/tools/libraries/angular-package-format) — build and distribution reference

---

## Author

**Rajat Malik**

Full-Stack Developer and Frontend Architect at Siemens with 14+ years building scalable enterprise platforms, specializing in micro-frontends, AI-native development, React, and Angular.
Author of 10+ open-source libraries and 100+ technical articles, driving innovation through developer-friendly tools, performance optimization, and AI-assisted workflows.

### GET IN TOUCH

- Portfolio:  [rajatmalik.dev](https://rajatmalik.dev)
- Email:      [mr.rajatmalik@gmail.com](mailto:mr.rajatmalik@gmail.com)
- LinkedIn:   [errajatmalik](https://linkedin.com/in/errajatmalik)
- GitHub:     [@malikrajat](https://github.com/malikrajat)
- npm:        [rajatmalik](https://www.npmjs.com/~rajatmalik)

### SOCIAL PRESENCE

- Threads:    [rajatmalik](https://www.threads.net/@er.rajatmalik)
- Twitter/X:  [rajatmalik](https://x.com/er_rajatmalik)
- BlueSky:    [rajatmalik](http://devrajat.bsky.social)

### CONTENT & WRITING

- Medium:    [rajatmalik](https://medium.com/@codewithrajat)
- Dev.to:    [rajatmalik](https://dev.to/codewithrajat)
- Substack:   [rajatmalik](https://codewithrajat.substack.com)
- Hashnode:   [rajatmalik](https://hashnode.com/@codeswithrajat)

---

<p align="center">
  Made with care and love by <a href="https://rajatmalik.dev">Rajat Malik</a> for the Angular community
</p>

<p align="center">
  <a href="https://stackblitz.com/edit/stackblitz-starters-2dbzubwa">Live StackBlitz Demo</a> •
  <a href="https://github.com/malikrajat/rm-ng-dynamic-layout/stargazers">Star on GitHub</a> •
  <a href="https://www.npmjs.com/package/@codewithrajat/rm-ng-dynamic-layout">View on npm</a> •
  <a href="https://github.com/malikrajat/rm-ng-dynamic-layout/issues">Report Issue</a> •
  <a href="./examples/README.md">Browse Examples</a>
</p>

<p align="center">
  Made with dedication by <a href="https://rajatmalik.dev">Rajat Malik</a>
</p>
