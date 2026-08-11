export declare const getDashboardSummary: () => Promise<{
    metrics: {
        totalCustomers: number;
        activeCustomers: number;
        totalProducts: number;
        lowStockProductsCount: number;
        draftChallans: number;
        confirmedChallans: number;
    };
    lowStockProducts: {
        id: string;
        productName: string;
        sku: string;
        unitPrice: number;
        currentStock: number;
        minimumStockAlert: number;
    }[];
    recentMovements: ({
        creator: {
            name: string;
        };
        product: {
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
    upcomingFollowUps: {
        id: string;
        status: string;
        customerName: string;
        mobile: string;
        businessName: string;
        followUpDate: Date | null;
        notes: string | null;
    }[];
}>;
