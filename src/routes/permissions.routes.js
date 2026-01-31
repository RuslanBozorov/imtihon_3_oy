import { Router } from "express";
import permissionsController from "../controllers/permissions.controller.js";
import { checkPermission } from "../middleware/permissions.js";
import { checkRole } from "../middleware/checkRole.js";
const router = Router();

router
  .get(
    "/api/permissions/all",
    checkPermission("permission", "GET"),
    permissionsController.allPermissions,
  )
  .get(
    "/api/permissions/user/:userId",
    checkPermission("permission", "GET"),
    permissionsController.userPermissions,
  )
  .get("/api/permissions/own", permissionsController.ownPermissions)
  .post(
    "/api/permission/add/:userId",
    checkRole("superadmin"),
    checkPermission("permission", "POST"),
    permissionsController.addPermission,
  )
  .put(
    "/api/permission/update/:id",
    checkRole("superadmin"),
    checkPermission("permission", "PUT"),
    permissionsController.updatePermission,
  )
  .delete(
    "/api/permission/delete/:id",
    checkRole("superadmin"),
    checkPermission("permission", "DELETE"),
    permissionsController.deletePermission,
  );

export default router;
