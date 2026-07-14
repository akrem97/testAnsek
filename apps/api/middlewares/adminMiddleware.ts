import { Request, Response, NextFunction } from 'express';
import ApiError from '../utils/ApiError';

const admin = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.user || req.user.role !== 'admin') return next(new ApiError('Admin access required', 403));
  next();
};

export default admin;
