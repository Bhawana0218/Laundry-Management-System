/**
 * Order status constants and valid transition map.
 * Centralizing these prevents magic strings across the codebase.
 */
export declare const ORDER_STATUS: {
    readonly RECEIVED: "RECEIVED";
    readonly PROCESSING: "PROCESSING";
    readonly READY: "READY";
    readonly DELIVERED: "DELIVERED";
};
export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS];
/**
 * Defines which transitions are valid from each status.
 * Enforces a strict linear workflow: RECEIVED → PROCESSING → READY → DELIVERED
 */
export declare const VALID_TRANSITIONS: Record<OrderStatus, OrderStatus[]>;
//# sourceMappingURL=orderStatus.d.ts.map