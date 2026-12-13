import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProductApiService } from '../../services/product-api.service';
import { Products } from '../../entities/Products';

@Component({
  selector: 'app-product-api',
  imports: [CommonModule],
  templateUrl: './product-api.component.html',
  styleUrl: './product-api.component.css'
})
export class ProductApiComponent implements OnInit {

  products: Products[] = [];
  selectedProduct?: Products;

  constructor(private productApiService: ProductApiService, private activatedRoute: ActivatedRoute) { }

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe((params) => {
      console.log(params);
      this.getproduct(params['category']);
    });
  }

  getproduct(f?: string): void {
    this.productApiService.getProducts().subscribe({
      next: (data) => {
        if (f) {
          this.products = data.filter((p) => p.category === f);
        } else {
          this.products = data;
        }
      },
      error: (err) => {
        console.log(err);
      }
    });
  }
  getproductbyid(id: number): void {
    this.productApiService.getProductById(id).subscribe({
      next: (data) => {
        this.selectedProduct = data;
        console.log(data);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

}
