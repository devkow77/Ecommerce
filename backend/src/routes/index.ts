import { Router } from "express";
import checkoutRouter from "./checkout.routes.js";
import contactRouter from "./contact.routes.js";

const apiRouter = Router();

apiRouter.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

apiRouter.use("/contact", contactRouter);
apiRouter.use("/checkout", checkoutRouter);

export default apiRouter;
