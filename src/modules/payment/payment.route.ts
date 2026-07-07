import { Router } from "express";
import { auth } from "../../middleware/auth";
import { Role } from "../../../generated/prisma/enums";
import { paymentController } from "./payment.controller";

const router = Router();

router.post("/create", auth(Role.TENANT), paymentController.createPayment);
router.get("/", auth(Role.TENANT), paymentController.getPaymentsByUser);

export const paymentRouter = router;
