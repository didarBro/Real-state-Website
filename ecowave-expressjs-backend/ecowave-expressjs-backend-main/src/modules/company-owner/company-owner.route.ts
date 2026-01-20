import { Router } from "express";
import { ownerHonoredController } from "./company-owner.controller";
import validateRequest from "../../middleware/validateRequest";
import {
  createOwnerHonoredSchema,
  updateOwnerHonoredSchema,
  slugParamSchema,
} from "./company-owner.validation";
import { verifyToken } from "../../middleware/auth";

const router = Router();

// Create owner honor
router.post(
  "/honor",
  verifyToken,
  validateRequest(createOwnerHonoredSchema),
  ownerHonoredController.create
);

// Get all owner honors
router.get("/honor", ownerHonoredController.getAll);

// Get single owner honor by ID
router.get(
  "/honor/:slug",
  validateRequest(slugParamSchema),
  ownerHonoredController.getBySlug
);

// Update owner honor by ID
router.patch(
  "/honor/:slug",
  verifyToken,
  validateRequest(updateOwnerHonoredSchema),
  ownerHonoredController.update
);

// Delete owner honor by ID
router.delete(
  "/honor/:slug",
  verifyToken,
  validateRequest(slugParamSchema),
  ownerHonoredController.remove
);

export const ownerHonoredRoutes = router;
export default ownerHonoredRoutes;
