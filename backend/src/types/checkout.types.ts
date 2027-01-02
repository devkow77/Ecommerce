export interface CheckoutItemInput {
  productId: string;
  quantity: number;
}

export interface CheckoutProduct {
  id: string;
  name: string;
  sku: string;
  price: number;
  imageUrl: string | null;
}
