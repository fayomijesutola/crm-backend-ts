import mongoose, { Schema } from 'mongoose';
import bcrypt from 'bcryptjs';
import { IUserDocument } from './auth.types';

const userSchema = new Schema<IUserDocument>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['org_admin', 'standard_user', 'read_only'], default: 'standard_user' },
    status: { type: String, enum: ['pending', 'active', 'inactive'], default: 'active' },
    organizationId: { type: Schema.Types.ObjectId, ref: 'Organization' },
    invitationToken: { type: String },
    invitationSentAt: { type: Date },
    lastLoginAt: { type: Date },
    // 🔐 NOUVEAUX CHAMPS POUR OTP
    emailVerified: { type: Boolean, default: false },
    otpCode: { type: String },
    otpExpiresAt: { type: Date },
  },
  { timestamps: true }
);

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

export const User = mongoose.model<IUserDocument>('User', userSchema);