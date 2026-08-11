import { Router } from 'express';
import * as productController from '../controllers/product.controller';
import { authenticateToken, authorizeRoles } from '../middleware/auth';
import { validateRequest } from '../middleware/validate';
import {
  createProductSchema,
  updateProductSchema,
} from '../validators/product.validator';
import { Role } from '../types';

const router = Router();

router.use(authenticateToken);

router.post(
  '/',
  authorizeRoles(Role.ADMIN, Role.WAREHOUSE),
  validateRequest(createProductSchema),
  productController.createProduct
);

router.get('/', productController.getProducts);
router.get('/:id', productController.getProductById);

router.put(
  '/:id',
  authorizeRoles(Role.ADMIN, Role.WAREHOUSE),
  validateRequest(updateProductSchema),
  productController.updateProduct
);

router.delete(
  '/:id',
  authorizeRoles(Role.ADMIN),
  productController.deleteProduct
);

export default router;
