import { Types } from 'mongoose';
import { Contact } from './contact.model';

export class ContactService {
  async findAll(organizationId: Types.ObjectId, status?: string) {
    const filter: any = { organizationId };
    if (status && status !== 'all') filter.status = status;
    return await Contact.find(filter)
      .populate('ownerId', 'name email')
      .sort({ createdAt: -1 });
  }

  async findById(id: string, organizationId: Types.ObjectId) {
    return await Contact.findOne({ _id: id, organizationId }).populate('ownerId', 'name email');
  }

  async create(data: any, ownerId: Types.ObjectId, organizationId: Types.ObjectId) {
    const contact = new Contact({ ...data, ownerId, organizationId });
    await contact.save();
    return await contact.populate('ownerId', 'name email');
  }

  async update(id: string, data: any, organizationId: Types.ObjectId) {
    return await Contact.findOneAndUpdate({ _id: id, organizationId }, data, { new: true }).populate('ownerId', 'name email');
  }

  async archive(id: string, organizationId: Types.ObjectId) {
    return await Contact.findOneAndUpdate({ _id: id, organizationId }, { status: 'archived' }, { new: true });
  }

  async restore(id: string, organizationId: Types.ObjectId) {
    return await Contact.findOneAndUpdate({ _id: id, organizationId }, { status: 'active' }, { new: true });
  }
}

export const contactService = new ContactService();