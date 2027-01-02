import type { Request, Response } from "express";
import { env } from "../config/env.js";
import { sendOrderConfirmationIfNeeded } from "../services/order.service.js";
import { getStripeClient } from "../services/stripe.service.js";

export const handleStripeWebhook = async (req: Request, res: Response) => {
  if (!env.stripeWebhookSecret) {
    res.status(503).json({
      message: "Stripe webhook is not configured.",
    });
    return;
  }

  const signature = req.headers["stripe-signature"];

  if (typeof signature !== "string") {
    res.status(400).json({ message: "Missing Stripe signature." });
    return;
  }

  const stripe = getStripeClient();
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      signature,
      env.stripeWebhookSecret,
    );
  } catch {
    res.status(400).json({ message: "Invalid Stripe webhook signature." });
    return;
  }

  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object;

      if (session.payment_status === "paid") {
        await sendOrderConfirmationIfNeeded(session.id);
      }
    }

    res.status(200).json({ received: true });
  } catch {
    res.status(500).json({ message: "Could not process the Stripe webhook." });
  }
};
