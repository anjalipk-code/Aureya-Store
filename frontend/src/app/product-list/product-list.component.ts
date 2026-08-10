import { Component } from '@angular/core';
import { Product } from '../models/product';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product-list',
  imports: [],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent {
  constructor(readonly productService: ProductService) {}

  edit(product: Product): void {
    this.productService.startEdit(product);
  }

  remove(product: Product): void {
    if (product.id) {
      this.productService.deleteProduct(product.id);
    }
  }

  updateStatus(product: Product, event: Event): void {
    product.status = (event.target as HTMLSelectElement).value;

    if (product.status !== 'sold') {
      product.payment = '';
    }

    this.productService.updateProduct(product);
  }

  updatePayment(product: Product, event: Event): void {
    product.payment = (event.target as HTMLSelectElement).value;
    this.productService.updateProduct(product);
  }
}
