import type { Response } from "express";
/**
 * Standardized API response helpers.
 * Every endpoint returns the same envelope shape:
 * { success, data, message, meta? }
 */
interface PaginationMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}
export declare function sendSuccess<T>(res: Response, data: T, message?: string, statusCode?: number, meta?: PaginationMeta): Response;
export declare function sendError(res: Response, message: string, statusCode?: number, errors?: unknown): Response;
export {};
//# sourceMappingURL=response.d.ts.map