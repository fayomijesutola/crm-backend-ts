import { Response } from 'express';
import { leadService } from './lead.service';
import { sendSuccess, sendError } from '../../shared/utils/response';
import { Types } from 'mongoose';
import { exportToCSV } from '../../services/export.service';
import { uploadCSV } from '../../shared/middleware/upload.middleware';
import { parseCSV } from '../../services/import.service';
import { Contact } from '../contacts/contact.model';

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

export const exportLeadsCSV = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const leads = await leadService.findAll(new Types.ObjectId(req.user.organizationId), 'active');
    
    const fields = ['title', 'contactName', 'stage', 'expectedValue', 'ownerName', 'dueDate', 'status', 'createdAt'];
    const data = leads.map(l => ({
      title: l.title,
      contactName: (l.contactId as any)?.firstName ? `${(l.contactId as any).firstName} ${(l.contactId as any).lastName}` : '',
      stage: l.stage,
      expectedValue: l.expectedValue,
      ownerName: (l.ownerId as any)?.name || '',
      dueDate: l.dueDate?.toISOString().split('T')[0] || '',
      status: l.status,
      createdAt: l.createdAt?.toISOString().split('T')[0]
    }));
    
    exportToCSV(data, fields, `leads_${Date.now()}`, res);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};

export const importLeadsCSV = [
  uploadCSV,
  async (req: any, res: Response) => {
    try {
      if (!req.file) return sendError(res, 'Aucun fichier fourni', 400);
      if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
      
      const rows = await parseCSV(req.file.buffer);
      const created = [];
      const errors = [];
      
      // Récupérer tous les contacts pour mapper email -> contactId
      const contacts = await Contact.find({ organizationId: req.user.organizationId, status: 'active' });
      const emailToContactId = new Map();
      contacts.forEach(c => {
        if (c.email) emailToContactId.set(c.email.toLowerCase(), c._id);
      });
      
      for (const row of rows) {
        try {
          if (!row.title) {
            errors.push({ row, error: 'Titre requis' });
            continue;
          }
          const contactEmail = row.contactEmail || row.email;
          if (!contactEmail) {
            errors.push({ row, error: 'Email du contact requis' });
            continue;
          }
          const contactId = emailToContactId.get(contactEmail.toLowerCase());
          if (!contactId) {
            errors.push({ row, error: `Contact non trouvé pour l'email ${contactEmail}` });
            continue;
          }
          
          const lead = await leadService.create(
            {
              title: row.title,
              contactId,
              stage: row.stage || 's1',
              expectedValue: parseFloat(row.expectedValue) || 0,
              dueDate: row.dueDate ? new Date(row.dueDate) : undefined,
            },
            new Types.ObjectId(req.user.userId),
            new Types.ObjectId(req.user.organizationId)
          );
          created.push(lead);
        } catch (err: any) {
          errors.push({ row, error: err.message });
        }
      }
      
      sendSuccess(res, { created: created.length, errors }, 201);
    } catch (error: any) {
      sendError(res, error.message, 500);
    }
  }
];