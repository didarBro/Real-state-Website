import { Request, Response, NextFunction } from 'express';
import ApiError from '../errors/ApiError';
import httpStatus from 'http-status';
import config from '../config';
import jwt from 'jsonwebtoken';
import { User } from '../modules/auth/auth.model';
import mongoose from 'mongoose';

// Extend Express Request to include user
declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: string;
        email: string;
      };
    }
  }
}

/**
 * Middleware to verify JWT token
 * Validates JWT token from Authorization header
 * Format: Authorization: Bearer <jwt-token>
 */
export const verifyToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new ApiError(
        httpStatus.UNAUTHORIZED,
        'Authentication required. Please provide a valid token in Authorization header as "Bearer <token>".'
      );
    }

    // Extract token
    const token = authHeader.substring(7);

    if (!token) {
      throw new ApiError(
        httpStatus.UNAUTHORIZED,
        'Token is required. Please provide a valid token.'
      );
    }

    // Verify token
    let decoded: any;
    try {
      decoded = jwt.verify(token, config.jwt.secret);
    } catch (error: any) {
      if (error.name === 'TokenExpiredError') {
        throw new ApiError(
          httpStatus.UNAUTHORIZED,
          'Token has expired. Please login again.'
        );
      } else if (error.name === 'JsonWebTokenError') {
        throw new ApiError(
          httpStatus.UNAUTHORIZED,
          'Invalid token. Please provide a valid token.'
        );
      } else {
        throw new ApiError(
          httpStatus.UNAUTHORIZED,
          'Token verification failed.'
        );
      }
    }

    // Skip DB lookup for the configured default user token
    if (decoded.userId !== 'default_user') {
      // Validate ObjectId format before querying
      if (!mongoose.Types.ObjectId.isValid(decoded.userId)) {
        throw new ApiError(
          httpStatus.BAD_REQUEST,
          'Invalid ID format'
        );
      }

      const user = await User.findById(decoded.userId);
      if (!user) {
        throw new ApiError(
          httpStatus.UNAUTHORIZED,
          'User no longer exists. Please login again.'
        );
      }
    }

    // Attach user info to request
    req.user = {
      userId: decoded.userId,
      email: decoded.email,
    };

    next();
  } catch (error) {
    next(error);
  }
};

/**
 * Middleware to authenticate admin requests
 * Checks for admin API key in the Authorization header
 * Format: Authorization: Bearer <admin-api-key>
 * Or: x-admin-api-key: <admin-api-key>
 */
export const authenticateAdmin = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Get admin API key from environment or config
    const adminApiKey = config.adminApiKey;

    if (!adminApiKey) {
      console.error('[Auth] Admin API key not configured');
      throw new ApiError(
        httpStatus.INTERNAL_SERVER_ERROR,
        'Admin authentication not configured'
      );
    }

    // Check for API key in Authorization header (Bearer token format)
    const authHeader = req.headers.authorization;
    let providedApiKey: string | undefined;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      providedApiKey = authHeader.substring(7);
    } else {
      // Fallback: Check for API key in custom header
      providedApiKey = req.headers['x-admin-api-key'] as string | undefined;
    }

    if (!providedApiKey) {
      throw new ApiError(
        httpStatus.UNAUTHORIZED,
        'Admin API key is required. Provide it in Authorization header as "Bearer <key>" or in "x-admin-api-key" header.'
      );
    }

    if (providedApiKey !== adminApiKey) {
      throw new ApiError(
        httpStatus.FORBIDDEN,
        'Invalid admin API key. Access denied.'
      );
    }

    // Authentication successful
    next();
  } catch (error) {
    next(error);
  }
};

