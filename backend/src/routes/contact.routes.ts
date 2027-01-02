import { Router } from "express";
import { sendContactMessage } from "../controllers/contact.controller.js";
import { validateContact } from "../middleware/validateContact.js";

const contactRouter = Router();

contactRouter.post("/", validateContact, sendContactMessage);

export default contactRouter;
