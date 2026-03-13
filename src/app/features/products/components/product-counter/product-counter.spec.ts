import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach } from 'vitest';
import { ProductCounterComponent } from './product-counter';

describe('ProductCounterComponent', () => {
  let fixture: ComponentFixture<ProductCounterComponent>;
  let component: ProductCounterComponent;

  function createComponent(count: number): void {
    fixture = TestBed.createComponent(ProductCounterComponent);
    fixture.componentRef.setInput('count', count);
    fixture.detectChanges();
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ProductCounterComponent],
    });
  });

  it('displays the count value', () => {
    createComponent(5);
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('[data-testid="result-count"]')?.textContent).toContain('5');
  });

  it('uses singular suffix when count is 1', () => {
    createComponent(1);
    component = fixture.componentInstance;
    expect((component as any).suffix()).toBe('producto encontrado');
  });

  it('uses plural suffix when count is 0', () => {
    createComponent(0);
    component = fixture.componentInstance;
    expect((component as any).suffix()).toBe('productos encontrados');
  });

  it('uses plural suffix when count is greater than 1', () => {
    createComponent(12);
    component = fixture.componentInstance;
    expect((component as any).suffix()).toBe('productos encontrados');
  });

  it('renders the full text for 1 product', () => {
    createComponent(1);
    const element: HTMLElement = fixture.nativeElement;
    const text = element.querySelector('[data-testid="result-count"]')?.textContent?.trim();
    expect(text).toBe('1 producto encontrado');
  });

  it('renders the full text for multiple products', () => {
    createComponent(3);
    const element: HTMLElement = fixture.nativeElement;
    const text = element.querySelector('[data-testid="result-count"]')?.textContent?.trim();
    expect(text).toBe('3 productos encontrados');
  });
});
