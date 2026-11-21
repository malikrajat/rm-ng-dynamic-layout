import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the hero title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Angular Dynamic Layout');
  });

  it('should toggle the theme from the DOM', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector('.theme-btn') as HTMLButtonElement;
    const showcase = compiled.querySelector('#showcase') as HTMLElement;

    expect(showcase.classList.contains('theme-light')).toBe(true);

    button.click();
    fixture.detectChanges();

    expect(showcase.classList.contains('theme-dark')).toBe(true);
    expect(showcase.classList.contains('theme-light')).toBe(false);
  });
});
