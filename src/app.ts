import express, { Application, Request, Response } from "express";
import cookieParser from "cookie-parser";
import { notFound } from "./middleware/notFound";
import { globalErrorHandler } from "./middleware/globalErrorHandler";
import config from "./config";
import cors from "cors";

import { authRouter } from "./modules/auth/auth.route";
import { gearRouter } from "./modules/gear/gear.route";
import { categoryRouter } from "./modules/category/category.route";
import { adminRouter } from "./modules/admin/admin.route";
import { gearController } from "./modules/gear/gear.controller";
import { rentalRouter } from "./modules/rental/rental.route";
import { runningServer } from "./middleware/runningServer";
import { auth } from "./middleware/auth";
import { Role } from "../generated/prisma/enums";
import { rentalRequestController } from "./modules/rental/rental.controller";
import { paymentRouter } from "./modules/payment/payment.route";
import { reviewRouter } from "./modules/review/review.route";

const app: Application = express();
app.use(
  cors({
    origin: config.app_url,
    credentials: true,
  }),
);

// app.post(
//   "/api/subscription/webhook",
//   express.raw({ type: "application/json" }),
//   () => {},
// );

//app.use("/api/subscription/webhook", express.raw({ type: "application/json" }));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

//
app.get("/", runningServer);

// public feature
app.use("/api/properties", gearRouter);
app.use("/api/gear", gearRouter);
app.use("/api/categories", categoryRouter);

app.use("/api/auth", authRouter);
app.use("/api/admin", adminRouter);
app.use("/api/rentals", rentalRouter);
app.use("/api/reviews", reviewRouter);
app.use("/api/payments", paymentRouter);

app.post("/api/provider/gear", auth(Role.PROVIDER), gearController.createProperties);
app.get("/api/provider/gear", auth(Role.PROVIDER), gearController.getMyProperties);
app.put("/api/provider/gear/:id", auth(Role.PROVIDER), gearController.updateProperty);
app.delete("/api/provider/gear/:id", auth(Role.PROVIDER), gearController.deleteProperty);
app.get("/api/provider/orders", auth(Role.PROVIDER), rentalRequestController.getIncomingRentalRequests);
app.patch("/api/provider/orders/:requestId", auth(Role.PROVIDER), rentalRequestController.approveOrRejectRentalRequest);

app.use(notFound);
app.use(globalErrorHandler);

export default app;
