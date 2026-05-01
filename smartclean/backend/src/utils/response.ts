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

export function sendSuccess<T>(
  res: Response,
  data: T,
  message = "Success",
  statusCode = 200,
  meta?: PaginationMeta
): Response {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    ...(meta && { meta }),
  });
}

export function sendError(
  res: Response,
  message: string,
  statusCode = 500,
  errors?: unknown
): Response {
  const body: Record<string, unknown> = {
    success: false,
    message,
    data: null,
  };

  if (errors !== undefined) {
    body["errors"] = errors;
  }

  return res.status(statusCode).json(body);
}
