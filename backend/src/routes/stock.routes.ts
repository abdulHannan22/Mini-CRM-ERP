import { Router } from 'express';
import * as stockController from '../controllers/stock.controller';
import { authenticateToken, authorizeRoles } from '../middleware/auth';
import { validateRequest } from '../middleware/validate';
import { createStockMovementSchema } from '../validators/stock.validator';
import { Role } from '../types';

const router = Router();

router.use(authenticateToken);

router.post(
  '/',
  authorizeRoles(Role.ADMIN, Role.WAREHOUSE),
  validateRequest(createStockMovementSchema),
  stockController.createStockMovement
);

router.get('/', stockController.getStockMovements);

export default router;
