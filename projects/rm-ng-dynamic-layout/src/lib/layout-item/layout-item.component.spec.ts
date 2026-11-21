import { Component, Renderer2, RendererStyleFlags2, SimpleChange } from '@angular/core';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import type { LayoutItemConfig, ResponsiveConfig } from '../types/layout.types';
import { LayoutItemComponent } from './layout-item.component';

const DASH = RendererStyleFlags2.DashCase;

@Component({
  selector: 'rm-layout-item-host',
  imports: [LayoutItemComponent],
  template: `
    <rm-layout-item [colSpan]="colSpan" [area]="area">
      <span class="projected">Item content</span>
    </rm-layout-item>
  `,
})
class LayoutItemHostComponent {
  colSpan: number | undefined = 4;
  area: string | undefined = 'content';
}

const setInputs = (
  fixture: ComponentFixture<LayoutItemComponent>,
  inputs: Record<string, unknown>,
): void => {
  for (const [name, value] of Object.entries(inputs)) {
    fixture.componentRef.setInput(name, value);
  }
  fixture.detectChanges();
};

describe('LayoutItemComponent', () => {
  let fixture: ComponentFixture<LayoutItemComponent>;
  let component: LayoutItemComponent;
  let element: HTMLElement;
  let renderer: Renderer2;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [LayoutItemComponent] }).compileComponents();

    fixture = TestBed.createComponent(LayoutItemComponent);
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
      expect(component).toBeInstanceOf(LayoutItemComponent);
    });

    it('applies the base host class', () => {
      expect(element.classList.contains('rm-layout-item')).toBe(true);
    });

    it('toggles the responsive host class with the responsive input', () => {
      setInputs(fixture, { responsive: { sm: { colSpan: 2 } } });
      expect(element.classList.contains('rm-layout-item--responsive')).toBe(true);

      setInputs(fixture, { responsive: null });
      expect(element.classList.contains('rm-layout-item--responsive')).toBe(false);
    });
  });

  describe('base configuration', () => {
    it('applies config values that map to plain custom properties', () => {
      const config = {
        padding: '1rem',
        background: '#ffffff',
      } as unknown as LayoutItemConfig;

      setInputs(fixture, { config });

      expect(element.style.getPropertyValue('--rm-layout-item-padding')).toBe('1rem');
      expect(element.style.getPropertyValue('--rm-layout-item-background')).toBe('#ffffff');
    });

    it('writes styles with the dash-case renderer flag', () => {
      const setStyle = vi.spyOn(renderer, 'setStyle');

      setInputs(fixture, { colSpan: 2 });

      expect(setStyle).toHaveBeenCalledWith(element, 'grid-column', 'span 2', DASH);
    });

    it('skips undefined, null and empty configuration values', () => {
      const config = {
        colSpan: undefined,
        rowSpan: null,
        area: '',
        order: 0,
      } as unknown as LayoutItemConfig;

      const setStyle = vi.spyOn(renderer, 'setStyle');
      setInputs(fixture, { config });

      expect(setStyle).toHaveBeenCalledWith(element, 'order', '0', DASH);
      expect(setStyle).not.toHaveBeenCalledWith(element, 'grid-column', 'span undefined', DASH);
      expect(setStyle).not.toHaveBeenCalledWith(element, 'grid-row', 'span null', DASH);
      expect(setStyle).not.toHaveBeenCalledWith(element, 'grid-area', '', DASH);
    });
  });

  describe('direct inputs', () => {
    it('maps the column and row span inputs to grid shorthands', () => {
      const setStyle = vi.spyOn(renderer, 'setStyle');

      setInputs(fixture, { colSpan: 2, rowSpan: 3 });

      expect(setStyle).toHaveBeenCalledWith(element, 'grid-column', 'span 2', DASH);
      expect(setStyle).toHaveBeenCalledWith(element, 'grid-row', 'span 3', DASH);
    });

    it('maps the explicit start and end inputs', () => {
      const setStyle = vi.spyOn(renderer, 'setStyle');

      setInputs(fixture, { colStart: 1, colEnd: 4, rowStart: 2, rowEnd: 5 });

      expect(setStyle).toHaveBeenCalledWith(element, 'grid-column-start', '1', DASH);
      expect(setStyle).toHaveBeenCalledWith(element, 'grid-column-end', '4', DASH);
      expect(setStyle).toHaveBeenCalledWith(element, 'grid-row-start', '2', DASH);
      expect(setStyle).toHaveBeenCalledWith(element, 'grid-row-end', '5', DASH);
    });

    it('maps the area input to grid-area', () => {
      const setStyle = vi.spyOn(renderer, 'setStyle');

      setInputs(fixture, { area: 'hero' });

      expect(setStyle).toHaveBeenCalledWith(element, 'grid-area', 'hero', DASH);
    });

    it('maps the order input', () => {
      const setStyle = vi.spyOn(renderer, 'setStyle');

      setInputs(fixture, { order: 3 });

      expect(setStyle).toHaveBeenCalledWith(element, 'order', '3', DASH);
    });

    it('maps the alignment inputs', () => {
      const setStyle = vi.spyOn(renderer, 'setStyle');

      setInputs(fixture, { justifySelf: 'center', alignSelf: 'end' });

      expect(setStyle).toHaveBeenCalledWith(element, 'justify-self', 'center', DASH);
      expect(setStyle).toHaveBeenCalledWith(element, 'align-self', 'end', DASH);
    });

    it('lets direct inputs override the config', () => {
      const setStyle = vi.spyOn(renderer, 'setStyle');

      setInputs(fixture, { config: { colSpan: 1, area: 'a' }, colSpan: 6, area: 'b' });

      expect(setStyle).toHaveBeenCalledWith(element, 'grid-column', 'span 6', DASH);
      expect(setStyle).toHaveBeenCalledWith(element, 'grid-area', 'b', DASH);
      expect(setStyle).not.toHaveBeenCalledWith(element, 'grid-column', 'span 1', DASH);
    });

    it('ignores inputs left undefined', () => {
      const setStyle = vi.spyOn(renderer, 'setStyle');

      setInputs(fixture, {
        colSpan: undefined,
        rowSpan: undefined,
        area: undefined,
        order: undefined,
      });

      expect(setStyle).not.toHaveBeenCalled();
    });

    it('falls back to a custom property for unknown keys', () => {
      const setStyle = vi.spyOn(renderer, 'setStyle');

      setInputs(fixture, { config: { customThing: 'x' } as unknown as LayoutItemConfig });

      expect(setStyle).toHaveBeenCalledWith(element, '--rm-layout-item-custom-thing', 'x', DASH);
    });
  });

  describe('responsive configuration', () => {
    it('emits prefixed custom properties for each breakpoint', () => {
      const responsive: ResponsiveConfig<LayoutItemConfig> = {
        sm: { colSpan: 2 },
        xl: { area: 'sidebar', order: 1 },
      };

      setInputs(fixture, { responsive });

      expect(element.style.getPropertyValue('--rm-layout-item-sm-col-span')).toBe('2');
      expect(element.style.getPropertyValue('--rm-layout-item-xl-area')).toBe('sidebar');
      expect(element.style.getPropertyValue('--rm-layout-item-xl-order')).toBe('1');
    });

    it('ignores the default breakpoint, empty entries and blank values', () => {
      const responsive = {
        default: { colSpan: 1 },
        md: undefined,
        lg: { area: '' },
      } as unknown as ResponsiveConfig<LayoutItemConfig>;

      setInputs(fixture, { responsive });

      expect(element.style.getPropertyValue('--rm-layout-item-default-col-span')).toBe('');
      expect(element.style.getPropertyValue('--rm-layout-item-md-col-span')).toBe('');
      expect(element.style.getPropertyValue('--rm-layout-item-lg-area')).toBe('');
    });
  });

  describe('custom CSS class', () => {
    it('adds a custom class when provided', () => {
      setInputs(fixture, { cssClass: 'card-tile' });
      expect(element.classList.contains('card-tile')).toBe(true);
    });

    it('adds every class when several are separated by whitespace', () => {
      setInputs(fixture, { cssClass: 'grid-item responsive-item' });

      expect(element.classList.contains('grid-item')).toBe(true);
      expect(element.classList.contains('responsive-item')).toBe(true);

      setInputs(fixture, { cssClass: '  spaced-out  ' });

      expect(element.classList.contains('spaced-out')).toBe(true);
    });

    it('does not add a class when the input is empty', () => {
      const addClass = vi.spyOn(renderer, 'addClass');
      setInputs(fixture, { cssClass: '' });
      expect(addClass).not.toHaveBeenCalled();
    });
  });

  describe('change detection', () => {
    const trackedInputs: string[] = [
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

    it.each(trackedInputs)('re-applies styles when "%s" changes', (name) => {
      setInputs(fixture, { colSpan: 2 });
      const setStyle = vi.spyOn(renderer, 'setStyle');

      component.ngOnChanges({ [name]: new SimpleChange(undefined, 'value', false) });

      expect(setStyle).toHaveBeenCalledWith(element, 'grid-column', 'span 2', DASH);
    });

    it('ignores change objects without any relevant key', () => {
      setInputs(fixture, { colSpan: 2 });
      const setStyle = vi.spyOn(renderer, 'setStyle');

      component.ngOnChanges({ somethingElse: new SimpleChange(1, 2, false) });

      expect(setStyle).not.toHaveBeenCalled();
    });
  });

  describe('style cleanup', () => {
    it('removes previous custom properties reported by getComputedStyle', () => {
      const removeStyle = vi.spyOn(renderer, 'removeStyle');
      vi.spyOn(window, 'getComputedStyle').mockReturnValue({
        0: '--rm-layout-item-padding',
        1: '--rm-layout-item-background',
        2: 'color',
        length: 3,
      } as unknown as CSSStyleDeclaration);

      component.ngOnChanges({ colSpan: new SimpleChange(undefined, 1, false) });

      expect(removeStyle).toHaveBeenCalledWith(element, '--rm-layout-item-padding', DASH);
      expect(removeStyle).toHaveBeenCalledWith(element, '--rm-layout-item-background', DASH);
      expect(removeStyle).not.toHaveBeenCalledWith(element, 'color', DASH);
    });

    it('clears grid styles before re-applying them', () => {
      const removeStyle = vi.spyOn(renderer, 'removeStyle');

      setInputs(fixture, { colSpan: 2 });

      for (const property of [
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
      ]) {
        expect(removeStyle).toHaveBeenCalledWith(element, property, DASH);
      }
    });

    it('drops stale grid styles when inputs are removed', () => {
      setInputs(fixture, { order: 3 });
      expect(element.style.getPropertyValue('order')).toBe('3');

      setInputs(fixture, { order: undefined });

      expect(element.style.getPropertyValue('order')).toBe('');
    });
  });
});

describe('LayoutItemComponent inside a host template', () => {
  let hostFixture: ComponentFixture<LayoutItemHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LayoutItemHostComponent],
    }).compileComponents();
    hostFixture = TestBed.createComponent(LayoutItemHostComponent);
  });

  it('renders projected content', () => {
    hostFixture.detectChanges();

    const projected = hostFixture.nativeElement.querySelector('.projected') as HTMLElement;
    expect(projected).not.toBeNull();
    expect(projected.textContent).toContain('Item content');
  });

  it('applies input bindings to the rendered item', () => {
    hostFixture.detectChanges();

    const item = hostFixture.nativeElement.querySelector('rm-layout-item') as HTMLElement;

    expect(item).not.toBeNull();
    expect(item.classList.contains('rm-layout-item')).toBe(true);
    expect(item.style.getPropertyValue('grid-column')).toBe('span 4');
    expect(item.style.getPropertyValue('grid-area')).toBe('content');
  });
});
