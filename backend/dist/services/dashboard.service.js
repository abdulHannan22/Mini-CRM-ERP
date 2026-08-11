"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboardSummary = void 0;
const prisma_1 = require("../utils/prisma");
const types_1 = require("../types");
const getDashboardSummary = async () => {
    const [totalCustomers, activeCustomers, totalProducts, allProducts, draftChallans, confirmedChallans, recentMovements, upcomingFollowUps,] = await Promise.all([
        prisma_1.prisma.customer.count(),
        prisma_1.prisma.customer.count({ where: { status: types_1.CustomerStatus.ACTIVE } }),
        prisma_1.prisma.product.count(),
        prisma_1.prisma.product.findMany({ select: { id: true, productName: true, sku: true, currentStock: true, minimumStockAlert: true, unitPrice: true } }),
        prisma_1.prisma.salesChallan.count({ where: { status: types_1.ChallanStatus.DRAFT } }),
        prisma_1.prisma.salesChallan.count({ where: { status: types_1.ChallanStatus.CONFIRMED } }),
        prisma_1.prisma.stockMovement.findMany({
            take: 8,
            orderBy: { createdAt: 'desc' },
            include: {
                product: { select: { productName: true, sku: true } },
                creator: { select: { name: true } },
            },
        }),
        prisma_1.prisma.customer.findMany({
            where: {
                followUpDate: {
                    not: null,
                },
            },
            take: 8,
            orderBy: { followUpDate: 'asc' },
            select: {
                id: true,
                customerName: true,
                businessName: true,
                mobile: true,
                status: true,
                followUpDate: true,
                notes: true,
            },
        }),
    ]);
    const lowStockProducts = allProducts.filter((p) => p.currentStock <= p.minimumStockAlert);
    return {
        metrics: {
            totalCustomers,
            activeCustomers,
            totalProducts,
            lowStockProductsCount: lowStockProducts.length,
            draftChallans,
            confirmedChallans,
        },
        lowStockProducts,
        recentMovements,
        upcomingFollowUps,
    };
};
exports.getDashboardSummary = getDashboardSummary;
