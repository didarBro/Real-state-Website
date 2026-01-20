import express from "express";
import { portfolioController } from "./portfolio.controller";
import validateRequest from "../../middleware/validateRequest";
import {
  createProjectSchema,
  updateProjectSchema,
  getProjectsSchema,
  getProjectsByTypeSchema,
  getProjectByNameSchema,
  getProjectByIdSchema,
  deleteProjectSchema,
} from "./portfolio.validation";
import { uploadPortfolio } from "../../middleware/upload";
import multerErrorHandler from "../../middleware/multerErrorHandler";

const router = express.Router();

// Get all unique project types
router.get("/types", portfolioController.getAllProjectTypes);

// Get all projects with all data (no pagination)
router.get("/all/projects", portfolioController.getAllProjectsData);

// Get featured projects (feature: true) with full data
router.get("/projects/featured", portfolioController.getFeaturedProjects);

// Get all projects with filters
router.get(
  "/projects",
  validateRequest(getProjectsSchema),
  portfolioController.getAllProjects
);

// Get projects by type (supports both with and without type parameter)
// IMPORTANT: More specific routes must come before less specific ones
router.get("/projects/type", portfolioController.getProjectsByType);
router.get(
  "/projects/type/:type",
  validateRequest(getProjectsByTypeSchema),
  portfolioController.getProjectsByType
);
// Alternative route: /projects/:type (shorter version - must come after /projects/type routes)
router.get(
  "/projects/:type",
  validateRequest(getProjectsByTypeSchema),
  portfolioController.getProjectsByType
);

// Get project basic info by name/title
router.get(
  "/project/:name/basic",
  validateRequest(getProjectByNameSchema),
  portfolioController.getProjectBasicInfo
);

// Get project before images by name/title
router.get(
  "/project/:name/before-images",
  validateRequest(getProjectByNameSchema),
  portfolioController.getProjectBeforeImages
);

// Get project overview by name/title
router.get(
  "/project/:name/overview",
  validateRequest(getProjectByNameSchema),
  portfolioController.getProjectOverview
);

// Get project by ID (must come before /project/:name to avoid route conflicts)
router.get(
  "/project/id/:id",
  validateRequest(getProjectByIdSchema),
  portfolioController.getProjectById
);

// Get project by name/title
router.get(
  "/project/:name",
  validateRequest(getProjectByNameSchema),
  portfolioController.getProjectByName
);

// Create project
router.post(
  "/project",
  multerErrorHandler(uploadPortfolio.any()),
  validateRequest(createProjectSchema),
  portfolioController.createProject
);

// Update project
router.patch(
  "/project/:id",
  multerErrorHandler(uploadPortfolio.any()),
  validateRequest(updateProjectSchema),
  portfolioController.updateProject
);

// Delete project
router.delete(
  "/project/:id",
  validateRequest(deleteProjectSchema),
  portfolioController.deleteProject
);

export default router;
