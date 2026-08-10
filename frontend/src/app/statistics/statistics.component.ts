import { Component } from '@angular/core';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-statistics',
  imports: [],
  templateUrl: './statistics.component.html',
  styles: [],
})
export class StatisticsComponent {
  constructor(readonly productService: ProductService) {}
}
