import mongoose, { Schema } from 'mongoose';
import { IOrganizationDocument } from './organization.types';

const defaultStages = [
  { id: 's1', name: 'Nouveau', color: '#6366f1' },
  { id: 's2', name: 'Contacté', color: '#f59e0b' },
  { id: 's3', name: 'Qualifié', color: '#8b5cf6' },
  { id: 's4', name: 'Proposition', color: '#ec4899' },
  { id: 's5', name: 'Gagné', color: '#10b981' },
];

const organizationSchema = new Schema<IOrganizationDocument>(
  {
    name: { type: String, required: true },
    sector: { type: String },
    country: { type: String },
    pipelineStages: { type: [Object], default: defaultStages },
  },
  { timestamps: true }
);

export const Organization = mongoose.model<IOrganizationDocument>('Organization', organizationSchema);