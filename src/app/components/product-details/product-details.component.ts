import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Products } from '../../entities/Products';
import { ProductApiService } from '../../services/product-api.service';
import { LoginserviceService } from '../../services/loginservice.service';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {
  product!: Products;


  constructor(private productservice: ProductApiService, private activatedRoute: ActivatedRoute, private loginservice: LoginserviceService) { }

  ngOnInit(): void {
    const id = this.activatedRoute.snapshot.paramMap.get('productId');
    if (id) {
      this.getproduct(Number(id));
    }
  }


  getproduct(id: number): void {
    this.productservice.getProductById(id).subscribe({
      next: (data) => {
        this.product = data;
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  isloggedin() {
    return this.loginservice.isAuthenticatedd();
  }
}
