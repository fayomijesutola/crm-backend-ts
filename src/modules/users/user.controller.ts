import { Response } from 'express';
import { userService } from './user.service';
import { sendSuccess, sendError } from '../../shared/utils/response';
import { Types } from 'mongoose';

export const getUsers = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const users = await userService.getUsers(new Types.ObjectId(req.user.organizationId));
    sendSuccess(res, users);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};