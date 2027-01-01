// Ruta: src/app/services/product.service.ts

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth';
import { PaginatedProducts, Product } from '../interfaces/product.interfaces';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://127.0.0.1:5000';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

  private getAuthHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  getProducts(page: number, perPage: number, filters: any = {}): Observable<PaginatedProducts> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('per_page', perPage.toString());

    for (const key in filters) {
      if (filters[key]) {
        params = params.append(key, filters[key]);
      }
    }

    return this.http.get<PaginatedProducts>(`${this.apiUrl}/productos`, {
      headers: this.getAuthHeaders(),
      params: params
    });
  }

  // Ranking de productos (público, no necesita token)
  getTop(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/productos/top`);
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/producto/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  createProduct(productData: Partial<Product>): Observable<Product> {
    return this.http.post<Product>(`${this.apiUrl}/productos`, productData, {
      headers: this.getAuthHeaders()
    });
  }

  updateProduct(id: number, productData: Partial<Product>): Observable<any> {
    return this.http.put(`${this.apiUrl}/producto/${id}`, productData, {
      headers: this.getAuthHeaders()
    });
  }

  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/producto/${id}`, {
      headers: this.getAuthHeaders()
    });
  }
}