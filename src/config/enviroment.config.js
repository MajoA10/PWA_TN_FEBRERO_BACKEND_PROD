// =====================================================
// 🌱 ENVIRONMENT CONFIG
// Carga y centralización de variables de entorno
// =====================================================

import dotenv from "dotenv";

// Carga las variables definidas en el archivo .env
dotenv.config();

// =====================================================
// 🔐 Variables de entorno del backend
// =====================================================
const ENVIROMENT = {
  // Puerto del servidor
  PORT: process.env.PORT || 3000,

  // Conexión a MongoDB
  MONGO_DB_URL: process.env.MONGO_DB_URL,

  // Clave secreta para JWT
  SECRET_KEY_JWT: process.env.SECRET_KEY_JWT,

  // Credenciales para envío de correos (Gmail App Password)
  GMAIL_USERNAME: process.env.GMAIL_USERNAME,
  GMAIL_PASSWORD: process.env.GMAIL_PASSWORD,

  // URLs del proyecto
  URL_BACKEND: process.env.URL_BACKEND || "http://localhost:3000",
  URL_FRONTEND: process.env.URL_FRONTEND || "http://localhost:5173",
};

// Congelamos el objeto para evitar modificaciones accidentales
Object.freeze(ENVIROMENT);

// Exportamos configuración
export default ENVIROMENT;
