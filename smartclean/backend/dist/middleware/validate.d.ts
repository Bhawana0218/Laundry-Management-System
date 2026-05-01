import type { Request, Response, NextFunction } from "express";
import type { ZodSchema } from "zod";
/**
 * Generic Zod validation middleware factory.
 * Usage: router.post("/", validate(mySchema), controller)
 *
 * Validates req.body by default; pass "query" or "params" for other sources.
 */
export declare function validate(schema: ZodSchema, source?: "body" | "query" | "params"): (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=validate.d.ts.map