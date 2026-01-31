import { Router } from "express";
import transportsController from "../controllers/transports.controller.js";
import { checkPermission } from "../middleware/permissions.js";
import validation from "../middleware/validation.js";
import { checkRole } from "../middleware/checkRole.js";
const router = Router();

router
  .get(
    "/api/transport/all",
    checkPermission("transport", "GET"),
    transportsController.allTransports,
  )
  .get(
    "/api/transport/:id",
    checkRole("superadmin"),
    checkPermission("transport", "GET"),
    transportsController.singleTransport,
  )
  .post(
    "/api/transport/add",
    checkRole("superadmin"),
    checkPermission("transport", "POST"),
    validation.createTransport,
    transportsController.createTransport,
  )
  .put(
    "/api/transport/update/:id",
    checkRole("superadmin"),
    checkPermission("transport", "PUT"),
    validation.updateTransport,
    transportsController.updateTransport,
  )
  .delete(
    "/api/transport/delete/:id",
    checkRole("superadmin"),
    checkPermission("transport", "DELETE"),
    transportsController.deleteTransport,
  );

export default router;
