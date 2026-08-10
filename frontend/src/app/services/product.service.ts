import { HttpClient } from '@angular/common/http';
import { Injectable, computed, signal } from '@angular/core';
import { Product } from '../models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly apiUrl = '/products';

  readonly products = signal<Product[]>([]);
  readonly editingProductId = signal<string | null>(null);

  readonly categoryFilter = signal('');
  readonly statusFilter = signal('');
  readonly paymentFilter = signal('');

  readonly filteredProducts = computed(() => {
    const category = this.categoryFilter();
    const status = this.statusFilter();
    const payment = this.paymentFilter();

    return this.products().filter((product) => {
      const productStatus = product.status || 'not sold';
      const productPayment = product.payment || '';

      return (
        (!category || product.category === category) &&
        (!status || productStatus === status) &&
        (!payment || productPayment === payment)
      );
    });
  });

  readonly availableCategories = computed(() =>
    [
      ...new Set(
        this.products()
          .map((product) => product.category)
          .filter((category) => category && category.trim() !== ''),
      ),
    ],
  );

  readonly totalProducts = computed(() => this.filteredProducts().length);

  readonly totalCategories = computed(
    () =>
      new Set(
        this.filteredProducts()
          .map((product) => product.category)
          .filter((category) => category && category.trim() !== ''),
      ).size,
  );

  readonly totalValue = computed(() =>
    this.filteredProducts().reduce((total, product) => total + Number(product.price || 0), 0),
  );

  constructor(private readonly http: HttpClient) {}

  setFilter(type: 'category' | 'status' | 'payment', value: string): void {
    if (type === 'category') {
      this.categoryFilter.set(value);
    } else if (type === 'status') {
      this.statusFilter.set(value);
    } else {
      this.paymentFilter.set(value);
    }
  }

  loadProducts(): void {
    this.http.get<Product[]>(this.apiUrl).subscribe({
      next: (list) => this.products.set(list),
      error: (error) => {
        console.error('Load error:', error);
        alert('Unable to load products.');
      },
    });
  }

  saveProduct(product: Product): void {
    const editingProductId = this.editingProductId();
    const request = editingProductId
      ? this.http.put<Product>(`${this.apiUrl}/${editingProductId}`, product)
      : this.http.post<Product>(this.apiUrl, product);

    request.subscribe({
      next: () => {
        alert(editingProductId ? 'Product updated successfully.' : 'Product saved successfully.');
        this.editingProductId.set(null);
        this.loadProducts();
      },
      error: (error) => {
        console.error('Save error:', error);
        alert('Unable to save product.');
      },
    });
  }

  updateProduct(product: Product): void {
    const id = product.id;

    if (!id) {
      return;
    }

    this.http.put<Product>(`${this.apiUrl}/${id}`, product).subscribe({
      next: () => {
        this.loadProducts();
      },
      error: (error) => {
        console.error('Update error:', error);
        alert('Unable to update product.');
      },
    });
  }

  deleteProduct(id: string): void {
    const product = this.products().find((item) => item.id === id);
    const productName = product ? product.name : 'this product';

    if (!confirm(`Are you sure you want to delete "${productName}"?`)) {
      return;
    }

    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      next: () => {
        alert('Product deleted successfully.');
        this.loadProducts();
      },
      error: (error) => {
        console.error('Delete error:', error);
        alert('Unable to delete product.');
      },
    });
  }

  startEdit(product: Product): void {
    this.editingProductId.set(product.id ?? null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelEdit(): void {
    this.editingProductId.set(null);
  }

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(Number(value || 0));
  }

  getCategoryClass(category: string): string {
    if (!category) {
      return '';
    }

    const value = category.toLowerCase().trim();

    if (value.includes('ring')) {
      return 'category-ring';
    }

    if (value.includes('earring') || value.includes('jimki')) {
      return 'category-earrings';
    }

    if (value.includes('necklace')) {
      return 'category-necklace';
    }

    if (value.includes('bangle')) {
      return 'category-bangle';
    }

    return '';
  }
}
