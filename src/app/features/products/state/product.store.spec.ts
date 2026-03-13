import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { describe, it, expect, beforeEach } from 'vitest';
import { ProductStore } from './product.store';
import { ProductService } from '@products/services/product.service';
import { PRODUCTS_MOCK } from '@products/mocks/products-mock';

describe('ProductStore', () => {
  let store: ProductStore;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ProductStore,
        {
          provide: ProductService,
          useValue: { getProducts: () => of(PRODUCTS_MOCK) },
        },
      ],
    });
    store = TestBed.inject(ProductStore);
  });

  describe('filterProducts', () => {
    it('returns all products when no filters are applied', () => {
      const result = store.filterProducts(PRODUCTS_MOCK, '', false);
      expect(result).toHaveLength(5);
    });

    it('filters by name (case insensitive)', () => {
      const result = store.filterProducts(PRODUCTS_MOCK, 'laptop', false);
      expect(result).toHaveLength(2);
      expect(result[0].name).toBe('Laptop Pro 15');
    });

    it('filters by partial name match', () => {
      const result = store.filterProducts(PRODUCTS_MOCK, 'iphone', false);
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('iPhone 16');
    });

    it('filters only available products', () => {
      const result = store.filterProducts(PRODUCTS_MOCK, '', true);
      expect(result).toHaveLength(4);
      expect(result.every(p => p.available)).toBe(true);
    });

    it('returns empty array when no products match the name filter', () => {
      const result = store.filterProducts(PRODUCTS_MOCK, 'keyboard', false);
      expect(result).toHaveLength(0);
    });

    it('returns empty array when the only match is unavailable and onlyAvailable is true', () => {
      const result = store.filterProducts(PRODUCTS_MOCK, 'mouse', true);
      expect(result).toHaveLength(0);
    });
  });

  describe('resultCount', () => {
    it('reflects the number of filtered products', () => {
      TestBed.runInInjectionContext(() => {
        expect(store.resultCount()).toBe(5);
      });
    });
  });
});
