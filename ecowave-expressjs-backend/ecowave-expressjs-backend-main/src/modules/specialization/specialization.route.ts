import express from 'express';
import { specializationController } from './specialization.controller';
import validateRequest from '../../middleware/validateRequest';
import {
  createSpecializationSchema,
  updateSpecializationSchema,
  deleteSpecializationSchema,
} from './specialization.validation';
import { uploadSpecialization } from '../../middleware/upload';
import multerErrorHandler from '../../middleware/multerErrorHandler';

const router = express.Router();

// Specialization routes
router.post(
  '/',
  multerErrorHandler(uploadSpecialization.array('images', 10)), // Allow up to 10 images
  validateRequest(createSpecializationSchema),
  specializationController.createSpecialization
);

router.get('/', specializationController.getAllSpecializations);

router.get('/:id', specializationController.getSpecializationById);

router.patch(
  '/:id',
  multerErrorHandler(uploadSpecialization.array('images', 10)), // Allow up to 10 images
  validateRequest(updateSpecializationSchema),
  specializationController.updateSpecialization
);

router.delete(
  '/:id',
  validateRequest(deleteSpecializationSchema),
  specializationController.deleteSpecialization
);

export default router;


