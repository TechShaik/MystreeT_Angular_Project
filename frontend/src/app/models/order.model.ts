export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  shippingAddress: string;
  paymentMode: string;
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName?: string;
  size: string;
  quantity: number;
  price: number;
  subtotal: number;
}

export enum OrderStatus {
  PLACED = 'PLACED',
  PROCESSING = 'PROCESSING',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED'
}

export interface CreateOrderRequest {
  items: CreateOrderItemRequest[];
  shippingAddress: string;
  paymentMode: string;
}

export interface CreateOrderItemRequest {
  productId: string;
  size: string;
  quantity: number;
}
