import { CustomerStatus, CustomerType } from '../types';
export declare const createCustomer: (data: any, createdByUserId: string) => Promise<{
    creator: {
        id: string;
        email: string;
        name: string;
    };
} & {
    id: string;
    email: string;
    createdAt: Date;
    updatedAt: Date;
    status: string;
    customerName: string;
    mobile: string;
    businessName: string;
    gstNumber: string;
    customerType: string;
    address: string;
    followUpDate: Date | null;
    notes: string | null;
    createdBy: string;
}>;
export declare const getCustomers: (query: {
    page?: string;
    limit?: string;
    search?: string;
    status?: CustomerStatus;
    customerType?: CustomerType;
}) => Promise<{
    customers: ({
        _count: {
            followUps: number;
            challans: number;
        };
        creator: {
            id: string;
            name: string;
        };
    } & {
        id: string;
        email: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        customerName: string;
        mobile: string;
        businessName: string;
        gstNumber: string;
        customerType: string;
        address: string;
        followUpDate: Date | null;
        notes: string | null;
        createdBy: string;
    })[];
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}>;
export declare const getCustomerById: (id: string) => Promise<{
    followUps: ({
        creator: {
            id: string;
            name: string;
        };
    } & {
        id: string;
        createdAt: Date;
        followUpDate: Date;
        createdBy: string;
        customerId: string;
        note: string;
    })[];
    challans: {
        id: string;
        createdAt: Date;
        status: string;
        challanNumber: string;
        totalQuantity: number;
    }[];
    creator: {
        id: string;
        email: string;
        name: string;
    };
} & {
    id: string;
    email: string;
    createdAt: Date;
    updatedAt: Date;
    status: string;
    customerName: string;
    mobile: string;
    businessName: string;
    gstNumber: string;
    customerType: string;
    address: string;
    followUpDate: Date | null;
    notes: string | null;
    createdBy: string;
}>;
export declare const updateCustomer: (id: string, data: any) => Promise<{
    creator: {
        id: string;
        name: string;
    };
} & {
    id: string;
    email: string;
    createdAt: Date;
    updatedAt: Date;
    status: string;
    customerName: string;
    mobile: string;
    businessName: string;
    gstNumber: string;
    customerType: string;
    address: string;
    followUpDate: Date | null;
    notes: string | null;
    createdBy: string;
}>;
export declare const deleteCustomer: (id: string) => Promise<{
    message: string;
}>;
export declare const addFollowUp: (customerId: string, note: string, followUpDate: string, createdByUserId: string) => Promise<{
    creator: {
        id: string;
        name: string;
    };
} & {
    id: string;
    createdAt: Date;
    followUpDate: Date;
    createdBy: string;
    customerId: string;
    note: string;
}>;
export declare const getCustomerFollowUps: (customerId: string) => Promise<({
    creator: {
        id: string;
        name: string;
    };
} & {
    id: string;
    createdAt: Date;
    followUpDate: Date;
    createdBy: string;
    customerId: string;
    note: string;
})[]>;
