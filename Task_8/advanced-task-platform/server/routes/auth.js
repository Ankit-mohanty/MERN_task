import { Router } from 'express';
import { register, login, getMe } from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { registerSchema, loginSchema } from '../validations/schemas.js';
import { authRateLimiter } from '../middleware/security.js';
import { activityLogger } from '../middleware/requestLogger.js';

const router = Router();

router.post('/register', authRateLimiter, validate(registerSchema), activityLogger('auth'), register);
router.post('/login', authRateLimiter, validate(loginSchema), activityLogger('auth'), login);
router.get('/me', authenticate, getMe);

export default router;
