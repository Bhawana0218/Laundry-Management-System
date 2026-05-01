import mongoose, { type Document } from "mongoose";
import type { IUser } from "../types/auth.types.js";
export interface UserDocument extends Omit<IUser, "_id">, Document {
}
export declare const UserModel: mongoose.Model<UserDocument, {}, {}, {}, mongoose.Document<unknown, {}, UserDocument, {}, mongoose.DefaultSchemaOptions> & UserDocument & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, UserDocument>;
//# sourceMappingURL=User.model.d.ts.map