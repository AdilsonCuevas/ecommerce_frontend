import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import { Product, ProductListResponse, CreateProductData, UpdateProductData } from '../../../core/models';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly api = inject(ApiService);

  getProducts(page = 1, limit = 10, category?: string): Observable<ProductListResponse> {
    const params: Record<string, string | number> = { page, limit };
    if (category) params['category'] = category;
    return this.api.get<ProductListResponse>('/products', params);
  }

  getProduct(id: string): Observable<Product> {
    return this.api.get<Product>(`/products/${id}`);
  }

  createProduct(data: CreateProductData): Observable<Product> {
    return this.api.post<Product>('/products', data);
  }

  updateProduct(id: string, data: UpdateProductData): Observable<Product> {
    return this.api.put<Product>(`/products/${id}`, data);
  }

  deleteProduct(id: string): Observable<void> {
    return this.api.delete<void>(`/products/${id}`);
  }
}