import { UserModel, type UserDocument } from "../models/User.model.js";

export const userRepository = {
  async findByUsername(username: string): Promise<UserDocument | null> {
    return UserModel.findOne({ username: username.toLowerCase() });
  },

  async create(
    username: string,
    passwordHash: string,
    role: "admin" | "staff" = "staff"
  ): Promise<UserDocument> {
    const user = new UserModel({ username, passwordHash, role });
    return user.save();
  },

  async existsByUsername(username: string): Promise<boolean> {
    const count = await UserModel.countDocuments({ username: username.toLowerCase() });
    return count > 0;
  },
};
