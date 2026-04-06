import mongoose, { Schema } from 'mongoose';
import { IReminderDocument } from './reminder.types';

const reminderSchema = new Schema<IReminderDocument>(
  {
    title: { type: String, required: true },
    assigneeId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    dueDate: { type: Date, required: true },
    status: { type: String, enum: ['open', 'completed'], default: 'open' },
    relatedTo: { type: String, enum: ['contact', 'lead'], required: true },
    relatedId: { type: Schema.Types.ObjectId, required: true },
    organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true },
  },
  { timestamps: true }
);

// Solution : populate dynamique en fonction de relatedTo
reminderSchema.methods.populateRelated = async function() {
  if (this.relatedTo === 'contact') {
    await this.populate('relatedId', 'firstName lastName email');
  } else if (this.relatedTo === 'lead') {
    await this.populate('relatedId', 'title expectedValue');
  }
};

export const Reminder = mongoose.model<IReminderDocument>('Reminder', reminderSchema);