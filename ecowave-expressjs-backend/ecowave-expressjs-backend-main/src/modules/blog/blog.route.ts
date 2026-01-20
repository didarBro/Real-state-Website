import { Router } from "express";
import { blogController } from "./blog.controller";
import { verifyToken } from "../../middleware/auth";
import { uploadBlog } from "../../middleware/upload";
import multerErrorHandler from "../../middleware/multerErrorHandler";
import validateRequest from "../../middleware/validateRequest";
import {
  createBlogSchema,
  updateBlogSchema,
  getAllBlogsSchema,
  getBlogBySlugSchema,
  deleteBlogSchema,
} from "./blog.validation";

const router = Router();

/* ===== BLOG ROUTES ===== */
// Protected: creating a blog requires authentication
router.post(
  "/",
  verifyToken,
  multerErrorHandler(uploadBlog.single("hero_image")),
  validateRequest(createBlogSchema),
  blogController.create
); // Create new blog

// Public: list and read blogs
router.get("/", validateRequest(getAllBlogsSchema), blogController.getAll); // Get all blogs
router.get(
  "/:slug",
  validateRequest(getBlogBySlugSchema),
  blogController.getBySlug
); // Get blog by slug

// Protected: updating and deleting require authentication
router.patch(
  "/:slug",
  verifyToken,
  multerErrorHandler(uploadBlog.single("hero_image")),
  validateRequest(updateBlogSchema),
  blogController.update
); // Update blog by slug
router.delete(
  "/:slug",
  verifyToken,
  validateRequest(deleteBlogSchema),
  blogController.delete
); // Delete blog by slug

export const blogRoutes = router;
