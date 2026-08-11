"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getFollowUps = exports.addFollowUp = exports.deleteCustomer = exports.updateCustomer = exports.getCustomerById = exports.getCustomers = exports.createCustomer = void 0;
const customerService = __importStar(require("../services/customer.service"));
const response_1 = require("../utils/response");
const createCustomer = async (req, res, next) => {
    try {
        const userId = req.user.userId;
        const customer = await customerService.createCustomer(req.body, userId);
        return (0, response_1.sendSuccess)(res, 'Customer created successfully', customer, 201);
    }
    catch (error) {
        next(error);
    }
};
exports.createCustomer = createCustomer;
const getCustomers = async (req, res, next) => {
    try {
        const result = await customerService.getCustomers(req.query);
        return (0, response_1.sendSuccess)(res, 'Customers retrieved successfully', result.customers, 200, result.meta);
    }
    catch (error) {
        next(error);
    }
};
exports.getCustomers = getCustomers;
const getCustomerById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const customer = await customerService.getCustomerById(id);
        return (0, response_1.sendSuccess)(res, 'Customer details retrieved', customer);
    }
    catch (error) {
        next(error);
    }
};
exports.getCustomerById = getCustomerById;
const updateCustomer = async (req, res, next) => {
    try {
        const { id } = req.params;
        const updated = await customerService.updateCustomer(id, req.body);
        return (0, response_1.sendSuccess)(res, 'Customer updated successfully', updated);
    }
    catch (error) {
        next(error);
    }
};
exports.updateCustomer = updateCustomer;
const deleteCustomer = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await customerService.deleteCustomer(id);
        return (0, response_1.sendSuccess)(res, result.message);
    }
    catch (error) {
        next(error);
    }
};
exports.deleteCustomer = deleteCustomer;
const addFollowUp = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { note, followUpDate } = req.body;
        const userId = req.user.userId;
        const followUp = await customerService.addFollowUp(id, note, followUpDate, userId);
        return (0, response_1.sendSuccess)(res, 'Follow-up log added successfully', followUp, 201);
    }
    catch (error) {
        next(error);
    }
};
exports.addFollowUp = addFollowUp;
const getFollowUps = async (req, res, next) => {
    try {
        const { id } = req.params;
        const followUps = await customerService.getCustomerFollowUps(id);
        return (0, response_1.sendSuccess)(res, 'Customer follow-up history retrieved', followUps);
    }
    catch (error) {
        next(error);
    }
};
exports.getFollowUps = getFollowUps;
