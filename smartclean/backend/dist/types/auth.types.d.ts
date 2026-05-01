export interface IUser {
    _id: string;
    username: string;
    passwordHash: string;
    role: "admin" | "staff";
    createdAt: Date;
}
export interface JwtPayload {
    userId: string;
    username: string;
    role: "admin" | "staff";
}
export interface RegisterDTO {
    username: string;
    password: string;
    role?: "admin" | "staff";
}
export interface LoginDTO {
    username: string;
    password: string;
}
//# sourceMappingURL=auth.types.d.ts.map