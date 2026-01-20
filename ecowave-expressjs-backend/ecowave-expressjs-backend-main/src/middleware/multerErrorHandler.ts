import { Request, Response, NextFunction } from 'express';
import multer from 'multer';

const multerErrorHandler = (uploadMiddleware: (req: Request, res: Response, next: NextFunction) => void) => {
  return (req: Request, res: Response, next: NextFunction) => {
    uploadMiddleware(req, res, (err: any) => {
      if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_UNEXPECTED_FILE') {
          // Log the error but don't stop processing.
          // This allows other fields to be processed.
          console.warn(`MulterError: ${err.message}. Unexpected field: ${err.field}`);
          return next(); // Continue to the next middleware
        }
        return next(err);
      } else if (err) {
        return next(err);
      }
      next();
    });
  };
};

export default multerErrorHandler;
