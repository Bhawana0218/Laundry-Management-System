import mongoose, { Schema, type Document } from "mongoose";
import { ORDER_STATUS } from "../constants/orderStatus.js";
import { GARMENT_TYPES } from "../constants/garmentTypes.js";
import type { IOrder } from "../types/order.types.js";

export interface OrderDocument extends IOrder, Document {}

const GarmentItemSchema = new Schema(
  {
    type: {
      type: String,
      enum: GARMENT_TYPES,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: [1, "Quantity must be at least 1"],
    },
    pricePerItem: {
      type: Number,
      required: true,
      min: [0, "Price cannot be negative"],
    },
  },
  { _id: false } // no separate _id for sub-documents
);

const StatusHistorySchema = new Schema(
  {
    status: {
      type: String,
      enum: Object.values(ORDER_STATUS),
      required: true,
    },
    changedAt: {
      type: Date,
      default: Date.now,
    },
    note: {
      type: String,
      trim: true,
    },
  },
  { _id: false }
);

const OrderSchema = new Schema<OrderDocument>(
  {
    orderId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    customerName: {
      type: String,
      required: true,
      trim: true,
      index: true, // for name-based search
    },
    phoneNumber: {
      type: String,
      required: true,
      trim: true,
      index: true, // for phone-based search
    },
    garments: {
      type: [GarmentItemSchema],
      required: true,
      validate: {
        validator: (v: unknown[]) => v.length > 0,
        message: "Order must have at least one garment",
      },
    },
    totalBill: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: Object.values(ORDER_STATUS),
      default: ORDER_STATUS.RECEIVED,
      index: true, // for status-based filtering
    },
    statusHistory: {
      type: [StatusHistorySchema],
      default: [],
    },
    estimatedDeliveryDate: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
    versionKey: false,
  }
);

export const OrderModel = mongoose.model<OrderDocument>("Order", OrderSchema);
