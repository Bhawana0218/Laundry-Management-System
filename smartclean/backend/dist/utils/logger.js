/**
 * Lightweight structured logger.
 * In production you'd swap this for Winston or Pino,
 * but this keeps the project dependency-lean while still
 * producing structured JSON logs.
 */
function log(level, message, meta) {
    const entry = {
        level,
        message,
        timestamp: new Date().toISOString(),
        ...meta,
    };
    const output = JSON.stringify(entry);
    if (level === "error") {
        console.error(output);
    }
    else if (level === "warn") {
        console.warn(output);
    }
    else {
        console.log(output);
    }
}
export const logger = {
    info: (message, meta) => log("info", message, meta),
    warn: (message, meta) => log("warn", message, meta),
    error: (message, meta) => log("error", message, meta),
    debug: (message, meta) => log("debug", message, meta),
};
//# sourceMappingURL=logger.js.map