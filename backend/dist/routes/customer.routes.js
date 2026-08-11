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
const express_1 = require("express");
const customerController = __importStar(require("../controllers/customer.controller"));
const auth_1 = require("../middleware/auth");
const validate_1 = require("../middleware/validate");
const customer_validator_1 = require("../validators/customer.validator");
const types_1 = require("../types");
const router = (0, express_1.Router)();
router.use(auth_1.authenticateToken);
router.post('/', (0, auth_1.authorizeRoles)(types_1.Role.ADMIN, types_1.Role.SALES), (0, validate_1.validateRequest)(customer_validator_1.createCustomerSchema), customerController.createCustomer);
router.get('/', customerController.getCustomers);
router.get('/:id', customerController.getCustomerById);
router.put('/:id', (0, auth_1.authorizeRoles)(types_1.Role.ADMIN, types_1.Role.SALES), (0, validate_1.validateRequest)(customer_validator_1.updateCustomerSchema), customerController.updateCustomer);
router.delete('/:id', (0, auth_1.authorizeRoles)(types_1.Role.ADMIN), customerController.deleteCustomer);
router.post('/:id/followups', (0, auth_1.authorizeRoles)(types_1.Role.ADMIN, types_1.Role.SALES), (0, validate_1.validateRequest)(customer_validator_1.createFollowUpSchema), customerController.addFollowUp);
router.get('/:id/followups', customerController.getFollowUps);
exports.default = router;
