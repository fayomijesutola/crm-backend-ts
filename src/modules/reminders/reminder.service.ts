import { Types } from 'mongoose';
import { Reminder } from './reminder.model';

export class ReminderService {
  async findAll(organizationId: Types.ObjectId, filters?: any) {
    const query: any = { organizationId };
    if (filters?.status) query.status = filters.status;
    if (filters?.overdue === 'true') {
      query.dueDate = { $lt: new Date() };
      query.status = 'open';
    }
    const reminders = await Reminder.find(query)
      .populate('assigneeId', 'name email')
      .sort({ dueDate: 1 });
    
    // Populate manuel de relatedId selon le type
    for (const reminder of reminders) {
      if (reminder.relatedTo === 'contact') {
        await reminder.populate('relatedId', 'firstName lastName email phone');
      } else if (reminder.relatedTo === 'lead') {
        await reminder.populate('relatedId', 'title expectedValue stage');
      }
    }
    return reminders;
  }

  async create(data: any, organizationId: Types.ObjectId) {
    const reminder = new Reminder({ ...data, organizationId });
    await reminder.save();
    await reminder.populate('assigneeId', 'name email');
    if (reminder.relatedTo === 'contact') {
      await reminder.populate('relatedId', 'firstName lastName email');
    } else if (reminder.relatedTo === 'lead') {
      await reminder.populate('relatedId', 'title expectedValue');
    }
    return reminder;
  }

  async complete(id: string, organizationId: Types.ObjectId) {
    const reminder = await Reminder.findOneAndUpdate(
      { _id: id, organizationId },
      { status: 'completed' },
      { new: true }
    ).populate('assigneeId', 'name email');
    return reminder;
  }

  async delete(id: string, organizationId: Types.ObjectId) {
    return await Reminder.findOneAndDelete({ _id: id, organizationId });
  }
}

export const reminderService = new ReminderService();