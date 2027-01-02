import { render, toPlainText } from "react-email";
import OrderConfirmationEmail from "./OrderConfirmationEmail.js";
import type { OrderConfirmationInput } from "../types/order.types.js";

/** Renders the order confirmation email as HTML and a plain-text fallback. */
export const renderOrderConfirmationEmail = async (
  input: OrderConfirmationInput,
) => {
  const html = await render(<OrderConfirmationEmail {...input} />);

  return {
    html,
    text: toPlainText(html),
  };
};
