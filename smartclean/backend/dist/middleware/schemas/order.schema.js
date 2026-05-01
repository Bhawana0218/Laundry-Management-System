import { z } from "zod";
import { GARMENT_TYPES } from "../../constants/garmentTypes.js";
import { ORDER_STATUS } from "../../constants/orderStatus.js";
// Zod v4: z.enum requires a mutable tuple, not a readonly array
const garmentTypeValues = [...GARMENT_TYPES];
const statusValues = Object.values(ORDER_STATUS);
const garmentItemSchema = z.object({
    type: z.enum(garmentTypeValues),
    quantity: z
        .number()
        .int("Quantity must be a whole number")
        .min(1, "Quantity must be at least 1"),
    pricePerItem: z
        .number()
        .min(0, "Price cannot be negative"),
});
export const createOrderSchema = z.object({
    customerName: z
        .string()
        .trim()
        .min(2, "Name must be at least 2 characters")
        .max(100, "Name too long"),
    phoneNumber: z
        .string()
        .trim()
        .regex(/^[+]?[\d\s\-()]{7,15}$/, "Invalid phone number format"),
    garments: z
        .array(garmentItemSchema)
        .min(1, "At least one garment is required")
        .max(50, "Too many garments in a single order"),
});
export const updateStatusSchema = z.object({
    status: z.enum(statusValues),
    note: z.string().trim().max(200).optional(),
});
export const orderQuerySchema = z.object({
    status: z.enum(statusValues).optional(),
    customerName: z.string().trim().optional(),
    phoneNumber: z.string().trim().optional(),
    garmentType: z.string().trim().optional(),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
});
//# sourceMappingURL=order.schema.js.map