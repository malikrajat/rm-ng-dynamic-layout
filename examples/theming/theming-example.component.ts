import { Component } from '@angular/core';
import { LayoutComponent, LayoutItemComponent } from '@codewithrajat/rm-ng-dynamic-layout';

@Component({
  selector: 'app-theming-example',
  standalone: true,
  imports: [LayoutComponent, LayoutItemComponent],
  templateUrl: './theming-example.component.html',
  styleUrls: ['./theming-example.component.css'],
})
export class ThemingExampleComponent {}
