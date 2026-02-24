// BACKEND/src/controllers/channel.controller.js
// =====================================================
// 💬 CHANNEL CONTROLLER
// -----------------------------------------------------
// Controladores para:
// - Crear canales dentro de un workspace
// - Enviar mensajes a un canal
// - Obtener mensajes de un canal
// =====================================================

// Repositorios (acceso a base de datos)
import channelRepository from "../repositories/channel.repository.js";
import messageRepository from "../repositories/message.repository.js";

// Constantes del token JWT
import { AUTHORIZATION_TOKEN_PROPS } from "../utils/constants/token.constants.js";
import { ServerError } from "../utils/error.utils.js";

// =====================================================
// ✅ CREAR UN NUEVO CANAL DENTRO DE UN WORKSPACE
// POST /api/channels/:workspace_id
// =====================================================
export const createChannelController = async (req, res) => {
  try {
    // Nombre del canal
    const { name } = req.body;

    // ID del workspace
    const { workspace_id } = req.params;

    // Usuario autenticado
    const user_id = req.user?.[AUTHORIZATION_TOKEN_PROPS.ID];

    if (!user_id) {
      throw new ServerError("Usuario no autenticado", 401);
    }

    if (!name) {
      throw new ServerError("El nombre del canal es obligatorio", 400);
    }

    const new_channel = await channelRepository.createChannel({
      name,
      workspace_id,
      createdBy: user_id, // 🔥 CLAVE
    });

    return res.status(201).json({
      ok: true,
      status: 201,
      message: "Canal creado correctamente",
      data: {
        channel: new_channel,
      },
    });
  } catch (error) {
    console.error("❌ Error al crear canal:", error);

    return res.status(error.status || 500).json({
      ok: false,
      status: error.status || 500,
      message: error.message || "Error interno del servidor",
    });
  }
};

// =====================================================
// ✅ ENVIAR UN MENSAJE A UN CANAL
// POST /api/channels/:channel_id/messages
// =====================================================
export const sendMessageToChannelController = async (req, res) => {
  try {
    // ID del canal
    const { channel_id } = req.params;

    // Contenido del mensaje
    const { content } = req.body;

    // Usuario autenticado
    const user_id = req.user?.[AUTHORIZATION_TOKEN_PROPS.ID];

    if (!user_id) {
      throw new ServerError("Usuario no autenticado", 401);
    }

    if (!content) {
      throw new ServerError("El contenido del mensaje es obligatorio", 400);
    }

    const new_message = await messageRepository.create({
      sender_id: user_id,
      channel_id,
      content,
    });

    return res.status(201).json({
      ok: true,
      status: 201,
      message: "Mensaje enviado correctamente",
      data: {
        message: new_message,
      },
    });
  } catch (error) {
    console.error("❌ Error al enviar mensaje:", error);

    return res.status(error.status || 500).json({
      ok: false,
      status: error.status || 500,
      message: error.message || "Error interno del servidor",
    });
  }
};

// =====================================================
// ✅ OBTENER TODOS LOS MENSAJES DE UN CANAL
// GET /api/channels/:channel_id/messages
// =====================================================
export const getMessagesListFromChannelController = async (req, res) => {
  try {
    // ID del canal
    const { channel_id } = req.params;

    // Usuario autenticado
    const user_id = req.user?.[AUTHORIZATION_TOKEN_PROPS.ID];

    if (!user_id) {
      throw new ServerError("Usuario no autenticado", 401);
    }

    const messages =
      await messageRepository.findMessagesFromChannel({
        channel_id,
        user_id,
      });

    return res.status(200).json({
      ok: true,
      status: 200,
      message: "Mensajes obtenidos correctamente",
      data: {
        messages,
      },
    });
  } catch (error) {
    console.error("❌ Error al obtener mensajes:", error);

    return res.status(error.status || 500).json({
      ok: false,
      status: error.status || 500,
      message: error.message || "Error interno del servidor",
    });
  }
};
