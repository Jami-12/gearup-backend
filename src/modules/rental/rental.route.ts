import { Router } from "express";
import { rentalRequestController } from "./rental.controller";
import { Role } from "../../../generated/prisma/enums";
import { auth } from "../../middleware/auth";

const router = Router();

router.post(
  "/",
  auth(Role.CUSTOMER),
  rentalRequestController.createdRentalRequest,
);
router.get("/", auth(Role.CUSTOMER), rentalRequestController.getAllRentalRequest);

router.get(
  "/:requestId",
  auth(Role.CUSTOMER),
  rentalRequestController.getRentalRequestByID,
);
router.patch(
  "/:requestId/",
  auth(Role.PROVIDER),
  rentalRequestController.approveOrRejectRentalRequest,
);

export const rentalRouter = router;
