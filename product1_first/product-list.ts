import {Component,OnInit,inject} from '@angular/core';
import {Router,RouterLink} from '@angular/router';
import { ProductService }from '../../services/product.service';
import {Product }from '../../models/product';

@Component({
  selector: 'app-product-list',
  imports: [RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {
  private productService =inject(ProductService);
  private router =inject(Router);
  products: Product[] = [];
  loading = true;
  ngOnInit(): void {
    this.loadProducts();
  }
  loadProducts(): void {
    this.loading = true;
    console.log('Calling product API...');
    this.ProductService
      .getProducts()
      .subscribe({      
         next: (data: Product[]) => {
          console.log('API RESPONSE:', data);
          console.log('Number of products:', data.length );
          this.products = data;
          this.loading = false;
        },
        error: (error: any) => {console.error('API ERROR:',error);
          this.loading = false;
        }
      });
  }

  deleteProduct(id: number): void {
    this.productService.deleteProduct(id).subscribe({next: () => {alert('Product deleted successfully');
          this.loadProduct(); },
        error: (error: any) => {
          console.error('Error deleting product:', error);
        }
      });
  }
  viewProduct(id: number): void {
    this.router.navigate([
      '/products',
      id
    ]);

  }

}