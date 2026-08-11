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
exports.cancelChallan = exports.confirmChallan = exports.updateChallan = exports.getChallanById = exports.getChallans = exports.createChallan = void 0;
const challanService = __importStar(require("../services/challan.service"));
const response_1 = require("../utils/response");
const createChallan = async (req, res, next) => {
    try {
        const { customerId, items } = req.body;
        const userId = req.user.userId;
        const challan = await challanService.createChallan(customerId, items, userId);
        return (0, response_1.sendSuccess)(res, 'Sales Challan created as DRAFT', challan, 201);
    }
    catch (error) {
        next(error);
    }
};
exports.createChallan = createChallan;
const getChallans = async (req, res, next) => {
    try {
        const result = await challanService.getChallans(req.query);
        return (0, response_1.sendSuccess)(res, 'Sales Challans retrieved successfully', result.challans, 200, result.meta);
    }
    catch (error) {
        next(error);
    }
};
exports.getChallans = getChallans;
const getChallanById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const challan = await challanService.getChallanById(id);
        return (0, response_1.sendSuccess)(res, 'Sales Challan details retrieved', challan);
    }
    catch (error) {
        next(error);
    }
};
exports.getChallanById = getChallanById;
const updateChallan = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { customerId, items } = req.body;
        const updated = await challanService.updateChallan(id, customerId, items);
        return (0, response_1.sendSuccess)(res, 'Sales Challan updated successfully', updated);
    }
    catch (error) {
        next(error);
    }
};
exports.updateChallan = updateChallan;
const confirmChallan = async (req, res, next) => {
    try {
        const { id } = req.params;
        const userId = req.user.userId;
        const confirmed = await challanService.confirmChallan(id, userId);
        return (0, response_1.sendSuccess)(res, 'Sales Challan confirmed and inventory deducted', confirmed);
    }
    catch (error) {
        next(error);
    }
};
exports.confirmChallan = confirmChallan;
const cancelChallan = async (req, res, next) => {
    try {
        const { id } = req.params;
        const userId = req.user.userId;
        const cancelled = await challanService.cancelChallan(id, userId);
        return (0, response_1.sendSuccess)(res, 'Sales Challan cancelled', cancelled);
    }
    catch (error) {
        next(error);
    }
};
exports.cancelChallan = cancelChallan;
