export const CONTACT_TOPICS = {
  order: "Order status",
  returns: "Returns and exchanges",
  product: "Product or size advice",
  shipping: "Shipping",
  other: "Something else",
} as const;

export type ContactTopic = keyof typeof CONTACT_TOPICS;

export interface ContactMessageInput {
  name: string;
  email: string;
  phone: string;
  topic: ContactTopic;
  orderNumber: string;
  message: string;
}

export type ContactFieldErrors = Partial<
  Record<keyof ContactMessageInput, string>
>;
