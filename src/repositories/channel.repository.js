// BACKEND/src/repositories/channel.repository.js
// =====================================================
// 🗂️ CHANNEL REPOSITORY
// =====================================================

import Channel from "../models/Channel.model.js";
import { ServerError } from "../utils/error.utils.js";
import workspaceRepository from "./workspace.repository.js";

class ChannelRepository {
  // ===================================================
  // 🔎 Buscar canal por ID
  // ===================================================
  async findChannelById(channel_id) {
    const channel = await Channel.findById(channel_id).populate("workspace");

    if (!channel) {
      throw new ServerError("Canal no encontrado", 404);
    }

    return channel;
  }

  // ===================================================
  // 💬 Crear canal
  // ===================================================
  async createChannel({ name, workspace_id, createdBy }) {
    // 1️⃣ Buscar workspace
    const workspace = await workspaceRepository.findWorkspaceById(workspace_id);

    if (!workspace) {
      throw new ServerError("Workspace no encontrado", 404);
    }

    // 2️⃣ Crear canal (NOMBRES CORRECTOS)
    const channel = await Channel.create({
      name,
      workspace: workspace_id,
      createdBy, // 👈 CLAVE
    });

    return channel;
  }
}

const channelRepository = new ChannelRepository();
export default channelRepository;
