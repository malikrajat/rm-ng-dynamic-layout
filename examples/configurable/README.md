# Configurable

Drive layout from external configuration, enabling feature flags, A/B tests, and server-provided settings.

## Service-Provided Config

```typescript
// layout-config.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LayoutConfigService {
  getShellLayout() {
    return of({
      default: {
        templateColumns: '240px 1fr',
        templateRows: '64px 1fr 48px',
        templateAreas: '"header header"\n"sidebar content"\n"footer footer"'
      },
      sm: {
        templateColumns: '1fr',
        templateRows: '64px auto auto 48px',
        templateAreas: '"header"\n"content"\n"sidebar"\n"footer"'
      }
    });
  }

  getContentGrid() {
    return of({ default: { columns: 12, gap: '1rem' }, lg: { gap: '1.5rem' } });
  }
}
```

```typescript
// app.component.ts
import { Component } from '@angular/core';
import { LayoutConfigService } from './layout-config.service';

@Component({ selector: 'app-configurable', templateUrl: './configurable.component.html' })
export class ConfigurableComponent {
  shell$ = this.config.getShellLayout();
  content$ = this.config.getContentGrid();

  constructor(private config: LayoutConfigService) {}
}
```

```html
<!-- configurable.component.html -->
<ng-container *ngIf="shell$ | async as shell">
  <rm-layout [responsive]="shell" class="rm-layout rm-layout--full-height">
    <rm-layout-item area="header">Header</rm-layout-item>
    <rm-layout-item area="sidebar">Sidebar</rm-layout-item>
    <rm-layout-item area="content">
      <ng-container *ngIf="content$ | async as content">
        <rm-layout [responsive]="content">
          <rm-layout-item [colSpan]="8">Main</rm-layout-item>
          <rm-layout-item [colSpan]="4">Right rail</rm-layout-item>
        </rm-layout>
      </ng-container>
    </rm-layout-item>
    <rm-layout-item area="footer">Footer</rm-layout-item>
  </rm-layout>
</ng-container>
```

## Tips

- Keep config shape declarative; avoid mixing business logic in templates.
- Feature flag by swapping config objects based on environment or user role.
- Cache configs client-side where appropriate to minimize reflows.