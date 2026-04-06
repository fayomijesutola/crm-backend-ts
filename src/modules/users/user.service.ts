import { Types } from 'mongoose';
import { User } from '../auth/auth.model';

export class UserService {
  async getUsers(organizationId: Types.ObjectId) {
    return await User.find({ organizationId }).select('-password').sort({ createdAt: -1 });
  }
}

export const userService = new UserService();