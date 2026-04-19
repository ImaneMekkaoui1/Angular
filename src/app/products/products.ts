import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-products',
  standalone: true,
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {

  products: any;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.products = this.productService.getAllProducts();
  }

  handleDelete(product: any): void {
    if (confirm("Are you sure?")) {
      this.productService.deleteProduct(product);
      this.products = this.productService.getAllProducts();
    }
  }
}
