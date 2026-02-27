import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:4000/api/v1';

  getProducts(): Observable<Product[]> {
    return this.http.get<{ data: Product[] }>(`${this.baseUrl}/products`).pipe(map((res) => res.data));
  }
}
