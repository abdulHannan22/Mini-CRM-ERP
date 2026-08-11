import { prisma } from '../utils/prisma';
import { CustomerStatus, ChallanStatus } from '../types';

export const getDashboardSummary = async () => {
  const [
    totalCustomers,
    activeCustomers,
    totalProducts,
    allProducts,
    draftChallans,
    confirmedChallans,
    recentMovements,
    upcomingFollowUps,
  ] = await Promise.all([
    prisma.customer.count(),
    prisma.customer.count({ where: { status: CustomerStatus.ACTIVE } }),
    prisma.product.count(),
    prisma.product.findMany({ select: { id: true, productName: true, sku: true, currentStock: true, minimumStockAlert: true, unitPrice: true } }),
    prisma.salesChallan.count({ where: { status: ChallanStatus.DRAFT } }),
    prisma.salesChallan.count({ where: { status: ChallanStatus.CONFIRMED } }),
    prisma.stockMovement.findMany({
      take: 8,
      orderBy: { createdAt: 'desc' },
      include: {
        product: { select: { productName: true, sku: true } },
        creator: { select: { name: true } },
      },
    }),
    prisma.customer.findMany({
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

  const lowStockProducts = allProducts.filter(
    (p) => p.currentStock <= p.minimumStockAlert
  );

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
