import { type OrderDocument } from "../models/Order.model.js";
import type { CreateOrderDTO, OrderQueryParams } from "../types/order.types.js";
import type { OrderStatus } from "../constants/orderStatus.js";
/**
 * Repository layer: all direct DB interactions live here.
 * Services call repositories — never touch the model directly from a service.
 */
export interface PaginatedResult<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}
export declare const orderRepository: {
    /**
     * Creates a new order document with computed fields.
     */
    create(dto: CreateOrderDTO): Promise<OrderDocument>;
    /**
     * Finds orders with optional filters and pagination.
     */
    findAll(params: OrderQueryParams): Promise<PaginatedResult<OrderDocument>>;
    /**
     * Finds a single order by its human-readable orderId.
     */
    findByOrderId(orderId: string): Promise<OrderDocument | null>;
    /**
     * Updates the status and appends to status history.
     */
    updateStatus(orderId: string, newStatus: OrderStatus, note?: string): Promise<OrderDocument | null>;
    /**
     * Dashboard: aggregate stats for analytics endpoint.
     */
    getAnalytics(): Promise<{
        totalOrders: number;
        totalRevenue: number;
        ordersByStatus: Array<{
            status: string;
            count: number;
        }>;
        dailyRevenueTrend: Array<{
            date: string;
            revenue: number;
            orders: number;
        }>;
    }>;
};
//# sourceMappingURL=order.repository.d.ts.map