import { Router } from "express";
import {
  createCheckoutSession,
  getCheckoutSession,
} from "../controllers/checkout.controller.js";
import { validateCheckout } from "../middleware/validateCheckout.js";

const checkoutRouter = Router();

checkoutRouter.post("/", validateCheckout, createCheckoutSession);
checkoutRouter.get("/session/:sessionId", getCheckoutSession);

export default checkoutRouter;
