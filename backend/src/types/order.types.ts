export interface OrderEmailItem {
  name: string;
  sku: string;
  quantity: number;
  unitAmount: number;
  lineAmount: number;
  imageUrl: string | null;
}

export interface OrderConfirmationInput {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingLines: string[];
  items: OrderEmailItem[];
  shippingAmount: number;
  amountTotal: number;
  currency: string;
}
