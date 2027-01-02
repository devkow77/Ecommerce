import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import { handleStripeWebhook } from "./controllers/stripeWebhook.controller.js";
import { errorHandler } from "./middleware/errorHandler.js";
import apiRouter from "./routes/index.js";

const app = express();

app.use(
  cors({
    origin: env.clientOrigin,
  }),
);
app.post(
  "/api/webhooks/stripe",
  express.raw({ type: "application/json" }),
  handleStripeWebhook,
);
app.use(express.json({ limit: "20kb" }));
app.use("/api", apiRouter);
app.use(errorHandler);

export default app;
