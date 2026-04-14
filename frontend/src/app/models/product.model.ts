export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  price: number;
  imageUrl: string;
  sizesCsv: string;
  stockQty: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProductFilter {
  brand?: string;
  size?: string;
}

export interface CreateProductRequest {
  name: string;
  brand: string;
  description: string;
  price: number;
  imageUrl: string;
  sizesCsv: string;
  stockQty: number;
}
