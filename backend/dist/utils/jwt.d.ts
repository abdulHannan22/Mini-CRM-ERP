import { UserPayload } from '../types';
export declare const signToken: (payload: UserPayload) => string;
export declare const verifyToken: (token: string) => UserPayload;
