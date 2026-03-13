import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

import { environment } from '@environments/environment';
import { Product } from '@products/models/product.model';
import { productMapper } from '@products/models/product.mapper';
import { validateProductsResponse } from '@products/models/product.validator';
import { PRODUCTS_MOCK_DTO } from '@products/mocks/products-mock';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http    = inject(HttpClient);
  private readonly apiUrl  = `${environment.apiUrl}/products`;

  getProducts(): Observable<Product[]> {

    // return this.http.get<unknown>(this.apiUrl).pipe(
    //   map(response  => validateProductsResponse(response)),
    //   map(validated => productMapper.fromDtoList(validated.data)),
    //   catchError(this.handleError),
    // );

    return of(PRODUCTS_MOCK_DTO).pipe(
      map(response  => validateProductsResponse(response)),
      map(validated => productMapper.fromDtoList(validated.data)),
      catchError(this.handleError),
    );
  }

  private handleError(error: unknown): Observable<Product[]> {
    console.error('[ProductService]', error);
    return of([]);
  }
}
