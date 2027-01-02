import { Resend } from "resend";
import { env } from "../config/env.js";
import { renderContactEmail } from "../emails/renderContactEmail.js";
import { renderOrderConfirmationEmail } from "../emails/renderOrderConfirmationEmail.js";
import {
  CONTACT_TOPICS,
  type ContactMessageInput,
} from "../types/contact.types.js";
import type { OrderConfirmationInput } from "../types/order.types.js";
import { HttpError } from "../utils/httpError.js";

const getResendClient = () => {
  if (!env.resendApiKey) {
    throw new HttpError(
      500,
      "Email service is not configured. Add RESEND_API_KEY.",
    );
  }

  return new Resend(env.resendApiKey);
};

/** Sends a styled contact-form message to the store inbox. */
export const sendContactEmail = async (input: ContactMessageInput) => {
  const resend = getResendClient();
  const { html, text } = await renderContactEmail(input);
  const topicLabel = CONTACT_TOPICS[input.topic];

  const { error } = await resend.emails.send({
    from: env.contactFromEmail,
    to: env.contactToEmail,
    replyTo: input.email,
    subject: `Velora contact: ${topicLabel} from ${input.name}`,
    html,
    text,
  });

  if (error) {
    if (env.nodeEnv !== "production") {
      console.error(error.message);
    }
    throw new HttpError(502, "Could not send the message.");
  }
};

/** Sends a styled order confirmation with purchased products to the customer. */
export const sendOrderConfirmationEmail = async (
  input: OrderConfirmationInput,
) => {
  const resend = getResendClient();
  const { html, text } = await renderOrderConfirmationEmail(input);

  const { error } = await resend.emails.send({
    from: env.contactFromEmail,
    to: input.customerEmail,
    replyTo: env.contactToEmail,
    subject: `Velora order ${input.orderNumber} confirmed`,
    html,
    text,
  });

  if (error) {
    if (env.nodeEnv !== "production") {
      console.error(error.message);
    }
    throw new HttpError(502, "Could not send the order confirmation.");
  }
};
