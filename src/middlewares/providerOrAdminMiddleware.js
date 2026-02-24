// BACKEND/src/middlewares/providerOrAdminMiddleware.js
// =====================================================
// 🔐 PROVIDER OR ADMIN MIDDLEWARE
// -----------------------------------------------------
// Permite el acceso únicamente a:
// - administradores
// - proveedores
// Requiere que authMiddleware haya validado el JWT.
// =====================================================

import { ServerError } from "../utils/error.utils.js";

const providerOrAdminMiddleware = (req, res, next) => {
  try {
    const role = req.user?.role;

    // 1️⃣ Verificar que el usuario esté autenticado
    if (!role) {
      throw new ServerError(
        "Debés iniciar sesión para acceder a esta sección",
        401
      );
    }

    // 2️⃣ Verificar roles permitidos
    if (role !== "administrador" && role !== "proveedor") {
      throw new ServerError(
        "Acceso restringido: solo administradores o proveedores pueden realizar esta acción",
        403
      );
    }

    next();
  } catch (error) {
    return res.status(error.status || 500).json({
      ok: false,
      message:
        error.message ||
        "Error interno al verificar permisos de proveedor o administrador",
    });
  }
};

export default providerOrAdminMiddleware;
