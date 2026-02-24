// BACKEND/src/models/User.model.js
// =====================================================
// 🧩 MODELO DE USUARIO — TPF FINAL (NOTA 10)
// -----------------------------------------------------
// - Valida email correctamente
// - Normaliza email y username
// - Maneja roles, estados y verificación
// - Maneja beneficio de primera compra
// - Compatible con JWT, bcrypt y middlewares de rol
// =====================================================

import mongoose from "mongoose";

// =====================================================
// 🔹 Constantes con los nombres de las propiedades
//    Evita errores y permite reutilizarlas en todo el backend
// =====================================================
export const USER_PROPS = {
  EMAIL: "email",
  PASSWORD: "password",
  USERNAME: "username",
  VERIFIED: "verified",
  VERIFICATION_TOKEN: "verification_token",
  ACTIVE: "active",
  ROLE: "role",
  FIRST_TIME_DISCOUNT: "firstTimeDiscount",
  IS_APPROVED: "isApproved",
  CREATED_AT: "createdAt",
  MODIFIED_AT: "updatedAt",
};

// =====================================================
// 🧩 Definición del esquema del usuario
// =====================================================
const userSchema = new mongoose.Schema(
  {
    // --------------------------------------------------
    // 📧 EMAIL ÚNICO
    // --------------------------------------------------
    [USER_PROPS.EMAIL]: {
      type: String,
      required: [true, "El email es obligatorio"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Debe ingresar un email válido",
      ],
    },

    // --------------------------------------------------
    // 🔐 CONTRASEÑA (hash con bcrypt)
    // --------------------------------------------------
    [USER_PROPS.PASSWORD]: {
      type: String,
      required: [true, "La contraseña es obligatoria"],
    },

    // --------------------------------------------------
    // 🙋 NOMBRE DE USUARIO
    // --------------------------------------------------
    [USER_PROPS.USERNAME]: {
      type: String,
      required: [true, "El nombre de usuario es obligatorio"],
      unique: true,
      trim: true,
      minlength: [3, "El nombre debe tener al menos 3 caracteres"],
    },

    // --------------------------------------------------
    // ✅ EMAIL VERIFICADO
    // --------------------------------------------------
    [USER_PROPS.VERIFIED]: {
      type: Boolean,
      default: false,
    },

    // --------------------------------------------------
    // 🔗 TOKEN DE VERIFICACIÓN
    // --------------------------------------------------
    [USER_PROPS.VERIFICATION_TOKEN]: {
      type: String,
    },

    // --------------------------------------------------
    // 🟢 ESTADO DE LA CUENTA
    // --------------------------------------------------
    [USER_PROPS.ACTIVE]: {
      type: Boolean,
      default: true,
    },

    // --------------------------------------------------
    // 🧭 ROL DEL USUARIO
    // --------------------------------------------------
    [USER_PROPS.ROLE]: {
      type: String,
      enum: ["administrador", "empleada", "distribuidora", "cliente"],
      default: "cliente",
      lowercase: true,
    },

    // --------------------------------------------------
    // 🎁 BENEFICIO DE PRIMERA COMPRA
    // 👉 Se activa automáticamente al registrarse
    // --------------------------------------------------
    [USER_PROPS.FIRST_TIME_DISCOUNT]: {
      type: Boolean,
      default: true,
    },

    // --------------------------------------------------
    // 🛡️ APROBACIÓN ADMINISTRATIVA
    // 👉 Solo administradores requieren aprobación
    // --------------------------------------------------
    [USER_PROPS.IS_APPROVED]: {
      type: Boolean,
      default: function () {
        return this.role !== "administrador";
      },
    },
  },
  {
    timestamps: true,
  }
);

// =====================================================
// 📦 EXPORT DEL MODELO
// =====================================================
const User = mongoose.model("User", userSchema);
export default User;
