import { Request, Response, NextFunction } from 'express';
import ApiError from '../utils/ApiError';

export const notFound = (req: Request, res: Response, next: NextFunction): void => {
  const error = new ApiError(`Not Found: ${req.originalUrl}`, 404);
  next(error);
};

export const errorHandler = (err: ApiError, req: Request, res: Response, next: NextFunction): void => {
  const statusCode = err.statusCode || res.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};
