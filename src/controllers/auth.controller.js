// BACKEND/src/controllers/auth.controller.js
// =====================================================
// 🔐 AUTH CONTROLLER — TPF FINAL (NOTA 10)
// -----------------------------------------------------
// Maneja:
// - Registro y verificación de email
// - Login con JWT
// - Refresh token
// - Recuperación y cambio de contraseña
// =====================================================

import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import ENVIROMENT from "../config/enviroment.config.js";
import UserRepository from "../repositories/user.repository.js";
import { ServerError } from "../utils/error.utils.js";
import { sendMail } from "../utils/mailer.utils.js";
import { AUTHORIZATION_TOKEN_PROPS } from "../utils/constants/token.constants.js";

// =====================================================
// 🧾 REGISTRO DE USUARIO
// =====================================================
export const registerController = async (req, res) => {
  try {
    const { username, email, password, role = "cliente" } = req.body;

    if (!username || !email || !password) {
      throw new ServerError("Todos los campos son obligatorios", 400);
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const verificationToken = jwt.sign(
      { email },
      ENVIROMENT.SECRET_KEY_JWT,
      { expiresIn: "24h" }
    );

    await UserRepository.create({
      username,
      email,
      password: passwordHash,
      verification_token: verificationToken,
      verified: false,
      role,
      firstTimeDiscount: true,
      isApproved: role === "administrador" ? false : true,
      active: true,
    });

    // Envío de email de verificación
    await sendMail({
      to: email,
      subject: "Validá tu cuenta",
      html: `
        <h2>Bienvenida/o a Remodelación JD</h2>
        <p>Hacé clic en el siguiente enlace para validar tu cuenta:</p>
        <a href="${ENVIROMENT.URL_BACKEND}/api/auth/verify-email?verification_token=${verificationToken}">
          Verificar cuenta
        </a>
      `,
    });

    return res.status(201).json({
      ok: true,
      status: 201,
      message: "Usuario registrado. Revisá tu email para validar la cuenta.",
    });

  } catch (error) {
    return res.status(error.status || 500).json({
      ok: false,
      status: error.status || 500,
      message: error.message || "Error interno del servidor",
    });
  }
};

// =====================================================
// ✅ VERIFICAR EMAIL
// =====================================================
export const verifyEmailController = async (req, res) => {
  try {
    const { verification_token } = req.query;

    const { email } = jwt.verify(
      verification_token,
      ENVIROMENT.SECRET_KEY_JWT
    );

    await UserRepository.updateByEmail(email, {
      verified: true,
      verification_token: null,
    });

    return res.redirect(`${ENVIROMENT.URL_FRONTEND}/login`);

  } catch (error) {
    return res.status(400).json({
      ok: false,
      message: "Token inválido o expirado",
    });
  }
};

// =====================================================
// 🔑 LOGIN
// =====================================================
export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await UserRepository.findUserByEmail(email);

    if (!user.verified) {
      throw new ServerError("Debes validar tu email antes de ingresar", 400);
    }

    if (!user.active) {
      throw new ServerError("La cuenta se encuentra desactivada", 403);
    }

    if (user.role === "administrador" && !user.isApproved) {
      throw new ServerError(
        "La cuenta de administrador está pendiente de aprobación",
        403
      );
    }

    const isSamePassword = await bcrypt.compare(password, user.password);

    if (!isSamePassword) {
      throw new ServerError("Contraseña incorrecta", 400);
    }

    const accessToken = jwt.sign(
      {
        [AUTHORIZATION_TOKEN_PROPS.ID]: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      ENVIROMENT.SECRET_KEY_JWT,
      { expiresIn: "15m" }
    );

    const refreshToken = jwt.sign(
      { email: user.email },
      ENVIROMENT.SECRET_KEY_JWT,
      { expiresIn: "7d" }
    );

    return res.json({
      ok: true,
      status: 200,
      message: "Login exitoso",
      data: {
        accessToken,
        refreshToken,
      },
    });

  } catch (error) {
    return res.status(error.status || 500).json({
      ok: false,
      status: error.status || 500,
      message: error.message || "Error interno del servidor",
    });
  }
};

// =====================================================
// 🔄 REFRESH TOKEN
// =====================================================
export const refreshTokenController = async (req, res) => {
  try {
    const { refresh_token } = req.body;

    if (!refresh_token) {
      throw new ServerError("Refresh token requerido", 401);
    }

    const { email } = jwt.verify(
      refresh_token,
      ENVIROMENT.SECRET_KEY_JWT
    );

    const user = await UserRepository.findUserByEmail(email);

    const newAccessToken = jwt.sign(
      {
        [AUTHORIZATION_TOKEN_PROPS.ID]: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      ENVIROMENT.SECRET_KEY_JWT,
      { expiresIn: "15m" }
    );

    return res.json({
      ok: true,
      status: 200,
      accessToken: newAccessToken,
    });

  } catch (error) {
    return res.status(403).json({
      ok: false,
      message: "Refresh token inválido o expirado",
    });
  }
};

// =====================================================
// 📩 RESET PASSWORD
// =====================================================
export const resetPasswordController = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await UserRepository.findUserByEmail(email);

    if (!user.verified) {
      throw new ServerError("El email no está verificado", 400);
    }

    const resetToken = jwt.sign(
      { email, _id: user._id },
      ENVIROMENT.SECRET_KEY_JWT,
      { expiresIn: "2h" }
    );

    await sendMail({
      to: email,
      subject: "Recuperar contraseña",
      html: `
        <h2>Recuperación de contraseña</h2>
        <a href="${ENVIROMENT.URL_FRONTEND}/rewrite-password?reset_token=${resetToken}">
          Cambiar contraseña
        </a>
      `,
    });

    return res.json({
      ok: true,
      status: 200,
      message: "Email enviado para recuperar contraseña",
    });

  } catch (error) {
    return res.status(error.status || 500).json({
      ok: false,
      message: error.message || "Error interno del servidor",
    });
  }
};

// =====================================================
// 🔁 REESCRIBIR CONTRASEÑA
// =====================================================
export const rewritePasswordController = async (req, res) => {
  try {
    const { password, reset_token } = req.body;

    if (!password || !reset_token) {
      throw new ServerError("Datos incompletos", 400);
    }

    const { _id } = jwt.verify(
      reset_token,
      ENVIROMENT.SECRET_KEY_JWT
    );

    const newHashedPassword = await bcrypt.hash(password, 10);

    await UserRepository.changeUserPassword(_id, newHashedPassword);

    return res.json({
      ok: true,
      status: 200,
      message: "Contraseña actualizada correctamente",
    });

  } catch (error) {
    return res.status(error.status || 500).json({
      ok: false,
      message: error.message || "Error interno del servidor",
    });
  }
};
