export const FREE_SHIPPING_THRESHOLD = 200;
export const SHIPPING_FEE = 14.99;

/** Returns the shipping charge in złoty for a cart subtotal. */
export const getShippingAmount = (subtotal: number) =>
  subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
