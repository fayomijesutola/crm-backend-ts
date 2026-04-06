import { Document, Types } from 'mongoose';

export interface IActivity {
  type: 'note' | 'call' | 'meeting' | 'email';
  body: string;
  authorId: Types.ObjectId;
  contactId?: Types.ObjectId;
  leadId?: Types.ObjectId;
  organizationId: Types.ObjectId;
  createdAt: Date;
}

export interface IActivityDocument extends IActivity, Document {}