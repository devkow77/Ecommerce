import Stripe from "stripe";
import { env } from "../config/env.js";
import { HttpError } from "../utils/httpError.js";

export const getStripeClient = () => {
  if (!env.stripeSecretKey) {
    throw new HttpError(
      500,
      "Payment service is not configured. Add STRIPE_SECRET_KEY.",
    );
  }

  return new Stripe(env.stripeSecretKey);
};

export const toStripeAmount = (price: number) => Math.round(price * 100);
