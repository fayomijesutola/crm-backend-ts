import { Response } from 'express';
import { contactService } from './contact.service';
import { sendSuccess, sendError } from '../../shared/utils/response';
import { Types } from 'mongoose';

export const getContacts = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const { status } = req.query;
    const contacts = await contactService.findAll(new Types.ObjectId(req.user.organizationId), status as string);
    sendSuccess(res, contacts);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};

export const getContactById = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const contact = await contactService.findById(req.params.id, new Types.ObjectId(req.user.organizationId));
    if (!contact) return sendError(res, 'Contact non trouvé', 404);
    sendSuccess(res, contact);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};

export const createContact = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const contact = await contactService.create(
      req.body,
      new Types.ObjectId(req.user.userId),
      new Types.ObjectId(req.user.organizationId)
    );
    sendSuccess(res, contact, 201);
  } catch (error: any) {
    sendError(res, error.message, 400);
  }
};

export const updateContact = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const contact = await contactService.update(req.params.id, req.body, new Types.ObjectId(req.user.organizationId));
    if (!contact) return sendError(res, 'Contact non trouvé', 404);
    sendSuccess(res, contact);
  } catch (error: any) {
    sendError(res, error.message, 400);
  }
};

export const archiveContact = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const contact = await contactService.archive(req.params.id, new Types.ObjectId(req.user.organizationId));
    if (!contact) return sendError(res, 'Contact non trouvé', 404);
    sendSuccess(res, contact);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};

export const restoreContact = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const contact = await contactService.restore(req.params.id, new Types.ObjectId(req.user.organizationId));
    if (!contact) return sendError(res, 'Contact non trouvé', 404);
    sendSuccess(res, contact);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};