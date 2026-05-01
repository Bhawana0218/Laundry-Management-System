import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { userRepository } from "../repositories/user.repository.js";
import { AppError } from "./order.service.js";
const SALT_ROUNDS = 12;
const TOKEN_EXPIRY = "7d";
export const authService = {
    async register(dto) {
        const exists = await userRepository.existsByUsername(dto.username);
        if (exists) {
            throw new AppError("Username already taken", 409);
        }
        const passwordHash = await bcrypt.hash(dto.password, SALT_ROUNDS);
        const user = await userRepository.create(dto.username, passwordHash, dto.role ?? "staff");
        return {
            id: user._id,
            username: user.username,
            role: user.role,
        };
    },
    async login(dto) {
        const user = await userRepository.findByUsername(dto.username);
        if (!user) {
            // Intentionally vague to prevent username enumeration
            throw new AppError("Invalid credentials", 401);
        }
        const isMatch = await bcrypt.compare(dto.password, user.passwordHash);
        if (!isMatch) {
            throw new AppError("Invalid credentials", 401);
        }
        const secret = process.env["JWT_SECRET"];
        if (!secret)
            throw new Error("JWT_SECRET not configured");
        const payload = {
            userId: String(user._id),
            username: user.username,
            role: user.role,
        };
        const token = jwt.sign(payload, secret, { expiresIn: TOKEN_EXPIRY });
        return {
            token,
            user: {
                id: user._id,
                username: user.username,
                role: user.role,
            },
        };
    },
};
//# sourceMappingURL=auth.service.js.map