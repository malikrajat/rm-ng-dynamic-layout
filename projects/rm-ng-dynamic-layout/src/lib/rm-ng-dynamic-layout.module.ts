import { NgModule } from '@angular/core';
import { LayoutComponent } from './layout/layout.component';
import { LayoutItemComponent } from './layout-item/layout-item.component';

@NgModule({
  imports: [LayoutComponent, LayoutItemComponent],
  exports: [LayoutComponent, LayoutItemComponent],
})
export class RmNgDynamicLayoutModule {}
