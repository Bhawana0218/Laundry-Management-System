import { z } from "zod";
export const registerSchema = z.object({
    username: z
        .string()
        .trim()
        .toLowerCase()
        .min(3, "Username must be at least 3 characters")
        .max(30, "Username too long")
        .regex(/^[a-z0-9_]+$/, "Username can only contain letters, numbers, and underscores"),
    password: z
        .string()
        .min(6, "Password must be at least 6 characters"),
    role: z.enum(["admin", "staff"]).default("staff"),
});
export const loginSchema = z.object({
    username: z.string().trim().toLowerCase(),
    password: z.string(),
});
//# sourceMappingURL=auth.schema.js.map