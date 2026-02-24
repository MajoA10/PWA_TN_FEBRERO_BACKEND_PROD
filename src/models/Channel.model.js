// BACKEND/src/models/Channel.model.js
// =====================================================
// 💬 MODELO DE CANAL DE MENSAJERÍA
// -----------------------------------------------------
// Representa un chat privado dentro de un workspace.
// Se utiliza para comunicación entre:
// - Administrador ↔ Empleado
// - Administrador ↔ Proveedor
//
// Cada canal:
// - Pertenece a un workspace
// - Tiene un creador
// - Guarda los mensajes asociados
// =====================================================

import mongoose from "mongoose";

const channelSchema = new mongoose.Schema(
  {
    // --------------------------------------------------
    // 🏷️ Nombre del canal
    // Ej: "Chat con proveedor Juan"
    // --------------------------------------------------
    name: {
      type: String,
      required: [true, "El nombre del canal es obligatorio"],
      trim: true,
    },

    // --------------------------------------------------
    // 🏢 Workspace al que pertenece el canal
    // --------------------------------------------------
    workspace: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
    },

    // --------------------------------------------------
    // 👤 Usuario que creó el canal
    // (generalmente un administrador)
    // --------------------------------------------------
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    // createdAt y updatedAt automáticos
    timestamps: true,
  }
);

// =====================================================
// 📦 EXPORTAR MODELO
// =====================================================
const Channel = mongoose.model("Channel", channelSchema);
export default Channel;
