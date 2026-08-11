import { Router } from 'express';
import * as authController from '../controllers/auth.controller';
import { validateRequest } from '../middleware/validate';
import { loginSchema, registerSchema } from '../validators/auth.validator';
import { authenticateToken, authorizeRoles } from '../middleware/auth';
import { Role } from '../types';

const router = Router();

router.post('/login', validateRequest(loginSchema), authController.login);

router.post(
  '/register',
  authenticateToken,
  authorizeRoles(Role.ADMIN),
  validateRequest(registerSchema),
  authController.register
);

router.get('/me', authenticateToken, authController.getMe);

export default router;
