import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss'
})
export class CheckoutComponent {
  checkoutForm: FormGroup;
  cart = this.cartService.cart;
  orderPlaced = signal(false);
  orderNumber = signal('');

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router
  ) {
    this.checkoutForm = this.fb.group({
      // Contact Information
      email: ['', [Validators.required, Validators.email]],

      // Shipping Address
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      address: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zipCode: ['', [Validators.required, Validators.pattern(/^\d{5}$/)]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],

      // Payment Information
      cardNumber: ['', [Validators.required, Validators.pattern(/^\d{16}$/)]],
      cardName: ['', Validators.required],
      expiryDate: ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)]],
      cvv: ['', [Validators.required, Validators.pattern(/^\d{3}$/)]],
    });
  }

  ngOnInit() {
    // Redirect to cart if cart is empty
    if (this.cart().totalItems === 0) {
      this.router.navigate(['/cart']);
    }
  }

  placeOrder() {
    if (this.checkoutForm.valid) {
      // Generate random order number
      const orderNum = 'MS' + Math.random().toString(36).substr(2, 9).toUpperCase();
      this.orderNumber.set(orderNum);

      // Create order
      const formValue = this.checkoutForm.value;
      this.orderService.createOrder({
        orderNumber: orderNum,
        items: this.cart().items,
        totalAmount: this.cart().totalAmount,
        shippingAddress: {
          firstName: formValue.firstName,
          lastName: formValue.lastName,
          address: formValue.address,
          city: formValue.city,
          state: formValue.state,
          zipCode: formValue.zipCode,
          phone: formValue.phone
        },
        email: formValue.email
      });

      this.orderPlaced.set(true);

      // Clear cart after 2 seconds
      setTimeout(() => {
        this.cartService.clearCart();
        setTimeout(() => {
          this.router.navigate(['/products']);
        }, 3000);
      }, 2000);
    } else {
      // Mark all fields as touched to show errors
      Object.keys(this.checkoutForm.controls).forEach(key => {
        this.checkoutForm.get(key)?.markAsTouched();
      });
    }
  }

  getError(fieldName: string): string {
    const control = this.checkoutForm.get(fieldName);
    if (control?.hasError('required')) {
      return 'This field is required';
    }
    if (control?.hasError('email')) {
      return 'Invalid email address';
    }
    if (control?.hasError('pattern')) {
      if (fieldName === 'zipCode') return 'Must be 5 digits';
      if (fieldName === 'phone') return 'Must be 10 digits';
      if (fieldName === 'cardNumber') return 'Must be 16 digits';
      if (fieldName === 'cvv') return 'Must be 3 digits';
      if (fieldName === 'expiryDate') return 'Format: MM/YY';
    }
    return '';
  }
}
