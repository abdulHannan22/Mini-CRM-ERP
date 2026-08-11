import { z } from 'zod';
import { Role } from '../types';
export declare const loginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
}, {
    email: string;
    password: string;
}>;
export declare const registerSchema: z.ZodObject<{
    name: z.ZodString;
    email: z.ZodString;
    password: z.ZodString;
    role: z.ZodNativeEnum<typeof Role>;
}, "strip", z.ZodTypeAny, {
    email: string;
    name: string;
    role: Role;
    password: string;
}, {
    email: string;
    name: string;
    role: Role;
    password: string;
}>;
