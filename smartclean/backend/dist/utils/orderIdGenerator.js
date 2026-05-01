/**
 * Generates a human-readable, unique order ID.
 * Format: SC-YYYYMMDD-XXXX (e.g., SC-20240430-A3F2)
 *
 * The date prefix makes IDs sortable and debuggable.
 * The random suffix prevents collisions within the same day.
 */
export function generateOrderId() {
    const date = new Date();
    const datePart = date.toISOString().slice(0, 10).replace(/-/g, ""); // YYYYMMDD
    const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase(); // 4 chars
    return `SC-${datePart}-${randomPart}`;
}
/**
 * Calculates estimated delivery date.
 * Business rule: 2 business days from order creation.
 * Skips weekends (Sat/Sun).
 */
export function calculateEstimatedDelivery(from = new Date()) {
    const delivery = new Date(from);
    let daysAdded = 0;
    while (daysAdded < 2) {
        delivery.setDate(delivery.getDate() + 1);
        const day = delivery.getDay();
        // 0 = Sunday, 6 = Saturday
        if (day !== 0 && day !== 6) {
            daysAdded++;
        }
    }
    return delivery;
}
/**
 * Calculates total bill from a list of garment items.
 * Extracted as a pure function so it can be unit-tested independently.
 */
export function calculateTotalBill(garments) {
    return garments.reduce((sum, item) => sum + item.quantity * item.pricePerItem, 0);
}
//# sourceMappingURL=orderIdGenerator.js.map