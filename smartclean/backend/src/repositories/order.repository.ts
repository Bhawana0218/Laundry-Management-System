import { OrderModel, type OrderDocument } from "../models/Order.model.js";
import type { CreateOrderDTO, OrderQueryParams } from "../types/order.types.js";
import type { OrderStatus } from "../constants/orderStatus.js";
import {
  generateOrderId,
  calculateTotalBill,
  calculateEstimatedDelivery,
} from "../utils/orderIdGenerator.js";
import { ORDER_STATUS } from "../constants/orderStatus.js";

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

export const orderRepository = {
  /**
   * Creates a new order document with computed fields.
   */
  async create(dto: CreateOrderDTO): Promise<OrderDocument> {
    const orderId = generateOrderId();
    const totalBill = calculateTotalBill(dto.garments);
    const estimatedDeliveryDate = calculateEstimatedDelivery();

    const order = new OrderModel({
      orderId,
      customerName: dto.customerName,
      phoneNumber: dto.phoneNumber,
      garments: dto.garments,
      totalBill,
      status: ORDER_STATUS.RECEIVED,
      estimatedDeliveryDate,
      statusHistory: [
        {
          status: ORDER_STATUS.RECEIVED,
          changedAt: new Date(),
          note: "Order created",
        },
      ],
    });

    return order.save();
  },

  /**
   * Finds orders with optional filters and pagination.
   */
  async findAll(params: OrderQueryParams): Promise<PaginatedResult<OrderDocument>> {
    const { status, customerName, phoneNumber, garmentType, page = 1, limit = 10 } = params;

    // Build filter object dynamically
    const filter: Record<string, unknown> = {};

    if (status) filter["status"] = status;

    if (customerName) {
      // Case-insensitive partial match
      filter["customerName"] = { $regex: customerName, $options: "i" };
    }

    if (phoneNumber) {
      filter["phoneNumber"] = { $regex: phoneNumber, $options: "i" };
    }

    if (garmentType) {
      // Filter orders that contain at least one garment of this type
      filter["garments.type"] = garmentType;
    }

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      OrderModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      OrderModel.countDocuments(filter),
    ]);

    return {
      data: data as unknown as OrderDocument[],
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  },

  /**
   * Finds a single order by its human-readable orderId.
   */
  async findByOrderId(orderId: string): Promise<OrderDocument | null> {
    return OrderModel.findOne({ orderId });
  },

  /**
   * Updates the status and appends to status history.
   */
  async updateStatus(
    orderId: string,
    newStatus: OrderStatus,
    note?: string
  ): Promise<OrderDocument | null> {
    return OrderModel.findOneAndUpdate(
      { orderId },
      {
        $set: { status: newStatus },
        $push: {
          statusHistory: {
            status: newStatus,
            changedAt: new Date(),
            note: note ?? `Status updated to ${newStatus}`,
          },
        },
      },
      { new: true } // return the updated document
    );
  },

  /**
   * Dashboard: aggregate stats for analytics endpoint.
   */
  async getAnalytics() {
    const [statusBreakdown, revenueStats, dailyRevenue] = await Promise.all([
      // Orders grouped by status
      OrderModel.aggregate([
        { $group: { _id: "$status", count: { $sum: 1 } } },
        { $project: { status: "$_id", count: 1, _id: 0 } },
      ]),

      // Total orders and total revenue
      OrderModel.aggregate([
        {
          $group: {
            _id: null,
            totalOrders: { $sum: 1 },
            totalRevenue: { $sum: "$totalBill" },
          },
        },
      ]),

      // Daily revenue for the last 7 days
      OrderModel.aggregate([
        {
          $match: {
            createdAt: {
              $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
            },
          },
        },
        {
          $group: {
            _id: {
              $dateToString: { format: "%Y-%m-%d", date: "$createdAt" },
            },
            revenue: { $sum: "$totalBill" },
            orders: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
        { $project: { date: "$_id", revenue: 1, orders: 1, _id: 0 } },
      ]),
    ]);

    const stats = revenueStats[0] ?? { totalOrders: 0, totalRevenue: 0 };

    return {
      totalOrders: stats.totalOrders as number,
      totalRevenue: stats.totalRevenue as number,
      ordersByStatus: statusBreakdown as Array<{ status: string; count: number }>,
      dailyRevenueTrend: dailyRevenue as Array<{
        date: string;
        revenue: number;
        orders: number;
      }>,
    };
  },
};
