// BACKEND/src/repositories/message.repository.js
// =====================================================
// 💬 MESSAGE REPOSITORY
// -----------------------------------------------------
// Maneja:
// - Crear mensajes
// - Obtener mensajes de un canal
// - Validar que el usuario sea miembro del workspace
// =====================================================

import Message from "../models/Message.model.js";
import { ServerError } from "../utils/error.utils.js";
import channelRepository from "./channel.repository.js";

class MessageRepository {

  // ===================================================
  // ✉️ Crear mensaje
  // ===================================================
  async create({ sender_id, channel_id, content }) {

    const channel_found = await channelRepository.findChannelById(channel_id);

    if (!channel_found) {
      throw new ServerError("Channel not found", 404);
    }

    // 🔎 Verificar membresía (compatible con ObjectId o string)
    const isMember = channel_found.workspace.members.some(
      (member) => member.toString() === sender_id.toString()
    );

    if (!isMember) {
      throw new ServerError("User is not member of this workspace", 403);
    }

    const new_message = await Message.create({
      sender: sender_id,
      channel: channel_id,
      content,
    });

    return new_message;
  }

  // ===================================================
  // 📜 Obtener mensajes de un canal
  // ===================================================
  async findMessagesFromChannel({ channel_id, user_id }) {

    const channel_found = await channelRepository.findChannelById(channel_id);

    if (!channel_found) {
      throw new ServerError("Channel not found", 404);
    }

    const isMember = channel_found.workspace.members.some(
      (member) => member.toString() === user_id.toString()
    );

    if (!isMember) {
      throw new ServerError("User is not member of this workspace", 403);
    }

    const messages_list = await Message
      .find({ channel: channel_id })
      .populate("sender", "username")   // solo lo necesario
      .sort({ createdAt: 1 });          // orden cronológico

    return messages_list;
  }
}

export default new MessageRepository();