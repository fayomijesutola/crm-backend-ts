import { Response, NextFunction } from 'express';
import { sendError } from '../utils/response';

export const roleMiddleware = (allowedRoles: string[]) => {
  return (req: any, res: Response, next: NextFunction) => {
    if (!req.user) return sendError(res, 'Non authentifié', 401);
    if (!allowedRoles.includes(req.user.role)) {
      return sendError(res, 'Accès refusé - droits insuffisants', 403);
    }
    next();
  };
};