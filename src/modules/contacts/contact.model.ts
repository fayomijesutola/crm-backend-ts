import mongoose, { Schema } from 'mongoose';
import { IContactDocument } from './contact.types';

const contactSchema = new Schema<IContactDocument>(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, lowercase: true, trim: true, sparse: true },
    phone: { type: String, trim: true, sparse: true },
    ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true },
    status: { type: String, enum: ['active', 'archived'], default: 'active' },
  },
  { timestamps: true }
);

contactSchema.pre('save', function (next) {
  if (!this.email && !this.phone) {
    next(new Error('Un contact doit avoir au moins un email ou un téléphone'));
  }
  next();
});

export const Contact = mongoose.model<IContactDocument>('Contact', contactSchema);