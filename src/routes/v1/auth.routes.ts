import { Router } from 'express';
import { register, verifyOtp, login, getProfile, acceptInvite } from '../../modules/auth/auth.controller';
import { authMiddleware } from '../../shared/middleware/auth.middleware';
import { validate } from '../../shared/middleware/validation.middleware';
import { registerValidation, loginValidation } from '../../shared/validations';

const router = Router();

router.post('/register', registerValidation, validate, register);
router.post('/verify-otp', verifyOtp);
router.post('/login', loginValidation, validate, login);
router.get('/profile', authMiddleware, getProfile);
router.post('/accept-invite', acceptInvite);   // ← ajout

export default router;