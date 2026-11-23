# Publishing Guide

This guide outlines the process for publishing the @codewithrajat/rm-ng-dynamic-layout library to npm.

## Pre-Publishing Checklist

### Code Quality
- [ ] All tests pass (`ng test rm-ng-dynamic-layout`)
- [ ] Build succeeds without errors (`ng build rm-ng-dynamic-layout`)
- [ ] No TypeScript errors or warnings
- [ ] Code follows established patterns and conventions
- [ ] All public APIs are documented

### Documentation
- [ ] README.md is up to date with latest features
- [ ] CHANGELOG.md includes all changes for this version
- [ ] API documentation reflects current interfaces
- [ ] Examples work with current version
- [ ] All documentation files are included in build

### Version Management
- [ ] Version number follows semantic versioning
- [ ] package.json version is updated
- [ ] CHANGELOG.md version matches package.json
- [ ] Git tag will be created for this version

### Dependencies
- [ ] Peer dependencies specify correct Angular versions
- [ ] No unnecessary dependencies added
- [ ] tslib version is appropriate
- [ ] All dependencies are properly declared

## Publishing Process

### 1. Prepare Release

```bash
# Ensure you're on main branch
git checkout main
git pull origin main

# Update version in package.json
# Update CHANGELOG.md with new version

# Commit version changes
git add .
git commit -m "chore: bump version to x.x.x"
git push origin main
```

### 2. Build Library

```bash
# Clean previous builds
rm -rf dist/rm-ng-dynamic-layout

# Build the library
ng build rm-ng-dynamic-layout

# Verify build output
ls -la dist/rm-ng-dynamic-layout/
```

### 3. Test Build

```bash
# Navigate to build directory
cd dist/rm-ng-dynamic-layout

# Verify package contents
npm pack --dry-run

# Check package size
npm pack
ls -lh *.tgz
```

### 4. Publish to npm

```bash
# Login to npm (if not already logged in)
npm login

# Publish the package
npm publish

# Or for beta/alpha releases
npm publish --tag beta
npm publish --tag alpha
```

### 5. Post-Publishing

```bash
# Return to project root
cd ../..

# Create git tag
git tag v1.0.0
git push origin v1.0.0

# Create GitHub release (optional)
# - Go to GitHub releases page
# - Create new release from tag
# - Include changelog content
```

## Version Strategy

### Semantic Versioning

- **MAJOR** (x.0.0): Breaking changes
  - API changes that break existing code
  - Removal of deprecated features
  - Angular version requirement changes

- **MINOR** (0.x.0): New features
  - New components or features
  - New CSS utility classes
  - New configuration options
  - Backward-compatible changes

- **PATCH** (0.0.x): Bug fixes
  - Bug fixes
  - Documentation updates
  - Performance improvements
  - Security patches

### Angular Compatibility

The library maintains compatibility with:

- **Current Angular**: Latest stable version
- **Angular LTS**: Current LTS version  
- **Previous LTS**: When feasible

#### Compatibility Matrix

| Library Version | Angular Version | TypeScript | Node.js |
|----------------|----------------|------------|---------|
| 1.x.x          | 22.0.0+        | 6.0+       | 22.22.3+ |

### Release Channels

- **latest** (default): Stable releases
- **beta**: Pre-release versions for testing
- **alpha**: Early development versions

## npm Best Practices

### Package.json Optimization

```json
{
  "name": "@codewithrajat/rm-ng-dynamic-layout",
  "version": "1.0.0",
  "description": "Clear, concise description",
  "keywords": ["relevant", "searchable", "keywords"],
  "author": "Your Name <email@example.com>",
  "license": "MIT",
  "repository": {
    "type": "git",
    "url": "https://github.com/username/repo.git"
  },
  "homepage": "https://github.com/username/repo#readme",
  "bugs": {
    "url": "https://github.com/username/repo/issues"
  },
  "engines": {
    "node": "^22.22.3 || ^24.15.0 || >=26.0.0",
    "npm": ">=8.0.0"
  },
  "peerDependencies": {
    "@angular/common": ">=22.0.0",
    "@angular/core": ">=22.0.0"
  },
  "sideEffects": false
}
```

### Files to Include

The `files` array in package.json controls what gets published:

```json
{
  "files": [
    "bundles/",
    "esm2022/",
    "fesm2022/",
    "*.d.ts",
    "*.md",
    "package.json"
  ]
}
```

### .npmignore Configuration

Exclude development files:
- Source TypeScript files (except .d.ts)
- Test files
- Configuration files
- IDE files
- Documentation source files

## Quality Assurance

### Pre-Publish Testing

```bash
# Install in test project
npm pack
cd ../test-project
npm install ../rm-ng-dynamic-layout/codewithrajat-rm-ng-dynamic-layout-1.0.0.tgz

# Test imports
import { LayoutComponent } from '@codewithrajat/rm-ng-dynamic-layout';

# Test tree-shaking
npm run build -- --stats-json
npx webpack-bundle-analyzer dist/stats.json
```

### Post-Publish Verification

```bash
# Install from npm
npm install @codewithrajat/rm-ng-dynamic-layout

# Verify package contents
npm ls @codewithrajat/rm-ng-dynamic-layout
npm info @codewithrajat/rm-ng-dynamic-layout

# Test in clean environment
npx create-angular-app test-app
cd test-app
npm install @codewithrajat/rm-ng-dynamic-layout
```

## Troubleshooting

### Common Issues

1. **Build Errors**
   - Check TypeScript configuration
   - Verify all imports are correct
   - Ensure no circular dependencies

2. **Publishing Errors**
   - Verify npm authentication
   - Check package name availability
   - Ensure version number is unique

3. **Size Issues**
   - Review included files
   - Check for unnecessary dependencies
   - Optimize bundle configuration

### Recovery Steps

If a bad version is published:

```bash
# Deprecate the version
npm deprecate @codewithrajat/rm-ng-dynamic-layout@1.0.1 "This version has issues, use 1.0.2+"

# Publish a patch version
# Update version to 1.0.2
npm publish
```

## Automation

Consider setting up GitHub Actions for automated publishing:

```yaml
name: Publish to npm
on:
  release:
    types: [published]
jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '22.x'
          cache: npm
          registry-url: 'https://registry.npmjs.org'
      - run: npm ci
      - run: npm run test:coverage
      - run: npm run build
      - run: cd dist/rm-ng-dynamic-layout && npm publish
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

This ensures consistent, reliable publishing process.

> The day-to-day quality gate (Biome formatting/linting, unit tests with the 90% coverage
> threshold, and both production builds) already runs on every push and pull request — see
> `.github/workflows/ci.yml` at the repository root.
