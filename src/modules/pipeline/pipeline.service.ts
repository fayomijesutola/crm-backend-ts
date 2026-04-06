import { Types } from 'mongoose';
import { Organization } from '../organizations/organization.model';
import { IPipelineStage } from './pipeline.types';

export class PipelineService {
  async getStages(organizationId: Types.ObjectId) {
    const org = await Organization.findById(organizationId);
    return org?.pipelineStages || [];
  }

  async updateStages(organizationId: Types.ObjectId, stages: IPipelineStage[]) {
    const org = await Organization.findByIdAndUpdate(
      organizationId,
      { pipelineStages: stages },
      { new: true }
    );
    return org?.pipelineStages || [];
  }
}

export const pipelineService = new PipelineService();