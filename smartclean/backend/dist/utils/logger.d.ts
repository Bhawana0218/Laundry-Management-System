/**
 * Lightweight structured logger.
 * In production you'd swap this for Winston or Pino,
 * but this keeps the project dependency-lean while still
 * producing structured JSON logs.
 */
export declare const logger: {
    info: (message: string, meta?: Record<string, unknown>) => void;
    warn: (message: string, meta?: Record<string, unknown>) => void;
    error: (message: string, meta?: Record<string, unknown>) => void;
    debug: (message: string, meta?: Record<string, unknown>) => void;
};
//# sourceMappingURL=logger.d.ts.map