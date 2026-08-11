import { ChallanStatus } from '../types';
export declare const createChallan: (customerId: string, itemsInput: {
    productId: string;
    quantity: number;
}[], userId: string) => Promise<{
    creator: {
        id: string;
        name: string;
    };
    customer: {
        id: string;
        customerName: string;
        businessName: string;
    };
    items: {
        id: string;
        quantity: number;
        productId: string;
        productNameSnapshot: string;
        skuSnapshot: string;
        unitPriceSnapshot: number;
        challanId: string;
    }[];
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    status: string;
    createdBy: string;
    challanNumber: string;
    customerId: string;
    totalQuantity: number;
}>;
export declare const getChallans: (query: {
    page?: string;
    limit?: string;
    search?: string;
    status?: ChallanStatus;
    customerId?: string;
}) => Promise<{
    challans: ({
        creator: {
            id: string;
            name: string;
        };
        customer: {
            id: string;
            customerName: string;
            mobile: string;
            businessName: string;
        };
        items: {
            id: string;
            quantity: number;
            productId: string;
            productNameSnapshot: string;
            skuSnapshot: string;
            unitPriceSnapshot: number;
            challanId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        createdBy: string;
        challanNumber: string;
        customerId: string;
        totalQuantity: number;
    })[];
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}>;
export declare const getChallanById: (id: string) => Promise<{
    creator: {
        id: string;
        email: string;
        name: string;
    };
    customer: {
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
    };
    items: ({
        product: {
            id: string;
            currentStock: number;
            warehouseLocation: string;
        };
    } & {
        id: string;
        quantity: number;
        productId: string;
        productNameSnapshot: string;
        skuSnapshot: string;
        unitPriceSnapshot: number;
        challanId: string;
    })[];
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    status: string;
    createdBy: string;
    challanNumber: string;
    customerId: string;
    totalQuantity: number;
}>;
export declare const updateChallan: (id: string, customerId?: string, itemsInput?: {
    productId: string;
    quantity: number;
}[]) => Promise<{
    customer: {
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
    };
    items: {
        id: string;
        quantity: number;
        productId: string;
        productNameSnapshot: string;
        skuSnapshot: string;
        unitPriceSnapshot: number;
        challanId: string;
    }[];
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    status: string;
    createdBy: string;
    challanNumber: string;
    customerId: string;
    totalQuantity: number;
}>;
export declare const confirmChallan: (id: string, userId: string) => Promise<{
    customer: {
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
    };
    items: {
        id: string;
        quantity: number;
        productId: string;
        productNameSnapshot: string;
        skuSnapshot: string;
        unitPriceSnapshot: number;
        challanId: string;
    }[];
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    status: string;
    createdBy: string;
    challanNumber: string;
    customerId: string;
    totalQuantity: number;
}>;
export declare const cancelChallan: (id: string, userId: string) => Promise<{
    customer: {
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
    };
    items: {
        id: string;
        quantity: number;
        productId: string;
        productNameSnapshot: string;
        skuSnapshot: string;
        unitPriceSnapshot: number;
        challanId: string;
    }[];
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    status: string;
    createdBy: string;
    challanNumber: string;
    customerId: string;
    totalQuantity: number;
}>;
