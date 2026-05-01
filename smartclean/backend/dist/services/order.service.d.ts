import type { CreateOrderDTO, OrderQueryParams, UpdateStatusDTO } from "../types/order.types.js";
/**
 * Service layer: business logic lives here.
 * No DB calls, no HTTP concerns — just rules.
 */
export declare class AppError extends Error {
    statusCode: number;
    constructor(message: string, statusCode?: number);
}
export declare const orderService: {
    createOrder(dto: CreateOrderDTO): Promise<import("../models/Order.model.js").OrderDocument>;
    getOrders(params: OrderQueryParams): Promise<import("../repositories/order.repository.js").PaginatedResult<import("../models/Order.model.js").OrderDocument>>;
    getOrderById(orderId: string): Promise<import("../models/Order.model.js").OrderDocument>;
    updateOrderStatus(orderId: string, dto: UpdateStatusDTO): Promise<import("../models/Order.model.js").OrderDocument | null>;
    getDashboardAnalytics(): Promise<{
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
//# sourceMappingURL=order.service.d.ts.map