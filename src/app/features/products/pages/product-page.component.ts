import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ProductStore } from '@products/state/product.store';
import { ProductFiltersComponent } from '@products/components/product-filters/product-filters';
import { ProductListComponent } from '@products/components/product-list/product-list';
import { ProductCounterComponent } from '@products/components/product-counter/product-counter';

@Component({
  selector: 'app-product-page',
  standalone: true,
  imports: [ProductFiltersComponent, ProductListComponent, ProductCounterComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-page.component.html',
})
export class ProductPageComponent {
  protected readonly store = inject(ProductStore);
}
