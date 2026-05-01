import { type UserDocument } from "../models/User.model.js";
export declare const userRepository: {
    findByUsername(username: string): Promise<UserDocument | null>;
    create(username: string, passwordHash: string, role?: "admin" | "staff"): Promise<UserDocument>;
    existsByUsername(username: string): Promise<boolean>;
};
//# sourceMappingURL=user.repository.d.ts.map