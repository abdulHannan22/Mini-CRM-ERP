import { Router } from 'express';
import * as challanController from '../controllers/challan.controller';
import { authenticateToken, authorizeRoles } from '../middleware/auth';
import { validateRequest } from '../middleware/validate';
import {
  createChallanSchema,
  updateChallanSchema,
} from '../validators/challan.validator';
import { Role } from '../types';

const router = Router();

router.use(authenticateToken);

router.post(
  '/',
  authorizeRoles(Role.ADMIN, Role.SALES),
  validateRequest(createChallanSchema),
  challanController.createChallan
);

router.get('/', challanController.getChallans);
router.get('/:id', challanController.getChallanById);

router.put(
  '/:id',
  authorizeRoles(Role.ADMIN, Role.SALES),
  validateRequest(updateChallanSchema),
  challanController.updateChallan
);

router.post(
  '/:id/confirm',
  authorizeRoles(Role.ADMIN, Role.SALES, Role.WAREHOUSE, Role.ACCOUNTS),
  challanController.confirmChallan
);

router.post(
  '/:id/cancel',
  authorizeRoles(Role.ADMIN, Role.SALES, Role.ACCOUNTS),
  challanController.cancelChallan
);

export default router;
