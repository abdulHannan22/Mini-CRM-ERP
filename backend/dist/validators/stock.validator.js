"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createStockMovementSchema = void 0;
const zod_1 = require("zod");
const types_1 = require("../types");
exports.createStockMovementSchema = zod_1.z.object({
    productId: zod_1.z.string().min(1, 'Product ID is required'),
    quantity: zod_1.z.number().int().positive('Quantity must be a positive integer'),
    movementType: zod_1.z.nativeEnum(types_1.MovementType),
    reason: zod_1.z.string().min(3, 'Reason is required'),
});
