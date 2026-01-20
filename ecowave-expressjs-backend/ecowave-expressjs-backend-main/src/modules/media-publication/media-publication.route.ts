import { Router } from "express";
import { mediaPublicationController } from "./media-publication.controller";
import { verifyToken } from "../../middleware/auth";
import { uploadMediaPublication } from "../../middleware/upload";
import multerErrorHandler from "../../middleware/multerErrorHandler";
import validateRequest from "../../middleware/validateRequest";
import {
  createMediaPublicationSchema,
  updateMediaPublicationSchema,
  getAllMediaPublicationsSchema,
  getMediaPublicationByIdSchema,
  deleteMediaPublicationSchema,
} from "./media-publication.validation";

const router = Router();

/* ===== MEDIA PUBLICATION ROUTES ===== */
// Protected: creating a media publication requires authentication
router.post(
  "/",
  verifyToken,
  multerErrorHandler(uploadMediaPublication.single("img")),
  validateRequest(createMediaPublicationSchema),
  mediaPublicationController.create
); // Create new media publication

// Public: list and read media publications
router.get("/", validateRequest(getAllMediaPublicationsSchema), mediaPublicationController.getAll); // Get all media publications
router.get(
  "/:id",
  validateRequest(getMediaPublicationByIdSchema),
  mediaPublicationController.getById
); // Get media publication by ID

// Protected: updating and deleting require authentication
router.patch(
  "/:id",
  verifyToken,
  multerErrorHandler(uploadMediaPublication.single("img")),
  validateRequest(updateMediaPublicationSchema),
  mediaPublicationController.update
); // Update media publication by ID
router.delete(
  "/:id",
  verifyToken,
  validateRequest(deleteMediaPublicationSchema),
  mediaPublicationController.delete
); // Delete media publication by ID

export const mediaPublicationRoutes = router;



