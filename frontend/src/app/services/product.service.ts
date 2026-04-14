import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product, ProductFilter, CreateProductRequest } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly API_URL = '/api/products';

  constructor(private http: HttpClient) {}

  getAllProducts(filter?: ProductFilter): Observable<Product[]> {
    let params = new HttpParams();

    if (filter?.brand) {
      params = params.set('brand', filter.brand);
    }
    if (filter?.size) {
      params = params.set('size', filter.size);
    }

    return this.http.get<Product[]>(this.API_URL, { params });
  }

  getProductById(id: string): Observable<Product> {
    return this.http.get<Product>(`${this.API_URL}/${id}`);
  }

  createProduct(product: CreateProductRequest): Observable<Product> {
    return this.http.post<Product>(this.API_URL, product);
  }

  updateProduct(id: string, product: CreateProductRequest): Observable<Product> {
    return this.http.put<Product>(`${this.API_URL}/${id}`, product);
  }

  deleteProduct(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }

  getAvailableBrands(products: Product[]): string[] {
    const brands = new Set(products.map(p => p.brand));
    return Array.from(brands).sort();
  }

  getAvailableSizes(products: Product[]): string[] {
    const sizes = new Set<string>();
    products.forEach(p => {
      p.sizesCsv.split(',').forEach(size => sizes.add(size.trim()));
    });
    return Array.from(sizes).sort((a, b) => Number(a) - Number(b));
  }
}
