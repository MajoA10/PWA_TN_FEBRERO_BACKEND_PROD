// BACKEND/src/routes/auth.router.js
// =====================================================
// 🔐 AUTH ROUTER — TPF FINAL (NOTA 10)
// -----------------------------------------------------
// Maneja:
// - Registro y verificación de email
// - Login
// - Refresh token
// - Recuperación y cambio de contraseña
// =====================================================

import express from "express";

import {
  registerController,
  verifyEmailController,
  loginController,
  refreshTokenController,
  resetPasswordController,
  rewritePasswordController,
} from "../controllers/auth.controller.js";

const authRouter = express.Router();

// =====================================================
// 🧾 REGISTRO Y VERIFICACIÓN
// =====================================================

// Registrar nuevo usuario
authRouter.post("/register", registerController);

// Verificar email desde el link recibido
authRouter.get("/verify-email", verifyEmailController);

// =====================================================
// 🔑 LOGIN
// =====================================================

// Iniciar sesión (access + refresh token)
authRouter.post("/login", loginController);

// =====================================================
// 🔄 REFRESH TOKEN
// =====================================================

// Renovar access token
authRouter.post("/refresh", refreshTokenController);

// =====================================================
// 🔐 RECUPERACIÓN DE CONTRASEÑA
// =====================================================

// Enviar email para recuperar contraseña
authRouter.post("/reset-password", resetPasswordController);

// Cambiar contraseña con token
authRouter.put("/rewrite-password", rewritePasswordController);

// =====================================================
// 📦 EXPORT
// =====================================================
export default authRouter;
