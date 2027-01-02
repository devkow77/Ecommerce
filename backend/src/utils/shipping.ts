export const FREE_SHIPPING_THRESHOLD = 20_000;
export const SHIPPING_FEE = 1_499;

/** Returns the shipping charge in grosze for a cart subtotal. */
export const getShippingAmount = (subtotal: number) =>
  subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
