"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCurrentUser = exports.registerUser = exports.loginUser = void 0;
const prisma_1 = require("../utils/prisma");
const password_1 = require("../utils/password");
const jwt_1 = require("../utils/jwt");
const types_1 = require("../types");
const loginUser = async (email, plainPassword) => {
    const user = await prisma_1.prisma.user.findUnique({
        where: { email: email.toLowerCase() },
    });
    if (!user) {
        throw new types_1.AppError('Invalid credentials', 401);
    }
    const isPasswordValid = await (0, password_1.comparePassword)(plainPassword, user.passwordHash);
    if (!isPasswordValid) {
        throw new types_1.AppError('Invalid credentials', 401);
    }
    const token = (0, jwt_1.signToken)({
        userId: user.id,
        email: user.email,
        role: user.role,
        name: user.name,
    });
    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            createdAt: user.createdAt,
        },
    };
};
exports.loginUser = loginUser;
const registerUser = async (name, email, plainPassword, role) => {
    const existingUser = await prisma_1.prisma.user.findUnique({
        where: { email: email.toLowerCase() },
    });
    if (existingUser) {
        throw new types_1.AppError('User with this email already exists', 400);
    }
    const passwordHash = await (0, password_1.hashPassword)(plainPassword);
    const user = await prisma_1.prisma.user.create({
        data: {
            name,
            email: email.toLowerCase(),
            passwordHash,
            role,
        },
    });
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
    };
};
exports.registerUser = registerUser;
const getCurrentUser = async (userId) => {
    const user = await prisma_1.prisma.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            createdAt: true,
            updatedAt: true,
        },
    });
    if (!user) {
        throw new types_1.AppError('User profile not found', 404);
    }
    return user;
};
exports.getCurrentUser = getCurrentUser;
