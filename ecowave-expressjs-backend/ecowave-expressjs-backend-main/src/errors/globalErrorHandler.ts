import { Request, Response, NextFunction } from 'express';
import ApiError from './ApiError';
import httpStatus from 'http-status';

const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode = err.statusCode || httpStatus.INTERNAL_SERVER_ERROR;
  let message = err.message || 'Internal Server Error';

  if (err.name === 'ValidationError') {
    statusCode = httpStatus.BAD_REQUEST;
    message = err.message;
  }

  if (err.name === 'CastError') {
    statusCode = httpStatus.BAD_REQUEST;
    message = 'Invalid ID format';
  }

  // Handle multer errors
  if (err.code === 'LIMIT_FILE_SIZE') {
    statusCode = httpStatus.BAD_REQUEST;
    message = 'File size too large. Maximum size is 5MB.';
  }

  if (err.message && err.message.includes('Invalid file type')) {
    statusCode = httpStatus.BAD_REQUEST;
    message = err.message;
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

export default globalErrorHandler;
