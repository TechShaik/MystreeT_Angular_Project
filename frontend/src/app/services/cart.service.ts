import { Injectable, signal, computed } from '@angular/core';
import { Cart, CartItem } from '../models/cart.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly CART_KEY = 'shopping_cart';

  private cartItems = signal<CartItem[]>(this.loadCartFromStorage());

  cart = computed<Cart>(() => {
    const items = this.cartItems();
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return { items, totalItems, totalAmount };
  });

  addToCart(item: CartItem): void {
    const items = this.cartItems();
    const existingIndex = items.findIndex(
      i => i.productId === item.productId && i.size === item.size
    );

    if (existingIndex >= 0) {
      items[existingIndex].quantity += item.quantity;
    } else {
      items.push(item);
    }

    this.cartItems.set([...items]);
    this.saveCartToStorage();
  }

  removeFromCart(productId: string, size: string): void {
    const items = this.cartItems().filter(
      i => !(i.productId === productId && i.size === size)
    );
    this.cartItems.set(items);
    this.saveCartToStorage();
  }

  updateQuantity(productId: string, size: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId, size);
      return;
    }

    const items = this.cartItems();
    const index = items.findIndex(
      i => i.productId === productId && i.size === size
    );

    if (index >= 0) {
      items[index].quantity = quantity;
      this.cartItems.set([...items]);
      this.saveCartToStorage();
    }
  }

  clearCart(): void {
    this.cartItems.set([]);
    this.saveCartToStorage();
  }

  private loadCartFromStorage(): CartItem[] {
    const cartJson = localStorage.getItem(this.CART_KEY);
    return cartJson ? JSON.parse(cartJson) : [];
  }

  private saveCartToStorage(): void {
    localStorage.setItem(this.CART_KEY, JSON.stringify(this.cartItems()));
  }
}
