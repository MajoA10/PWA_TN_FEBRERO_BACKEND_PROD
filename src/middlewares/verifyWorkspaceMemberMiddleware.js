// BACKEND/src/middlewares/verifyWorkspaceMemberMiddleware.js
// =====================================================
// 🔐 VERIFY WORKSPACE MEMBER MIDDLEWARE
// -----------------------------------------------------
// Verifica que:
// 1) El usuario esté autenticado (JWT válido)
// 2) El workspace exista
// 3) El usuario sea miembro del workspace
// =====================================================

import workspaceRepository from "../repositories/workspace.repository.js";
import { ServerError } from "../utils/error.utils.js";

export const verifyWorkspaceMemberMiddleware = async (req, res, next) => {
  try {
    // ID del usuario desde el JWT (fuente de verdad)
    const user_id = req.user?.id || req.user?._id;
    const { workspace_id } = req.params;

    // 1️⃣ Usuario autenticado
    if (!user_id) {
      throw new ServerError("No estás autenticado.", 401);
    }

    // 2️⃣ Buscar workspace
    const workspace = await workspaceRepository.findWorkspaceById(workspace_id);

    if (!workspace) {
      throw new ServerError("Workspace no encontrado.", 404);
    }

    // 3️⃣ Verificar membresía
    const isMember = workspace.members.some(
      member => member.toString() === user_id.toString()
    );

    if (!isMember) {
      throw new ServerError(
        "No tenés permiso para acceder a este workspace.",
        403
      );
    }

    // 4️⃣ Adjuntamos el workspace al request
    req.workspace = workspace;

    next();
  } catch (error) {
    console.error("❌ Error en verifyWorkspaceMemberMiddleware:", error.message);

    return res.status(error.status || 500).json({
      ok: false,
      status: error.status || 500,
      message: error.message || "Error interno al verificar el workspace.",
    });
  }
};
