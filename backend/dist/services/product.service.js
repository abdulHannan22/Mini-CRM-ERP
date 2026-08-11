"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProduct = exports.updateProduct = exports.getProductById = exports.getProducts = exports.createProduct = void 0;
const prisma_1 = require("../utils/prisma");
const types_1 = require("../types");
const createProduct = async (data) => {
    const existingSku = await prisma_1.prisma.product.findUnique({
        where: { sku: data.sku },
    });
    if (existingSku) {
        throw new types_1.AppError(`Product with SKU '${data.sku}' already exists`, 400);
    }
    const product = await prisma_1.prisma.product.create({
        data: {
            productName: data.productName,
            sku: data.sku,
            category: data.category,
            unitPrice: data.unitPrice,
            currentStock: data.currentStock ?? 0,
            minimumStockAlert: data.minimumStockAlert ?? 10,
            warehouseLocation: data.warehouseLocation,
            imageUrl: data.imageUrl || null,
        },
    });
    return product;
};
exports.createProduct = createProduct;
const getProducts = async (query) => {
    const page = Math.max(1, parseInt(query.page || '1', 10));
    const limit = Math.max(1, parseInt(query.limit || '10', 10));
    const skip = (page - 1) * limit;
    const where = {};
    if (query.category) {
        where.category = { equals: query.category };
    }
    if (query.search) {
        const searchTerm = query.search.trim();
        where.OR = [
            { productName: { contains: searchTerm } },
            { sku: { contains: searchTerm } },
            { category: { contains: searchTerm } },
            { warehouseLocation: { contains: searchTerm } },
        ];
    }
    let products = await prisma_1.prisma.product.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        include: {
            _count: { select: { stockMovements: true, challanItems: true } },
        },
    });
    if (query.lowStock === 'true') {
        products = products.filter(p => p.currentStock <= p.minimumStockAlert);
    }
    const total = products.length;
    const paginatedProducts = products.slice(skip, skip + limit);
    return {
        products: paginatedProducts,
        meta: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
};
exports.getProducts = getProducts;
const getProductById = async (id) => {
    const product = await prisma_1.prisma.product.findUnique({
        where: { id },
        include: {
            stockMovements: {
                orderBy: { createdAt: 'desc' },
                take: 20,
                include: { creator: { select: { id: true, name: true } } },
            },
            challanItems: {
                take: 10,
                include: {
                    challan: {
                        select: { id: true, challanNumber: true, status: true, createdAt: true },
                    },
                },
            },
        },
    });
    if (!product) {
        throw new types_1.AppError('Product not found', 404);
    }
    return product;
};
exports.getProductById = getProductById;
const updateProduct = async (id, data) => {
    const existing = await prisma_1.prisma.product.findUnique({ where: { id } });
    if (!existing) {
        throw new types_1.AppError('Product not found', 404);
    }
    if (data.sku && data.sku !== existing.sku) {
        const skuCheck = await prisma_1.prisma.product.findUnique({ where: { sku: data.sku } });
        if (skuCheck) {
            throw new types_1.AppError(`Product with SKU '${data.sku}' already exists`, 400);
        }
    }
    const updated = await prisma_1.prisma.product.update({
        where: { id },
        data,
    });
    return updated;
};
exports.updateProduct = updateProduct;
const deleteProduct = async (id) => {
    const existing = await prisma_1.prisma.product.findUnique({ where: { id } });
    if (!existing) {
        throw new types_1.AppError('Product not found', 404);
    }
    await prisma_1.prisma.product.delete({ where: { id } });
    return { message: 'Product deleted successfully' };
};
exports.deleteProduct = deleteProduct;
