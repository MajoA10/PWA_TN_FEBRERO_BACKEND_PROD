// BACKEND/src/middlewares/authMiddleware.js
// =====================================================
// 🔐 AUTH MIDDLEWARE (JWT)
// -----------------------------------------------------
// - Verifica token JWT
// - Inyecta el usuario en req.user
// - Incluye middleware reutilizable de roles
// =====================================================

import jwt from "jsonwebtoken";
import ENVIROMENT from "../config/enviroment.config.js";
import { ServerError } from "../utils/error.utils.js";

// =====================================================
// 🔐 Verificación de autenticación (JWT)
// =====================================================
export const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // 1️⃣ Verificar header Authorization
    if (!authHeader) {
      throw new ServerError("Header de autorización no proporcionado", 401);
    }

    // 2️⃣ Extraer token Bearer
    const [type, token] = authHeader.split(" ");

    if (type !== "Bearer" || !token) {
      throw new ServerError("Formato de token inválido", 401);
    }

    // 3️⃣ Verificar token JWT
    const decoded = jwt.verify(token, ENVIROMENT.SECRET_KEY_JWT);

    // 4️⃣ Inyectar usuario en la request
    req.user = decoded;

    next();
  } catch (error) {
    return res.status(error.status || 401).json({
      ok: false,
      message: error.message || "Token inválido o expirado",
    });
  }
};

// =====================================================
// 🛡️ Autorización por roles (middleware reutilizable)
// Uso: authorizeRoles("administrador", "proveedor")
// =====================================================
export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      const userRole = req.user?.role;

      if (!userRole) {
        throw new ServerError("Rol de usuario no encontrado", 403);
      }

      if (!allowedRoles.includes(userRole)) {
        throw new ServerError(
          "No tenés permisos para acceder a este recurso",
          403
        );
      }

      next();
    } catch (error) {
      return res.status(error.status || 403).json({
        ok: false,
        message: error.message || "Acceso denegado",
      });
    }
  };
};
