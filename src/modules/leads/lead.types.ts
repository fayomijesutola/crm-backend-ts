import { Document, Types } from 'mongoose';

export interface ILead {
  title: string;
  contactId: Types.ObjectId;
  ownerId: Types.ObjectId;
  stage: string;
  dueDate?: Date;
  expectedValue: number;
  notes?: string;
  organizationId: Types.ObjectId;
  status: 'active' | 'archived';
  createdAt: Date;
  updatedAt: Date;
}

export interface ILeadDocument extends ILead, Document {}