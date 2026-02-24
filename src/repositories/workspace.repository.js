// BACKEND/src/repositories/workspace.repository.js
// =====================================================
// 🗂️ REPOSITORIO DE WORKSPACES — VERSIÓN FINAL
// -----------------------------------------------------
// Maneja todas las operaciones de base de datos
// relacionadas con los workspaces.
// =====================================================

import Workspace from "../models/Workspace.model.js";
import { ServerError } from "../utils/error.utils.js";

class WorkspaceRepository {

  // ===================================================
  // 🔎 Buscar workspace por ID
  // ---------------------------------------------------
  // Devuelve el workspace con sus relaciones:
  // - owner (administrador principal)
  // - members (miembros)
  // - products (productos asociados)
  // - channels (canales de chat)
  // ===================================================
  async findWorkspaceById(workspaceId) {
    const workspace = await Workspace.findById(workspaceId).populate([
      "owner",
      "members",
      "products",
      "channels",
    ]);

    if (!workspace) {
      throw new ServerError("Workspace no encontrado", 404);
    }

    return workspace;
  }

  // ===================================================
  // 🧱 Crear un nuevo workspace
  // ---------------------------------------------------
  // - El owner es el usuario autenticado
  // - El owner se agrega automáticamente como miembro
  // ===================================================
  async createWorkspace({ name, owner_id }) {
    if (!name) {
      throw new ServerError("El nombre del workspace es obligatorio", 400);
    }

    const workspace = await Workspace.create({
      name,
      owner: owner_id,
      members: [owner_id], // el modelo asegura que el owner esté incluido
    });

    return workspace;
  }

  // ===================================================
  // ✉️ Agregar un nuevo miembro al workspace
  // ---------------------------------------------------
  // ❗ Solo el owner del workspace puede invitar usuarios
  // ===================================================
  async addNewMember({ workspace_id, owner_id, invited_id }) {
    const workspace = await this.findWorkspaceById(workspace_id);

    // Verificar que quien invita sea el owner
    if (workspace.owner.toString() !== owner_id.toString()) {
      throw new ServerError(
        "Solo el administrador principal puede invitar nuevos miembros",
        403
      );
    }


    // Verificar si el usuario ya pertenece al workspace
    const alreadyMember = workspace.members.some(
      (member) => member.toString() === invited_id.toString()
    );

    if (alreadyMember) {
      throw new ServerError(
        "El usuario ya pertenece a este workspace",
        400
      );
    }

    // Agregar el nuevo miembro y guardar cambios
    workspace.members.push(invited_id);
    await workspace.save();

    return workspace;
  }
}

// =====================================================
// 📦 Exportar instancia del repositorio
// =====================================================
const workspaceRepository = new WorkspaceRepository();
export default workspaceRepository;
