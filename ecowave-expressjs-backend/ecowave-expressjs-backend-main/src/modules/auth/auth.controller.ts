import { Request, Response, NextFunction } from 'express';
import { authService } from './auth.service';
import sendResponse from '../../utils/sendResponse';
import httpStatus from 'http-status';

// Signup controller
export const signup = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await authService.signup(req.body);
    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: 'User registered successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

// Login controller
export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Login endpoint only accepts email and password, not tokens
    // If a token is provided in Authorization header, ignore it
    // Login will always validate email/password credentials
    
    const result = await authService.login(req.body);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'User logged in successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const authController = {
  signup,
  login,
};

