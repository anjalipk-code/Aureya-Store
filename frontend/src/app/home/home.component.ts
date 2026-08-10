import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { ProductFormComponent } from '../product-form/product-form.component';
import { ProductListComponent } from '../product-list/product-list.component';
import { StatisticsComponent } from '../statistics/statistics.component';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-home',
  imports: [HeaderComponent, ProductFormComponent, StatisticsComponent, ProductListComponent],
  templateUrl: './home.component.html',
  styles: [],
})
export class HomeComponent implements OnInit {
  constructor(private readonly productService: ProductService) {}

  ngOnInit(): void {
    this.productService.loadProducts();
  }
}
