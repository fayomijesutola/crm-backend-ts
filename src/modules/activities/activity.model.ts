import mongoose, { Schema } from 'mongoose';
import { IActivityDocument } from './activity.types';

const activitySchema = new Schema<IActivityDocument>(
  {
    type: { type: String, enum: ['note', 'call', 'meeting', 'email'], required: true },
    body: { type: String, required: true },
    authorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    contactId: { type: Schema.Types.ObjectId, ref: 'Contact' },
    leadId: { type: Schema.Types.ObjectId, ref: 'Lead' },
    organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true },
  },
  { timestamps: true }
);

export const Activity = mongoose.model<IActivityDocument>('Activity', activitySchema);