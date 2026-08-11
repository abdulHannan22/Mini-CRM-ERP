"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCustomerFollowUps = exports.addFollowUp = exports.deleteCustomer = exports.updateCustomer = exports.getCustomerById = exports.getCustomers = exports.createCustomer = void 0;
const prisma_1 = require("../utils/prisma");
const types_1 = require("../types");
const createCustomer = async (data, createdByUserId) => {
    const followUpDateObj = data.followUpDate ? new Date(data.followUpDate) : null;
    const customer = await prisma_1.prisma.customer.create({
        data: {
            customerName: data.customerName,
            mobile: data.mobile,
            email: data.email,
            businessName: data.businessName,
            gstNumber: data.gstNumber,
            customerType: data.customerType || types_1.CustomerType.WHOLESALE,
            address: data.address,
            status: data.status || types_1.CustomerStatus.LEAD,
            followUpDate: followUpDateObj,
            notes: data.notes,
            createdBy: createdByUserId,
        },
        include: {
            creator: { select: { id: true, name: true, email: true } },
        },
    });
    return customer;
};
exports.createCustomer = createCustomer;
const getCustomers = async (query) => {
    const page = Math.max(1, parseInt(query.page || '1', 10));
    const limit = Math.max(1, parseInt(query.limit || '10', 10));
    const skip = (page - 1) * limit;
    const where = {};
    if (query.status) {
        where.status = query.status;
    }
    if (query.customerType) {
        where.customerType = query.customerType;
    }
    if (query.search) {
        const searchTerm = query.search.trim();
        where.OR = [
            { customerName: { contains: searchTerm } },
            { mobile: { contains: searchTerm } },
            { businessName: { contains: searchTerm } },
            { email: { contains: searchTerm } },
        ];
    }
    const [total, customers] = await Promise.all([
        prisma_1.prisma.customer.count({ where }),
        prisma_1.prisma.customer.findMany({
            where,
            skip,
            take: limit,
            orderBy: { createdAt: 'desc' },
            include: {
                creator: { select: { id: true, name: true } },
                _count: { select: { followUps: true, challans: true } },
            },
        }),
    ]);
    return {
        customers,
        meta: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
};
exports.getCustomers = getCustomers;
const getCustomerById = async (id) => {
    const customer = await prisma_1.prisma.customer.findUnique({
        where: { id },
        include: {
            creator: { select: { id: true, name: true, email: true } },
            followUps: {
                orderBy: { createdAt: 'desc' },
                include: { creator: { select: { id: true, name: true } } },
            },
            challans: {
                orderBy: { createdAt: 'desc' },
                take: 10,
                select: {
                    id: true,
                    challanNumber: true,
                    totalQuantity: true,
                    status: true,
                    createdAt: true,
                },
            },
        },
    });
    if (!customer) {
        throw new types_1.AppError('Customer not found', 404);
    }
    return customer;
};
exports.getCustomerById = getCustomerById;
const updateCustomer = async (id, data) => {
    const existing = await prisma_1.prisma.customer.findUnique({ where: { id } });
    if (!existing) {
        throw new types_1.AppError('Customer not found', 404);
    }
    const followUpDateObj = data.followUpDate
        ? new Date(data.followUpDate)
        : data.followUpDate === null
            ? null
            : existing.followUpDate;
    const updated = await prisma_1.prisma.customer.update({
        where: { id },
        data: {
            ...data,
            followUpDate: followUpDateObj,
        },
        include: { creator: { select: { id: true, name: true } } },
    });
    return updated;
};
exports.updateCustomer = updateCustomer;
const deleteCustomer = async (id) => {
    const existing = await prisma_1.prisma.customer.findUnique({ where: { id } });
    if (!existing) {
        throw new types_1.AppError('Customer not found', 404);
    }
    await prisma_1.prisma.customer.delete({ where: { id } });
    return { message: 'Customer deleted successfully' };
};
exports.deleteCustomer = deleteCustomer;
const addFollowUp = async (customerId, note, followUpDate, createdByUserId) => {
    const customer = await prisma_1.prisma.customer.findUnique({ where: { id: customerId } });
    if (!customer) {
        throw new types_1.AppError('Customer not found', 404);
    }
    const followUpDateObj = new Date(followUpDate);
    const [followUp] = await prisma_1.prisma.$transaction([
        prisma_1.prisma.customerFollowUp.create({
            data: {
                customerId,
                note,
                followUpDate: followUpDateObj,
                createdBy: createdByUserId,
            },
            include: { creator: { select: { id: true, name: true } } },
        }),
        prisma_1.prisma.customer.update({
            where: { id: customerId },
            data: { followUpDate: followUpDateObj },
        }),
    ]);
    return followUp;
};
exports.addFollowUp = addFollowUp;
const getCustomerFollowUps = async (customerId) => {
    const customer = await prisma_1.prisma.customer.findUnique({ where: { id: customerId } });
    if (!customer) {
        throw new types_1.AppError('Customer not found', 404);
    }
    const followUps = await prisma_1.prisma.customerFollowUp.findMany({
        where: { customerId },
        orderBy: { createdAt: 'desc' },
        include: { creator: { select: { id: true, name: true } } },
    });
    return followUps;
};
exports.getCustomerFollowUps = getCustomerFollowUps;
