/**
 * Order status constants and valid transition map.
 * Centralizing these prevents magic strings across the codebase.
 */

export const ORDER_STATUS = {
  RECEIVED: "RECEIVED",
  PROCESSING: "PROCESSING",
  READY: "READY",
  DELIVERED: "DELIVERED",
} as const;

export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS];

/**
 * Defines which transitions are valid from each status.
 * Enforces a strict linear workflow: RECEIVED → PROCESSING → READY → DELIVERED
 */
export const VALID_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  [ORDER_STATUS.RECEIVED]: [ORDER_STATUS.PROCESSING],
  [ORDER_STATUS.PROCESSING]: [ORDER_STATUS.READY],
  [ORDER_STATUS.READY]: [ORDER_STATUS.DELIVERED],
  [ORDER_STATUS.DELIVERED]: [], // terminal state
};
