import { Role } from '../types';
export declare const loginUser: (email: string, plainPassword: string) => Promise<{
    token: string;
    user: {
        id: string;
        name: string;
        email: string;
        role: Role;
        createdAt: Date;
    };
}>;
export declare const registerUser: (name: string, email: string, plainPassword: string, role: Role) => Promise<{
    id: string;
    name: string;
    email: string;
    role: Role;
    createdAt: Date;
}>;
export declare const getCurrentUser: (userId: string) => Promise<{
    id: string;
    email: string;
    name: string;
    role: string;
    createdAt: Date;
    updatedAt: Date;
}>;
