import { Router } from "express";
import adminController from "../controllers/admin.controller.js";
import { checkRole } from "../middleware/checkRole.js";

const router = Router();

router.get(
  "/api/admin/all",
  checkRole("superadmin"),
  adminController.getAllAdmins,
);
router.get(
  "/api/admin/one/:id",
  checkRole("superadmin"),
  adminController.singleAdmin,
);
router.post(
  "/api/admin/add/:userId",
  checkRole("superadmin"),
  adminController.createAdmin,
);

router.delete(
  "/api/admin/:id",
  checkRole("superadmin"),
  adminController.deleteAdmin,
);

export default router;
