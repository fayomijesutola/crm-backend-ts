import { Response } from 'express';
import { activityService } from './activity.service';
import { sendSuccess, sendError } from '../../shared/utils/response';
import { Types } from 'mongoose';

export const getActivitiesByContact = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const activities = await activityService.findByContact(req.params.contactId, new Types.ObjectId(req.user.organizationId));
    sendSuccess(res, activities);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};

export const getActivitiesByLead = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const activities = await activityService.findByLead(req.params.leadId, new Types.ObjectId(req.user.organizationId));
    sendSuccess(res, activities);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};

export const getRecentActivities = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const limit = parseInt(req.query.limit as string) || 10;
    const activities = await activityService.getRecentActivities(new Types.ObjectId(req.user.organizationId), limit);
    sendSuccess(res, activities);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};

export const createActivity = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const activity = await activityService.create(
      req.body,
      new Types.ObjectId(req.user.userId),
      new Types.ObjectId(req.user.organizationId)
    );
    sendSuccess(res, activity, 201);
  } catch (error: any) {
    sendError(res, error.message, 400);
  }
};

export const deleteActivity = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const activity = await activityService.delete(req.params.id, new Types.ObjectId(req.user.organizationId));
    if (!activity) return sendError(res, 'Activité non trouvée', 404);
    sendSuccess(res, null, 204);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};