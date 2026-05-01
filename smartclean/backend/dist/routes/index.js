import { Router } from "express";
import orderRoutes from "./order.routes.js";
import authRoutes from "./auth.routes.js";
import dashboardRoutes from "./dashboard.routes.js";
const router = Router();
router.use("/auth", authRoutes);
router.use("/orders", orderRoutes);
router.use("/dashboard", dashboardRoutes);
export default router;
//# sourceMappingURL=index.js.map