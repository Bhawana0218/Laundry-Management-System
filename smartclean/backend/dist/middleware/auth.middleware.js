import jwt from "jsonwebtoken";
import { sendError } from "../utils/response.js";
/**
 * Verifies the JWT from the Authorization header.
 * Attaches decoded payload to req.user for downstream use.
 */
export function authenticate(req, res, next) {
    const authHeader = req.headers["authorization"];
    if (!authHeader?.startsWith("Bearer ")) {
        sendError(res, "Authorization token required", 401);
        return;
    }
    const token = authHeader.split(" ")[1];
    if (!token) {
        sendError(res, "Authorization token required", 401);
        return;
    }
    const secret = process.env["JWT_SECRET"];
    if (!secret) {
        sendError(res, "Server configuration error", 500);
        return;
    }
    try {
        const decoded = jwt.verify(token, secret);
        req.user = decoded;
        next();
    }
    catch {
        sendError(res, "Invalid or expired token", 401);
    }
}
/**
 * Role-based access control middleware.
 * Usage: requireRole("admin")
 */
export function requireRole(...roles) {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            sendError(res, "Insufficient permissions", 403);
            return;
        }
        next();
    };
}
//# sourceMappingURL=auth.middleware.js.map