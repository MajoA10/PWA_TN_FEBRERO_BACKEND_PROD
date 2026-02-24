// BACKEND/src/routes/channel.router.js
// =====================================================
// 💬 CHANNEL ROUTER
// -----------------------------------------------------
// Maneja:
// - Creación de canales dentro de un workspace
// - Envío de mensajes
// - Lectura del historial
// Protegido con JWT + membresía de workspace
// =====================================================

import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";

import {
  createChannelController,
  sendMessageToChannelController,
  getMessagesListFromChannelController,
} from "../controllers/channel.controller.js";

const channelRouter = Router();

// =====================================================
// 🧩 Crear un canal dentro de un workspace
// POST /api/channels/:workspace_id
// Body: { name: "general" }
// =====================================================
channelRouter.post(
  "/:workspace_id",
  authMiddleware,
  createChannelController
);

// =====================================================
// 💬 Enviar mensaje a un canal
// POST /api/channels/:channel_id/messages
// Body: { content: "Hola equipo!" }
// =====================================================
channelRouter.post(
  "/:channel_id/messages",
  authMiddleware,
  sendMessageToChannelController
);

// =====================================================
// 📜 Obtener mensajes de un canal
// GET /api/channels/:channel_id/messages
// =====================================================
channelRouter.get(
  "/:channel_id/messages",
  authMiddleware,
  getMessagesListFromChannelController
);

// =====================================================
// 📦 Exportar router
// =====================================================
export default channelRouter;
