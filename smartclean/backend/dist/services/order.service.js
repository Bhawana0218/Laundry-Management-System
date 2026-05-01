import { orderRepository } from "../repositories/order.repository.js";
import { VALID_TRANSITIONS } from "../constants/orderStatus.js";
/**
 * Service layer: business logic lives here.
 * No DB calls, no HTTP concerns — just rules.
 */
export class AppError extends Error {
    statusCode;
    constructor(message, statusCode = 400) {
        super(message);
        this.statusCode = statusCode;
        this.name = "AppError";
    }
}
export const orderService = {
    async createOrder(dto) {
        return orderRepository.create(dto);
    },
    async getOrders(params) {
        return orderRepository.findAll(params);
    },
    async getOrderById(orderId) {
        const order = await orderRepository.findByOrderId(orderId);
        if (!order) {
            throw new AppError(`Order ${orderId} not found`, 404);
        }
        return order;
    },
    async updateOrderStatus(orderId, dto) {
        const order = await orderRepository.findByOrderId(orderId);
        if (!order) {
            throw new AppError(`Order ${orderId} not found`, 404);
        }
        const currentStatus = order.status;
        const newStatus = dto.status;
        // Enforce valid transition
        const allowedNext = VALID_TRANSITIONS[currentStatus];
        if (!allowedNext.includes(newStatus)) {
            throw new AppError(`Invalid status transition: ${currentStatus} → ${newStatus}. ` +
                `Allowed: ${allowedNext.length > 0 ? allowedNext.join(", ") : "none (terminal state)"}`, 422);
        }
        return orderRepository.updateStatus(orderId, newStatus, dto.note);
    },
    async getDashboardAnalytics() {
        return orderRepository.getAnalytics();
    },
};
//# sourceMappingURL=order.service.js.map