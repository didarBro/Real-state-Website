import { Router } from 'express';
import { contracctInfoController } from './contracct-info.controller';
import validateRequest from '../../middleware/validateRequest';
import { verifyToken } from '../../middleware/auth';
import {
  createContactInfoSchema,
  updateContactInfoSchema,
  getContactInfoSchema,
  deleteContactInfoSchema,
  createContactFormSubmissionSchema,
  updateContactFormSubmissionSchema,
  getContactFormSubmissionSchema,
  getAllContactFormSubmissionsSchema,
  deleteContactFormSubmissionSchema,
} from './contracct-info.validation';

const router = Router();

/* =========================
   Contact Info (Singleton)
   ========================= */

// Create contact info (JWT token required)
router.post(
  '/',
  verifyToken, // JWT token authentication required
  validateRequest(createContactInfoSchema),
  contracctInfoController.createContactInfo
);

// Get contact info
router.get(
  '/',
  validateRequest(getContactInfoSchema),
  contracctInfoController.getContactInfo
);

// Update contact info
router.patch(
  '/',
  verifyToken, // JWT token authentication required
  validateRequest(updateContactInfoSchema),
  contracctInfoController.updateContactInfo
);

// Delete contact info
router.delete(
  '/',
  verifyToken, // JWT token authentication required
  validateRequest(deleteContactInfoSchema),
  contracctInfoController.deleteContactInfo
);

/* =========================
   Contact Form Submissions
   ========================= */

// Create submission
router.post(
  '/contact-form',
  validateRequest(createContactFormSubmissionSchema),
  contracctInfoController.createContactFormSubmission
);

// Get all submissions
router.get(
  '/contact-form',
  validateRequest(getAllContactFormSubmissionsSchema),
  contracctInfoController.getAllContactFormSubmissions
);

// Get single submission by ID
router.get(
  '/contact-form/:id',
  validateRequest(getContactFormSubmissionSchema),
  contracctInfoController.getContactFormSubmissionById
);

// Update submission
router.patch(
  '/contact-form/:id',
  validateRequest(updateContactFormSubmissionSchema),
  contracctInfoController.updateContactFormSubmission
);

// Delete submission
router.delete(
  '/contact-form/:id',
  validateRequest(deleteContactFormSubmissionSchema),
  contracctInfoController.deleteContactFormSubmission
);

export const contracctInfoRoutes = router;
