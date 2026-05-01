import type { Request, Response, NextFunction } from "express";
import type { ZodSchema } from "zod";
import { sendError } from "../utils/response.js";

/**
 * Generic Zod validation middleware factory.
 * Usage: router.post("/", validate(mySchema), controller)
 *
 * Validates req.body by default; pass "query" or "params" for other sources.
 */
export function validate(
  schema: ZodSchema,
  source: "body" | "query" | "params" = "body"
) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      // Zod v4 uses .issues instead of .errors
      const issues = result.error.issues ?? [];
      const errors = issues.map((e) => ({
        field: e.path.join("."),
        message: e.message,
      }));

      sendError(res, "Validation failed", 422, errors);
      return;
    }

    // Replace the source with the parsed (and coerced) data
    req[source] = result.data as typeof req[typeof source];
    next();
  };
}
