import {Component,OnDestroy,OnInit,inject} from '@angular/core';
import {FormControl,FormGroup,ReactiveFormsModule,Validators} from '@angular/forms';
import {ActivatedRoute,Router,RouterLink} from '@angular/router';
import { Subscription } from 'rxjs';
import { ProductService }from '../../services/product.service';
import { Product }from '../../models/Product';
@Component({selector: 'app-product-form',
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css'
})
export class ProductForm implements OnInit, OnDestroy {
  private productService =inject(ProductService);
  private router =inject(Router);
  private route =inject(ActivatedRoute);
  private subscriptions = new Subscription();
  productForm = new FormGroup({
    userName: new FormControl(
      '',
      [ 
        Validators.required,
        Validators.minLength(3)
      ]
    ),
    password: new FormControl(
      '',
      [
        Validators.required,
        Validators.minLength(6)
      ]
    )
  });
  isEditMode = false;
  productId: number | null = null;
  submitting = false;
  loadError = '';
  ngOnInit(): void {
    const idParam =
      this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.productId = Number(idParam);

      this.loadProductForEdit(this.productId);
    }
  }
  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();

  }
  loadProductForEdit(id: number): void {

    const sub = this.productService
      .getProductById(id)
      .subscribe({

        next: (product: Product) => {

          this.productForm.patchValue({
            userName:product.userName,
            password: product.password
          });

        },

        error: (error: any) => {

          console.error(
            'Error loadingproduct for edit:',
            error
          );

          this.loadError =
            'Could not load product details.';

        }

      });

    this.subscriptions.add(sub);

  }

  submit(): void {
    if (this.productForm.invalid) {

      this.productForm.markAllAsTouched();

      return;

    }

    this.submitting = true;

    const product: Product = {

      id: this.productId ?? 0,

      userName:
        this.productForm.value.userName ?? '',

      password:
        this.productForm.value.password ?? ''

    };

    if (this.isEditMode && this.productId) {
      const sub = this.productService
        .updateProduct(this.productId, product)
        .subscribe({

          next: (response) => {
            console.log('product updated:',response
            );
            alert(
              'Product updated successfully'
            );

            this.submitting = false;

            this.router.navigate([
              '/products'
            ]);

          },

          error: (error) => {

            console.log(
              'Error updating product:',
              error
            );

            this.submitting = false;

          }

        });

      this.subscriptions.add(sub);

    } else {

      const sub = this.productService
        .addProduct(product)
        .subscribe({

          next: (response) => {

            console.log(
              'product added:',
              response
            );

            alert(
              'Product added successfully'
            );

            this.submitting = false;

            this.router.navigate([
              '/products'
            ]);

          },

          error: (error) => {

            console.log(
              'Error adding product:',
              error
            );

            this.submitting = false;

          }

        });

      this.subscriptions.add(sub);

    }

  }

}
