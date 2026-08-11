import { Router } from 'express';
import * as customerController from '../controllers/customer.controller';
import { authenticateToken, authorizeRoles } from '../middleware/auth';
import { validateRequest } from '../middleware/validate';
import {
  createCustomerSchema,
  updateCustomerSchema,
  createFollowUpSchema,
} from '../validators/customer.validator';
import { Role } from '../types';

const router = Router();

router.use(authenticateToken);

router.post(
  '/',
  authorizeRoles(Role.ADMIN, Role.SALES),
  validateRequest(createCustomerSchema),
  customerController.createCustomer
);

router.get('/', customerController.getCustomers);
router.get('/:id', customerController.getCustomerById);

router.put(
  '/:id',
  authorizeRoles(Role.ADMIN, Role.SALES),
  validateRequest(updateCustomerSchema),
  customerController.updateCustomer
);

router.delete(
  '/:id',
  authorizeRoles(Role.ADMIN),
  customerController.deleteCustomer
);

router.post(
  '/:id/followups',
  authorizeRoles(Role.ADMIN, Role.SALES),
  validateRequest(createFollowUpSchema),
  customerController.addFollowUp
);

router.get('/:id/followups', customerController.getFollowUps);

export default router;
