export declare const createProduct: (data: any) => Promise<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    productName: string;
    sku: string;
    category: string;
    unitPrice: number;
    currentStock: number;
    minimumStockAlert: number;
    warehouseLocation: string;
    imageUrl: string | null;
}>;
export declare const getProducts: (query: {
    page?: string;
    limit?: string;
    search?: string;
    category?: string;
    lowStock?: string;
}) => Promise<{
    products: ({
        _count: {
            stockMovements: number;
            challanItems: number;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        productName: string;
        sku: string;
        category: string;
        unitPrice: number;
        currentStock: number;
        minimumStockAlert: number;
        warehouseLocation: string;
        imageUrl: string | null;
    })[];
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}>;
export declare const getProductById: (id: string) => Promise<{
    stockMovements: ({
        creator: {
            id: string;
            name: string;
        };
    } & {
        id: string;
        createdAt: Date;
        createdBy: string;
        quantity: number;
        movementType: string;
        reason: string;
        productId: string;
    })[];
    challanItems: ({
        challan: {
            id: string;
            createdAt: Date;
            status: string;
            challanNumber: string;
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
    productName: string;
    sku: string;
    category: string;
    unitPrice: number;
    currentStock: number;
    minimumStockAlert: number;
    warehouseLocation: string;
    imageUrl: string | null;
}>;
export declare const updateProduct: (id: string, data: any) => Promise<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    productName: string;
    sku: string;
    category: string;
    unitPrice: number;
    currentStock: number;
    minimumStockAlert: number;
    warehouseLocation: string;
    imageUrl: string | null;
}>;
export declare const deleteProduct: (id: string) => Promise<{
    message: string;
}>;
