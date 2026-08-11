"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const prisma_1 = require("./utils/prisma");
const PORT = process.env.PORT || 6000;
const startServer = async () => {
    try {
        await prisma_1.prisma.$connect();
        console.log('[Database]: Successfully connected to database via Prisma ORM');
        app_1.default.listen(PORT, () => {
            console.log(`[Server]: Mini ERP + CRM API listening on port ${PORT}`);
            console.log(`[Server]: Health check available at http://localhost:${PORT}/health`);
        });
    }
    catch (error) {
        console.error('[Server Error]: Failed to start server:', error);
        process.exit(1);
    }
};
startServer();
