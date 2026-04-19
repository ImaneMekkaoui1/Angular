import { Component, OnInit } from '@angular/core';
import { NgForOf, NgIf } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {

  products: any;

  constructor() {}

  ngOnInit(): void {
    this.products = [
      { id: 1, name: "Computer", price: 2300, selected: true },
      { id: 2, name: "Printer", price: 1200, selected: false },
      { id: 3, name: "Smartphone", price: 1100, selected: false }
    ];
  }

  handleDelete(product: any): void {
    let v = confirm("Are you sure?");
    if (v == true){
          this.products = this.products.filter((p: any) => p.id !== product.id);

      }
  }
}
