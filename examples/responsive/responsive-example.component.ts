import { Component } from '@angular/core';
import { LayoutComponent, LayoutItemComponent } from '@codewithrajat/rm-ng-dynamic-layout';

@Component({
  selector: 'app-responsive-example',
  standalone: true,
  imports: [LayoutComponent, LayoutItemComponent],
  templateUrl: './responsive-example.component.html',
  styleUrls: ['./responsive-example.component.css'],
})
export class ResponsiveExampleComponent {
  layout = {
    default: { columns: 12, gap: '0.75rem' },
    md: { columns: 6, gap: '1rem' },
    lg: { columns: 12, gap: '1.5rem' },
    xl: { gap: '2rem' },
  };
}
