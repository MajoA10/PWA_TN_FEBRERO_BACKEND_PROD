// BACKEND/src/models/Workspace.model.js
// =====================================================
// 🏗️ WORKSPACE MODEL — FINAL VERSION (TPF 10)
// -----------------------------------------------------
// Espacio de trabajo administrado por un OWNER.
// Participan clientes, proveedores y administradores.
// Contiene productos y canales de mensajería.
// =====================================================

import mongoose from "mongoose";

const workspaceSchema = new mongoose.Schema(
  {
    // 🏷️ Workspace name
    name: {
      type: String,
      required: [true, "Workspace name is required"],
      trim: true,
      minlength: [3, "Workspace name must have at least 3 characters"],
    },

    // 👤 OWNER / ADMINISTRATOR PRINCIPAL
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Workspace owner is required"],
    },

    // 👥 MEMBERS
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    // 📝 Optional description
    description: {
      type: String,
      trim: true,
      default: "",
    },

    // 🛒 Associated products
    products: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
      },
    ],

    // 💬 Messaging channels
    channels: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Channel",
      },
    ],

    // 📌 Workspace status
    // Allows soft-disable without deleting
    status: {
      type: String,
      enum: ["activo", "inactivo"],
      default: "activo",
    },
  },
  {
    timestamps: true,
  }
);

// =====================================================
// 🔎 PRE-SAVE VALIDATION
// - Owner must always be a member
// - Removes duplicated members
// =====================================================
workspaceSchema.pre("save", function (next) {
  if (!this.members.some((m) => m.toString() === this.owner.toString())) {
    this.members.push(this.owner);
  }

  this.members = [...new Set(this.members.map((m) => m.toString()))];
  next();
});

const Workspace = mongoose.model("Workspace", workspaceSchema);
export default Workspace;
