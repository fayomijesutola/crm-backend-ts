import { Response } from 'express';
import { pipelineService } from './pipeline.service';
import { sendSuccess, sendError } from '../../shared/utils/response';
import { Types } from 'mongoose';

export const getStages = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const stages = await pipelineService.getStages(new Types.ObjectId(req.user.organizationId));
    sendSuccess(res, stages);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};

export const updateStages = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const stages = await pipelineService.updateStages(new Types.ObjectId(req.user.organizationId), req.body.stages);
    sendSuccess(res, stages);
  } catch (error: any) {
    sendError(res, error.message, 400);
  }
};