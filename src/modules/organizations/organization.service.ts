import { Types } from 'mongoose';
import { Organization } from './organization.model';
import { User } from '../auth/auth.model';

export class OrganizationService {
  async create(data: { name: string; sector?: string; country?: string }, userId: string) {
    const organization = await Organization.create(data);
    await User.findByIdAndUpdate(userId, {
      organizationId: organization._id,
      role: 'org_admin',
      status: 'active',
    });
    return organization;
  }

  async getById(organizationId: Types.ObjectId | string) {
    return await Organization.findById(organizationId);
  }

  async update(organizationId: Types.ObjectId | string, data: any) {
    return await Organization.findByIdAndUpdate(organizationId, data, { new: true });
  }

  async updateStages(organizationId: Types.ObjectId | string, stages: any[]) {
    return await Organization.findByIdAndUpdate(
      organizationId,
      { pipelineStages: stages },
      { new: true }
    );
  }
}

export const organizationService = new OrganizationService();