import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-product-counter',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-counter.html',
})
export class ProductCounterComponent {
  count = input.required<number>();

  protected readonly suffix = computed(() =>
    this.count() === 1 ? 'producto encontrado' : 'productos encontrados'
  );
}
