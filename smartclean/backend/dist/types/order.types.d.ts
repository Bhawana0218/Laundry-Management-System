import type { GarmentType } from "../constants/garmentTypes.js";
import type { OrderStatus } from "../constants/orderStatus.js";
export interface GarmentItem {
    type: GarmentType;
    quantity: number;
    pricePerItem: number;
}
export interface StatusHistoryEntry {
    status: OrderStatus;
    changedAt: Date;
    note?: string;
}
export interface IOrder {
    orderId: string;
    customerName: string;
    phoneNumber: string;
    garments: GarmentItem[];
    totalBill: number;
    status: OrderStatus;
    statusHistory: StatusHistoryEntry[];
    estimatedDeliveryDate: Date;
    createdAt: Date;
    updatedAt: Date;
}
export interface CreateOrderDTO {
    customerName: string;
    phoneNumber: string;
    garments: GarmentItem[];
}
export interface UpdateStatusDTO {
    status: OrderStatus;
    note?: string;
}
export interface OrderQueryParams {
    status?: OrderStatus;
    customerName?: string;
    phoneNumber?: string;
    garmentType?: string;
    page?: number;
    limit?: number;
}
//# sourceMappingURL=order.types.d.ts.map