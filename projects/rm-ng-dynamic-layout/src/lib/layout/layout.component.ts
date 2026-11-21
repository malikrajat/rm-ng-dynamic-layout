import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Input,
  type OnChanges,
  type OnInit,
  Renderer2,
  RendererStyleFlags2,
  type SimpleChanges,
  ViewEncapsulation,
} from '@angular/core';
import type { LayoutConfig, ResponsiveConfig } from '../types/layout.types';

@Component({
  selector: 'rm-layout',
  template: `<ng-content></ng-content>`,
  styleUrls: ['./layout.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'rm-layout',
    '[class.rm-layout--responsive]': 'responsive',
  },
})
export class LayoutComponent implements OnInit, OnChanges {
  @Input() config: LayoutConfig = {};
  @Input() responsive: ResponsiveConfig<LayoutConfig> | null = null;
  @Input() cssClass: string = '';
  @Input() gap: string = '';
  @Input() columns: number | string = '';
  @Input() rows: number | string = '';

  constructor(
    private elementRef: ElementRef,
    private renderer: Renderer2,
  ) {}

  ngOnInit(): void {
    this.applyStyles();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['config'] ||
      changes['responsive'] ||
      changes['gap'] ||
      changes['columns'] ||
      changes['rows'] ||
      changes['cssClass']
    ) {
      this.applyStyles();
    }
  }

  private applyStyles(): void {
    const element = this.elementRef.nativeElement;

    // Clear existing custom properties
    this.clearCustomProperties();

    // Apply base configuration
    this.applyBaseConfig();

    // Apply responsive configuration
    if (this.responsive) {
      this.applyResponsiveConfig();
    }

    // Apply custom CSS class
    if (this.cssClass) {
      this.addCustomClasses(element, this.cssClass);
    }
  }

  /**
   * Adds one or more whitespace separated CSS classes.
   *
   * `Renderer2.addClass` forwards the string to `classList.add`, which throws for
   * strings containing spaces, so the value is split into individual class names.
   */
  private addCustomClasses(element: HTMLElement, classList: string): void {
    for (const className of classList.split(/\s+/)) {
      if (className) {
        this.renderer.addClass(element, className);
      }
    }
  }

  private applyBaseConfig(): void {
    const element = this.elementRef.nativeElement;
    const finalConfig = { ...this.config };

    // Override with direct inputs
    if (this.gap) finalConfig.gap = this.gap;
    if (this.columns)
      finalConfig.columns = typeof this.columns === 'string' ? undefined : this.columns;
    if (this.columns && typeof this.columns === 'string')
      finalConfig.templateColumns = this.columns;
    if (this.rows) finalConfig.rows = typeof this.rows === 'string' ? undefined : this.rows;
    if (this.rows && typeof this.rows === 'string') finalConfig.templateRows = this.rows;

    // Apply CSS custom properties
    Object.entries(finalConfig).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        const cssProperty = this.getCssPropertyName(key);
        this.renderer.setStyle(
          element,
          cssProperty,
          value.toString(),
          RendererStyleFlags2.DashCase,
        );
      }
    });
  }

  private applyResponsiveConfig(): void {
    if (!this.responsive) return;

    const element = this.elementRef.nativeElement;

    Object.entries(this.responsive).forEach(([breakpoint, config]) => {
      if (config && breakpoint !== 'default') {
        Object.entries(config).forEach(([key, value]) => {
          if (value !== undefined && value !== null && value !== '') {
            const cssProperty = this.getCssPropertyName(key, breakpoint);
            this.renderer.setStyle(
              element,
              cssProperty,
              value.toString(),
              RendererStyleFlags2.DashCase,
            );
          }
        });
      }
    });
  }

  private getCssPropertyName(key: string, breakpoint?: string): string {
    const kebabKey = key.replace(/([A-Z])/g, '-$1').toLowerCase();
    const prefix = breakpoint ? `--rm-layout-${breakpoint}-${kebabKey}` : `--rm-layout-${kebabKey}`;
    return prefix;
  }

  private clearCustomProperties(): void {
    const element = this.elementRef.nativeElement;
    const computedStyle = getComputedStyle(element);

    // Remove existing custom properties
    Array.from(computedStyle).forEach((property) => {
      if (property.startsWith('--rm-layout-')) {
        this.renderer.removeStyle(element, property, RendererStyleFlags2.DashCase);
      }
    });
  }
}
