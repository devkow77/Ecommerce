import type Stripe from "stripe";
import { getCheckoutProducts } from "./contentful.service.js";
import { sendOrderConfirmationEmail } from "./email.service.js";
import { getStripeClient } from "./stripe.service.js";
import type {
  OrderConfirmationInput,
  OrderEmailItem,
} from "../types/order.types.js";

const inFlight = new Map<string, Promise<OrderConfirmationResult>>();

export interface OrderConfirmationResult {
  sent: boolean;
  alreadySent: boolean;
  customerEmail: string | null;
}

const isExpandedProduct = (
  product: Stripe.Price["product"] | undefined,
): product is Stripe.Product =>
  product != null && typeof product !== "string" && !("deleted" in product);

const readSku = (description: string | null | undefined) => {
  const match = description?.match(/^SKU\s+(.+)$/i);
  return match?.[1]?.trim() ?? "";
};

const formatShippingLines = (session: Stripe.Checkout.Session) => {
  const shipping = session.collected_information?.shipping_details;
  const address = shipping?.address;
  const lines = [
    shipping?.name,
    address?.line1,
    address?.line2,
    [address?.postal_code, address?.city].filter(Boolean).join(" "),
    address?.country,
  ];

  return lines
    .map((line) => line?.trim() ?? "")
    .filter((line) => line.length > 0);
};

const buildOrderEmail = async (
  session: Stripe.Checkout.Session,
): Promise<OrderConfirmationInput | null> => {
  const customerEmail = session.customer_details?.email?.trim() ?? "";

  if (!customerEmail || session.amount_total == null || !session.currency) {
    return null;
  }

  const stripe = getStripeClient();
  const lineItems = await stripe.checkout.sessions.listLineItems(session.id, {
    limit: 100,
    expand: ["data.price.product"],
  });

  const productIds = lineItems.data.flatMap((item) => {
    const product = item.price?.product;
    if (!isExpandedProduct(product)) {
      return [];
    }

    const productId = product.metadata.productId?.trim();
    return productId ? [productId] : [];
  });

  const catalog =
    productIds.length > 0
      ? await getCheckoutProducts(productIds)
      : new Map();

  const items: OrderEmailItem[] = lineItems.data.map((item) => {
    const product = isExpandedProduct(item.price?.product)
      ? item.price.product
      : null;
    const catalogProduct = product?.metadata.productId
      ? catalog.get(product.metadata.productId)
      : undefined;
    const quantity = item.quantity ?? 1;
    const unitAmount =
      item.price?.unit_amount ??
      (quantity > 0 ? Math.round(item.amount_total / quantity) : item.amount_total);

    return {
      name: item.description || product?.name || catalogProduct?.name || "Product",
      sku: catalogProduct?.sku || readSku(product?.description) || "",
      quantity,
      unitAmount,
      lineAmount: item.amount_total,
      imageUrl: product?.images[0] || catalogProduct?.imageUrl || null,
    };
  });

  return {
    orderNumber: `VL-${session.id.slice(-8).toUpperCase()}`,
    customerName:
      session.collected_information?.shipping_details?.name ||
      session.customer_details?.name ||
      "",
    customerEmail,
    customerPhone: session.customer_details?.phone?.trim() ?? "",
    shippingLines: formatShippingLines(session),
    items,
    shippingAmount:
      session.shipping_cost?.amount_total ??
      session.total_details?.amount_shipping ??
      0,
    amountTotal: session.amount_total,
    currency: session.currency,
  };
};

const sendOnce = async (
  sessionId: string,
): Promise<OrderConfirmationResult> => {
  const stripe = getStripeClient();
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  const customerEmail = session.customer_details?.email ?? null;

  if (session.payment_status !== "paid") {
    return { sent: false, alreadySent: false, customerEmail };
  }

  if (session.metadata?.confirmationEmailSent === "true") {
    return { sent: true, alreadySent: true, customerEmail };
  }

  const order = await buildOrderEmail(session);

  if (!order) {
    return { sent: false, alreadySent: false, customerEmail };
  }

  await sendOrderConfirmationEmail(order);
  await stripe.checkout.sessions.update(sessionId, {
    metadata: {
      ...session.metadata,
      confirmationEmailSent: "true",
    },
  });

  return { sent: true, alreadySent: false, customerEmail };
};

/** Sends the order confirmation once for a paid Checkout Session. */
export const sendOrderConfirmationIfNeeded = async (sessionId: string) => {
  const pending = inFlight.get(sessionId);

  if (pending) {
    return pending;
  }

  const request = sendOnce(sessionId).finally(() => {
    inFlight.delete(sessionId);
  });

  inFlight.set(sessionId, request);
  return request;
};
