# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- **Angular 22 support** - the library and demo app now build and test against Angular 22.3,
  TypeScript 6.0 and Node.js 22.22.3+. Peer dependencies are `@angular/core >=22.0.0` and
  `@angular/common >=22.0.0`.
- **Scoped package name** - the published package is now
  `@codewithrajat/rm-ng-dynamic-layout`; install and import examples in the README and docs use the
  new name.
- **Biome tooling** - `biome.json` replaces Prettier as the single formatter, linter and import
  organiser. New scripts: `lint`, `lint:fix`, `format`, `format:check`, `check`, `check:fix`, `ci`.
- **Unit test suite** - 71 Vitest specs covering `LayoutComponent`, `LayoutItemComponent`,
  `RmNgDynamicLayoutModule` and the public API, gated at 90% statements/branches/functions/lines
  per file.
- **Continuous integration** - `.github/workflows/ci.yml` runs Biome checks, the unit tests with
  coverage on Node 22/24 and both production builds. It is a pass/fail quality gate only — it
  uploads no artifacts and publishes nothing.
- **CI trigger restriction** - the workflow only starts for the `main` branch, for tags whose commit
  is contained in `main`, and for manual runs started on `main`. A dedicated `guard` job validates
  the ref, and every other job depends on it. `GITHUB_ACTIONS_GUIDE.md` documents how to extend this
  to other branches.

### Fixed

- **CSS custom properties were never applied.** `Renderer2.setStyle`/`removeStyle` were called
  without `RendererStyleFlags2.DashCase`, so Angular assigned `style['--rm-layout-…']` instead of
  calling `CSSStyleDeclaration.setProperty`. Every `config`, `responsive`, `columns`, `rows` and
  `gap` value was silently ignored.
- **Hyphenated grid styles were never applied.** The same missing flag affected `grid-column`,
  `grid-row`, `grid-area`, `justify-self` and `align-self` on `rm-layout-item`.
- **`cssClass` rejected multiple classes.** Passing a whitespace separated class list (as shown
  throughout the docs) threw `InvalidCharacterError`; each class is now applied individually.
- **Type declarations were missing from the published package.** The `files` allowlist referenced
  non-existent `bundles/`, `esm2022/` and root `*.d.ts` entries, excluding `types/` from the
  tarball.

### Changed

- Workspace scripts now target explicit projects (`build`, `build:app`, `test`, `test:app`,
  `test:coverage`, `test:watch`, `verify`).
- All repository files are normalised to LF line endings via `.gitattributes`.

## [1.0.0] - 2026-01-01

### Added

#### Core Features
- **LayoutComponent** (`rm-layout`) - CSS Grid-based layout container
- **LayoutItemComponent** (`rm-layout-item`) - Grid item with positioning controls
- **Content-agnostic design** - works with any Angular component or content
- **Standalone component support** - Angular 17+ compatible
- **Traditional module support** - `RmNgDynamicLayoutModule` for older projects

#### Layout Capabilities
- **Configurable grid system** - columns, rows, gaps, template areas
- **Item positioning** - colSpan, rowSpan, colStart, colEnd, rowStart, rowEnd
- **Named grid areas** - semantic layout definitions
- **Item ordering** - visual reordering without DOM changes
- **Alignment controls** - justify-self, align-self for precise positioning

#### Responsive Design
- **Pure CSS responsive system** - no JavaScript required
- **Mobile-first approach** - 5 breakpoints (sm, md, lg, xl, xxl)
- **90+ utility classes** - responsive columns, gaps, spans, and ordering
- **Custom breakpoint support** - easy to override with custom CSS
- **Container queries ready** - modern element-based responsive design

#### Styling System
- **35+ CSS custom properties** - complete styling control
- **Theme support** - light/dark themes and design systems
- **Zero style conflicts** - scoped CSS variables
- **Performance optimized** - minimal CSS footprint
- **Accessibility aware** - respects user preferences

#### Developer Experience
- **TypeScript support** - full type safety with comprehensive interfaces
- **Tree-shakable** - optimized bundle size
- **Comprehensive documentation** - 5 detailed guides with examples
- **Live demo application** - interactive examples and patterns

### Documentation
- **README.md** - Quick start guide and API reference
- **RESPONSIVE_PATTERNS.md** - Pure CSS responsive design patterns
- **CSS_VARIABLES.md** - Complete CSS custom properties reference
- **STYLING_EXAMPLES.md** - Practical styling examples and use cases
- **STYLING_GUIDE.md** - Best practices and performance tips
- **CONTRIBUTING.md** - Contribution guidelines and coding standards

### Technical Details
- **Angular compatibility** - Angular 17+ (standalone components)
- **Browser support** - Modern browsers with CSS Grid support
- **Bundle size** - Minimal footprint with tree-shaking
- **Dependencies** - Only peer dependencies on Angular core/common
- **Build system** - ng-packagr with ESM/CommonJS dual format

[1.0.0]: https://github.com/malikrajat/rm-ng-dynamic-layout/releases/tag/v1.0.0
