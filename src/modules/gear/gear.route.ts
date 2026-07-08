import { Router } from "express";
import { gearController } from "./gear.controller";
import { auth } from "../../middleware/auth";
import { Role } from "../../../generated/prisma/enums";
const router = Router();

router.post("/", auth(Role.PROVIDER), gearController.createProperties);
router.get("/me", auth(Role.PROVIDER), gearController.getMyProperties);
router.put("/:id", auth(Role.PROVIDER), gearController.updateProperty);
router.delete("/:id", auth(Role.PROVIDER), gearController.deleteProperty);

// public
router.get("/:id", gearController.getPropertyById);
router.get("/", gearController.getAllPropertie);

export const gearRouter = router;
