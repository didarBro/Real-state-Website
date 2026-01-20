import express from 'express';
import { aboutUsController } from './about-us.controller';
import validateRequest from '../../middleware/validateRequest';
import {
  createAboutUsSchema,
  updateAboutUsSchema,
  deleteAboutUsSchema,
  getAboutUsImageSchema,
  createAboutUsImageSchema,
  updateAboutUsImageSchema,
  deleteAboutUsImageSchema,
} from './about-us.validation';
import { uploadAboutUs } from '../../middleware/upload';

const router = express.Router();

// About Us routes
router.post(
  '/',
  uploadAboutUs.array('images', 10), // Allow up to 10 images
  validateRequest(createAboutUsSchema),
  aboutUsController.createAboutUs
);

router.get('/', aboutUsController.getAboutUs);

router.patch(
  '/:id',
  uploadAboutUs.array('images', 10), // Allow up to 10 images
  validateRequest(updateAboutUsSchema),
  aboutUsController.updateAboutUs
);

router.delete(
  '/:id',
  validateRequest(deleteAboutUsSchema),
  aboutUsController.deleteAboutUs
);

// About Us Image routes
router.get(
  '/images/:imageId',
  validateRequest(getAboutUsImageSchema),
  aboutUsController.getAboutUsImage
);

router.post(
  '/images',
  uploadAboutUs.single('image'),
  validateRequest(createAboutUsImageSchema),
  aboutUsController.createAboutUsImage
);

router.patch(
  '/images/:imageId',
  uploadAboutUs.single('image'),
  validateRequest(updateAboutUsImageSchema),
  aboutUsController.updateAboutUsImage
);

router.delete(
  '/images/:imageId',
  validateRequest(deleteAboutUsImageSchema),
  aboutUsController.deleteAboutUsImage
);

export default router;


