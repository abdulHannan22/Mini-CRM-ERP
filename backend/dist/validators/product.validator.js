"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProductSchema = exports.createProductSchema = void 0;
const zod_1 = require("zod");
exports.createProductSchema = zod_1.z.object({
    productName: zod_1.z.string().min(2, 'Product name is required'),
    sku: zod_1.z.string().min(3, 'SKU must be at least 3 characters'),
    category: zod_1.z.string().min(2, 'Category is required'),
    unitPrice: zod_1.z.number().positive('Unit price must be positive'),
    currentStock: zod_1.z.number().int().min(0, 'Current stock cannot be negative').default(0),
    minimumStockAlert: zod_1.z.number().int().min(0, 'Minimum stock alert must be >= 0').default(10),
    warehouseLocation: zod_1.z.string().min(2, 'Warehouse location is required'),
    imageUrl: zod_1.z.string().url('Invalid image URL').optional().nullable(),
});
exports.updateProductSchema = exports.createProductSchema.partial();
