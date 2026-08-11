"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFoundHandler = exports.errorHandler = void 0;
const types_1 = require("../types");
const response_1 = require("../utils/response");
const errorHandler = (err, req, res, next) => {
    console.error('[Unhandled Error]:', err);
    if (err instanceof types_1.AppError) {
        return (0, response_1.sendError)(res, err.message, err.statusCode, err.errors);
    }
    if (err.code === 'P2002') {
        const fields = err.meta?.target || 'field';
        return (0, response_1.sendError)(res, `Unique constraint violation on ${fields}`, 400);
    }
    if (err.code === 'P2025') {
        return (0, response_1.sendError)(res, 'Record not found', 404);
    }
    const statusCode = err.statusCode || err.status || 500;
    const message = err.message || 'Internal Server Error';
    return (0, response_1.sendError)(res, message, statusCode);
};
exports.errorHandler = errorHandler;
const notFoundHandler = (req, res) => {
    return (0, response_1.sendError)(res, `Route not found: ${req.originalUrl}`, 404);
};
exports.notFoundHandler = notFoundHandler;
