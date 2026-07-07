import { Router } from "express";
import { gearController } from "./gear.controller";
import { auth } from "../../middleware/auth";
import { Role } from "../../../generated/prisma/enums";
const router = Router();

router.post("/", auth(Role.LANDLORD), gearController.createProperties);
router.get("/me", auth(Role.LANDLORD), gearController.getMyProperties);
router.put("/:id", auth(Role.LANDLORD), gearController.updateProperty);
router.delete("/:id", auth(Role.LANDLORD), gearController.deleteProperty);

// public
router.get("/:id", gearController.getPropertyById);
router.get("/", gearController.getAllPropertie);

export const gearRouter = router;
