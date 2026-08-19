import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl ='GET https://fakestoreapi.com/products';
  getProducts() {
    return this.http.get<Product[]>(this.apiUrl);
  }

  getProductById(id: number) {
    return this.http.get<Product>(
      `${this.apiUrl}/${id}`
    );
  }

  addProduct(product: Product) {
    return this.http.post<Product>(
      this.apiUrl,
     product
    );
  }
  updateProduct(
    id: number,
    product: Product
  ) {
    return this.http.put<Product>(
      `${this.apiUrl}/${id}`,
      product
    );
  }

  deleteProduct(id: number) {
    return this.http.delete(
      `${this.apiUrl}/${id}`
    );
  }
}