import { z } from 'zod';
export declare const challanItemSchema: z.ZodObject<{
    productId: z.ZodString;
    quantity: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    quantity: number;
    productId: string;
}, {
    quantity: number;
    productId: string;
}>;
export declare const createChallanSchema: z.ZodObject<{
    customerId: z.ZodString;
    items: z.ZodArray<z.ZodObject<{
        productId: z.ZodString;
        quantity: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        quantity: number;
        productId: string;
    }, {
        quantity: number;
        productId: string;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    customerId: string;
    items: {
        quantity: number;
        productId: string;
    }[];
}, {
    customerId: string;
    items: {
        quantity: number;
        productId: string;
    }[];
}>;
export declare const updateChallanSchema: z.ZodObject<{
    customerId: z.ZodOptional<z.ZodString>;
    items: z.ZodOptional<z.ZodArray<z.ZodObject<{
        productId: z.ZodString;
        quantity: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        quantity: number;
        productId: string;
    }, {
        quantity: number;
        productId: string;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    customerId?: string | undefined;
    items?: {
        quantity: number;
        productId: string;
    }[] | undefined;
}, {
    customerId?: string | undefined;
    items?: {
        quantity: number;
        productId: string;
    }[] | undefined;
}>;
