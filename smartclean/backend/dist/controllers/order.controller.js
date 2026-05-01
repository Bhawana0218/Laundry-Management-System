import { orderService } from "../services/order.service.js";
import { sendSuccess } from "../utils/response.js";
/**
 * Controller layer: thin HTTP adapters.
 * Parse request → call service → send response.
 * No business logic here.
 */
export const orderController = {
    /**
     * POST /api/orders
     * Creates a new laundry order.
     */
    async createOrder(req, res, next) {
        try {
            const dto = req.body;
            const order = await orderService.createOrder(dto);
            sendSuccess(res, order, "Order created successfully", 201);
        }
        catch (err) {
            next(err);
        }
    },
    /**
     * GET /api/orders
     * Returns paginated list of orders with optional filters.
     */
    async getOrders(req, res, next) {
        try {
            const params = req.query;
            const result = await orderService.getOrders(params);
            sendSuccess(res, result.data, "Orders fetched successfully", 200, {
                page: result.page,
                limit: result.limit,
                total: result.total,
                totalPages: result.totalPages,
            });
        }
        catch (err) {
            next(err);
        }
    },
    /**
     * GET /api/orders/:orderId
     * Returns a single order by its human-readable ID.
     */
    async getOrderById(req, res, next) {
        try {
            const { orderId } = req.params;
            const order = await orderService.getOrderById(orderId);
            sendSuccess(res, order, "Order fetched successfully");
        }
        catch (err) {
            next(err);
        }
    },
    /**
     * PATCH /api/orders/:orderId/status
     * Advances the order through its lifecycle.
     */
    async updateStatus(req, res, next) {
        try {
            const { orderId } = req.params;
            const dto = req.body;
            const order = await orderService.updateOrderStatus(orderId, dto);
            sendSuccess(res, order, `Order status updated to ${dto.status}`);
        }
        catch (err) {
            next(err);
        }
    },
    /**
     * GET /api/dashboard
     * Returns aggregated analytics for the dashboard.
     */
    async getDashboard(req, res, next) {
        try {
            const analytics = await orderService.getDashboardAnalytics();
            sendSuccess(res, analytics, "Dashboard data fetched successfully");
        }
        catch (err) {
            next(err);
        }
    },
};
//# sourceMappingURL=order.controller.js.map