// BACKEND/src/routes/users.router.js
// =====================================================
// 👤 USERS ROUTER — Gestión de usuarios y beneficios
// =====================================================

import express from "express";

// Controllers
import {
  getAllUsersController,
  deleteUserByEmailController,
  updateUsernameByEmailController,
  updateRoleByEmailController,
  updateActiveByEmailController,
  approveAdminController,
  getBeneficioController,
  disableFirstTimeDiscountController,
} from "../controllers/users.controller.js";

// Middlewares
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { adminOnlyMiddleware } from "../middlewares/adminOnlyMiddleware.js";

const usersRouter = express.Router();

// =====================================================
// 👑 RUTAS ADMINISTRATIVAS (solo administradores)
// =====================================================

// Obtener todos los usuarios
usersRouter.get(
  "/",
  authMiddleware,
  adminOnlyMiddleware,
  getAllUsersController
);

// Eliminar usuario por email
usersRouter.delete(
  "/:email",
  authMiddleware,
  adminOnlyMiddleware,
  deleteUserByEmailController
);

// Actualizar rol de usuario
usersRouter.put(
  "/:email/role",
  authMiddleware,
  adminOnlyMiddleware,
  updateRoleByEmailController
);

// Activar / desactivar usuario
usersRouter.put(
  "/:email/active",
  authMiddleware,
  adminOnlyMiddleware,
  updateActiveByEmailController
);

// Aprobar nuevo administrador
usersRouter.put(
  "/:email/approve",
  authMiddleware,
  adminOnlyMiddleware,
  approveAdminController
);

// =====================================================
// 🙋 RUTAS DEL USUARIO AUTENTICADO
// =====================================================

// Actualizar su propio username
usersRouter.put(
  "/:email/username",
  authMiddleware,
  updateUsernameByEmailController
);

// =====================================================
// 🎁 BENEFICIO DE PRIMERA COMPRA
// =====================================================

// Consultar si tiene beneficio activo
usersRouter.get(
  "/benefit",
  authMiddleware,
  getBeneficioController
);

// Desactivar beneficio luego de usarlo
usersRouter.put(
  "/disable-benefit",
  authMiddleware,
  disableFirstTimeDiscountController
);

export default usersRouter;
