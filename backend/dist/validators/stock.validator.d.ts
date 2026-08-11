import { z } from 'zod';
import { MovementType } from '../types';
export declare const createStockMovementSchema: z.ZodObject<{
    productId: z.ZodString;
    quantity: z.ZodNumber;
    movementType: z.ZodNativeEnum<typeof MovementType>;
    reason: z.ZodString;
}, "strip", z.ZodTypeAny, {
    quantity: number;
    movementType: MovementType;
    reason: string;
    productId: string;
}, {
    quantity: number;
    movementType: MovementType;
    reason: string;
    productId: string;
}>;
