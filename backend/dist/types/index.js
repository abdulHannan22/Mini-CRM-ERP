"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppError = exports.ChallanStatus = exports.MovementType = exports.CustomerStatus = exports.CustomerType = exports.Role = void 0;
var Role;
(function (Role) {
    Role["ADMIN"] = "ADMIN";
    Role["SALES"] = "SALES";
    Role["WAREHOUSE"] = "WAREHOUSE";
    Role["ACCOUNTS"] = "ACCOUNTS";
})(Role || (exports.Role = Role = {}));
var CustomerType;
(function (CustomerType) {
    CustomerType["RETAIL"] = "RETAIL";
    CustomerType["WHOLESALE"] = "WHOLESALE";
    CustomerType["DISTRIBUTOR"] = "DISTRIBUTOR";
})(CustomerType || (exports.CustomerType = CustomerType = {}));
var CustomerStatus;
(function (CustomerStatus) {
    CustomerStatus["LEAD"] = "LEAD";
    CustomerStatus["ACTIVE"] = "ACTIVE";
    CustomerStatus["INACTIVE"] = "INACTIVE";
})(CustomerStatus || (exports.CustomerStatus = CustomerStatus = {}));
var MovementType;
(function (MovementType) {
    MovementType["IN"] = "IN";
    MovementType["OUT"] = "OUT";
})(MovementType || (exports.MovementType = MovementType = {}));
var ChallanStatus;
(function (ChallanStatus) {
    ChallanStatus["DRAFT"] = "DRAFT";
    ChallanStatus["CONFIRMED"] = "CONFIRMED";
    ChallanStatus["CANCELLED"] = "CANCELLED";
})(ChallanStatus || (exports.ChallanStatus = ChallanStatus = {}));
class AppError extends Error {
    statusCode;
    errors;
    constructor(message, statusCode = 400, errors) {
        super(message);
        this.statusCode = statusCode;
        this.errors = errors;
        Object.setPrototypeOf(this, AppError.prototype);
    }
}
exports.AppError = AppError;
