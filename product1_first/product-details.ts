import {Component,OnDestroy,OnInit,inject} from '@angular/core';

import {ActivatedRoute,RouterLink} from '@angular/router';
import { Subscription } from 'rxjs';
import { ProductService }
  from '../../services/product.service';

import { Product } from '../../models/product';
import { HighlightDirective }from '../../directives/highlight.directive';
@Component({
  selector: 'app-product-details',
  imports: [RouterLink,HighlightDirective],

  templateUrl: './product-details.html',

  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit, OnDestroy {

  private route =inject(ActivatedRoute);
  private productService =inject(ProductService);
  private subscriptions = new Subscription();
  product!: Product;
  loading = false;
  errorMessage = '';
  ngOnInit(): void {
    this.loadProduct();
  }
  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }
  loadProduct(): void {
    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );
    if (!id) {
      this.errorMessage ='Invalid product ID';
      return;
    }
    this.loading = true;
    const sub = this.productService
      .getProductById(id)
      .subscribe({
        next: (data) => {
          this.product = data;
          this.loading = false;
        },
        error: (error) => {
          console.log('Error loadingproduct:', error);
          this.errorMessage ='Product could not be loaded';
          this.loading = false;
        }
      });
    this.subscriptions.add(sub);
  }
}
