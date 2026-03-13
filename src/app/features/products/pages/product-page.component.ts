import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ProductStore } from '@products/state/product.store';
import { ProductFiltersComponent } from '@products/components/product-filters/product-filters';
import { ProductListComponent } from '@products/components/product-list/product-list';
import { ProductCounterComponent } from '@products/components/product-counter/product-counter';

@Component({
  selector: 'app-product-page',
  standalone: true,
  imports: [ProductFiltersComponent, ProductListComponent, ProductCounterComponent],
  providers: [ProductStore],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-page.component.html',
})
export class ProductPageComponent {
  private readonly store = inject(ProductStore);

  readonly filteredProducts = this.store.filteredProducts;
  readonly resultCount = this.store.resultCount;

  onNameChange(name: string): void {
    this.store.setNameFilter(name);
  }

  onAvailableChange(available: boolean): void {
    this.store.setOnlyAvailable(available);
  }
}
