import permissionsModel from "../models/permissions.model.js";
import usersModel from "../models/users.model.js";
import { NotFoundError } from "../utils/error.js";

class PermissionService {
  async addPermission(req) {
    const { userId } = req.params;
    const { permissionModel, action } = req.body;

    if (!userId) throw new NotFoundError(404, "User topilmadi");

    const newPerm = await permissionsModel.create({
      userId,
      permissionModel,
      action,
    });

    return newPerm;
  }

  async updatePermission(id, body) {
    const updated = await permissionsModel.findByIdAndUpdate(id, body, {
      new: true,
    });
    if (!updated) {
      throw new NotFoundError(404, "Permission topilmadi");
    }
    return updated;
  }

  async allPermissions() {
    return await permissionsModel.find().populate("userId");
  }

  async userPermissions(userId) {
    return await permissionsModel.find({ userId });
  }

  async deletePermission(id) {
    const admin = await permissionsModel.findOne({ _id: id });
    const deleted = await permissionsModel.findByIdAndDelete(id);
    if (!deleted) {
      throw new NotFoundError(404, "Permission topilmadi");
    }
    await usersModel.updateOne(
      { _id: admin.userId },
      { $set: { role: "user" } },
    );
    return deleted;
  }
}

export default new PermissionService();
