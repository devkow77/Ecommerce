import type { NextFunction, Request, Response } from "express";
import { env } from "../config/env.js";
import { getCheckoutProducts } from "../services/contentful.service.js";
import { sendOrderConfirmationIfNeeded } from "../services/order.service.js";
import { getStripeClient, toStripeAmount } from "../services/stripe.service.js";
import type { CheckoutItemInput } from "../types/checkout.types.js";
import { HttpError } from "../utils/httpError.js";
import { getShippingAmount } from "../utils/shipping.js";

export const createCheckoutSession = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const items = (req.body as { items: CheckoutItemInput[] }).items;
    const products = await getCheckoutProducts(
      items.map((item) => item.productId),
    );

    const lineItems = items.map((item) => {
      const product = products.get(item.productId);

      if (!product) {
        throw new HttpError(400, "One of the cart products is unavailable.");
      }

      const unitAmount = toStripeAmount(product.price);

      if (unitAmount < 1) {
        throw new HttpError(400, "One of the cart products has an invalid price.");
      }

      return {
        quantity: item.quantity,
        price_data: {
          currency: "pln",
          unit_amount: unitAmount,
          product_data: {
            name: product.name,
            ...(product.sku ? { description: `SKU ${product.sku}` } : {}),
            ...(product.imageUrl ? { images: [product.imageUrl] } : {}),
            metadata: {
              productId: product.id,
            },
          },
        },
      };
    });

    const subtotal = lineItems.reduce(
      (sum, item) => sum + item.price_data.unit_amount * item.quantity,
      0,
    );
    const shippingAmount = getShippingAmount(subtotal);

    const stripe = getStripeClient();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      locale: "auto",
      line_items: lineItems,
      success_url: `${env.clientOrigin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${env.clientOrigin}/checkout/cancel`,
      shipping_address_collection: {
        allowed_countries: ["PL"],
      },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            display_name:
              shippingAmount === 0 ? "Free shipping" : "Standard shipping",
            fixed_amount: {
              amount: shippingAmount,
              currency: "pln",
            },
            delivery_estimate: {
              minimum: { unit: "business_day", value: 2 },
              maximum: { unit: "business_day", value: 5 },
            },
          },
        },
      ],
      phone_number_collection: {
        enabled: true,
      },
      metadata: {
        itemCount: String(
          items.reduce((total, item) => total + item.quantity, 0),
        ),
      },
    });

    if (!session.url) {
      throw new HttpError(502, "Could not start checkout.");
    }

    res.status(200).json({ url: session.url });
  } catch (error) {
    next(error);
  }
};

export const getCheckoutSession = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const sessionId = String(req.params.sessionId ?? "").trim();

    if (!sessionId.startsWith("cs_")) {
      throw new HttpError(400, "Checkout session is invalid.");
    }

    const stripe = getStripeClient();
    let session;

    try {
      session = await stripe.checkout.sessions.retrieve(sessionId);
    } catch {
      throw new HttpError(404, "Checkout session was not found.");
    }

    let confirmationEmailSent = false;

    if (session.payment_status === "paid") {
      try {
        const confirmation = await sendOrderConfirmationIfNeeded(session.id);
        confirmationEmailSent = confirmation.sent;
      } catch (emailError) {
        if (env.nodeEnv !== "production") {
          console.error(emailError);
        }
      }
    }

    res.status(200).json({
      id: session.id,
      status: session.status,
      paymentStatus: session.payment_status,
      amountTotal: session.amount_total,
      currency: session.currency,
      customerEmail: session.customer_details?.email ?? null,
      confirmationEmailSent,
    });
  } catch (error) {
    next(error);
  }
};
