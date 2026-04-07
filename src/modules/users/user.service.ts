import { Types } from 'mongoose';
import { User } from '../auth/auth.model';
import crypto from 'crypto';

export class UserService {
  async getUsers(organizationId: Types.ObjectId) {
    return await User.find({ organizationId }).select('-password').sort({ createdAt: -1 });
  }

  async inviteUser(data: any, organizationId: Types.ObjectId) {
    const existing = await User.findOne({ email: data.email });
    if (existing) throw new Error('Email déjà utilisé');
    const invitationToken = crypto.randomBytes(32).toString('hex');
    const user = await User.create({
      name: data.name,
      email: data.email,
      password: crypto.randomBytes(16).toString('hex'),
      role: data.role,
      status: 'pending',
      organizationId,
      invitationToken,
      invitationSentAt: new Date(),
    });
    return user;
  }

  async updateRole(userId: string, organizationId: Types.ObjectId, newRole: string) {
    const adminCount = await User.countDocuments({ organizationId, role: 'org_admin', status: 'active' });
    const target = await User.findOne({ _id: userId, organizationId });
    if (!target) throw new Error('Utilisateur non trouvé');
    if (target.role === 'org_admin' && adminCount === 1 && newRole !== 'org_admin') {
      throw new Error('Impossible de changer le rôle du dernier administrateur');
    }
    target.role = newRole as any;
    await target.save();
    return target;
  }

  async deactivateUser(userId: string, organizationId: Types.ObjectId) {
    const adminCount = await User.countDocuments({ organizationId, role: 'org_admin', status: 'active' });
    const target = await User.findOne({ _id: userId, organizationId });
    if (!target) throw new Error('Utilisateur non trouvé');
    if (target.role === 'org_admin' && adminCount === 1) {
      throw new Error('Impossible de désactiver le dernier administrateur');
    }
    target.status = 'inactive';
    await target.save();
    return target;
  }

  async reactivateUser(userId: string, organizationId: Types.ObjectId) {
    const target = await User.findOne({ _id: userId, organizationId });
    if (!target) throw new Error('Utilisateur non trouvé');
    target.status = 'active';
    await target.save();
    return target;
  }
}

export const userService = new UserService();