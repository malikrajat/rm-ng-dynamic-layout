import { Component } from '@angular/core';
import { LayoutComponent, LayoutItemComponent } from '@codewithrajat/rm-ng-dynamic-layout';

@Component({
  selector: 'app-large-scale-example',
  standalone: true,
  imports: [LayoutComponent, LayoutItemComponent],
  templateUrl: './large-scale-example.component.html',
  styleUrls: ['./large-scale-example.component.css'],
})
export class LargeScaleExampleComponent {}
