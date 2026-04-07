import { Document, Types } from 'mongoose';

export interface IUser {
  name: string;
  email: string;
  password: string;
  role: 'org_admin' | 'standard_user' | 'read_only';
  status: 'pending' | 'active' | 'inactive';
  organizationId?: Types.ObjectId;
  invitationToken?: string;
  invitationSentAt?: Date;
  lastLoginAt?: Date;
  emailVerified: boolean;        // ← NOUVEAU
  otpCode?: string;              // ← NOUVEAU
  otpExpiresAt?: Date;           // ← NOUVEAU
  createdAt: Date;
  updatedAt: Date;
}

export interface IUserDocument extends IUser, Document {
  comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface IRegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface ILoginInput {
  email: string;
  password: string;
}

export interface IAuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    organizationId?: string;
  };
}