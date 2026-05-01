import type { Request, Response, NextFunction } from "express";
/**
 * Centralized error handler — must be registered LAST in Express middleware chain.
 * Catches anything passed via next(error).
 */
export declare function errorHandler(err: Error, req: Request, res: Response, _next: NextFunction): void;
/**
 * 404 handler — catches requests to undefined routes.
 */
export declare function notFoundHandler(req: Request, res: Response): void;
//# sourceMappingURL=errorHandler.d.ts.map