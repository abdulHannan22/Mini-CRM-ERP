"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelChallan = exports.confirmChallan = exports.updateChallan = exports.getChallanById = exports.getChallans = exports.createChallan = void 0;
const prisma_1 = require("../utils/prisma");
const types_1 = require("../types");
const generateChallanNumber = async () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const prefix = `CH-${year}${month}${day}`;
    const countToday = await prisma_1.prisma.salesChallan.count({
        where: {
            challanNumber: {
                startsWith: prefix,
            },
        },
    });
    const nextSeq = String(countToday + 1).padStart(4, '0');
    return `${prefix}-${nextSeq}`;
};
const createChallan = async (customerId, itemsInput, userId) => {
    const customer = await prisma_1.prisma.customer.findUnique({ where: { id: customerId } });
    if (!customer) {
        throw new types_1.AppError('Customer not found', 404);
    }
    const productIds = itemsInput.map((i) => i.productId);
    const products = await prisma_1.prisma.product.findMany({
        where: { id: { in: productIds } },
    });
    if (products.length !== productIds.length) {
        throw new types_1.AppError('One or more invalid product IDs provided', 400);
    }
    const productMap = new Map(products.map((p) => [p.id, p]));
    let totalQuantity = 0;
    const itemsData = itemsInput.map((item) => {
        const prod = productMap.get(item.productId);
        totalQuantity += item.quantity;
        return {
            productId: prod.id,
            productNameSnapshot: prod.productName,
            skuSnapshot: prod.sku,
            unitPriceSnapshot: prod.unitPrice,
            quantity: item.quantity,
        };
    });
    const challanNumber = await generateChallanNumber();
    const challan = await prisma_1.prisma.salesChallan.create({
        data: {
            challanNumber,
            customerId,
            totalQuantity,
            status: types_1.ChallanStatus.DRAFT,
            createdBy: userId,
            items: {
                create: itemsData,
            },
        },
        include: {
            customer: { select: { id: true, customerName: true, businessName: true } },
            creator: { select: { id: true, name: true } },
            items: true,
        },
    });
    return challan;
};
exports.createChallan = createChallan;
const getChallans = async (query) => {
    const page = Math.max(1, parseInt(query.page || '1', 10));
    const limit = Math.max(1, parseInt(query.limit || '10', 10));
    const skip = (page - 1) * limit;
    const where = {};
    if (query.status) {
        where.status = query.status;
    }
    if (query.customerId) {
        where.customerId = query.customerId;
    }
    if (query.search) {
        const term = query.search.trim();
        where.OR = [
            { challanNumber: { contains: term } },
            { customer: { customerName: { contains: term } } },
            { customer: { businessName: { contains: term } } },
        ];
    }
    const [total, challans] = await Promise.all([
        prisma_1.prisma.salesChallan.count({ where }),
        prisma_1.prisma.salesChallan.findMany({
            where,
            skip,
            take: limit,
            orderBy: { createdAt: 'desc' },
            include: {
                customer: { select: { id: true, customerName: true, businessName: true, mobile: true } },
                creator: { select: { id: true, name: true } },
                items: true,
            },
        }),
    ]);
    return {
        challans,
        meta: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
};
exports.getChallans = getChallans;
const getChallanById = async (id) => {
    const challan = await prisma_1.prisma.salesChallan.findUnique({
        where: { id },
        include: {
            customer: true,
            creator: { select: { id: true, name: true, email: true } },
            items: {
                include: {
                    product: { select: { id: true, currentStock: true, warehouseLocation: true } },
                },
            },
        },
    });
    if (!challan) {
        throw new types_1.AppError('Sales Challan not found', 404);
    }
    return challan;
};
exports.getChallanById = getChallanById;
const updateChallan = async (id, customerId, itemsInput) => {
    const existing = await prisma_1.prisma.salesChallan.findUnique({
        where: { id },
        include: { items: true },
    });
    if (!existing) {
        throw new types_1.AppError('Sales Challan not found', 404);
    }
    if (existing.status !== types_1.ChallanStatus.DRAFT) {
        throw new types_1.AppError('Only DRAFT challans can be modified', 400);
    }
    if (customerId) {
        const cust = await prisma_1.prisma.customer.findUnique({ where: { id: customerId } });
        if (!cust)
            throw new types_1.AppError('Customer not found', 404);
    }
    if (itemsInput && itemsInput.length > 0) {
        const productIds = itemsInput.map((i) => i.productId);
        const products = await prisma_1.prisma.product.findMany({ where: { id: { in: productIds } } });
        if (products.length !== productIds.length) {
            throw new types_1.AppError('Invalid product selection in items', 400);
        }
        const productMap = new Map(products.map((p) => [p.id, p]));
        let totalQuantity = 0;
        const itemsData = itemsInput.map((item) => {
            const prod = productMap.get(item.productId);
            totalQuantity += item.quantity;
            return {
                productId: prod.id,
                productNameSnapshot: prod.productName,
                skuSnapshot: prod.sku,
                unitPriceSnapshot: prod.unitPrice,
                quantity: item.quantity,
            };
        });
        await prisma_1.prisma.salesChallanItem.deleteMany({ where: { challanId: id } });
        const updated = await prisma_1.prisma.salesChallan.update({
            where: { id },
            data: {
                customerId: customerId || existing.customerId,
                totalQuantity,
                items: {
                    create: itemsData,
                },
            },
            include: { customer: true, items: true },
        });
        return updated;
    }
    const updated = await prisma_1.prisma.salesChallan.update({
        where: { id },
        data: { customerId: customerId || existing.customerId },
        include: { customer: true, items: true },
    });
    return updated;
};
exports.updateChallan = updateChallan;
const confirmChallan = async (id, userId) => {
    const challan = await prisma_1.prisma.salesChallan.findUnique({
        where: { id },
        include: { items: { include: { product: true } } },
    });
    if (!challan) {
        throw new types_1.AppError('Sales Challan not found', 404);
    }
    if (challan.status === types_1.ChallanStatus.CONFIRMED) {
        throw new types_1.AppError('Sales Challan is already confirmed', 400);
    }
    if (challan.status === types_1.ChallanStatus.CANCELLED) {
        throw new types_1.AppError('Cancelled challan cannot be confirmed', 400);
    }
    // Stock check validation requirement: return HTTP 400 "Insufficient stock for product X"
    for (const item of challan.items) {
        if (item.product.currentStock < item.quantity) {
            throw new types_1.AppError(`Insufficient stock for product ${item.productNameSnapshot}`, 400);
        }
    }
    // Atomic confirmation transaction
    const result = await prisma_1.prisma.$transaction(async (tx) => {
        for (const item of challan.items) {
            await tx.product.update({
                where: { id: item.productId },
                data: { currentStock: { decrement: item.quantity } },
            });
            await tx.stockMovement.create({
                data: {
                    productId: item.productId,
                    quantity: item.quantity,
                    movementType: types_1.MovementType.OUT,
                    reason: `Sales Challan ${challan.challanNumber}`,
                    createdBy: userId,
                },
            });
        }
        const updatedChallan = await tx.salesChallan.update({
            where: { id },
            data: { status: types_1.ChallanStatus.CONFIRMED },
            include: { customer: true, items: true },
        });
        return updatedChallan;
    });
    return result;
};
exports.confirmChallan = confirmChallan;
const cancelChallan = async (id, userId) => {
    const challan = await prisma_1.prisma.salesChallan.findUnique({
        where: { id },
        include: { items: true },
    });
    if (!challan) {
        throw new types_1.AppError('Sales Challan not found', 404);
    }
    if (challan.status === types_1.ChallanStatus.CANCELLED) {
        throw new types_1.AppError('Sales Challan is already cancelled', 400);
    }
    const isAlreadyConfirmed = challan.status === types_1.ChallanStatus.CONFIRMED;
    const result = await prisma_1.prisma.$transaction(async (tx) => {
        if (isAlreadyConfirmed) {
            for (const item of challan.items) {
                await tx.product.update({
                    where: { id: item.productId },
                    data: { currentStock: { increment: item.quantity } },
                });
                await tx.stockMovement.create({
                    data: {
                        productId: item.productId,
                        quantity: item.quantity,
                        movementType: types_1.MovementType.IN,
                        reason: `Challan ${challan.challanNumber} Cancelled - Stock Restored`,
                        createdBy: userId,
                    },
                });
            }
        }
        const updatedChallan = await tx.salesChallan.update({
            where: { id },
            data: { status: types_1.ChallanStatus.CANCELLED },
            include: { customer: true, items: true },
        });
        return updatedChallan;
    });
    return result;
};
exports.cancelChallan = cancelChallan;
