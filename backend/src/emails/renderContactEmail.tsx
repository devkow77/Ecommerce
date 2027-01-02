import { render, toPlainText } from "react-email";
import ContactMessageEmail from "./ContactMessageEmail.js";
import type { ContactMessageInput } from "../types/contact.types.js";

/** Renders the contact email as HTML and a plain-text fallback. */
export const renderContactEmail = async (input: ContactMessageInput) => {
  const html = await render(<ContactMessageEmail {...input} />);

  return {
    html,
    text: toPlainText(html),
  };
};
