import permissionsModel from "../models/permissions.model.js";
import { BadRequestError } from "../utils/error.js";

export const checkPermission = (permissionModel, permission) => {
  return async (req, res, next) => {
    if (!req.user) {
      return next(new BadRequestError(401, "Token kerak"));
    }

    if (req.user.role === "superadmin") return next();

    const hasPermission = await permissionsModel.findOne({
      userId: req.user._id,
      permissionModel,
      action: permission,
    });

    if (!hasPermission) {
      return next(new BadRequestError(403, "Sizda bu amal uchun ruxsat yo‘q"));
    }

    return next();
  };
};
