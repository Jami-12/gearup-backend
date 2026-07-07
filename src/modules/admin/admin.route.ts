import { Router } from "express";
import { Role } from "../../../generated/prisma/enums";
import { auth } from "../../middleware/auth";
import { gearController } from "../gear/gear.controller";
import { adminController } from "./admin.controller";
import { rentalRequestController } from "../rental/rental.controller";

const router = Router();

router.get(
  "/gear",
  auth(Role.ADMIN),
  gearController.getAllPropertie,
);
router.get("/users", auth(Role.ADMIN), adminController.getAllUser);
router.get("/rentals", auth(Role.ADMIN), rentalRequestController.getAllRentalRequest);

router.get(
  "/properties",
  auth(Role.ADMIN),
  gearController.getAllPropertie,
);

router.patch("/users/:id", auth(Role.ADMIN), adminController.updatedUserStatus);

export const adminRouter = router;
