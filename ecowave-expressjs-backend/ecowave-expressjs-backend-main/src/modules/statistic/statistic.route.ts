import express from "express";
import { statisticController } from "./statistic.controller";
import validateRequest from "../../middleware/validateRequest";
import {
  createProjectSchema,
  updateProjectSchema,
  deleteProjectSchema,
} from "./statistic.validation";
import { uploadStatistic } from "../../middleware/upload";

const router = express.Router();

// Project routes
router.post(
  "/project",
  uploadStatistic.single("image"),
  validateRequest(createProjectSchema),
  statisticController.createProject
);

router.get("/project", statisticController.getAllProjects);

router.get("/project/:id", statisticController.getProjectById);

router.patch(
  "/project/:id",
  uploadStatistic.single("image"),
  validateRequest(updateProjectSchema),
  statisticController.updateProject
);

router.delete(
  "/project/:id",
  validateRequest(deleteProjectSchema),
  statisticController.deleteProject
);

export default router;
