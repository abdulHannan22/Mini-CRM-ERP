export declare enum Role {
    ADMIN = "ADMIN",
    SALES = "SALES",
    WAREHOUSE = "WAREHOUSE",
    ACCOUNTS = "ACCOUNTS"
}
export declare enum CustomerType {
    RETAIL = "RETAIL",
    WHOLESALE = "WHOLESALE",
    DISTRIBUTOR = "DISTRIBUTOR"
}
export declare enum CustomerStatus {
    LEAD = "LEAD",
    ACTIVE = "ACTIVE",
    INACTIVE = "INACTIVE"
}
export declare enum MovementType {
    IN = "IN",
    OUT = "OUT"
}
export declare enum ChallanStatus {
    DRAFT = "DRAFT",
    CONFIRMED = "CONFIRMED",
    CANCELLED = "CANCELLED"
}
export interface UserPayload {
    userId: string;
    email: string;
    role: Role;
    name: string;
}
declare global {
    namespace Express {
        interface Request {
            user?: UserPayload;
        }
    }
}
export declare class AppError extends Error {
    statusCode: number;
    errors?: any[];
    constructor(message: string, statusCode?: number, errors?: any[]);
}
