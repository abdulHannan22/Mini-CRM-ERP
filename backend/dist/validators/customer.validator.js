"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createFollowUpSchema = exports.updateCustomerSchema = exports.createCustomerSchema = void 0;
const zod_1 = require("zod");
const types_1 = require("../types");
exports.createCustomerSchema = zod_1.z.object({
    customerName: zod_1.z.string().min(2, 'Customer name is required'),
    mobile: zod_1.z.string().min(10, 'Mobile must be at least 10 digits'),
    email: zod_1.z.string().email('Invalid email address'),
    businessName: zod_1.z.string().min(2, 'Business name is required'),
    gstNumber: zod_1.z.string().min(5, 'GST number is required'),
    customerType: zod_1.z.nativeEnum(types_1.CustomerType).default(types_1.CustomerType.WHOLESALE),
    address: zod_1.z.string().min(5, 'Address is required'),
    status: zod_1.z.nativeEnum(types_1.CustomerStatus).default(types_1.CustomerStatus.LEAD),
    followUpDate: zod_1.z.string().optional().nullable(),
    notes: zod_1.z.string().optional().nullable(),
});
exports.updateCustomerSchema = exports.createCustomerSchema.partial();
exports.createFollowUpSchema = zod_1.z.object({
    note: zod_1.z.string().min(2, 'Follow-up note is required'),
    followUpDate: zod_1.z.string().refine((val) => !isNaN(Date.parse(val)), {
        message: 'Invalid follow-up date ISO format',
    }),
});
