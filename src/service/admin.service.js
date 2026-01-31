import usersModel from "../models/users.model.js";
import { BadRequestError, NotFoundError } from "../utils/error.js";

class AdminService {
  async createAdmin(req) {
    const { userId } = req.params;
    const user = await usersModel.findById(userId);
    if (!user) {
      throw new NotFoundError(404, "User topilmadi");
    }

    if (user.role === "admin") {
      throw new BadRequestError(400, "Bu user alaqachon admin");
    }

    if (user.role === "superadmin") {
      throw new BadRequestError(400, "SuperAdmin rolini uzgartirib bulmaydi");
    }

    const admin = await usersModel.updateOne(
      { _id: userId },
      { $set: { role: "admin" } },
      { new: true },
    );
    return admin;
  }

  async getAllAdmins() {
    const allAdmins = await usersModel.find({ role: "admin" });
    return allAdmins;
  }

  async singleAdmin(req) {
    const { id } = req.params;
    const oneAdmin = await usersModel.findById(id);
    if (!oneAdmin) {
      throw new NotFoundError(404, "Admin topilmadi!");
    }
    return oneAdmin;
  }

  async deleteAdmin(req) {
    const { id } = req.params;
    const delAdmin = await usersModel.findById(id);
    if (!delAdmin) {
      throw new NotFoundError(404, "Admin topilmadi!");
    }
    return delAdmin;
  }
}

export default new AdminService();
