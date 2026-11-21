import { Component, Renderer2, RendererStyleFlags2, SimpleChange } from '@angular/core';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import type { LayoutConfig, ResponsiveConfig } from '../types/layout.types';
import { LayoutComponent } from './layout.component';

const DASH = RendererStyleFlags2.DashCase;

@Component({
  selector: 'rm-layout-host',
  imports: [LayoutComponent],
  template: `
    <rm-layout [config]="config" [responsive]="responsive" [cssClass]="cssClass">
      <span class="projected">Projected content</span>
    </rm-layout>
  `,
})
class LayoutHostComponent {
  config: LayoutConfig = { columns: 2 };
  responsive: ResponsiveConfig<LayoutConfig> | null = null;
  cssClass = '';
}

/**
 * Mimics Angular's input binding + change detection cycle so that both
 * `ngOnChanges` and `ngOnInit` are exercised exactly like in a real app.
 */
const setInputs = (
  fixture: ComponentFixture<LayoutComponent>,
  inputs: Record<string, unknown>,
): void => {
  for (const [name, value] of Object.entries(inputs)) {
    fixture.componentRef.setInput(name, value);
  }
  fixture.detectChanges();
};

describe('LayoutComponent', () => {
  let fixture: ComponentFixture<LayoutComponent>;
  let component: LayoutComponent;
  let element: HTMLElement;
  let renderer: Renderer2;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [LayoutComponent] }).compileComponents();

    fixture = TestBed.createComponent(LayoutComponent);
    component = fixture.componentInstance;
    element = fixture.nativeElement as HTMLElement;
    renderer = fixture.debugElement.injector.get(Renderer2);
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('creation', () => {
    it('creates the component', () => {
      expect(component).toBeTruthy();
      expect(component).toBeInstanceOf(LayoutComponent);
    });

    it('applies the base host class', () => {
      expect(element.classList.contains('rm-layout')).toBe(true);
    });

    it('toggles the responsive host class with the responsive input', () => {
      setInputs(fixture, { responsive: { sm: { columns: 2 } } });
      expect(element.classList.contains('rm-layout--responsive')).toBe(true);

      setInputs(fixture, { responsive: null });
      expect(element.classList.contains('rm-layout--responsive')).toBe(false);
    });
  });

  describe('base configuration', () => {
    it('maps config keys to kebab-cased CSS custom properties', () => {
      const config: LayoutConfig = {
        columns: 3,
        rows: 2,
        gap: '1rem',
        templateColumns: '1fr 2fr',
        templateRows: '100px auto',
        templateAreas: '"a b" "c d"',
        autoColumns: 'minmax(0, 1fr)',
        autoRows: 'auto',
        autoFlow: 'row dense',
        columnGap: '8px',
        rowGap: '4px',
      };

      setInputs(fixture, { config });

      expect(element.style.getPropertyValue('--rm-layout-columns')).toBe('3');
      expect(element.style.getPropertyValue('--rm-layout-rows')).toBe('2');
      expect(element.style.getPropertyValue('--rm-layout-gap')).toBe('1rem');
      expect(element.style.getPropertyValue('--rm-layout-template-columns')).toBe('1fr 2fr');
      expect(element.style.getPropertyValue('--rm-layout-template-rows')).toBe('100px auto');
      expect(element.style.getPropertyValue('--rm-layout-template-areas')).toBe('"a b" "c d"');
      expect(element.style.getPropertyValue('--rm-layout-auto-columns')).toBe('minmax(0, 1fr)');
      expect(element.style.getPropertyValue('--rm-layout-auto-rows')).toBe('auto');
      expect(element.style.getPropertyValue('--rm-layout-auto-flow')).toBe('row dense');
      expect(element.style.getPropertyValue('--rm-layout-column-gap')).toBe('8px');
      expect(element.style.getPropertyValue('--rm-layout-row-gap')).toBe('4px');
    });

    it('writes custom properties with the dash-case renderer flag', () => {
      const setStyle = vi.spyOn(renderer, 'setStyle');

      setInputs(fixture, { config: { gap: '1rem' } });

      expect(setStyle).toHaveBeenCalledWith(element, '--rm-layout-gap', '1rem', DASH);
    });

    it('skips undefined, null and empty configuration values', () => {
      const config = {
        gap: '',
        columns: undefined,
        rows: null,
        templateAreas: '"header" "content"',
      } as unknown as LayoutConfig;

      setInputs(fixture, { config });

      expect(element.style.getPropertyValue('--rm-layout-gap')).toBe('');
      expect(element.style.getPropertyValue('--rm-layout-columns')).toBe('');
      expect(element.style.getPropertyValue('--rm-layout-rows')).toBe('');
      expect(element.style.getPropertyValue('--rm-layout-template-areas')).toBe(
        '"header" "content"',
      );
    });
  });

  describe('direct inputs', () => {
    it('lets the gap input override the config gap', () => {
      setInputs(fixture, { config: { gap: '1rem' }, gap: '2rem' });
      expect(element.style.getPropertyValue('--rm-layout-gap')).toBe('2rem');
    });

    it('keeps the config gap when the gap input is empty', () => {
      setInputs(fixture, { config: { gap: '1rem' }, gap: '' });
      expect(element.style.getPropertyValue('--rm-layout-gap')).toBe('1rem');
    });

    it('maps numeric columns and rows to explicit grid values', () => {
      setInputs(fixture, { columns: 4, rows: 6 });
      expect(element.style.getPropertyValue('--rm-layout-columns')).toBe('4');
      expect(element.style.getPropertyValue('--rm-layout-rows')).toBe('6');
    });

    it('maps string columns and rows to CSS templates', () => {
      setInputs(fixture, { columns: 'repeat(3, 1fr)', rows: '80px auto' });

      expect(element.style.getPropertyValue('--rm-layout-template-columns')).toBe('repeat(3, 1fr)');
      expect(element.style.getPropertyValue('--rm-layout-template-rows')).toBe('80px auto');
      expect(element.style.getPropertyValue('--rm-layout-columns')).toBe('');
      expect(element.style.getPropertyValue('--rm-layout-rows')).toBe('');
    });

    it('leaves a config template untouched when numeric columns are provided', () => {
      setInputs(fixture, { config: { templateColumns: '200px 1fr' }, columns: 2 });

      expect(element.style.getPropertyValue('--rm-layout-columns')).toBe('2');
      expect(element.style.getPropertyValue('--rm-layout-template-columns')).toBe('200px 1fr');
    });
  });

  describe('responsive configuration', () => {
    it('emits prefixed custom properties for each breakpoint', () => {
      const responsive: ResponsiveConfig<LayoutConfig> = {
        sm: { columns: 2, gap: '0.5rem' },
        lg: { columns: 6 },
      };

      setInputs(fixture, { responsive });

      expect(element.style.getPropertyValue('--rm-layout-sm-columns')).toBe('2');
      expect(element.style.getPropertyValue('--rm-layout-sm-gap')).toBe('0.5rem');
      expect(element.style.getPropertyValue('--rm-layout-lg-columns')).toBe('6');
    });

    it('ignores the default breakpoint, empty entries and blank values', () => {
      const responsive = {
        default: { columns: 1 },
        md: undefined,
        xl: { gap: '' },
      } as unknown as ResponsiveConfig<LayoutConfig>;

      setInputs(fixture, { responsive });

      expect(element.style.getPropertyValue('--rm-layout-default-columns')).toBe('');
      expect(element.style.getPropertyValue('--rm-layout-md-columns')).toBe('');
      expect(element.style.getPropertyValue('--rm-layout-xl-gap')).toBe('');
    });
  });

  describe('custom CSS class', () => {
    it('adds a custom class when provided', () => {
      setInputs(fixture, { cssClass: 'dashboard-grid' });
      expect(element.classList.contains('dashboard-grid')).toBe(true);
    });

    it('adds every class when several are separated by whitespace', () => {
      const setInputsWithClass = (cssClass: string): void => setInputs(fixture, { cssClass });

      setInputsWithClass('features-grid rm-layout-cols-1 rm-layout-md-2');

      expect(element.classList.contains('features-grid')).toBe(true);
      expect(element.classList.contains('rm-layout-cols-1')).toBe(true);
      expect(element.classList.contains('rm-layout-md-2')).toBe(true);

      setInputsWithClass('   another-grid\twith-tab\nand-newline   ');

      expect(element.classList.contains('another-grid')).toBe(true);
      expect(element.classList.contains('with-tab')).toBe(true);
      expect(element.classList.contains('and-newline')).toBe(true);
    });

    it('does not add a class when the input is empty', () => {
      const addClass = vi.spyOn(renderer, 'addClass');
      setInputs(fixture, { cssClass: '' });
      expect(addClass).not.toHaveBeenCalled();
    });
  });

  describe('change detection', () => {
    const trackedInputs = ['config', 'responsive', 'gap', 'columns', 'rows', 'cssClass'];

    it('re-applies styles when a relevant input changes', () => {
      setInputs(fixture, { config: { columns: 3 } });
      const setStyle = vi.spyOn(renderer, 'setStyle');

      component.ngOnChanges({ config: new SimpleChange({}, { columns: 3 }, false) });

      expect(setStyle).toHaveBeenCalledWith(element, '--rm-layout-columns', '3', DASH);
    });

    it.each(trackedInputs)('re-applies styles when "%s" changes', (name) => {
      setInputs(fixture, { config: { columns: 3 } });
      const setStyle = vi.spyOn(renderer, 'setStyle');

      component.ngOnChanges({ [name]: new SimpleChange(undefined, 'value', false) });

      expect(setStyle).toHaveBeenCalled();
    });

    it('ignores change objects without any relevant key', () => {
      setInputs(fixture, { config: { columns: 3 } });
      const setStyle = vi.spyOn(renderer, 'setStyle');

      component.ngOnChanges({ somethingElse: new SimpleChange(1, 2, false) });

      expect(setStyle).not.toHaveBeenCalled();
    });
  });

  describe('style cleanup', () => {
    it('removes previous custom properties reported by getComputedStyle', () => {
      const removeStyle = vi.spyOn(renderer, 'removeStyle');
      vi.spyOn(window, 'getComputedStyle').mockReturnValue({
        0: '--rm-layout-gap',
        1: '--rm-layout-columns',
        2: 'color',
        length: 3,
      } as unknown as CSSStyleDeclaration);

      component.ngOnChanges({ config: new SimpleChange({}, { columns: 1 }, false) });

      expect(removeStyle).toHaveBeenCalledWith(element, '--rm-layout-gap', DASH);
      expect(removeStyle).toHaveBeenCalledWith(element, '--rm-layout-columns', DASH);
      expect(removeStyle).not.toHaveBeenCalledWith(element, 'color', DASH);
    });

    it('clears stale custom properties when the config shrinks', () => {
      setInputs(fixture, { config: { gap: '1rem', columns: 3 } });
      expect(element.style.getPropertyValue('--rm-layout-gap')).toBe('1rem');

      setInputs(fixture, { config: { columns: 2 } });

      expect(element.style.getPropertyValue('--rm-layout-gap')).toBe('');
      expect(element.style.getPropertyValue('--rm-layout-columns')).toBe('2');
    });
  });
});

describe('LayoutComponent inside a host template', () => {
  let hostFixture: ComponentFixture<LayoutHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [LayoutHostComponent] }).compileComponents();
    hostFixture = TestBed.createComponent(LayoutHostComponent);
  });

  it('renders projected content', () => {
    hostFixture.detectChanges();

    const projected = hostFixture.nativeElement.querySelector('.projected') as HTMLElement;
    expect(projected).not.toBeNull();
    expect(projected.textContent).toContain('Projected content');
  });

  it('applies input bindings to the rendered layout', () => {
    hostFixture.componentInstance.config = { columns: 7 };
    hostFixture.componentInstance.responsive = { md: { columns: 5 } };
    hostFixture.componentInstance.cssClass = 'from-host';
    hostFixture.detectChanges();

    const layout = hostFixture.nativeElement.querySelector('rm-layout') as HTMLElement;

    expect(layout.style.getPropertyValue('--rm-layout-columns')).toBe('7');
    expect(layout.style.getPropertyValue('--rm-layout-md-columns')).toBe('5');
    expect(layout.classList.contains('rm-layout--responsive')).toBe(true);
    expect(layout.classList.contains('from-host')).toBe(true);
  });
});
