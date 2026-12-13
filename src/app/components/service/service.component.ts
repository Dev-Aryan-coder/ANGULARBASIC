import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService, product } from '../../services/product.service';
import { CategoryService, Category } from '../../services/category.service';
import { LoggerService } from '../../services/logger.service';

@Component({
  selector: 'app-service',
  imports: [CommonModule],
  templateUrl: './service.component.html',
  styleUrl: './service.component.css',
  providers: [LoggerService]
})
export class ServiceComponent implements OnInit {

  categoryService = inject(CategoryService);
  products: product[] = [];
  categories: Category[] = [];
  constructor(private productService: ProductService,
    private loggerService: LoggerService
  ) { }

  ngOnInit(): void {
    this.getProducts();
    this.categories = this.categoryService.getCategories();
  }

  getProducts(): void {
    this.products = this.productService.getAllProducts();
  }

  filterByCategory(category: string): void {
    if (category === 'all') {
      this.products = this.productService.getAllProducts();
    } else {
      this.products = this.productService.getProductBasedOnCategory(category);
    }
  }
  getCategories() {
    this.categories = this.categoryService.category;
    this.loggerService.printWarning("hacimichi leaked!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!")
  }





}
