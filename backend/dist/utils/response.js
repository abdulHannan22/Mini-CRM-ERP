"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendError = exports.sendSuccess = void 0;
const sendSuccess = (res, message, data, statusCode = 200, meta) => {
    const responseBody = {
        success: true,
        message,
        data,
        meta,
    };
    return res.status(statusCode).json(responseBody);
};
exports.sendSuccess = sendSuccess;
const sendError = (res, message, statusCode = 400, errors) => {
    const responseBody = {
        success: false,
        message,
        errors: errors || [],
    };
    return res.status(statusCode).json(responseBody);
};
exports.sendError = sendError;
