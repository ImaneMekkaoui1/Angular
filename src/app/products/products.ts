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
    this.getAllProducts();

  }
  getAllProducts():void {
    this.productService.getAllProducts().subscribe({
      next: (resp: any) => {
        this.products = resp;
      },
      error: (err: any) => {
        console.log(err);
      }
    });

    }

  handleDelete(product: any): void {
    let v = confirm("Are you sure?");
     if(v==true){
      this.productService.deleteProduct(product).subscribe({
        next: (value: any) => {
          this.getAllProducts();
        },
        error: (err: any) => {
          console.log(err);
        }
      });

    }
  }
}
