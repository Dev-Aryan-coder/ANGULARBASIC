import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Products } from '../entities/Products';
import { product } from './product.service';

@Injectable({
  providedIn: 'root'
})
export class ProductApiService {

  private apiUrl = 'https://fakestoreapi.com/products';

  constructor(private http: HttpClient) { }

  getProducts(): Observable<Products[]> {
    return this.http.get<Products[]>(this.apiUrl);
  }

  getProductById(id: number): Observable<Products> {
    return this.http.get<Products>(`${this.apiUrl}/${id}`);
  }
  deleteproduct(id: number): Observable<Products> {
    return this.http.delete<Products>(`${this.apiUrl}/${id}`);
  }

  updateProduct(id: number, product: Products): Observable<Products> {
    return this.http.put<Products>(`${this.apiUrl}/${id}`, product);
  }
  addproduct(product: Products): Observable<Products> {
    return this.http.post<Products>(this.apiUrl, product);
  }
}
