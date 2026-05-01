import type { Request, Response, NextFunction } from "express";
/**
 * Controller layer: thin HTTP adapters.
 * Parse request → call service → send response.
 * No business logic here.
 */
export declare const orderController: {
    /**
     * POST /api/orders
     * Creates a new laundry order.
     */
    createOrder(req: Request, res: Response, next: NextFunction): Promise<void>;
    /**
     * GET /api/orders
     * Returns paginated list of orders with optional filters.
     */
    getOrders(req: Request, res: Response, next: NextFunction): Promise<void>;
    /**
     * GET /api/orders/:orderId
     * Returns a single order by its human-readable ID.
     */
    getOrderById(req: Request, res: Response, next: NextFunction): Promise<void>;
    /**
     * PATCH /api/orders/:orderId/status
     * Advances the order through its lifecycle.
     */
    updateStatus(req: Request, res: Response, next: NextFunction): Promise<void>;
    /**
     * GET /api/dashboard
     * Returns aggregated analytics for the dashboard.
     */
    getDashboard(req: Request, res: Response, next: NextFunction): Promise<void>;
};
//# sourceMappingURL=order.controller.d.ts.map