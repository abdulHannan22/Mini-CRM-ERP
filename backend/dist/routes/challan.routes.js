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
const challanController = __importStar(require("../controllers/challan.controller"));
const auth_1 = require("../middleware/auth");
const validate_1 = require("../middleware/validate");
const challan_validator_1 = require("../validators/challan.validator");
const types_1 = require("../types");
const router = (0, express_1.Router)();
router.use(auth_1.authenticateToken);
router.post('/', (0, auth_1.authorizeRoles)(types_1.Role.ADMIN, types_1.Role.SALES), (0, validate_1.validateRequest)(challan_validator_1.createChallanSchema), challanController.createChallan);
router.get('/', challanController.getChallans);
router.get('/:id', challanController.getChallanById);
router.put('/:id', (0, auth_1.authorizeRoles)(types_1.Role.ADMIN, types_1.Role.SALES), (0, validate_1.validateRequest)(challan_validator_1.updateChallanSchema), challanController.updateChallan);
router.post('/:id/confirm', (0, auth_1.authorizeRoles)(types_1.Role.ADMIN, types_1.Role.SALES, types_1.Role.WAREHOUSE, types_1.Role.ACCOUNTS), challanController.confirmChallan);
router.post('/:id/cancel', (0, auth_1.authorizeRoles)(types_1.Role.ADMIN, types_1.Role.SALES, types_1.Role.ACCOUNTS), challanController.cancelChallan);
exports.default = router;
