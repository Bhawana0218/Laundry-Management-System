import { apiClient } from "./client.js";
import type { ApiResponse, Order, PaginationMeta, DashboardAnalytics } from "../types/index.js";

export interface OrderFilters {
  status?: string;
  customerName?: string;
  phoneNumber?: string;
  garmentType?: string;
  page?: number;
  limit?: number;
}

export interface CreateOrderPayload {
  customerName: string;
  phoneNumber: string;
  garments: Array<{ type: string; quantity: number; pricePerItem: number }>;
}

export const ordersApi = {
  async getAll(filters: OrderFilters = {}): Promise<{ data: Order[]; meta: PaginationMeta }> {
    const res = await apiClient.get<ApiResponse<Order[]> & { meta: PaginationMeta }>("/orders", {
      params: filters,
    });
    return { data: res.data.data, meta: res.data.meta! };
  },

  async getById(orderId: string): Promise<Order> {
    const res = await apiClient.get<ApiResponse<Order>>(`/orders/${orderId}`);
    return res.data.data;
  },

  async create(payload: CreateOrderPayload): Promise<Order> {
    const res = await apiClient.post<ApiResponse<Order>>("/orders", payload);
    return res.data.data;
  },

  async updateStatus(orderId: string, status: string, note?: string): Promise<Order> {
    const res = await apiClient.patch<ApiResponse<Order>>(`/orders/${orderId}/status`, {
      status,
      note,
    });
    return res.data.data;
  },

  async getDashboard(): Promise<DashboardAnalytics> {
    const res = await apiClient.get<ApiResponse<DashboardAnalytics>>("/dashboard");
    return res.data.data;
  },
};

export const authApi = {
  async login(username: string, password: string) {
    const res = await apiClient.post<ApiResponse<{ token: string; user: object }>>("/auth/login", {
      username,
      password,
    });
    return res.data.data;
  },

  async register(username: string, password: string, role = "staff") {
    const res = await apiClient.post<ApiResponse<object>>("/auth/register", {
      username,
      password,
      role,
    });
    return res.data.data;
  },
};
