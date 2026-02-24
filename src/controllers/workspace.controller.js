// BACKEND/src/controllers/workspace.controller.js
// =====================================================
// 🧠 WORKSPACE CONTROLLER — FINAL VERSION (TPF 10)
// -----------------------------------------------------
// Responsabilidades:
// - Crear workspaces
// - Invitar usuarios a un workspace existente
// Reglas:
// - Solo usuarios autenticados
// - Solo el OWNER puede invitar miembros
// =====================================================

import workspaceRepository from "../repositories/workspace.repository.js";

// =====================================================
// POST /api/workspaces
// Crear un nuevo workspace
// =====================================================
export const createWorkspaceController = async (req, res) => {
  try {
    const { name } = req.body;

    // Validación básica
    if (!name || name.trim().length < 3) {
      return res.status(400).json({
        ok: false,
        status: 400,
        message: "Workspace name must have at least 3 characters",
      });
    }

    // Usuario autenticado (inyectado por authMiddleware)
    const owner_id = req.user._id;

    const workspace = await workspaceRepository.createWorkspace({
      name: name.trim(),
      owner_id,
    });

    return res.status(201).json({
      ok: true,
      status: 201,
      message: "Workspace created successfully",
      data: { workspace },
    });

  } catch (error) {
    console.error("❌ Error creating workspace:", error);

    return res.status(error.status || 500).json({
      ok: false,
      status: error.status || 500,
      message: error.message || "Internal server error",
    });
  }
};

// =====================================================
// POST /api/workspaces/:workspace_id/invite/:invited_id
// Invitar usuario a un workspace
// Solo el OWNER puede hacerlo
// =====================================================
export const inviteUserToWorkspaceController = async (req, res) => {
  try {
    const owner_id = req.user._id;
    const { workspace_id, invited_id } = req.params;

    if (!workspace_id || !invited_id) {
      return res.status(400).json({
        ok: false,
        status: 400,
        message: "workspace_id and invited_id are required",
      });
    }

    const workspace = await workspaceRepository.addNewMember({
      workspace_id,
      owner_id,
      invited_id,
    });

    return res.status(201).json({
      ok: true,
      status: 201,
      message: "User successfully invited to workspace",
      data: { workspace },
    });

  } catch (error) {
    console.error("❌ Error inviting user to workspace:", error);

    return res.status(error.status || 500).json({
      ok: false,
      status: error.status || 500,
      message: error.message || "Internal server error",
    });
  }
};
