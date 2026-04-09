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

import { exportToCSV } from '../../services/export.service';

export const exportContactsCSV = async (req: any, res: Response) => {
  try {
    if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
    const contacts = await contactService.findAll(new Types.ObjectId(req.user.organizationId), 'active');
    
    const fields = ['firstName', 'lastName', 'email', 'phone', 'ownerName', 'status', 'createdAt'];
    const data = contacts.map(c => ({
      firstName: c.firstName,
      lastName: c.lastName,
      email: c.email || '',
      phone: c.phone || '',
      ownerName: (c.ownerId as any)?.name || '',
      status: c.status,
      createdAt: c.createdAt?.toISOString().split('T')[0]
    }));
    
    exportToCSV(data, fields, `contacts_${Date.now()}`, res);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};

import { uploadCSV } from '../../shared/middleware/upload.middleware';
import { parseCSV } from '../../services/import.service';

export const importContactsCSV = [
  uploadCSV,
  async (req: any, res: Response) => {
    try {
      if (!req.file) return sendError(res, 'Aucun fichier fourni', 400);
      if (!req.user?.organizationId) return sendError(res, 'Organisation non trouvée', 400);
      
      const rows = await parseCSV(req.file.buffer);
      const created = [];
      const errors = [];
      
      for (const row of rows) {
        try {
          // Validation basique
          if (!row.firstName || !row.lastName) {
            errors.push({ row, error: 'Prénom et nom requis' });
            continue;
          }
          if (!row.email && !row.phone) {
            errors.push({ row, error: 'Email ou téléphone requis' });
            continue;
          }
          
          const contact = await contactService.create(
            {
              firstName: row.firstName,
              lastName: row.lastName,
              email: row.email,
              phone: row.phone,
            },
            new Types.ObjectId(req.user.userId),
            new Types.ObjectId(req.user.organizationId)
          );
          created.push(contact);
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