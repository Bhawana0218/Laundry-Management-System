import { Router } from "express";
import { orderController } from "../controllers/order.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
const router = Router();
// GET /api/dashboard — Analytics summary (protected)
router.get("/", authenticate, orderController.getDashboard);
export default router;
//# sourceMappingURL=dashboard.routes.js.map