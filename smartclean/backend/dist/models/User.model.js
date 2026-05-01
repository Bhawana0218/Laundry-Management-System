import mongoose, { Schema } from "mongoose";
const UserSchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },
    passwordHash: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ["admin", "staff"],
        default: "staff",
    },
}, {
    timestamps: true,
    versionKey: false,
});
export const UserModel = mongoose.model("User", UserSchema);
//# sourceMappingURL=User.model.js.map