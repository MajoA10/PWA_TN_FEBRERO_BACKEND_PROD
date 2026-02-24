// BACKEND/src/middlewares/verifyLuckyMiddleware.js
// =====================================================
// 🍀 VERIFY LUCKY MIDDLEWARE — BENEFICIO PRIMERA COMPRA
// -----------------------------------------------------
// Verifica que:
// - El usuario esté autenticado
// - Exista en la base de datos
// - Su cuenta esté activa
// - Sea cliente
// - Tenga beneficio de primera compra disponible
// =====================================================

import UserRepository from "../repositories/user.repository.js";
import { ServerError } from "../utils/error.utils.js";

export const verifyLuckyMiddleware = async (req, res, next) => {
  try {
    const userFromToken = req.user;

    // 1️⃣ Usuario autenticado
    if (!userFromToken) {
      throw new ServerError(
        "Debés iniciar sesión para verificar beneficios",
        401
      );
    }

    // 2️⃣ Usuario existente en base de datos
    const userFromDB = await UserRepository.findUserByEmail(
      userFromToken.email
    );

    if (!userFromDB) {
      throw new ServerError("Usuario no encontrado", 404);
    }

    // 3️⃣ Cuenta activa
    if (!userFromDB.active) {
      throw new ServerError("Tu cuenta se encuentra inactiva", 403);
    }

    // 4️⃣ Si es administrador, debe estar aprobado
    if (userFromDB.role === "administrador" && !userFromDB.isApproved) {
      throw new ServerError(
        "Tu cuenta de administrador aún no fue aprobada",
        403
      );
    }

    // 5️⃣ Solo clientes pueden acceder a beneficios
    if (userFromDB.role !== "cliente") {
      throw new ServerError(
        "Solo los clientes pueden acceder a beneficios",
        403
      );
    }

    // 6️⃣ Verificar beneficio activo
    if (!userFromDB.firstTimeDiscount) {
      throw new ServerError(
        "No tenés un beneficio de primera compra disponible",
        403
      );
    }

    // 🎉 Beneficio válido
    req.hasFirstTimeDiscount = true;
    next();

  } catch (error) {
    return res.status(error.status || 500).json({
      ok: false,
      message:
        error.message ||
        "Error interno al verificar el beneficio del usuario",
    });
  }
};
