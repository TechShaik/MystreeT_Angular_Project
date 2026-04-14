import { Injectable, signal } from '@angular/core';

export interface OrderItem {
  productId: string;
  productName: string;
  brand: string;
  imageUrl: string;
  size: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  orderDate: Date;
  shippingAddress: {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    phone: string;
  };
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private readonly ORDERS_KEY = 'mystreet_orders';
  orders = signal<Order[]>([]);

  constructor() {
    this.loadOrders();
  }

  private loadOrders(): void {
    const stored = localStorage.getItem(this.ORDERS_KEY);
    if (stored) {
      const orders = JSON.parse(stored);
      // Convert date strings back to Date objects
      orders.forEach((order: Order) => {
        order.orderDate = new Date(order.orderDate);
      });
      this.orders.set(orders);
    }
  }

  private saveOrders(): void {
    localStorage.setItem(this.ORDERS_KEY, JSON.stringify(this.orders()));
  }

  createOrder(orderData: {
    orderNumber: string;
    items: OrderItem[];
    totalAmount: number;
    shippingAddress: any;
    email: string;
  }): Order {
    const newOrder: Order = {
      id: this.generateId(),
      orderNumber: orderData.orderNumber,
      items: orderData.items,
      totalAmount: orderData.totalAmount,
      status: 'pending',
      orderDate: new Date(),
      shippingAddress: orderData.shippingAddress,
      email: orderData.email
    };

    this.orders.update(orders => [newOrder, ...orders]);
    this.saveOrders();
    return newOrder;
  }

  getOrderById(id: string): Order | undefined {
    return this.orders().find(order => order.id === id);
  }

  getOrderByNumber(orderNumber: string): Order | undefined {
    return this.orders().find(order => order.orderNumber === orderNumber);
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
