import { Response, NextFunction } from 'express';
import { sendError } from '../utils/response';

export const tenantMiddleware = (req: any, res: Response, next: NextFunction) => {
  if (!req.user?.organizationId) {
    return sendError(res, 'Organisation non trouvée', 400);
  }
  next();
};