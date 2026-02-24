// src/controllers/contact.controller.js
import { sendMail } from "../utils/mailer.utils.js";
import { ServerError } from "../utils/error.utils.js";
import ENVIROMENT from "../config/enviroment.config.js";

export const contactController = async (req, res) => {
  try {
    const { nombre, apellido, email, telefono, direccion, asunto, mensaje } = req.body;

    // Validaciones simples
    if (!nombre || !apellido || !email || !mensaje) {
      throw new ServerError("Por favor, completá todos los campos obligatorios", 400);
    }

    // Armamos el contenido del correo
    const htmlContent = `
      <h2>📩 Nuevo mensaje de contacto</h2>
      <p><strong>Nombre:</strong> ${nombre} ${apellido}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Teléfono:</strong> ${telefono || "No especificado"}</p>
      <p><strong>Dirección:</strong> ${direccion || "No especificada"}</p>
      <p><strong>Asunto:</strong> ${asunto || "Sin asunto"}</p>
      <p><strong>Mensaje:</strong></p>
      <p>${mensaje}</p>
    `;

    // Enviar correo a tu cuenta
    await sendMail({
      to: ENVIROMENT.GMAIL_USERNAME, // Te llega a vos
      subject: "Nuevo mensaje desde la web",
      html: htmlContent
    });

    return res.status(200).json({
      ok: true,
      message: "Mensaje enviado correctamente"
    });

  } catch (error) {
    console.error("Error en contactController:", error);
    return res.status(error.status || 500).json({
      ok: false,
      message: error.message || "Error interno del servidor"
    });
  }
};
