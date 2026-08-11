export type UserRole = 'ADMIN' | 'SALES' | 'WAREHOUSE' | 'ACCOUNTS';
export type CustomerType = 'RETAIL' | 'WHOLESALE' | 'DISTRIBUTOR';
export type CustomerStatus = 'LEAD' | 'ACTIVE' | 'INACTIVE';
export type MovementType = 'IN' | 'OUT';
export type ChallanStatus = 'DRAFT' | 'CONFIRMED' | 'CANCELLED';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt?: string;
}

export interface Customer {
  id: string;
  customerName: string;
  mobile: string;
  email: string;
  businessName: string;
  gstNumber: string;
  customerType: CustomerType;
  address: string;
  status: CustomerStatus;
  followUpDate?: string | null;
  notes?: string | null;
  createdBy: string;
  createdAt: string;
  creator?: { id: string; name: string; email?: string };
  followUps?: CustomerFollowUp[];
  challans?: SalesChallan[];
  _count?: { followUps: number; challans: number };
}

export interface CustomerFollowUp {
  id: string;
  customerId: string;
  note: string;
  followUpDate: string;
  createdBy: string;
  createdAt: string;
  creator?: { id: string; name: string };
}

export interface Product {
  id: string;
  productName: string;
  sku: string;
  category: string;
  unitPrice: number;
  currentStock: number;
  minimumStockAlert: number;
  warehouseLocation: string;
  imageUrl?: string | null;
  createdAt: string;
  stockMovements?: StockMovement[];
  challanItems?: SalesChallanItem[];
  _count?: { stockMovements: number; challanItems: number };
}

export interface StockMovement {
  id: string;
  productId: string;
  product?: { id: string; productName: string; sku: string; currentStock?: number };
  quantity: number;
  movementType: MovementType;
  reason: string;
  createdBy: string;
  creator?: { id: string; name: string };
  createdAt: string;
}

export interface SalesChallanItem {
  id?: string;
  challanId?: string;
  productId: string;
  productNameSnapshot: string;
  skuSnapshot: string;
  unitPriceSnapshot: number;
  quantity: number;
  product?: { id: string; currentStock: number; warehouseLocation: string };
}

export interface SalesChallan {
  id: string;
  challanNumber: string;
  customerId: string;
  customer?: { id: string; customerName: string; businessName: string; mobile?: string; address?: string; gstNumber?: string; email?: string };
  totalQuantity: number;
  status: ChallanStatus;
  createdBy: string;
  creator?: { id: string; name: string; email?: string };
  createdAt: string;
  items?: SalesChallanItem[];
}

export interface DashboardSummary {
  metrics: {
    totalCustomers: number;
    activeCustomers: number;
    totalProducts: number;
    lowStockProductsCount: number;
    draftChallans: number;
    confirmedChallans: number;
  };
  lowStockProducts: Product[];
  recentMovements: StockMovement[];
  upcomingFollowUps: {
    id: string;
    customerName: string;
    businessName: string;
    mobile: string;
    status: CustomerStatus;
    followUpDate: string;
    notes?: string;
  }[];
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
