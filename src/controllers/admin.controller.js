import adminService from "../service/admin.service.js";

class AdminController {
  async getAllAdmins(req, res, next) {
    try {
      const data = await adminService.getAllAdmins();
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  }

  async singleAdmin(req, res, next) {
    try {
      const data = await adminService.singleAdmin(req);
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  }

  async createAdmin(req, res, next) {
    try {
      const data = await adminService.createAdmin(req);
      res.status(201).json({
        message: "Admin muvaffaqiyatli yaratildi",
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteAdmin(req, res, next) {
    try {
      const data = await adminService.deleteAdmin(req);
      res.status(200).json({
        message: "Admin o'chirildi",
        data,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new AdminController();
