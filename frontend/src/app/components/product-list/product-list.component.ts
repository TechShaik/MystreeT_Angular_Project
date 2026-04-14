import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product, ProductFilter } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent implements OnInit {
  products = signal<Product[]>([]);
  filteredProducts = signal<Product[]>([]);
  availableBrands = signal<string[]>([]);
  availableSizes = signal<string[]>([]);

  selectedBrand = signal<string>('');
  selectedSize = signal<string>('');

  isLoading = signal<boolean>(false);
  errorMessage = signal<string | null>(null);

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.productService.getAllProducts().subscribe({
      next: (products) => {
        this.products.set(products);
        this.filteredProducts.set(products);
        this.availableBrands.set(this.productService.getAvailableBrands(products));
        this.availableSizes.set(this.productService.getAvailableSizes(products));
        this.isLoading.set(false);
      },
      error: (error) => {
        this.errorMessage.set('Failed to load products. Please try again.');
        this.isLoading.set(false);
      }
    });
  }

  applyFilters(): void {
    const brand = this.selectedBrand();
    const size = this.selectedSize();

    if (!brand && !size) {
      this.filteredProducts.set(this.products());
      return;
    }

    let filtered = this.products();

    if (brand) {
      filtered = filtered.filter(p => p.brand === brand);
    }

    if (size) {
      filtered = filtered.filter(p => p.sizesCsv.split(',').map(s => s.trim()).includes(size));
    }

    this.filteredProducts.set(filtered);
  }

  clearFilters(): void {
    this.selectedBrand.set('');
    this.selectedSize.set('');
    this.filteredProducts.set(this.products());
  }

  getSizes(product: Product): string[] {
    return product.sizesCsv.split(',').map(s => s.trim());
  }
}
