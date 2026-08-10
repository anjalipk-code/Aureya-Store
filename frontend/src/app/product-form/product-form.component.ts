import { Component, effect, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Product } from '../models/product';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css',
})
export class ProductFormComponent {
  get editingProductId() {
    return this.productService.editingProductId;
  }

  get isPaymentDisabled(): boolean {
    return this.productForm.get('status')?.value !== 'sold';
  }

  readonly productForm = new FormGroup({
    name: new FormControl('', Validators.required),
    category: new FormControl('', Validators.required),
    price: new FormControl<number | null>(null, [Validators.required, Validators.min(0)]),
    status: new FormControl('not sold'),
    payment: new FormControl(''),
    image: new FormControl(''),
  });

  readonly imagePreview = signal<string>('');

  readonly imageFileName = signal<string>('');

  constructor(private readonly productService: ProductService) {
    effect(() => {
      const id = this.editingProductId();
      const product = id ? this.productService.products().find((item) => item.id === id) : null;

      if (product) {
        this.productForm.patchValue({
          name: product.name,
          category: product.category,
          price: product.price,
          status: product.status || 'not sold',
          payment: product.payment || '',
          image: product.image || '',
        });
        this.imagePreview.set(product.image || '');
        this.imageFileName.set(product.image ? 'Image selected' : '');
      } else {
        this.productForm.reset();
        this.imagePreview.set('');
        this.imageFileName.set('');
      }

      this.syncPaymentDisabled();
    });

    this.productForm.get('status')?.valueChanges.subscribe(() => {
      this.syncPaymentDisabled();
    });
  }

  onImageSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];

    if (!file) {
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert('Please choose an image smaller than 2MB.');
      (event.target as HTMLInputElement).value = '';
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const dataUrl = reader.result as string;
      this.imagePreview.set(dataUrl);
      this.imageFileName.set(file.name);
      this.productForm.get('image')?.setValue(dataUrl);
    };

    reader.readAsDataURL(file);
  }

  removeImage(): void {
    this.imagePreview.set('');
    this.imageFileName.set('');
    this.productForm.get('image')?.setValue('');
  }

  private syncPaymentDisabled(): void {
    const payment = this.productForm.get('payment');

    if (!payment) {
      return;
    }

    if (this.isPaymentDisabled) {
      if (payment.enabled) {
        payment.setValue('');
        payment.disable({ emitEvent: false });
      }
    } else if (payment.disabled) {
      payment.enable({ emitEvent: false });
    }
  }

  save(): void {
    if (!this.productForm.value.name?.trim()) {
      alert('Please enter product name.');
      return;
    }

    if (!this.productForm.value.category?.trim()) {
      alert('Please enter category.');
      return;
    }

    const price = Number(this.productForm.value.price);

    if (!price || price < 0) {
      alert('Please enter a valid price.');
      return;
    }

    const product: Product = {
      name: this.productForm.value.name.trim(),
      category: this.productForm.value.category.trim(),
      price,
      status: this.productForm.value.status || 'not sold',
      payment: this.productForm.get('payment')?.value || '',
      image: this.productForm.get('image')?.value || '',
    };

    this.productService.saveProduct(product);
  }

  showProducts(): void {
    this.productService.loadProducts();
  }

  cancel(): void {
    this.productService.cancelEdit();
  }
}
