import { Router } from "express";
import branchsController from "../controllers/branchs.controller.js";
import validation from "../middleware/validation.js";
import { checkPermission } from "../middleware/permissions.js";
import { checkRole } from "../middleware/checkRole.js";
const router = Router();
router
  .get(
    "/api/branch/all",
    checkPermission("branch", "GET"),
    branchsController.allBranchs,
  )
  .get(
    "/api/branch/:id",
    checkRole("superadmin"),
    checkPermission("branch", "GET"),
    branchsController.singleBranch,
  )
  .post(
    "/api/branch",
    checkRole("superadmin"),
    checkPermission("branch", "POST"),
    validation.branch,
    branchsController.createBranch,
  )

  .put(
    "/api/branch/update/:id",
    checkRole("superadmin"),
    checkPermission("branch", "PUT"),
    branchsController.updateBranch,
  )
  .delete(
    "/api/branch/delete/:id",
    checkRole("superadmin"),
    checkPermission("branch", "DELETE"),
    branchsController.deleteBranch,
  );

export default router;
