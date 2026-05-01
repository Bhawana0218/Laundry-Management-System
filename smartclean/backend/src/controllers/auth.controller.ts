import type { Request, Response, NextFunction } from "express";
import { authService } from "../services/auth.service.js";
import { sendSuccess } from "../utils/response.js";
import type { LoginDTO, RegisterDTO } from "../types/auth.types.js";

export const authController = {
  /**
   * POST /api/auth/register
   */
  async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const dto = req.body as RegisterDTO;
      const user = await authService.register(dto);
      sendSuccess(res, user, "User registered successfully", 201);
    } catch (err) {
      next(err);
    }
  },

  /**
   * POST /api/auth/login
   */
  async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const dto = req.body as LoginDTO;
      const result = await authService.login(dto);
      sendSuccess(res, result, "Login successful");
    } catch (err) {
      next(err);
    }
  },

  /**
   * GET /api/auth/me
   * Returns the currently authenticated user's info.
   */
  async me(req: Request, res: Response): Promise<void> {
    sendSuccess(res, req.user, "Authenticated user info");
  },
};
