import { z } from 'zod';
import { MovementType } from '../types';

export const createStockMovementSchema = z.object({
  productId: z.string().min(1, 'Product ID is required'),
  quantity: z.number().int().positive('Quantity must be a positive integer'),
  movementType: z.nativeEnum(MovementType),
  reason: z.string().min(3, 'Reason is required'),
});
