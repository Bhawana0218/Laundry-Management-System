import express from "express";
import cors from "cors";
import morgan from "morgan";
import apiRoutes from "./routes/index.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
const app = express();
// ─── Global Middleware ────────────────────────────────────────────────────────
// CORS — in production, restrict origin to your frontend domain
app.use(cors({
    origin: process.env["CORS_ORIGIN"] ?? "*",
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));
// HTTP request logging (skip in test environment)
if (process.env["NODE_ENV"] !== "test") {
    app.use(morgan("dev"));
}
// Parse JSON bodies
app.use(express.json({ limit: "10kb" })); // limit prevents large payload attacks
// ─── Health Check ─────────────────────────────────────────────────────────────
app.get("/health", (_req, res) => {
    res.json({
        success: true,
        message: "SmartClean API is running",
        timestamp: new Date().toISOString(),
        environment: process.env["NODE_ENV"] ?? "development",
    });
});
// ─── API Routes ───────────────────────────────────────────────────────────────
app.use("/api", apiRoutes);
// ─── Error Handling ───────────────────────────────────────────────────────────
app.use(notFoundHandler);
app.use(errorHandler);
export default app;
//# sourceMappingURL=app.js.map