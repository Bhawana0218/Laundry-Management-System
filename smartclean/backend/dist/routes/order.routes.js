import { Router } from "express";
import { orderController } from "../controllers/order.controller.js";
import { validate } from "../middleware/validate.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { createOrderSchema, updateStatusSchema, orderQuerySchema, } from "../middleware/schemas/order.schema.js";
const router = Router();
/**
 * All order routes require authentication.
 * Apply authenticate middleware at the router level.
 */
router.use(authenticate);
// POST   /api/orders          — Create a new order
router.post("/", validate(createOrderSchema), orderController.createOrder);
// GET    /api/orders          — List orders (with filters + pagination)
router.get("/", validate(orderQuerySchema, "query"), orderController.getOrders);
// GET    /api/orders/:orderId — Get a single order
router.get("/:orderId", orderController.getOrderById);
// PATCH  /api/orders/:orderId/status — Update order status
router.patch("/:orderId/status", validate(updateStatusSchema), orderController.updateStatus);
export default router;
//# sourceMappingURL=order.routes.js.map