import type { Request, Response, NextFunction } from "express";
import { logger } from "../utils/logger.js";
import { sendError } from "../utils/response.js";

/**
 * Centralized error handler — must be registered LAST in Express middleware chain.
 * Catches anything passed via next(error).
 */
export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
): void {
  logger.error("Unhandled error", {
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
  });

  // Mongoose duplicate key error
  if ((err as NodeJS.ErrnoException).name === "MongoServerError") {
    const mongoErr = err as Error & { code?: number };
    if (mongoErr.code === 11000) {
      sendError(res, "Duplicate entry — resource already exists", 409);
      return;
    }
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    sendError(res, err.message, 422);
    return;
  }

  // Default 500
  sendError(
    res,
    process.env["NODE_ENV"] === "production" ? "Internal server error" : err.message,
    500
  );
}

/**
 * 404 handler — catches requests to undefined routes.
 */
export function notFoundHandler(req: Request, res: Response): void {
  sendError(res, `Route ${req.method} ${req.path} not found`, 404);
}
