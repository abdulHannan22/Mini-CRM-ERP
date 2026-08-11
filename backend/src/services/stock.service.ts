import { prisma } from '../utils/prisma';
import { AppError, MovementType } from '../types';
import { Prisma } from '@prisma/client';

export const createStockMovement = async (
  productId: string,
  quantity: number,
  movementType: MovementType,
  reason: string,
  userId: string
) => {
  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) {
    throw new AppError('Product not found', 404);
  }

  if (movementType === MovementType.OUT && product.currentStock < quantity) {
    throw new AppError(
      `Insufficient stock for product '${product.productName}'. Current stock: ${product.currentStock}, requested: ${quantity}`,
      400
    );
  }

  const stockDelta = movementType === MovementType.IN ? quantity : -quantity;
  const newStock = product.currentStock + stockDelta;

  const result = await prisma.$transaction(async (tx) => {
    const movement = await tx.stockMovement.create({
      data: {
        productId,
        quantity,
        movementType,
        reason,
        createdBy: userId,
      },
      include: {
        product: { select: { id: true, productName: true, sku: true, currentStock: true } },
        creator: { select: { id: true, name: true } },
      },
    });

    const updatedProduct = await tx.product.update({
      where: { id: productId },
      data: { currentStock: newStock },
    });

    return { movement, updatedProduct };
  });

  return result;
};

export const getStockMovements = async (query: {
  page?: string;
  limit?: string;
  productId?: string;
  movementType?: MovementType;
}) => {
  const page = Math.max(1, parseInt(query.page || '1', 10));
  const limit = Math.max(1, parseInt(query.limit || '10', 10));
  const skip = (page - 1) * limit;

  const where: Prisma.StockMovementWhereInput = {};

  if (query.productId) {
    where.productId = query.productId;
  }

  if (query.movementType) {
    where.movementType = query.movementType;
  }

  const [total, movements] = await Promise.all([
    prisma.stockMovement.count({ where }),
    prisma.stockMovement.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        product: { select: { id: true, productName: true, sku: true } },
        creator: { select: { id: true, name: true } },
      },
    }),
  ]);

  return {
    movements,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};
