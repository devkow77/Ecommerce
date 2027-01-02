import type { NextFunction, Request, Response } from "express";
import {
  CONTACT_TOPICS,
  type ContactFieldErrors,
  type ContactMessageInput,
  type ContactTopic,
} from "../types/contact.types.js";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const readString = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";

const isContactTopic = (value: string): value is ContactTopic =>
  value in CONTACT_TOPICS;

/** Validates and normalizes the contact form payload before it reaches the controller. */
export const validateContact = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const body = req.body as Record<string, unknown>;
  const payload: ContactMessageInput = {
    name: readString(body.name),
    email: readString(body.email),
    phone: readString(body.phone),
    topic: readString(body.topic) as ContactTopic,
    orderNumber: readString(body.orderNumber),
    message: readString(body.message),
  };

  const errors: ContactFieldErrors = {};

  if (payload.name.length < 2 || payload.name.length > 80) {
    errors.name = "Enter your name.";
  }

  if (!emailPattern.test(payload.email) || payload.email.length > 120) {
    errors.email = "Enter a valid email address.";
  }

  if (payload.phone.length > 40) {
    errors.phone = "Enter a shorter phone number.";
  }

  if (!isContactTopic(payload.topic)) {
    errors.topic = "Choose a topic.";
  }

  if (payload.orderNumber.length > 40) {
    errors.orderNumber = "Enter a shorter order number.";
  }

  if (payload.message.length < 10 || payload.message.length > 2000) {
    errors.message = "Write at least 10 characters so we can help.";
  }

  if (Object.keys(errors).length > 0) {
    res.status(400).json({
      message: "Check the form and try again.",
      errors,
    });
    return;
  }

  req.body = payload;
  next();
};
