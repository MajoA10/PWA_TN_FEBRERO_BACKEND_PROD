// BACKEND/src/middlewares/adminOnlyMiddleware.js
// =====================================================
// 🔐 MIDDLEWARE – SOLO administradorS APROBADAS
// Requiere que el authMiddleware ya haya validado el JWT.
// Consistencia total con el estilo de errores del proyecto.
// =====================================================

import UserRepository from "../repositories/user.repository.js";
import { ServerError } from "../utils/error.utils.js";

export const adminOnlyMiddleware = async (req, res, next) => {
  try {
    const userFromToken = req.user; // Inyectado por authMiddleware

    // 1️⃣ Verificar autenticación
    if (!userFromToken) {
      throw new ServerError("Debés iniciar sesión para acceder a esta sección.", 401);
    }

    // 2️⃣ Buscar el usuario en la base de datos
    const user = await UserRepository.findUserByEmail(userFromToken.email);
    if (!user) {
      throw new ServerError("Usuario no encontrado en la base de datos.", 404);
    }

    // 3️⃣ Debe ser administrador
    if (user.role !== "administrador") {
      throw new ServerError(
        "No tenés permisos de administrador para acceder aquí.",
        403
      );
    }

    // 4️⃣ administrador debe estar aprobada
    if (!user.isApproved) {
      throw new ServerError("Tu cuenta de administrador aún no fue aprobada.", 403);
    }

    console.log(`🟢 Acceso concedido a administrador aprobada: ${user.email}`);
    next();
  } catch (error) {
    console.error("❌ Error en adminOnlyMiddleware:", error.message);

    return res.status(error.status || 500).json({
      ok: false,
      status: error.status || 500,
      message: error.message || "Error interno al verificar permisos de administrador.",
    });
  }
};
