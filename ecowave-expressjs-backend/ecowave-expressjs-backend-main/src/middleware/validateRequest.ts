import { Request, Response, NextFunction } from 'express';
import { AnyZodObject, ZodError } from 'zod';
import ApiError from '../errors/ApiError';
import httpStatus from 'http-status';

const validateRequest = (schema: AnyZodObject) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errorMessages = error.errors.map((err) => {
          const fieldPath = err.path.join('.');
          const fieldName = fieldPath ? `${fieldPath}: ` : '';
          return `${fieldName}${err.message}`;
        });
        next(
          new ApiError(
            httpStatus.BAD_REQUEST,
            `Validation error: ${errorMessages.join(', ')}`
          )
        );
      } else {
        next(error);
      }
    }
  };
};

export default validateRequest;
