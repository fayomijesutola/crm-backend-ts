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

export const inviteUser = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const user = await userService.inviteUser(req.body, new Types.ObjectId(req.user.organizationId));
    sendSuccess(res, user, 201);
  } catch (error: any) {
    sendError(res, error.message, 400);
  }
};

export const updateRole = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const user = await userService.updateRole(
      req.params.id,
      req.user.userId,
      new Types.ObjectId(req.user.organizationId),
      req.body.role
    );
    sendSuccess(res, user);
  } catch (error: any) {
    sendError(res, error.message, 400);
  }
};

export const deactivateUser = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const user = await userService.deactivateUser(
      req.params.id,
      req.user.userId,
      new Types.ObjectId(req.user.organizationId)
    );
    sendSuccess(res, user);
  } catch (error: any) {
    sendError(res, error.message, 400);
  }
};

export const reactivateUser = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const user = await userService.reactivateUser(req.params.id, new Types.ObjectId(req.user.organizationId));
    sendSuccess(res, user);
  } catch (error: any) {
    sendError(res, error.message, 400);
  }
};