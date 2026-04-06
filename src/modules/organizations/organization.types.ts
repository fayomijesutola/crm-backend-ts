import { Document } from 'mongoose';

export interface IPipelineStage {
  id: string;
  name: string;
  color: string;
}

export interface IOrganization {
  name: string;
  sector?: string;
  country?: string;
  pipelineStages: IPipelineStage[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IOrganizationDocument extends IOrganization, Document {}