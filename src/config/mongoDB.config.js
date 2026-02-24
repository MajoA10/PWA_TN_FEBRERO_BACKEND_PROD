// =====================================================
// ⚙️ CONEXIÓN A MONGODB (MONGOOSE)
// -----------------------------------------------------
// - Conecta automáticamente al iniciar el backend
// - Finaliza la app si la conexión falla
// - Centralizado y profesional (TPF UTN)
// =====================================================

import mongoose from "mongoose";
import ENVIROMENT from "./enviroment.config.js";

// Evita warnings de Mongoose
mongoose.set("strictQuery", false);

// =====================================================
// 🔌 Conexión a MongoDB
// =====================================================
const connectToMongoDB = async () => {
  try {
    await mongoose.connect(ENVIROMENT.MONGO_DB_URL, {
      dbName: "Arquitectura_JD_UTN",
    });

    console.log(
      `🟢 MongoDB conectado correctamente — DB: ${mongoose.connection.name}`
    );
  } catch (error) {
    console.error("❌ Error al conectar MongoDB:", error.message);
    process.exit(1); // Corta el servidor si la DB falla
  }
};

// Ejecutar conexión automáticamente
connectToMongoDB();

// Exportamos mongoose para los modelos
export default mongoose;
