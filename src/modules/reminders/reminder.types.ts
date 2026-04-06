import { Document, Types } from 'mongoose';

export interface IReminder {
  title: string;
  assigneeId: Types.ObjectId;
  dueDate: Date;
  status: 'open' | 'completed';
  relatedTo: 'contact' | 'lead';
  relatedId: Types.ObjectId;
  organizationId: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface IReminderDocument extends IReminder, Document {}