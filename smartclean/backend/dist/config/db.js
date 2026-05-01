import mongoose from "mongoose";
import { logger } from "../utils/logger.js";
/**
 * Establishes a connection to MongoDB.
 * Exits the process on failure — no point running without a DB.
 */
export async function connectDB() {
    const uri = process.env["MONGO_URI"];
    if (!uri) {
        logger.error("MONGO_URI is not defined in environment variables");
        process.exit(1);
    }
    try {
        await mongoose.connect(uri);
        logger.info(`MongoDB connected: ${mongoose.connection.host}`);
    }
    catch (error) {
        logger.error("MongoDB connection failed", { error });
        process.exit(1);
    }
}
//# sourceMappingURL=db.js.map