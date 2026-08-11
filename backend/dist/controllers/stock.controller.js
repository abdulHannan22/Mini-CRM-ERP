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
exports.getStockMovements = exports.createStockMovement = void 0;
const stockService = __importStar(require("../services/stock.service"));
const response_1 = require("../utils/response");
const createStockMovement = async (req, res, next) => {
    try {
        const { productId, quantity, movementType, reason } = req.body;
        const userId = req.user.userId;
        const result = await stockService.createStockMovement(productId, quantity, movementType, reason, userId);
        return (0, response_1.sendSuccess)(res, 'Stock movement recorded successfully', result, 201);
    }
    catch (error) {
        next(error);
    }
};
exports.createStockMovement = createStockMovement;
const getStockMovements = async (req, res, next) => {
    try {
        const result = await stockService.getStockMovements(req.query);
        return (0, response_1.sendSuccess)(res, 'Stock movements log retrieved', result.movements, 200, result.meta);
    }
    catch (error) {
        next(error);
    }
};
exports.getStockMovements = getStockMovements;
