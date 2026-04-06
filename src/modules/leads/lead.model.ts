import mongoose, { Schema } from 'mongoose';
import { ILeadDocument } from './lead.types';

const leadSchema = new Schema<ILeadDocument>(
  {
    title: { type: String, required: true, trim: true },
    contactId: { type: Schema.Types.ObjectId, ref: 'Contact', required: true },
    ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    stage: { type: String, default: 's1' },
    dueDate: { type: Date },
    expectedValue: { type: Number, default: 0 },
    notes: { type: String },
    organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true },
    status: { type: String, enum: ['active', 'archived'], default: 'active' },
  },
  { timestamps: true }
);

export const Lead = mongoose.model<ILeadDocument>('Lead', leadSchema);