import { Request, Response, NextFunction } from 'express';
import { sendError } from '../utils/response';
import { logger } from '../../config/logger';

export const errorMiddleware = (err: any, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.stack || err.message);
  sendError(res, err.message || 'Internal server error', 500);
};