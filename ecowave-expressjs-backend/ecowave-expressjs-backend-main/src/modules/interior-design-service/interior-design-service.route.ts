import { Request, Response, NextFunction, Router } from "express";
import { interiorDesignServiceController } from "./interior-design-service.controller";
import { uploadInteriorDesignService } from "../../middleware/upload";
import { verifyToken } from "../../middleware/auth";

const router = Router();

// Debug middleware to log incoming multipart fields before multer handles them
router.use((req: Request, res: Response, next: NextFunction): void => {
  console.log("[InteriorDesignService] Incoming request:", req.method, req.originalUrl);
  next();
});

// Create a new service with image uploaded via form-data (JWT token required)
router.post(
  "/",
  verifyToken, // JWT token authentication required
  (req: Request, res: Response, next: NextFunction): void => {
    console.log("[InteriorDesignService] POST / - before multer, content-type:", req.headers["content-type"]);
    next();
  },
  // Accept any file fields to avoid LIMIT_UNEXPECTED_FILE when frontend sends names like "hero[image]"
  uploadInteriorDesignService.any(),
  (err: any, req: Request, res: Response, next: NextFunction) => {
    if (err) {
      console.error("[InteriorDesignService] Multer error on create:", err);
      return res.status(400).json({ success: false, message: err.message || "Upload error" });
    }
    next();
  },
  interiorDesignServiceController.create
);

// Get all services
router.get("/", interiorDesignServiceController.getAll);

// Get all featured services (where feature === true)
router.get("/featured", interiorDesignServiceController.getFeaturedServices);

// Get all hero data from all services
router.get("/hero", interiorDesignServiceController.getAllHeroData);

// Edit service-level fields (slug in body) - supports form-data with file uploads
router.patch(
  "/",
  verifyToken,
  (req: Request, res: Response, next: NextFunction): void => {
    console.log("[InteriorDesignService] PATCH / - before multer, content-type:", req.headers["content-type"]);
    next();
  },
  // Accept any file fields to handle file uploads in updates
  uploadInteriorDesignService.any(),
  (err: any, req: Request, res: Response, next: NextFunction) => {
    if (err) {
      console.error("[InteriorDesignService] Multer error on update:", err);
      return res.status(400).json({ success: false, message: err.message || "Upload error" });
    }
    next();
  },
  interiorDesignServiceController.editServiceWithoutSlug
);

// Edit service-level fields by slug (supports form-data with file uploads)
router.patch(
  "/:slug",
  verifyToken,
  (req: Request, res: Response, next: NextFunction): void => {
    console.log("[InteriorDesignService] PATCH /:slug - before multer, content-type:", req.headers["content-type"]);
    next();
  },
  // Accept any file fields to handle file uploads in updates
  uploadInteriorDesignService.any(),
  (err: any, req: Request, res: Response, next: NextFunction) => {
    if (err) {
      console.error("[InteriorDesignService] Multer error on update:", err);
      return res.status(400).json({ success: false, message: err.message || "Upload error" });
    }
    next();
  },
  interiorDesignServiceController.editService
);

// Get a specific service by slug
router.get("/:slug", interiorDesignServiceController.getServiceBySlug);

// Edit a specific project by slug (with optional file upload)
router.patch(
  "/project/:slug",
  verifyToken,
  uploadInteriorDesignService.any(),
  (err: any, req: Request, res: Response, next: NextFunction) => {
    if (err) {
      console.error("[InteriorDesignService] Multer error on project update:", err);
      return res.status(400).json({ success: false, message: err.message || "Upload error" });
    }
    next();
  },
  
  interiorDesignServiceController.editProjectBySlug
);

// Delete a specific service by slug
router.delete("/:slug", verifyToken, interiorDesignServiceController.deleteServiceBySlug);

export const interiorDesignServiceRoutes = router;
