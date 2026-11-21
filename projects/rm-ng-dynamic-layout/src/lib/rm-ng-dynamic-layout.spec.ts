import { Component } from '@angular/core';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import * as publicApi from '../public-api';
import * as flattenedApi from './rm-ng-dynamic-layout';
import {
  LayoutComponent,
  LayoutItemComponent,
  RmNgDynamicLayoutModule,
} from './rm-ng-dynamic-layout';
import type { LayoutConfig, LayoutItemConfig, ResponsiveConfig } from './types/layout.types';

@Component({
  selector: 'rm-module-host',
  imports: [RmNgDynamicLayoutModule],
  template: `
    <rm-layout [config]="config">
      <rm-layout-item [colSpan]="2">Alpha</rm-layout-item>
      <rm-layout-item [area]="'footer'">Beta</rm-layout-item>
    </rm-layout>
  `,
})
class ModuleHostComponent {
  config: LayoutConfig = { columns: 2, gap: '1rem' };
}

describe('public API surface', () => {
  it('exposes the standalone components from the library entry point', () => {
    expect(publicApi.LayoutComponent).toBe(LayoutComponent);
    expect(publicApi.LayoutItemComponent).toBe(LayoutItemComponent);
    expect(publicApi.RmNgDynamicLayoutModule).toBe(RmNgDynamicLayoutModule);
  });

  it('re-exports the same symbols from the flattened module file', () => {
    expect(flattenedApi.LayoutComponent).toBe(LayoutComponent);
    expect(flattenedApi.LayoutItemComponent).toBe(LayoutItemComponent);
    expect(flattenedApi.RmNgDynamicLayoutModule).toBe(RmNgDynamicLayoutModule);
  });

  it('exposes the configuration interfaces as compile-time types', () => {
    const layoutConfig: LayoutConfig = { columns: 12, gap: '1rem' };
    const itemConfig: LayoutItemConfig = { colSpan: 6, alignSelf: 'center' };
    const responsiveConfig: ResponsiveConfig<LayoutConfig> = {
      default: layoutConfig,
      md: { columns: 8 },
      xl: { columns: 6 },
    };

    expect(Object.keys(responsiveConfig)).toEqual(['default', 'md', 'xl']);
    expect(itemConfig.colSpan).toBe(6);
  });
});

describe('RmNgDynamicLayoutModule', () => {
  it('can be instantiated', () => {
    expect(new RmNgDynamicLayoutModule()).toBeTruthy();
  });

  it('makes the layout components available to a module that imports it', async () => {
    await TestBed.configureTestingModule({ imports: [ModuleHostComponent] }).compileComponents();

    const fixture: ComponentFixture<ModuleHostComponent> =
      TestBed.createComponent(ModuleHostComponent);
    fixture.detectChanges();

    const layout = fixture.nativeElement.querySelector('rm-layout') as HTMLElement;
    const items = fixture.nativeElement.querySelectorAll('rm-layout-item');

    expect(layout).not.toBeNull();
    expect(layout.style.getPropertyValue('--rm-layout-columns')).toBe('2');
    expect(items.length).toBe(2);
    expect(items[0].textContent).toContain('Alpha');
    expect(items[1].textContent).toContain('Beta');
  });
});
