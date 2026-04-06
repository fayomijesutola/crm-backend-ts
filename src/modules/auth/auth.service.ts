import jwt from 'jsonwebtoken';
import { User } from './auth.model';
import { env } from '../../config/env';
import { IRegisterInput, ILoginInput } from './auth.types';

export class AuthService {
  async register(data: IRegisterInput) {
    const existingUser = await User.findOne({ email: data.email });
    if (existingUser) throw new Error('Cet email est déjà utilisé');

    const user = await User.create({
      name: data.name,
      email: data.email,
      password: data.password,
      status: 'active',
    });

    // Correction jwt.sign
    const token = jwt.sign(
      { userId: user._id, email: user.email, role: user.role, organizationId: user.organizationId },
      env.jwtSecret,
      { expiresIn: '7d' as any }
    );

    return {
      token,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
        organizationId: user.organizationId?.toString(),
      },
    };
  }

  async login(data: ILoginInput) {
    const user = await User.findOne({ email: data.email });
    if (!user) throw new Error('Email ou mot de passe incorrect');

    const isPasswordValid = await user.comparePassword(data.password);
    if (!isPasswordValid) throw new Error('Email ou mot de passe incorrect');

    if (user.status !== 'active') throw new Error('Compte désactivé');

    user.lastLoginAt = new Date();
    await user.save();

    // Correction jwt.sign
    const token = jwt.sign(
      { userId: user._id, email: user.email, role: user.role, organizationId: user.organizationId },
      env.jwtSecret,
      { expiresIn: '7d' as any }
    );

    return {
      token,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
        organizationId: user.organizationId?.toString(),
      },
    };
  }

  async getProfile(userId: string) {
    const user = await User.findById(userId).select('-password');
    if (!user) throw new Error('Utilisateur non trouvé');
    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      organizationId: user.organizationId?.toString(),
    };
  }
}

export const authService = new AuthService();