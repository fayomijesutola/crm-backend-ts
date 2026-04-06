import { Response } from 'express';
import { reminderService } from './reminder.service';
import { sendSuccess, sendError } from '../../shared/utils/response';
import { Types } from 'mongoose';

export const getReminders = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const { status, overdue } = req.query;
    const reminders = await reminderService.findAll(new Types.ObjectId(req.user.organizationId), { status, overdue });
    sendSuccess(res, reminders);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};

export const createReminder = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const reminder = await reminderService.create(req.body, new Types.ObjectId(req.user.organizationId));
    sendSuccess(res, reminder, 201);
  } catch (error: any) {
    sendError(res, error.message, 400);
  }
};

export const completeReminder = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const reminder = await reminderService.complete(req.params.id, new Types.ObjectId(req.user.organizationId));
    if (!reminder) return sendError(res, 'Rappel non trouvé', 404);
    sendSuccess(res, reminder);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};

export const deleteReminder = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const reminder = await reminderService.delete(req.params.id, new Types.ObjectId(req.user.organizationId));
    if (!reminder) return sendError(res, 'Rappel non trouvé', 404);
    sendSuccess(res, null, 204);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};