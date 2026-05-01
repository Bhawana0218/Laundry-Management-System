export type OrderStatus = "RECEIVED" | "PROCESSING" | "READY" | "DELIVERED";

export interface GarmentItem {
  type: string;
  quantity: number;
  pricePerItem: number;
}

export interface StatusHistoryEntry {
  status: OrderStatus;
  changedAt: string;
  note?: string;
}

export interface Order {
  _id: string;
  orderId: string;
  customerName: string;
  phoneNumber: string;
  garments: GarmentItem[];
  totalBill: number;
  status: OrderStatus;
  statusHistory: StatusHistoryEntry[];
  estimatedDeliveryDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: PaginationMeta;
}

export interface DashboardAnalytics {
  totalOrders: number;
  totalRevenue: number;
  ordersByStatus: Array<{ status: string; count: number }>;
  dailyRevenueTrend: Array<{ date: string; revenue: number; orders: number }>;
}

export interface AuthUser {
  id: string;
  username: string;
  role: "admin" | "staff";
}
