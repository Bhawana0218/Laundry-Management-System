import { orderRepository } from "../repositories/order.repository.js";
import { VALID_TRANSITIONS } from "../constants/orderStatus.js";
import type { CreateOrderDTO, OrderQueryParams, UpdateStatusDTO } from "../types/order.types.js";
import type { OrderStatus } from "../constants/orderStatus.js";

/**
 * Service layer: business logic lives here.
 * No DB calls, no HTTP concerns — just rules.
 */

export class AppError extends Error {
  constructor(
    message: string,
    public statusCode: number = 400
  ) {
    super(message);
    this.name = "AppError";
  }
}

export const orderService = {
  async createOrder(dto: CreateOrderDTO) {
    return orderRepository.create(dto);
  },

  async getOrders(params: OrderQueryParams) {
    return orderRepository.findAll(params);
  },

  async getOrderById(orderId: string) {
    const order = await orderRepository.findByOrderId(orderId);
    if (!order) {
      throw new AppError(`Order ${orderId} not found`, 404);
    }
    return order;
  },

  async updateOrderStatus(orderId: string, dto: UpdateStatusDTO) {
    const order = await orderRepository.findByOrderId(orderId);

    if (!order) {
      throw new AppError(`Order ${orderId} not found`, 404);
    }

    const currentStatus = order.status as OrderStatus;
    const newStatus = dto.status as OrderStatus;

    // Enforce valid transition
    const allowedNext = VALID_TRANSITIONS[currentStatus];
    if (!allowedNext.includes(newStatus)) {
      throw new AppError(
        `Invalid status transition: ${currentStatus} → ${newStatus}. ` +
          `Allowed: ${allowedNext.length > 0 ? allowedNext.join(", ") : "none (terminal state)"}`,
        422
      );
    }

    return orderRepository.updateStatus(orderId, newStatus, dto.note);
  },

  async getDashboardAnalytics() {
    return orderRepository.getAnalytics();
  },
};
