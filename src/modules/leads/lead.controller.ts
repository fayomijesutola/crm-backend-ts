import { Response } from 'express';
import { leadService } from './lead.service';
import { sendSuccess, sendError } from '../../shared/utils/response';
import { Types } from 'mongoose';

export const getLeads = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const { status, contactId } = req.query;
    const leads = await leadService.findAll(
      new Types.ObjectId(req.user.organizationId),
      status as string,
      contactId as string
    );
    sendSuccess(res, leads);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};

export const getLeadById = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const lead = await leadService.findById(req.params.id, new Types.ObjectId(req.user.organizationId));
    if (!lead) return sendError(res, 'Lead non trouvé', 404);
    sendSuccess(res, lead);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};

export const createLead = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const lead = await leadService.create(
      req.body,
      new Types.ObjectId(req.user.userId),
      new Types.ObjectId(req.user.organizationId)
    );
    sendSuccess(res, lead, 201);
  } catch (error: any) {
    sendError(res, error.message, 400);
  }
};

export const updateLead = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const lead = await leadService.update(req.params.id, req.body, new Types.ObjectId(req.user.organizationId));
    if (!lead) return sendError(res, 'Lead non trouvé', 404);
    sendSuccess(res, lead);
  } catch (error: any) {
    sendError(res, error.message, 400);
  }
};

export const updateLeadStage = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const { stage } = req.body;
    if (!stage) return sendError(res, 'Le champ stage est requis', 400);
    const lead = await leadService.updateStage(req.params.id, stage, new Types.ObjectId(req.user.organizationId));
    if (!lead) return sendError(res, 'Lead non trouvé', 404);
    sendSuccess(res, lead);
  } catch (error: any) {
    sendError(res, error.message, 400);
  }
};

export const archiveLead = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const lead = await leadService.archive(req.params.id, new Types.ObjectId(req.user.organizationId));
    if (!lead) return sendError(res, 'Lead non trouvé', 404);
    sendSuccess(res, lead);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};

export const restoreLead = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const lead = await leadService.restore(req.params.id, new Types.ObjectId(req.user.organizationId));
    if (!lead) return sendError(res, 'Lead non trouvé', 404);
    sendSuccess(res, lead);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
}; 