import { UserModel } from "../models/User.model.js";
export const userRepository = {
    async findByUsername(username) {
        return UserModel.findOne({ username: username.toLowerCase() });
    },
    async create(username, passwordHash, role = "staff") {
        const user = new UserModel({ username, passwordHash, role });
        return user.save();
    },
    async existsByUsername(username) {
        const count = await UserModel.countDocuments({ username: username.toLowerCase() });
        return count > 0;
    },
};
//# sourceMappingURL=user.repository.js.map