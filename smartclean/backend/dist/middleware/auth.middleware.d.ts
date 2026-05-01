import type { Request, Response, NextFunction } from "express";
import type { JwtPayload } from "../types/auth.types.js";
declare global {
    namespace Express {
        interface Request {
            user?: JwtPayload;
        }
    }
}
/**
 * Verifies the JWT from the Authorization header.
 * Attaches decoded payload to req.user for downstream use.
 */
export declare function authenticate(req: Request, res: Response, next: NextFunction): void;
/**
 * Role-based access control middleware.
 * Usage: requireRole("admin")
 */
export declare function requireRole(...roles: Array<"admin" | "staff">): (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=auth.middleware.d.ts.map