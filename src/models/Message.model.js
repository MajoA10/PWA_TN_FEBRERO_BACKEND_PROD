// BACKEND/src/models/Message.model.js
// =====================================================
// 💬 MODELO DE MENSAJE (MongoDB + Mongoose)
// -----------------------------------------------------
// Representa un mensaje enviado dentro de un canal.
// Se utiliza para el chat entre:
// - Administradores
// - Empleados
// - Distribuidores
// =====================================================

import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    // --------------------------------------------------
    // 📌 Canal al que pertenece el mensaje
    // --------------------------------------------------
    channel: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Channel",
      required: true,
    },

    // --------------------------------------------------
    // 👤 Usuario que envió el mensaje
    // --------------------------------------------------
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // --------------------------------------------------
    // 📝 Contenido del mensaje
    // --------------------------------------------------
    content: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    // --------------------------------------------------
    // ⏱️ Fechas automáticas
    // createdAt / updatedAt
    // --------------------------------------------------
    timestamps: true,
  }
);

// =====================================================
// 📦 EXPORTAR MODELO
// =====================================================
const Message = mongoose.model("Message", messageSchema);
export default Message;
