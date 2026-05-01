import type { LoginDTO, RegisterDTO } from "../types/auth.types.js";
export declare const authService: {
    register(dto: RegisterDTO): Promise<{
        id: import("mongoose").Types.ObjectId;
        username: string;
        role: "admin" | "staff";
    }>;
    login(dto: LoginDTO): Promise<{
        token: string;
        user: object;
    }>;
};
//# sourceMappingURL=auth.service.d.ts.map