import { authService } from "../services/auth.service.js";
import { sendSuccess } from "../utils/response.js";
export const authController = {
    /**
     * POST /api/auth/register
     */
    async register(req, res, next) {
        try {
            const dto = req.body;
            const user = await authService.register(dto);
            sendSuccess(res, user, "User registered successfully", 201);
        }
        catch (err) {
            next(err);
        }
    },
    /**
     * POST /api/auth/login
     */
    async login(req, res, next) {
        try {
            const dto = req.body;
            const result = await authService.login(dto);
            sendSuccess(res, result, "Login successful");
        }
        catch (err) {
            next(err);
        }
    },
    /**
     * GET /api/auth/me
     * Returns the currently authenticated user's info.
     */
    async me(req, res) {
        sendSuccess(res, req.user, "Authenticated user info");
    },
};
//# sourceMappingURL=auth.controller.js.map