import { z } from 'zod';

export const createProductSchema = z.object({
  productName: z.string().min(2, 'Product name is required'),
  sku: z.string().min(3, 'SKU must be at least 3 characters'),
  category: z.string().min(2, 'Category is required'),
  unitPrice: z.number().positive('Unit price must be positive'),
  currentStock: z.number().int().min(0, 'Current stock cannot be negative').default(0),
  minimumStockAlert: z.number().int().min(0, 'Minimum stock alert must be >= 0').default(10),
  warehouseLocation: z.string().min(2, 'Warehouse location is required'),
  imageUrl: z.string().url('Invalid image URL').optional().nullable(),
});

export const updateProductSchema = createProductSchema.partial();
