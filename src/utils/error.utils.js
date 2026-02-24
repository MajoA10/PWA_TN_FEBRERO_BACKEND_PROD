// BACKEND/src/utils/error.utils.js
// =====================================================
// 🧨 CLASE DE ERROR PERSONALIZADA
// -----------------------------------------------------
// Se utiliza en:
// - Controllers
// - Repositories
// - Middlewares
//
// Permite manejar errores con:
// - mensaje claro
// - status HTTP personalizado
// =====================================================

export class ServerError extends Error {
  constructor(message, status = 500) {
    super(message);

    this.name = "ServerError";
    this.status = status;

    // Mantiene el stack trace limpio
    Error.captureStackTrace(this, this.constructor);
  }
}
