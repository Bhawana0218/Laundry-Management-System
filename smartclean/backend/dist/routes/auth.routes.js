import { Router } from "express";
import { authController } from "../controllers/auth.controller.js";
import { validate } from "../middleware/validate.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { registerSchema, loginSchema } from "../middleware/schemas/auth.schema.js";
const router = Router();
// POST /api/auth/register
router.post("/register", validate(registerSchema), authController.register);
// POST /api/auth/login
router.post("/login", validate(loginSchema), authController.login);
// GET  /api/auth/me  (protected)
router.get("/me", authenticate, authController.me);
export default router;
//# sourceMappingURL=auth.routes.js.map