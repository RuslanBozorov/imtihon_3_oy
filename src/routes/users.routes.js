import { Router } from "express";
import usersController from "../controllers/users.controller.js";
import validation from "../middleware/validation.js";
import checkToken from "../middleware/checkToken.js";
import { checkPermission } from "../middleware/permissions.js";
import { checkRole } from "../middleware/checkRole.js";

const router = Router();

router.post("/api/register", validation.register, usersController.register);
router.post("/api/login", validation.login, usersController.login);

router.use(checkToken);

router.get("/api/own/info", usersController.ownInfo);

router.get(
  "/api/users/all",
  checkPermission("user", "GET"),
  usersController.allUsers,
);

router.get(
  "/api/user/:id",
  checkRole("superadmin"),
  checkPermission("user", "GET"),
  usersController.singleUser,
);
router.post(
  "/api/user",
  checkRole("superadmin"),
  checkPermission("user", "POST"),
  validation.createUser,
  usersController.createUser,
);
router.put(
  "/api/user/update/:id",
  checkRole("superadmin"),
  checkPermission("user", "PUT"),
  validation.updateUser,
  usersController.updateUser,
);
router.delete(
  "/api/user/delete/:id",
  checkRole("superadmin"),
  checkPermission("user", "DELETE"),
  usersController.deleteUser,
);

export default router;
