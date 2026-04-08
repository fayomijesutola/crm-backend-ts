import { Types } from 'mongoose';
import { Lead } from './lead.model';

export class LeadService {
  async findAll(organizationId: Types.ObjectId, status?: string, contactId?: string) {
    const filter: any = { organizationId };
    if (status && status !== 'all') filter.status = status;
    if (contactId) filter.contactId = contactId;
    return await Lead.find(filter)
      .populate('contactId', 'firstName lastName email phone')
      .populate('ownerId', 'name email')
      .sort({ createdAt: -1 });
  }

  async findById(id: string, organizationId: Types.ObjectId) {
    return await Lead.findOne({ _id: id, organizationId })
      .populate('contactId', 'firstName lastName email phone')
      .populate('ownerId', 'name email');
  }

  async create(data: any, ownerId: Types.ObjectId, organizationId: Types.ObjectId) {
    const lead = new Lead({ ...data, ownerId, organizationId });
    await lead.save();
    return await lead.populate('contactId', 'firstName lastName email phone');
  }

  async update(id: string, data: any, organizationId: Types.ObjectId) {
    return await Lead.findOneAndUpdate({ _id: id, organizationId }, data, { new: true })
      .populate('contactId', 'firstName lastName email phone');
  }

  async updateStage(id: string, stage: string, organizationId: Types.ObjectId) {
    return await Lead.findOneAndUpdate(
      { _id: id, organizationId },
      { stage },
      { new: true }
    ).populate('contactId', 'firstName lastName email phone');
  }

  async archive(id: string, organizationId: Types.ObjectId) {
    return await Lead.findOneAndUpdate(
      { _id: id, organizationId },
      { status: 'archived' },
      { new: true }
    );
  }

  async restore(id: string, organizationId: Types.ObjectId) {
    return await Lead.findOneAndUpdate(
      { _id: id, organizationId },
      { status: 'active' },
      { new: true }
    );
  }
}

export const leadService = new LeadService();