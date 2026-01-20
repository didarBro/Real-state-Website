import express from 'express';
import { projectController } from './project.controller';
import validateRequest from '../../middleware/validateRequest';
import {
  createProjectSchema,
  updateProjectSchema,
  deleteProjectSchema,
  getProjectItemSchema,
  createProjectItemSchema,
  updateProjectItemSchema,
  deleteProjectItemSchema,
} from './project.validation';
import { uploadProject } from '../../middleware/upload';

const router = express.Router();

// Project routes
router.post(
  '/',
  uploadProject.array('images', 10), // Allow up to 10 images
  validateRequest(createProjectSchema),
  projectController.createProject
);

router.get('/', projectController.getProject);

router.patch(
  '/:id',
  uploadProject.array('images', 10), // Allow up to 10 images
  validateRequest(updateProjectSchema),
  projectController.updateProject
);

router.delete(
  '/:id',
  validateRequest(deleteProjectSchema),
  projectController.deleteProject
);

// Project item routes
router.get(
  '/items/:itemId',
  validateRequest(getProjectItemSchema),
  projectController.getProjectItem
);

router.post(
  '/items',
  uploadProject.single('image'),
  validateRequest(createProjectItemSchema),
  projectController.createProjectItem
);

router.patch(
  '/items/:itemId',
  uploadProject.single('image'),
  validateRequest(updateProjectItemSchema),
  projectController.updateProjectItem
);

router.delete(
  '/items/:itemId',
  validateRequest(deleteProjectItemSchema),
  projectController.deleteProjectItem
);

export default router;



