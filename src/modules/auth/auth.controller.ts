import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { User } from './auth.model';
import { authService } from './auth.service';
import { sendSuccess, sendError } from '../../shared/utils/response';
import { env } from '../../config/env';

export const register = async (req: Request, res: Response) => {
  try {
    const result = await authService.register(req.body);
    sendSuccess(res, result, 201);
  } catch (error: any) {
    sendError(res, error.message, 400);
  }
};

export const verifyOtp = async (req: Request, res: Response) => {
  try {
    const { email, otpCode } = req.body;
    if (!email || !otpCode) {
      return sendError(res, 'Email et code OTP requis', 400);
    }
    const result = await authService.verifyOtp(email, otpCode);
    sendSuccess(res, result);
  } catch (error: any) {
    sendError(res, error.message, 400);
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const result = await authService.login(req.body);
    sendSuccess(res, result);
  } catch (error: any) {
    sendError(res, error.message, 401);
  }
};

export const getProfile = async (req: any, res: Response) => {
  try {
    if (!req.user) return sendError(res, 'Non authentifié', 401);
    const user = await authService.getProfile(req.user.userId);
    sendSuccess(res, user);
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};

export const acceptInvite = async (req: Request, res: Response) => {
  try {
    const { token, password, name } = req.body;
    const user = await User.findOne({ invitationToken: token, status: 'pending' });
    if (!user) return sendError(res, 'Invitation invalide ou expirée', 400);

    user.password = password;
    user.name = name || user.name;
    user.status = 'active';
    user.emailVerified = true;   // ← important
    user.invitationToken = undefined;
    user.markModified('password');
    await user.save();

    const jwtToken = jwt.sign(
      { userId: user._id, email: user.email, role: user.role, organizationId: user.organizationId },
      env.jwtSecret,
      { expiresIn: env.jwtExpiresIn } as any
    );

    sendSuccess(res, { token: jwtToken, user });
  } catch (error: any) {
    sendError(res, error.message, 500);
  }
};