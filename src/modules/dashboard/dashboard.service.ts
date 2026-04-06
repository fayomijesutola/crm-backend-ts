import { Types } from 'mongoose';
import { Contact } from '../contacts/contact.model';
import { Lead } from '../leads/lead.model';
import { Activity } from '../activities/activity.model';
import { Reminder } from '../reminders/reminder.model';
import { IDashboardData } from './dashboard.types';

export class DashboardService {
  async getDashboardData(organizationId: Types.ObjectId): Promise<IDashboardData> {
    // 1. Leads par stage
    const leadsByStageRaw = await Lead.aggregate([
      { $match: { organizationId, status: 'active' } },
      { $group: { _id: '$stage', count: { $sum: 1 } } },
      { $project: { stage: '$_id', count: 1, _id: 0 } }
    ]);

    // 2. Rappels en retard (overdue)
    const overdueReminders = await Reminder.find({
      organizationId,
      status: 'open',
      dueDate: { $lt: new Date() }
    }).populate('assigneeId', 'name email').limit(10);

    // 3. Activités récentes
    const recentActivities = await Activity.find({ organizationId })
      .populate('authorId', 'name email')
      .populate('contactId', 'firstName lastName')
      .populate('leadId', 'title')
      .sort({ createdAt: -1 })
      .limit(10);

    // 4. Totaux
    const totalContacts = await Contact.countDocuments({ organizationId, status: 'active' });
    const totalLeads = await Lead.countDocuments({ organizationId, status: 'active' });

    // 5. Valeur totale des leads actifs
    const totalValueAgg = await Lead.aggregate([
      { $match: { organizationId, status: 'active' } },
      { $group: { _id: null, total: { $sum: '$expectedValue' } } }
    ]);
    const totalValue = totalValueAgg[0]?.total || 0;

    return {
      leadsByStage: leadsByStageRaw,
      overdueReminders,
      recentActivities,
      totalContacts,
      totalLeads,
      totalValue
    };
  }
}

export const dashboardService = new DashboardService();