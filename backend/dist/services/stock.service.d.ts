import { MovementType } from '../types';
export declare const createStockMovement: (productId: string, quantity: number, movementType: MovementType, reason: string, userId: string) => Promise<{
    movement: {
        creator: {
            id: string;
            name: string;
        };
        product: {
            id: string;
            productName: string;
            sku: string;
            currentStock: number;
        };
    } & {
        id: string;
        createdAt: Date;
        createdBy: string;
        quantity: number;
        movementType: string;
        reason: string;
        productId: string;
    };
    updatedProduct: {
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
    };
}>;
export declare const getStockMovements: (query: {
    page?: string;
    limit?: string;
    productId?: string;
    movementType?: MovementType;
}) => Promise<{
    movements: ({
        creator: {
            id: string;
            name: string;
        };
        product: {
            id: string;
            productName: string;
            sku: string;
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
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}>;
