import type { NextFunction, Request, Response } from "express";
import { sendContactEmail } from "../services/email.service.js";
import type { ContactMessageInput } from "../types/contact.types.js";

export const sendContactMessage = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    await sendContactEmail(req.body as ContactMessageInput);
    res.status(200).json({ message: "Message sent." });
  } catch (error) {
    next(error);
  }
};
