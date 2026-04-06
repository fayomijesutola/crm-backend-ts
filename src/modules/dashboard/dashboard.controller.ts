import { Response } from 'express';
import { dashboardService } from './dashboard.service';
import { sendSuccess, sendError } from '../../shared/utils/response';
import { Types } from 'mongoose';

export const getDashboard = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const data = await dashboardService.getDashboardData(new Types.ObjectId(req.user.organizationId));
    sendSuccess(res, data);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};