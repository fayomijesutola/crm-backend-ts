import { Types } from 'mongoose';
import { Activity } from './activity.model';

export class ActivityService {
  async findByContact(contactId: string, organizationId: Types.ObjectId) {
    return await Activity.find({ contactId, organizationId })
      .populate('authorId', 'name email')
      .sort({ createdAt: -1 });
  }

  async findByLead(leadId: string, organizationId: Types.ObjectId) {
    return await Activity.find({ leadId, organizationId })
      .populate('authorId', 'name email')
      .sort({ createdAt: -1 });
  }

  async getRecentActivities(organizationId: Types.ObjectId, limit: number = 10) {
    return await Activity.find({ organizationId })
      .populate('authorId', 'name email')
      .sort({ createdAt: -1 })
      .limit(limit);
  }

  async create(data: any, authorId: Types.ObjectId, organizationId: Types.ObjectId) {
    const activity = new Activity({ ...data, authorId, organizationId });
    await activity.save();
    return await activity.populate('authorId', 'name email');
  }

  async delete(id: string, organizationId: Types.ObjectId) {
    return await Activity.findOneAndDelete({ _id: id, organizationId });
  }
}

export const activityService = new ActivityService();