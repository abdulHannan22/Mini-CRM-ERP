import { Response } from 'express';
export interface ApiResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
    meta?: any;
    errors?: any[];
}
export declare const sendSuccess: <T>(res: Response, message: string, data?: T, statusCode?: number, meta?: any) => Response<any, Record<string, any>>;
export declare const sendError: (res: Response, message: string, statusCode?: number, errors?: any[]) => Response<any, Record<string, any>>;
