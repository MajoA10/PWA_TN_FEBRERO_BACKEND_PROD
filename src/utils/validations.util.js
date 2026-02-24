// BACKEND/src/utils/validations.util.js
// =====================================================
// 🧪 VALIDACIONES GENERALES
// =====================================================

import mongoose from "mongoose";

// =====================================================
// 🔎 Validar ObjectId de MongoDB
// =====================================================
export const isValidMongoId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};

// =====================================================
// 📧 Validar email básico
// =====================================================
export const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// =====================================================
// 🔐 Validar contraseña mínima
// =====================================================
export const isValidPassword = (password) => {
  return typeof password === "string" && password.length >= 6;
};
