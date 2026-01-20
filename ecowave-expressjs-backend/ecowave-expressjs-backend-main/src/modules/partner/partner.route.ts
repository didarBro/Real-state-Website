import express from 'express';
import { partnerController } from './partner.controller';
import validateRequest from '../../middleware/validateRequest';
import {
  createPartnerSchema,
  updatePartnerSchema,
  deletePartnerSchema,
} from './partner.validation';
import { upload } from '../../middleware/upload';

const router = express.Router();

// Partner routes
router.post(
  '/',
  upload.single('image'),
  validateRequest(createPartnerSchema),
  partnerController.createPartner
);

router.get('/', partnerController.getAllPartners);

router.get('/:id', partnerController.getPartnerById);

router.patch(
  '/:id',
  upload.single('image'),
  validateRequest(updatePartnerSchema),
  partnerController.updatePartner
);

router.delete(
  '/:id',
  validateRequest(deletePartnerSchema),
  partnerController.deletePartner
);

export default router;

