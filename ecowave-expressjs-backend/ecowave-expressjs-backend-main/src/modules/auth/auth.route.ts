import { Router } from 'express';
import { authController } from './auth.controller';
import validateRequest from '../../middleware/validateRequest';
import { signupSchema, loginSchema } from './auth.validation';

const router = Router();

// Signup route
router.post(
  '/signup',
  validateRequest(signupSchema),
  authController.signup
);

// Login route
router.post(
  '/login',
  validateRequest(loginSchema),
  authController.login
);

export const authRoutes = router;

