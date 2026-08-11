import { z } from 'zod';
import { CustomerType, CustomerStatus } from '../types';
export declare const createCustomerSchema: z.ZodObject<{
    customerName: z.ZodString;
    mobile: z.ZodString;
    email: z.ZodString;
    businessName: z.ZodString;
    gstNumber: z.ZodString;
    customerType: z.ZodDefault<z.ZodNativeEnum<typeof CustomerType>>;
    address: z.ZodString;
    status: z.ZodDefault<z.ZodNativeEnum<typeof CustomerStatus>>;
    followUpDate: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    notes: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    email: string;
    status: CustomerStatus;
    customerName: string;
    mobile: string;
    businessName: string;
    gstNumber: string;
    customerType: CustomerType;
    address: string;
    followUpDate?: string | null | undefined;
    notes?: string | null | undefined;
}, {
    email: string;
    customerName: string;
    mobile: string;
    businessName: string;
    gstNumber: string;
    address: string;
    status?: CustomerStatus | undefined;
    customerType?: CustomerType | undefined;
    followUpDate?: string | null | undefined;
    notes?: string | null | undefined;
}>;
export declare const updateCustomerSchema: z.ZodObject<{
    customerName: z.ZodOptional<z.ZodString>;
    mobile: z.ZodOptional<z.ZodString>;
    email: z.ZodOptional<z.ZodString>;
    businessName: z.ZodOptional<z.ZodString>;
    gstNumber: z.ZodOptional<z.ZodString>;
    customerType: z.ZodOptional<z.ZodDefault<z.ZodNativeEnum<typeof CustomerType>>>;
    address: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodDefault<z.ZodNativeEnum<typeof CustomerStatus>>>;
    followUpDate: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    notes: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
}, "strip", z.ZodTypeAny, {
    email?: string | undefined;
    status?: CustomerStatus | undefined;
    customerName?: string | undefined;
    mobile?: string | undefined;
    businessName?: string | undefined;
    gstNumber?: string | undefined;
    customerType?: CustomerType | undefined;
    address?: string | undefined;
    followUpDate?: string | null | undefined;
    notes?: string | null | undefined;
}, {
    email?: string | undefined;
    status?: CustomerStatus | undefined;
    customerName?: string | undefined;
    mobile?: string | undefined;
    businessName?: string | undefined;
    gstNumber?: string | undefined;
    customerType?: CustomerType | undefined;
    address?: string | undefined;
    followUpDate?: string | null | undefined;
    notes?: string | null | undefined;
}>;
export declare const createFollowUpSchema: z.ZodObject<{
    note: z.ZodString;
    followUpDate: z.ZodEffects<z.ZodString, string, string>;
}, "strip", z.ZodTypeAny, {
    followUpDate: string;
    note: string;
}, {
    followUpDate: string;
    note: string;
}>;
