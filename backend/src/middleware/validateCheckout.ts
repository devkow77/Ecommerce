import type { NextFunction, Request, Response } from "express";
import type { CheckoutItemInput } from "../types/checkout.types.js";

const MAX_ITEMS = 30;
const MAX_QUANTITY = 20;

const readQuantity = (value: unknown) => {
  if (typeof value === "number" && Number.isInteger(value)) {
    return value;
  }

  if (typeof value === "string" && /^\d+$/.test(value.trim())) {
    return Number(value.trim());
  }

  return NaN;
};

/** Validates cart items before the server looks up trusted product prices. */
export const validateCheckout = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const body = req.body as { items?: unknown };
  const rawItems = Array.isArray(body.items) ? body.items : [];

  if (rawItems.length === 0 || rawItems.length > MAX_ITEMS) {
    res.status(400).json({ message: "Add at least one product to checkout." });
    return;
  }

  const merged = new Map<string, number>();

  for (const rawItem of rawItems) {
    if (!rawItem || typeof rawItem !== "object") {
      res.status(400).json({ message: "Cart items are invalid." });
      return;
    }

    const item = rawItem as Record<string, unknown>;
    const productId =
      typeof item.productId === "string" ? item.productId.trim() : "";
    const quantity = readQuantity(item.quantity);

    if (!productId || productId.length > 64) {
      res.status(400).json({ message: "Cart items are invalid." });
      return;
    }

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
      res.status(400).json({ message: "Cart quantities are invalid." });
      return;
    }

    const nextQuantity = (merged.get(productId) ?? 0) + quantity;

    if (nextQuantity > MAX_QUANTITY) {
      res.status(400).json({ message: "Cart quantities are invalid." });
      return;
    }

    merged.set(productId, nextQuantity);
  }

  const items: CheckoutItemInput[] = [...merged.entries()].map(
    ([productId, quantity]) => ({
      productId,
      quantity,
    }),
  );

  req.body = { items };
  next();
};
