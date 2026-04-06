import { Document, Types } from 'mongoose';

export interface IContact {
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  ownerId: Types.ObjectId;
  organizationId: Types.ObjectId;
  status: 'active' | 'archived';
  createdAt: Date;
  updatedAt: Date;
}

export interface IContactDocument extends IContact, Document {}