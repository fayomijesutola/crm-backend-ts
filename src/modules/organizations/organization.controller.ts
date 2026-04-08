import { Response } from 'express';
import { organizationService } from './organization.service';
import { sendSuccess, sendError } from '../../shared/utils/response';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env';

export const createOrganization = async (req: any, res: Response) => {
  try {
    if (!req.user) return sendError(res, 'Non authentifié', 401);
    const { organization, user } = await organizationService.create(req.body, req.user.userId);
    if (!user) {
      return sendError(res, 'Utilisateur non trouvé après création', 500);
    }

    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email,
        role: user.role,
        organizationId: user.organizationId,
      },
      env.jwtSecret,
      { expiresIn: env.jwtExpiresIn as any }
    );

    sendSuccess(res, { organization, token }, 201);
  } catch (error: any) {
    sendError(res, error.message, 400);
  }
};

export const getOrganization = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 404);
    const org = await organizationService.getById(req.user.organizationId);
    sendSuccess(res, org);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};

export const updateOrganization = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 404);
    const org = await organizationService.update(req.user.organizationId, req.body);
    sendSuccess(res, org);
  } catch (error: any) {
    sendError(res, error.message, 400);
  }
};

export const updatePipelineStages = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 404);
    const org = await organizationService.updateStages(req.user.organizationId, req.body.stages);
    sendSuccess(res, org);
  } catch (error: any) {
    sendError(res, error.message, 400);
  }
};