"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Starting Database Seeding...');
    // 1. Clean existing records
    await prisma.salesChallanItem.deleteMany();
    await prisma.salesChallan.deleteMany();
    await prisma.stockMovement.deleteMany();
    await prisma.product.deleteMany();
    await prisma.customerFollowUp.deleteMany();
    await prisma.customer.deleteMany();
    await prisma.user.deleteMany();
    // 2. Create Users
    const passwordAdmin = await bcryptjs_1.default.hash('Admin@123', 10);
    const passwordSales = await bcryptjs_1.default.hash('Sales@123', 10);
    const passwordWarehouse = await bcryptjs_1.default.hash('Warehouse@123', 10);
    const passwordAccounts = await bcryptjs_1.default.hash('Accounts@123', 10);
    const adminUser = await prisma.user.create({
        data: {
            name: 'System Admin',
            email: 'admin@example.com',
            passwordHash: passwordAdmin,
            role: client_1.Role.ADMIN,
        },
    });
    const salesUser = await prisma.user.create({
        data: {
            name: 'Sales Manager',
            email: 'sales@example.com',
            passwordHash: passwordSales,
            role: client_1.Role.SALES,
        },
    });
    const warehouseUser = await prisma.user.create({
        data: {
            name: 'Warehouse Supervisor',
            email: 'warehouse@example.com',
            passwordHash: passwordWarehouse,
            role: client_1.Role.WAREHOUSE,
        },
    });
    const accountsUser = await prisma.user.create({
        data: {
            name: 'Accounts Executive',
            email: 'accounts@example.com',
            passwordHash: passwordAccounts,
            role: client_1.Role.ACCOUNTS,
        },
    });
    console.log('✅ Default users created: Admin, Sales, Warehouse, Accounts');
    // 3. Create 12 Wholesale Products
    const productsData = [
        {
            productName: 'Heavy-Duty Industrial Ball Valve 2-Inch',
            sku: 'VALVE-BV2-001',
            category: 'Valves & Fittings',
            unitPrice: 145.50,
            currentStock: 120,
            minimumStockAlert: 20,
            warehouseLocation: 'Aisle 3, Shelf B2',
        },
        {
            productName: 'High-Precision Roller Bearing 6205-2RS',
            sku: 'BEAR-6205-002',
            category: 'Bearings & Bushings',
            unitPrice: 28.75,
            currentStock: 350,
            minimumStockAlert: 50,
            warehouseLocation: 'Aisle 1, Bin 14',
        },
        {
            productName: '3-Phase Induction Motor 5HP 1440 RPM',
            sku: 'MTR-3PH-005',
            category: 'Motors & Drives',
            unitPrice: 420.00,
            currentStock: 15,
            minimumStockAlert: 5,
            warehouseLocation: 'Heavy Goods Zone C',
        },
        {
            productName: 'Armored Copper Cable 4-Core 16sqmm (100m Roll)',
            sku: 'CBL-CU-16-4',
            category: 'Electrical Supplies',
            unitPrice: 680.00,
            currentStock: 8,
            minimumStockAlert: 10, // Low stock trigger
            warehouseLocation: 'Rack E, Cable Spool 4',
        },
        {
            productName: 'Hydraulic Fluid ISO VG 68 (200L Drum)',
            sku: 'LUB-ISO68-200',
            category: 'Lubricants & Oils',
            unitPrice: 310.00,
            currentStock: 25,
            minimumStockAlert: 8,
            warehouseLocation: 'Hazardous Fluid Bay 2',
        },
        {
            productName: 'Stainless Steel Flange Gasket DN100 PN16',
            sku: 'GSK-FLG-100',
            category: 'Seals & Gaskets',
            unitPrice: 12.40,
            currentStock: 500,
            minimumStockAlert: 100,
            warehouseLocation: 'Bin 88, Rack A',
        },
        {
            productName: 'Centrifugal Water Pump 2HP High Flow',
            sku: 'PMP-CENT-02',
            category: 'Pumps & Fluid Systems',
            unitPrice: 295.00,
            currentStock: 4, // Low stock trigger
            minimumStockAlert: 6,
            warehouseLocation: 'Heavy Goods Zone A',
        },
        {
            productName: 'Pneumatic Solenoid Valve 5/2 Way 24VDC',
            sku: 'PNU-SOL-52',
            category: 'Pneumatics',
            unitPrice: 74.00,
            currentStock: 80,
            minimumStockAlert: 15,
            warehouseLocation: 'Aisle 2, Cabinet 4',
        },
        {
            productName: 'Flexible Jaw Shaft Coupling 38mm',
            sku: 'CPL-JAW-38',
            category: 'Power Transmission',
            unitPrice: 45.00,
            currentStock: 65,
            minimumStockAlert: 12,
            warehouseLocation: 'Aisle 1, Bin 29',
        },
        {
            productName: 'Digital Flow Meter 1-Inch NPT Stainless',
            sku: 'MTR-FLOW-01',
            category: 'Instrumentation',
            unitPrice: 185.00,
            currentStock: 18,
            minimumStockAlert: 5,
            warehouseLocation: 'Precision Testing Lab',
        },
        {
            productName: 'Hex Bolt High-Tensile Grade 8.8 M12x50 (Box of 100)',
            sku: 'FST-BLT-M12',
            category: 'Fasteners',
            unitPrice: 34.50,
            currentStock: 200,
            minimumStockAlert: 30,
            warehouseLocation: 'Fastener Rack 12',
        },
        {
            productName: 'Industrial Digital Multimeter 1000V Auto-Ranging',
            sku: 'INS-DMM-100',
            category: 'Instrumentation',
            unitPrice: 125.00,
            currentStock: 3, // Low stock trigger
            minimumStockAlert: 5,
            warehouseLocation: 'Tools Safe Locker 1',
        },
    ];
    const createdProducts = [];
    for (const prod of productsData) {
        const createdProd = await prisma.product.create({
            data: prod,
        });
        createdProducts.push(createdProd);
        // Initial stock movement IN log
        await prisma.stockMovement.create({
            data: {
                productId: createdProd.id,
                quantity: createdProd.currentStock,
                movementType: client_1.MovementType.IN,
                reason: 'Initial Warehouse Stock Receipt',
                createdBy: warehouseUser.id,
            },
        });
    }
    console.log(`✅ ${createdProducts.length} wholesale products & initial stock movements created.`);
    // 4. Create 10 Customers
    const customersData = [
        {
            customerName: 'Rajesh Sharma',
            mobile: '9876543210',
            email: 'rajesh@apexengineering.com',
            businessName: 'Apex Engineering Works Ltd',
            gstNumber: '27AAACA12341Z1',
            customerType: client_1.CustomerType.DISTRIBUTOR,
            address: 'Plot 45, MIDC Industrial Area, Thane, Maharashtra 400604',
            status: client_1.CustomerStatus.ACTIVE,
            followUpDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // In 2 days
            notes: 'Key distributor for Western region. Prefers bulk valve shipments.',
        },
        {
            customerName: 'Suresh Patel',
            mobile: '9825012345',
            email: 'suresh@gujaratspares.com',
            businessName: 'Gujarat Industrial Spares',
            gstNumber: '24BBBCC56782Z3',
            customerType: client_1.CustomerType.WHOLESALE,
            address: 'GIDC Estate, Phase III, Vatva, Ahmedabad, Gujarat 382445',
            status: client_1.CustomerStatus.ACTIVE,
            followUpDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
            notes: 'Monthly buyer of roller bearings and couplings.',
        },
        {
            customerName: 'Anil Kumar',
            mobile: '9711223344',
            email: 'anil@delhimotors.co.in',
            businessName: 'Delhi Motor Distributors',
            gstNumber: '07DDDEE90123Z5',
            customerType: client_1.CustomerType.DISTRIBUTOR,
            address: 'Mayapuri Industrial Area Phase 1, New Delhi 110064',
            status: client_1.CustomerStatus.ACTIVE,
            followUpDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
            notes: 'Enquired regarding 3-Phase induction motors bulk order.',
        },
        {
            customerName: 'Vikram Reddy',
            mobile: '9949011223',
            email: 'vikram@deccanfluid.com',
            businessName: 'Deccan Fluid Controls & Automation',
            gstNumber: '36FFFGG34564Z7',
            customerType: client_1.CustomerType.WHOLESALE,
            address: 'Autonagar, Vijayawada, Andhra Pradesh 520007',
            status: client_1.CustomerStatus.LEAD,
            followUpDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
            notes: 'Lead interested in hydraulic oils and solenoid valves.',
        },
        {
            customerName: 'Meena Sundaram',
            mobile: '9444055667',
            email: 'meena@chennaifasteners.com',
            businessName: 'Chennai Hardware & Fasteners',
            gstNumber: '33HHHII78905Z9',
            customerType: client_1.CustomerType.RETAIL,
            address: 'Ambattur Industrial Estate, Chennai, Tamil Nadu 600058',
            status: client_1.CustomerStatus.ACTIVE,
            followUpDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            notes: 'Regular retail buyer of high-tensile bolts and flange gaskets.',
        },
        {
            customerName: 'Rohan Deshmukh',
            mobile: '9822099887',
            email: 'rohan@punehydraulics.org',
            businessName: 'Pune Hydraulic Systems',
            gstNumber: '27JJJKK12346Z2',
            customerType: client_1.CustomerType.WHOLESALE,
            address: 'Bhosari Industrial Estate, Pune, Maharashtra 411026',
            status: client_1.CustomerStatus.LEAD,
            followUpDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
            notes: 'Requested quotation for centrifugal pumps and digital flow meters.',
        },
        {
            customerName: 'Amitabh Sen',
            mobile: '9830044332',
            email: 'asen@kolkataelectrics.in',
            businessName: 'Kolkata Heavy Electrics',
            gstNumber: '19LLLMM56787Z4',
            customerType: client_1.CustomerType.DISTRIBUTOR,
            address: 'Taratala Industrial Area, Kolkata, West Bengal 700088',
            status: client_1.CustomerStatus.INACTIVE,
            followUpDate: null,
            notes: 'Account inactive since last quarter. Re-engagement needed.',
        },
        {
            customerName: 'Harpreet Singh',
            mobile: '9814066554',
            email: 'hsingh@punjabtools.com',
            businessName: 'Punjab Tools & Mill Stores',
            gstNumber: '03NNNOO90128Z6',
            customerType: client_1.CustomerType.WHOLESALE,
            address: 'Focal Point Phase IV, Ludhiana, Punjab 141010',
            status: client_1.CustomerStatus.ACTIVE,
            followUpDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
            notes: 'Consistent buyer of multimeters and electrical copper cables.',
        },
        {
            customerName: 'Kavita Menon',
            mobile: '9847088990',
            email: 'kavita@cochinmarine.com',
            businessName: 'Cochin Marine & Industrial Spares',
            gstNumber: '32PPPQQ34569Z8',
            customerType: client_1.CustomerType.DISTRIBUTOR,
            address: 'Willingdon Island, Kochi, Kerala 682003',
            status: client_1.CustomerStatus.ACTIVE,
            followUpDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
            notes: 'Distributor for marine pumps and stainless steel valves.',
        },
        {
            customerName: 'Deepak Joshi',
            mobile: '9414077889',
            email: 'deepak@rajasthangasket.com',
            businessName: 'Rajasthan Gasket & Seals',
            gstNumber: '08RRRSS78900Z1',
            customerType: client_1.CustomerType.RETAIL,
            address: 'Vishwakarma Industrial Area, Jaipur, Rajasthan 302013',
            status: client_1.CustomerStatus.LEAD,
            followUpDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
            notes: 'New lead from trade show. Sample requested.',
        },
    ];
    const createdCustomers = [];
    for (const cust of customersData) {
        const createdCust = await prisma.customer.create({
            data: {
                ...cust,
                createdBy: salesUser.id,
            },
        });
        createdCustomers.push(createdCust);
        // Initial follow-up log for leads and active customers
        if (cust.followUpDate) {
            await prisma.customerFollowUp.create({
                data: {
                    customerId: createdCust.id,
                    note: `Initial follow-up scheduled: ${cust.notes}`,
                    followUpDate: cust.followUpDate,
                    createdBy: salesUser.id,
                },
            });
        }
    }
    console.log(`✅ ${createdCustomers.length} business customers & follow-up logs created.`);
    // 5. Seed Initial Sales Challans (1 Confirmed, 1 Draft)
    const firstCustomer = createdCustomers[0];
    const secondCustomer = createdCustomers[1];
    // Draft Challan
    await prisma.salesChallan.create({
        data: {
            challanNumber: 'CH-20260811-0001',
            customerId: firstCustomer.id,
            totalQuantity: 15,
            status: ChallanStatus.DRAFT,
            createdBy: salesUser.id,
            items: {
                create: [
                    {
                        productId: createdProducts[0].id,
                        productNameSnapshot: createdProducts[0].productName,
                        skuSnapshot: createdProducts[0].sku,
                        unitPriceSnapshot: createdProducts[0].unitPrice,
                        quantity: 10,
                    },
                    {
                        productId: createdProducts[1].id,
                        productNameSnapshot: createdProducts[1].productName,
                        skuSnapshot: createdProducts[1].sku,
                        unitPriceSnapshot: createdProducts[1].unitPrice,
                        quantity: 5,
                    },
                ],
            },
        },
    });
    // Confirmed Challan (drives actual stock deduction)
    const confirmedChallan = await prisma.salesChallan.create({
        data: {
            challanNumber: 'CH-20260811-0002',
            customerId: secondCustomer.id,
            totalQuantity: 20,
            status: ChallanStatus.CONFIRMED,
            createdBy: salesUser.id,
            items: {
                create: [
                    {
                        productId: createdProducts[1].id,
                        productNameSnapshot: createdProducts[1].productName,
                        skuSnapshot: createdProducts[1].sku,
                        unitPriceSnapshot: createdProducts[1].unitPrice,
                        quantity: 20,
                    },
                ],
            },
        },
    });
    // Deduct stock for confirmed challan and log movement
    await prisma.product.update({
        where: { id: createdProducts[1].id },
        data: { currentStock: { decrement: 20 } },
    });
    await prisma.stockMovement.create({
        data: {
            productId: createdProducts[1].id,
            quantity: 20,
            movementType: client_1.MovementType.OUT,
            reason: `Sales Challan ${confirmedChallan.challanNumber}`,
            createdBy: salesUser.id,
        },
    });
    console.log('✅ Seed Sales Challans (DRAFT & CONFIRMED) successfully generated.');
    console.log('🚀 Database seeding completed cleanly!');
}
main()
    .catch((e) => {
    console.error('❌ Seeding Error:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
