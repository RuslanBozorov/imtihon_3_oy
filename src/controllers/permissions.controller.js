import permissionService from "../service/permission.service.js";

class PermissionController {
  async addPermission(req, res, next) {
    try {
      const data = await permissionService.addPermission(req);
      return res.status(201).json({
        message: "Permission qo'shildi",
        result: data,
      });
    } catch (error) {
      next(error);
    }
  }

  async allPermissions(req, res, next) {
    try {
      const data = await permissionService.allPermissions();
      return res.status(200).json({
        message: "Barcha permissionlar",
        result: data,
      });
    } catch (error) {
      next(error);
    }
  }

  async userPermissions(req, res, next) {
    try {
      const data = await permissionService.userPermissions(req.params.userId);
      return res.status(200).json({
        message: "User permissionlari",
        result: data,
      });
    } catch (error) {
      next(error);
    }
  }

  async updatePermission(req, res, next) {
    try {
      const data = await permissionService.updatePermission(
        req.params.id,
        req.body,
      );
      return res.status(200).json({
        message: "Permission o'zgartirildi",
        result: data,
      });
    } catch (error) {
      next(error);
    }
  }

  async ownPermissions(req, res, next) {
    try {
      const data = await permissionService.userPermissions(req.user._id);
      return res.status(200).json({
        message: "Sizning permissionlaringiz",
        result: data,
      });
    } catch (error) {
      next(error);
    }
  }

  async deletePermission(req, res, next) {
    try {
      const data = await permissionService.deletePermission(req.params.id);
      return res.status(200).json({
        message: "Permission o'chirildi",
        result: data,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new PermissionController();
