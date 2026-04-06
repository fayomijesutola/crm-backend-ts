import { Response } from 'express';
import { organizationService } from './organization.service';
import { sendSuccess, sendError } from '../../shared/utils/response';
import { Types } from 'mongoose';

export const createOrganization = async (req: any, res: Response) => {
  try {
    if (!req.user) return sendError(res, 'Non authentifié', 401);
    const org = await organizationService.create(req.body, req.user.userId);
    sendSuccess(res, org, 201);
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