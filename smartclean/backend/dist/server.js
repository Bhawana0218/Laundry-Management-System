import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import { logger } from "./utils/logger.js";
const PORT = parseInt(process.env["PORT"] ?? "5000", 10);
async function bootstrap() {
    await connectDB();
    const server = app.listen(PORT, () => {
        logger.info(`SmartClean API started`, {
            port: PORT,
            environment: process.env["NODE_ENV"] ?? "development",
            url: `http://localhost:${PORT}`,
        });
    });
    // Graceful shutdown — important for production/Docker
    const shutdown = (signal) => {
        logger.info(`${signal} received. Shutting down gracefully...`);
        server.close(() => {
            logger.info("HTTP server closed");
            process.exit(0);
        });
    };
    process.on("SIGTERM", () => shutdown("SIGTERM"));
    process.on("SIGINT", () => shutdown("SIGINT"));
}
bootstrap().catch((err) => {
    logger.error("Failed to start server", { error: err });
    process.exit(1);
});
//# sourceMappingURL=server.js.map