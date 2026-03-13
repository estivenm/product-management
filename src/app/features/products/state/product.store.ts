import { Injectable, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Product } from '@products/models/product.model';
import { ProductService } from '@products/services/product.service';

@Injectable({ providedIn: 'root' })
export class ProductStore {

  private readonly _products = toSignal(
    inject(ProductService).getProducts(),
    { initialValue: [] as Product[] }
  );

  private readonly _nameFilter    = signal<string>('');
  private readonly _onlyAvailable = signal<boolean>(false);

  readonly filteredProducts = computed(() => {
    const name          = this._nameFilter();
    const onlyAvailable = this._onlyAvailable();

    return this._products().filter(product => {
      const matchesName         = name === '' || product.name.toLowerCase().includes(name);
      const matchesAvailability = onlyAvailable ? product.available : true;
      return matchesName && matchesAvailability;
    });
  });

  readonly resultCount = computed(() => this.filteredProducts().length);

  readonly nameFilter    = this._nameFilter.asReadonly();
  readonly onlyAvailable = this._onlyAvailable.asReadonly();

  setNameFilter(value: string): void {
    this._nameFilter.set(value.toLowerCase().trim());
  }

  setOnlyAvailable(value: boolean): void {
    this._onlyAvailable.set(value);
  }
}
