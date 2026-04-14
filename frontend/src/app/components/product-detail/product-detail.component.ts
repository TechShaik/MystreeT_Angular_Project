import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss'
})
export class ProductDetailComponent implements OnInit {
  product = signal<Product | null>(null);
  availableSizes = signal<string[]>([]);
  selectedSize = signal<string>('');
  quantity = signal<number>(1);

  isLoading = signal<boolean>(false);
  errorMessage = signal<string | null>(null);
  successMessage = signal<string | null>(null);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadProduct(id);
    }
  }

  loadProduct(id: string): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.productService.getProductById(id).subscribe({
      next: (product) => {
        this.product.set(product);
        const sizes = product.sizesCsv.split(',').map(s => s.trim());
        this.availableSizes.set(sizes);
        if (sizes.length > 0) {
          this.selectedSize.set(sizes[0]);
        }
        this.isLoading.set(false);
      },
      error: (error) => {
        this.errorMessage.set('Product not found or failed to load.');
        this.isLoading.set(false);
      }
    });
  }

  addToCart(): void {
    const product = this.product();
    if (!product || !this.selectedSize()) {
      return;
    }

    this.cartService.addToCart({
      productId: product.id,
      productName: product.name,
      brand: product.brand,
      price: product.price,
      imageUrl: product.imageUrl,
      size: this.selectedSize(),
      quantity: this.quantity()
    });

    this.successMessage.set('Product added to cart!');
    setTimeout(() => this.successMessage.set(null), 3000);
  }

  increaseQuantity(): void {
    this.quantity.update(q => q + 1);
  }

  decreaseQuantity(): void {
    if (this.quantity() > 1) {
      this.quantity.update(q => q - 1);
    }
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }
}
