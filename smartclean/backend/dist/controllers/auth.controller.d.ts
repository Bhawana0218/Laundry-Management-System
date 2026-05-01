import type { Request, Response, NextFunction } from "express";
export declare const authController: {
    /**
     * POST /api/auth/register
     */
    register(req: Request, res: Response, next: NextFunction): Promise<void>;
    /**
     * POST /api/auth/login
     */
    login(req: Request, res: Response, next: NextFunction): Promise<void>;
    /**
     * GET /api/auth/me
     * Returns the currently authenticated user's info.
     */
    me(req: Request, res: Response): Promise<void>;
};
//# sourceMappingURL=auth.controller.d.ts.map