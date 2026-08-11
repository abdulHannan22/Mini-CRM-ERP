"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getStockMovements = exports.createStockMovement = void 0;
const prisma_1 = require("../utils/prisma");
const types_1 = require("../types");
const createStockMovement = async (productId, quantity, movementType, reason, userId) => {
    const product = await prisma_1.prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
        throw new types_1.AppError('Product not found', 404);
    }
    if (movementType === types_1.MovementType.OUT && product.currentStock < quantity) {
        throw new types_1.AppError(`Insufficient stock for product '${product.productName}'. Current stock: ${product.currentStock}, requested: ${quantity}`, 400);
    }
    const stockDelta = movementType === types_1.MovementType.IN ? quantity : -quantity;
    const newStock = product.currentStock + stockDelta;
    const result = await prisma_1.prisma.$transaction(async (tx) => {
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
exports.createStockMovement = createStockMovement;
const getStockMovements = async (query) => {
    const page = Math.max(1, parseInt(query.page || '1', 10));
    const limit = Math.max(1, parseInt(query.limit || '10', 10));
    const skip = (page - 1) * limit;
    const where = {};
    if (query.productId) {
        where.productId = query.productId;
    }
    if (query.movementType) {
        where.movementType = query.movementType;
    }
    const [total, movements] = await Promise.all([
        prisma_1.prisma.stockMovement.count({ where }),
        prisma_1.prisma.stockMovement.findMany({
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
exports.getStockMovements = getStockMovements;
