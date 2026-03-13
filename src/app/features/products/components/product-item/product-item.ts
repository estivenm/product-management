import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Product } from '@products/models/product.model';

@Component({
  selector: '[app-product-item]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-item.html',
})
export class ProductItemComponent {
  product = input.required<Product>();
}
