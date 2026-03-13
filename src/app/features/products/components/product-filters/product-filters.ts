import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-product-filters',
  standalone: true,
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-filters.html'
})
export class ProductFiltersComponent {
  nameChange = output<string>();
  availableChange = output<boolean>();

  protected form = new FormGroup({
    name: new FormControl('', { nonNullable: true }),
    onlyAvailable: new FormControl(false, { nonNullable: true })
  });

  constructor() {
    this.form.controls.name.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      takeUntilDestroyed()
    ).subscribe(value => this.nameChange.emit(value));

    this.form.controls.onlyAvailable.valueChanges.pipe(
      takeUntilDestroyed()
    ).subscribe(value => this.availableChange.emit(value));
  }
}
