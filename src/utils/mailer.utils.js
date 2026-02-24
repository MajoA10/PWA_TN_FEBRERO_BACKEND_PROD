// BACKEND/src/utils/mailer.utils.js
// =====================================================
// 📧 MAILER UTILS
// -----------------------------------------------------
// Configuración centralizada de Nodemailer
// Se utiliza para:
// - Verificación de email
// - Recuperación de contraseña
// - Formulario de contacto
// =====================================================

import nodemailer from "nodemailer";
import ENVIROMENT from "../config/enviroment.config.js";

// =====================================================
// 🚚 Transportador de Nodemailer (Gmail)
// =====================================================
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: ENVIROMENT.GMAIL_USERNAME,
    pass: ENVIROMENT.GMAIL_PASSWORD,
  },
  tls: {
    rejectUnauthorized: false, // evita problemas en entornos locales
  },
});

// =====================================================
// ✉️ Función genérica para enviar emails
// =====================================================
export const sendMail = async ({ to, subject, html }) => {
  try {
    const info = await transporter.sendMail({
      from: `"Remodelación JD" <${ENVIROMENT.GMAIL_USERNAME}>`,
      to,
      subject,
      html,
    });

    console.log("📧 Email enviado correctamente:", info.messageId);
    return info;
  } catch (error) {
    console.error("❌ Error al enviar email:", error.message);
    throw error; // Se maneja desde el controller
  }
};
