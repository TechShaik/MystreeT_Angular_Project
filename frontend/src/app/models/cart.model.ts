export interface CartItem {
  productId: string;
  productName: string;
  brand: string;
  price: number;
  imageUrl: string;
  size: string;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  totalItems: number;
  totalAmount: number;
}
