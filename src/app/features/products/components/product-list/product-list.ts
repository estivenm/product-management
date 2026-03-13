import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Product } from '@products/models/product.model';
import { ProductItemComponent } from '@products/components/product-item/product-item';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductItemComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-list.html'
})
export class ProductListComponent {
  products = input.required<Product[]>();
}
