import { z } from 'zod';
export declare const createProductSchema: z.ZodObject<{
    productName: z.ZodString;
    sku: z.ZodString;
    category: z.ZodString;
    unitPrice: z.ZodNumber;
    currentStock: z.ZodDefault<z.ZodNumber>;
    minimumStockAlert: z.ZodDefault<z.ZodNumber>;
    warehouseLocation: z.ZodString;
    imageUrl: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    productName: string;
    sku: string;
    category: string;
    unitPrice: number;
    currentStock: number;
    minimumStockAlert: number;
    warehouseLocation: string;
    imageUrl?: string | null | undefined;
}, {
    productName: string;
    sku: string;
    category: string;
    unitPrice: number;
    warehouseLocation: string;
    currentStock?: number | undefined;
    minimumStockAlert?: number | undefined;
    imageUrl?: string | null | undefined;
}>;
export declare const updateProductSchema: z.ZodObject<{
    productName: z.ZodOptional<z.ZodString>;
    sku: z.ZodOptional<z.ZodString>;
    category: z.ZodOptional<z.ZodString>;
    unitPrice: z.ZodOptional<z.ZodNumber>;
    currentStock: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
    minimumStockAlert: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
    warehouseLocation: z.ZodOptional<z.ZodString>;
    imageUrl: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
}, "strip", z.ZodTypeAny, {
    productName?: string | undefined;
    sku?: string | undefined;
    category?: string | undefined;
    unitPrice?: number | undefined;
    currentStock?: number | undefined;
    minimumStockAlert?: number | undefined;
    warehouseLocation?: string | undefined;
    imageUrl?: string | null | undefined;
}, {
    productName?: string | undefined;
    sku?: string | undefined;
    category?: string | undefined;
    unitPrice?: number | undefined;
    currentStock?: number | undefined;
    minimumStockAlert?: number | undefined;
    warehouseLocation?: string | undefined;
    imageUrl?: string | null | undefined;
}>;
