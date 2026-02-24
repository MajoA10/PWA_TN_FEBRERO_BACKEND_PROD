// =====================================================
// 📩 CONTACT CONTROLLER — TPF FINAL
// -----------------------------------------------------
// - Maneja el envío de mensajes desde el formulario
// - No persiste en DB (envío directo por email)
// =====================================================

import { sendMail } from "../utils/mailer.utils.js";
import { ServerError } from "../utils/error.utils.js";
import ENVIROMENT from "../config/enviroment.config.js";

export const contactController = async (req, res) => {
  try {
    const {
      nombre,
      apellido,
      email,
      telefono,
      direccion,
      asunto,
      mensaje,
    } = req.body;

    // =================================================
    // Validaciones obligatorias
    // =================================================
    if (!nombre) throw new ServerError("El nombre es obligatorio", 400);
    if (!apellido) throw new ServerError("El apellido es obligatorio", 400);
    if (!email) throw new ServerError("El email es obligatorio", 400);
    if (!mensaje) throw new ServerError("El mensaje es obligatorio", 400);

    // =================================================
    // Contenido del correo
    // =================================================
    const html = `
      <h2>📩 Nuevo mensaje desde el formulario de contacto</h2>
      <p><strong>Nombre:</strong> ${nombre} ${apellido}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Teléfono:</strong> ${telefono || "No especificado"}</p>
      <p><strong>Dirección:</strong> ${direccion || "No especificada"}</p>
      <p><strong>Asunto:</strong> ${asunto || "Sin asunto"}</p>
      <hr />
      <p><strong>Mensaje:</strong></p>
      <p>${mensaje}</p>
    `;

    // =================================================
    // Envío del correo
    // =================================================
    await sendMail({
      to: ENVIROMENT.GMAIL_USERNAME,
      subject: "Nuevo mensaje desde la web",
      html,
    });

    return res.status(200).json({
      ok: true,
      message: "Mensaje enviado correctamente",
    });
  } catch (error) {
    console.error("❌ Error en contactController:", error);

    return res.status(error.status || 500).json({
      ok: false,
      message: error.message || "Error interno del servidor",
    });
  }
};
