// =====================================================
// 🌐 SERVER.JS — Backend Remodelación JD
// -----------------------------------------------------
// Autor: María José Allochis ✨
// Proyecto: Trabajo Práctico Final — UTN
// =====================================================

import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import colors from "colors";

// Conexión a MongoDB
import "./src/config/mongoDB.config.js";

// Configuración de entorno
import ENVIROMENT from "./src/config/enviroment.config.js";

// Middleware de autenticación
import { authMiddleware } from "./src/middlewares/authMiddleware.js";

// ===================== ROUTERS ========================

// 🔐 Auth
import authRouter from "./src/routes/auth.router.js";

// 👤 Usuarios
import usersRouter from "./src/routes/users.router.js";

// 🛒 Productos
import productsRouter from "./src/routes/products.router.js";

// 🏗️ Workspaces
import workspaceRouter from "./src/routes/workspace.router.js";

// 💬 Canales / Chat
import channelRouter from "./src/routes/channel.router.js";

// 🧾 Órdenes / Compras
import orderRouter from "./src/routes/order.router.js";

// 🎟️ Cupones
import couponRouter from "./src/routes/coupon.router.js";



// 📩 Contacto
import contactRouter from "./src/routes/contact.router.js";

// =====================================================
// 🚀 APP
// =====================================================
const app = express();

// ===================== MIDDLEWARES ===================
app.use(cors());
app.use(express.json());

// =====================================================
// 🛣️ RUTAS
// =====================================================

// 🔓 RUTAS PÚBLICAS
app.use("/api/auth", authRouter);
app.use("/api/contact", contactRouter);

// 🔒 RUTAS PROTEGIDAS (JWT)
app.use("/api/users", authMiddleware, usersRouter);
app.use("/api/products", authMiddleware, productsRouter);
app.use("/api/workspaces", authMiddleware, workspaceRouter);
app.use("/api/channels", authMiddleware, channelRouter);
app.use("/api/orders", authMiddleware, orderRouter);
app.use("/api/coupons", authMiddleware, couponRouter);

// =====================================================
// 🟢 SERVER LISTEN
// =====================================================
app.listen(ENVIROMENT.PORT, () => {
  console.log(
    colors.cyan(`🚀 Backend corriendo en ${ENVIROMENT.URL_BACKEND}`)
  );
});
