import { Injectable, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Product } from '@products/models/product.model';
import { ProductService } from '@products/services/product.service';

@Injectable()
export class ProductStore {

  private readonly _products = toSignal(
    inject(ProductService).getProducts(),
    { initialValue: [] as Product[] }
  );

  private readonly _nameFilter = signal<string>('');
  private readonly _onlyAvailable = signal<boolean>(false);

  filterProducts(products: Product[], name: string, onlyAvailable: boolean): Product[] {
    return products.filter(product => {
      const matchesName = !name || product.name.toLowerCase().includes(name);
      const matchesAvailability = !onlyAvailable || product.available;
      return matchesName && matchesAvailability;
    });
  }

  readonly filteredProducts = computed(() => {
    const name = this._nameFilter();
    const onlyAvailable = this._onlyAvailable();
    return this.filterProducts(this._products(), name, onlyAvailable);
  });

  readonly resultCount = computed(() => this.filteredProducts().length);

  readonly nameFilter = this._nameFilter.asReadonly();
  readonly onlyAvailable = this._onlyAvailable.asReadonly();

  setNameFilter(value: string): void {
    this._nameFilter.set(value.toLowerCase().trim());
  }

  setOnlyAvailable(value: boolean): void {
    this._onlyAvailable.set(value);
  }
}
