/**
 * Generates a human-readable, unique order ID.
 * Format: SC-YYYYMMDD-XXXX (e.g., SC-20240430-A3F2)
 *
 * The date prefix makes IDs sortable and debuggable.
 * The random suffix prevents collisions within the same day.
 */
export declare function generateOrderId(): string;
/**
 * Calculates estimated delivery date.
 * Business rule: 2 business days from order creation.
 * Skips weekends (Sat/Sun).
 */
export declare function calculateEstimatedDelivery(from?: Date): Date;
/**
 * Calculates total bill from a list of garment items.
 * Extracted as a pure function so it can be unit-tested independently.
 */
export declare function calculateTotalBill(garments: Array<{
    quantity: number;
    pricePerItem: number;
}>): number;
//# sourceMappingURL=orderIdGenerator.d.ts.map