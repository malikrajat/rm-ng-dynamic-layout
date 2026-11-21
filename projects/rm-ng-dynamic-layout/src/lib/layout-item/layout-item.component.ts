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
import type { LayoutItemConfig, ResponsiveConfig } from '../types/layout.types';

@Component({
  selector: 'rm-layout-item',
  template: `<ng-content></ng-content>`,
  styleUrls: ['./layout-item.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'rm-layout-item',
    '[class.rm-layout-item--responsive]': 'responsive',
  },
})
export class LayoutItemComponent implements OnInit, OnChanges {
  @Input() config: LayoutItemConfig = {};
  @Input() responsive: ResponsiveConfig<LayoutItemConfig> | null = null;
  @Input() cssClass: string = '';

  // Direct input properties for convenience
  @Input() colSpan: number | undefined;
  @Input() rowSpan: number | undefined;
  @Input() colStart: number | undefined;
  @Input() colEnd: number | undefined;
  @Input() rowStart: number | undefined;
  @Input() rowEnd: number | undefined;
  @Input() area: string | undefined;
  @Input() order: number | undefined;
  @Input() justifySelf: 'start' | 'end' | 'center' | 'stretch' | undefined;
  @Input() alignSelf: 'start' | 'end' | 'center' | 'stretch' | undefined;

  constructor(
    private elementRef: ElementRef,
    private renderer: Renderer2,
  ) {}

  ngOnInit(): void {
    this.applyStyles();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.hasRelevantChanges(changes)) {
      this.applyStyles();
    }
  }

  private hasRelevantChanges(changes: SimpleChanges): boolean {
    const relevantKeys = [
      'config',
      'responsive',
      'cssClass',
      'colSpan',
      'rowSpan',
      'colStart',
      'colEnd',
      'rowStart',
      'rowEnd',
      'area',
      'order',
      'justifySelf',
      'alignSelf',
    ];
    return relevantKeys.some((key) => changes[key]);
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
    if (this.colSpan !== undefined) finalConfig.colSpan = this.colSpan;
    if (this.rowSpan !== undefined) finalConfig.rowSpan = this.rowSpan;
    if (this.colStart !== undefined) finalConfig.colStart = this.colStart;
    if (this.colEnd !== undefined) finalConfig.colEnd = this.colEnd;
    if (this.rowStart !== undefined) finalConfig.rowStart = this.rowStart;
    if (this.rowEnd !== undefined) finalConfig.rowEnd = this.rowEnd;
    if (this.area !== undefined) finalConfig.area = this.area;
    if (this.order !== undefined) finalConfig.order = this.order;
    if (this.justifySelf !== undefined) finalConfig.justifySelf = this.justifySelf;
    if (this.alignSelf !== undefined) finalConfig.alignSelf = this.alignSelf;

    // Apply CSS custom properties and direct styles
    Object.entries(finalConfig).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        this.applyStyleProperty(element, key, value);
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

  private applyStyleProperty(element: HTMLElement, key: string, value: string | number): void {
    switch (key) {
      case 'colSpan':
        this.setDashStyle(element, 'grid-column', `span ${value}`);
        break;
      case 'rowSpan':
        this.setDashStyle(element, 'grid-row', `span ${value}`);
        break;
      case 'colStart':
        this.setDashStyle(element, 'grid-column-start', value);
        break;
      case 'colEnd':
        this.setDashStyle(element, 'grid-column-end', value);
        break;
      case 'rowStart':
        this.setDashStyle(element, 'grid-row-start', value);
        break;
      case 'rowEnd':
        this.setDashStyle(element, 'grid-row-end', value);
        break;
      case 'area':
        this.setDashStyle(element, 'grid-area', value);
        break;
      case 'order':
        this.setDashStyle(element, 'order', value);
        break;
      case 'justifySelf':
        this.setDashStyle(element, 'justify-self', value);
        break;
      case 'alignSelf':
        this.setDashStyle(element, 'align-self', value);
        break;
      default: {
        // For responsive properties, use CSS custom properties
        const cssProperty = this.getCssPropertyName(key);
        this.setDashStyle(element, cssProperty, value);
        break;
      }
    }
  }

  /**
   * Writes a kebab-cased or custom (`--*`) CSS property.
   *
   * `Renderer2.setStyle` only calls `CSSStyleDeclaration.setProperty` when the
   * `DashCase` flag is set. Without it Angular assigns `style[name] = value`,
   * which silently fails for custom properties and hyphenated property names.
   */
  private setDashStyle(element: HTMLElement, property: string, value: string | number): void {
    this.renderer.setStyle(element, property, value.toString(), RendererStyleFlags2.DashCase);
  }

  private getCssPropertyName(key: string, breakpoint?: string): string {
    const kebabKey = key.replace(/([A-Z])/g, '-$1').toLowerCase();
    const prefix = breakpoint
      ? `--rm-layout-item-${breakpoint}-${kebabKey}`
      : `--rm-layout-item-${kebabKey}`;
    return prefix;
  }

  private clearCustomProperties(): void {
    const element = this.elementRef.nativeElement;
    const computedStyle = getComputedStyle(element);

    // Remove existing custom properties
    Array.from(computedStyle).forEach((property) => {
      if (property.startsWith('--rm-layout-item-')) {
        this.renderer.removeStyle(element, property, RendererStyleFlags2.DashCase);
      }
    });

    // Clear grid-related styles
    const gridProperties = [
      'grid-column',
      'grid-row',
      'grid-column-start',
      'grid-column-end',
      'grid-row-start',
      'grid-row-end',
      'grid-area',
      'order',
      'justify-self',
      'align-self',
    ];

    gridProperties.forEach((property) => {
      this.renderer.removeStyle(element, property, RendererStyleFlags2.DashCase);
    });
  }
}
